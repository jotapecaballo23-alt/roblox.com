import { createServerFn } from "@tanstack/react-start";

export type RobloxUser = {
  id: string;
  userId: number;
  displayName: string;
  username: string;
  avatarUrl: string | null;
  joinedYear: number;
  mutualFriends: number;
};

type SearchApiUser = { id: number; name: string; displayName: string };

function scoreUser(term: string, u: SearchApiUser): number {
  const t = term.toLowerCase();
  const name = (u.name || "").toLowerCase();
  const display = (u.displayName || u.name || "").toLowerCase();

  if (name === t) return 1000;
  if (display === t) return 900;
  if (name.startsWith(t)) return 800 - Math.min(50, name.length - t.length);
  if (display.startsWith(t)) return 700 - Math.min(50, display.length - t.length);
  if (name.includes(t)) return 500 - Math.min(50, name.indexOf(t));
  if (display.includes(t)) return 400 - Math.min(50, display.indexOf(t));

  return 100;
}

async function fetchAvatars(userIds: number[]): Promise<Record<number, string>> {
  if (userIds.length === 0) return {};
  const map: Record<number, string> = {};
  let pendingIds = [...userIds];

  for (let attempt = 0; attempt < 2 && pendingIds.length > 0; attempt++) {
    if (attempt > 0) {
      await new Promise((resolve) => setTimeout(resolve, 300));
    }

    try {
      const res = await fetch(
        `https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${pendingIds.join(
          ",",
        )}&size=48x48&format=Png&isCircular=false`,
        { headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0" } },
      );
      if (!res.ok) break;

      const json = (await res.json()) as {
        data?: { targetId: number; state: string; imageUrl: string }[];
      };

      const stillPending: number[] = [];
      for (const item of json.data ?? []) {
        if (item.state === "Completed" && item.imageUrl) {
          map[item.targetId] = item.imageUrl;
        } else if (item.state === "Pending" || item.state === "InReview") {
          stillPending.push(item.targetId);
        }
      }
      pendingIds = stillPending;
    } catch {
      break;
    }
  }

  return map;
}

export const searchRobloxUsers = createServerFn({ method: "GET" })
  .validator((data: { keyword: string }) => ({
    keyword: String(data?.keyword ?? "")
      .trim()
      .slice(0, 50),
  }))
  .handler(async ({ data }): Promise<RobloxUser[]> => {
    const term = data.keyword;
    if (term.length < 2) return [];

    let exactUsers: SearchApiUser[] = [];
    let searchUsers: SearchApiUser[] = [];
    let serviceSuccess = false;

    // 1. Ejecutar consulta exacta y búsqueda parcial en paralelo para máxima cobertura y velocidad
    const [exactRes, searchRes] = await Promise.all([
      fetch("https://users.roblox.com/v1/usernames/users", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
          "User-Agent": "Mozilla/5.0",
        },
        body: JSON.stringify({ usernames: [term], excludeBannedUsers: true }),
      }).catch(() => null),
      fetch(
        `https://users.roblox.com/v1/users/search?keyword=${encodeURIComponent(term)}&limit=25`,
        { headers: { accept: "application/json", "User-Agent": "Mozilla/5.0" } },
      ).catch(() => null),
    ]);

    if (exactRes?.ok) {
      serviceSuccess = true;
      const json = (await exactRes.json()) as { data?: SearchApiUser[] };
      exactUsers = json.data ?? [];
    }

    if (searchRes?.ok) {
      serviceSuccess = true;
      const json = (await searchRes.json()) as { data?: SearchApiUser[] };
      searchUsers = json.data ?? [];
    }

    if (!serviceSuccess) {
      throw new Error("Roblox user search is unavailable");
    }

    // 2. Combinar y deduplicar estrictamente por userId real
    const seenIds = new Set<number>();
    const combinedUsers: SearchApiUser[] = [];

    for (const u of [...exactUsers, ...searchUsers]) {
      if (u && typeof u.id === "number" && !seenIds.has(u.id)) {
        seenIds.add(u.id);
        combinedUsers.push(u);
      }
    }

    if (combinedUsers.length === 0) {
      return [];
    }

    // 3. Ordenar por relevancia exacta
    const ranked = combinedUsers
      .map((u) => ({ u, score: scoreUser(term, u) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((x) => x.u);

    // 4. Obtener miniaturas en batch de avatares oficiales
    const avatars = await fetchAvatars(ranked.map((u) => u.id));

    // 5. Mapear resultados normalizados sin generar datos inventados
    return ranked.map((u) => ({
      id: String(u.id),
      userId: u.id,
      displayName: u.displayName || u.name,
      username: u.name,
      avatarUrl: avatars[u.id] ?? null,
      joinedYear: 0,
      mutualFriends: 0,
    }));
  });

export const getRobloxUserDetails = createServerFn({ method: "GET" })
  .validator((data: { userId: number }) => ({ userId: Number(data?.userId) }))
  .handler(async ({ data }): Promise<{ joinedYear: number; friends: number }> => {
    if (!Number.isFinite(data.userId)) return { joinedYear: 0, friends: 0 };
    const [profileRes, friendsRes] = await Promise.all([
      fetch(`https://users.roblox.com/v1/users/${data.userId}`).catch(() => null),
      fetch(`https://friends.roblox.com/v1/users/${data.userId}/friends/count`).catch(() => null),
    ]);
    let joinedYear = 0;
    let friends = 0;
    if (profileRes?.ok) {
      const json = (await profileRes.json()) as { created?: string };
      if (json.created) joinedYear = new Date(json.created).getFullYear();
    }
    if (friendsRes?.ok) {
      const json = (await friendsRes.json()) as { count?: number };
      friends = json.count ?? 0;
    }
    return { joinedYear, friends };
  });

export type SearchLandingResult = {
  recentlyVisited: Array<{
    universeId: number;
    name: string;
    playerCount: number;
    rating: number;
    imageUrl: string;
  }>;
  trySearching: string[];
};

export type ContinueGameResult = {
  universeId: number;
  name: string;
  playerCount: number;
  rating: number;
  imageUrl: string | null;
};

const CONTINUE_UNIVERSE_IDS = [7709344486, 10563114921, 10209534490, 10144280947] as const;

/**
 * Obtiene los contadores, votos e iconos actuales de los cuatro juegos de
 * "Continuar". El navegador llama a esta función del servidor al cargar la
 * página, por lo que no depende de valores renderizados previamente.
 */
export async function loadContinueGames(): Promise<ContinueGameResult[]> {
  const universeIds = CONTINUE_UNIVERSE_IDS.join(",");

  try {
    const [gamesRes, votesRes, thumbnailsRes] = await Promise.all([
      fetch(`https://games.roblox.com/v1/games?universeIds=${universeIds}`, {
        headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0" },
      }),
      fetch(`https://games.roblox.com/v1/games/votes?universeIds=${universeIds}`).catch(() => null),
      fetch(
        `https://thumbnails.roblox.com/v1/games/icons?universeIds=${universeIds}&size=150x150&format=Png&isCircular=false`,
      ).catch(() => null),
    ]);

    if (!gamesRes.ok) return [];

    const gamesJson = (await gamesRes.json()) as {
      data?: Array<{ id: number; name?: string; playing?: number }>;
    };
    const ratings: Record<number, number> = {};
    const imageUrls: Record<number, string> = {};

    if (votesRes?.ok) {
      const votesJson = (await votesRes.json()) as {
        data?: Array<{ id: number; upVotes?: number; downVotes?: number }>;
      };
      for (const vote of votesJson.data ?? []) {
        const total = (vote.upVotes ?? 0) + (vote.downVotes ?? 0);
        if (total > 0) ratings[vote.id] = Math.round(((vote.upVotes ?? 0) / total) * 100);
      }
    }

    if (thumbnailsRes?.ok) {
      const thumbnailsJson = (await thumbnailsRes.json()) as {
        data?: Array<{ targetId: number; imageUrl?: string }>;
      };
      for (const thumbnail of thumbnailsJson.data ?? []) {
        if (thumbnail.imageUrl) imageUrls[thumbnail.targetId] = thumbnail.imageUrl;
      }
    }

    const gameByUniverseId = new Map((gamesJson.data ?? []).map((game) => [game.id, game]));

    return CONTINUE_UNIVERSE_IDS.flatMap((universeId) => {
      const game = gameByUniverseId.get(universeId);
      if (!game || typeof game.playing !== "number") return [];
      return [
        {
          universeId,
          name: game.name ?? "",
          playerCount: game.playing,
          rating: ratings[universeId] ?? 0,
          imageUrl: imageUrls[universeId] ?? null,
        },
      ];
    });
  } catch {
    return [];
  }
}

export const fetchContinueGamesFn = createServerFn({ method: "GET" })
  .validator((data: Record<string, never> = {}) => data)
  .handler(loadContinueGames);

export const fetchSearchLandingFn = createServerFn({ method: "GET" })
  .validator((data: { sessionId?: string }) => ({
    sessionId: String(data?.sessionId ?? "e9649103-4673-4377-9ddd-3a626ed206d6"),
  }))
  .handler(async ({ data }): Promise<SearchLandingResult> => {
    const trySearching: string[] = [];
    const recentlyVisited: SearchLandingResult["recentlyVisited"] = [];

    try {
      const res = await fetch(
        `https://apis.roblox.com/search-landing-page-api/v1?sessionId=${encodeURIComponent(
          data.sessionId,
        )}`,
        { headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0" } },
      );

      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json?.sorts)) {
          for (const sort of json.sorts) {
            if (sort.sortId === "Genres" && Array.isArray(sort.queries)) {
              for (const q of sort.queries) {
                if (q.query) trySearching.push(q.query);
              }
            }
          }
        }
      }
    } catch {
      // Fallback tags if rate-limited
    }

    // El buscador debe mostrar el mismo conjunto que "Continuar", con los
    // metadatos actuales de Roblox, en vez de recomendaciones no relacionadas.
    const continueGames = await loadContinueGames();
    for (const game of continueGames) {
      if (!game.name || !game.imageUrl) continue;
      recentlyVisited.push({
        universeId: game.universeId,
        name: game.name,
        playerCount: game.playerCount,
        rating: game.rating,
        imageUrl: game.imageUrl,
      });
    }

    return {
      recentlyVisited:
        recentlyVisited.length > 0
          ? recentlyVisited
          : [
              {
                universeId: 7709344486,
                name: "[🐝] Roba un Brainrot",
                playerCount: 221500,
                rating: 85,
                imageUrl:
                  "https://tr.rbxcdn.com/180DAY-b6d19693e04ab70e438d33dde653c1de/150/150/Image/Png/noFilter",
              },
              {
                universeId: 10563114921,
                name: "Robar un huevo",
                playerCount: 587200,
                rating: 93,
                imageUrl:
                  "https://tr.rbxcdn.com/180DAY-8e03d7c5af27fc74aa1642899d5c65bf/150/150/Image/Png/noFilter",
              },
              {
                universeId: 10209534490,
                name: "[🔥UPD] Granja de Pollos 🐣 ",
                playerCount: 17100,
                rating: 99,
                imageUrl:
                  "https://tr.rbxcdn.com/180DAY-7a53449923bfc40ff22545c048d67a9d/150/150/Image/Png/noFilter",
              },
              {
                universeId: 10144280947,
                name: "[ARREGLADO] 🐒 +1 Escape de mono de velocidad ",
                playerCount: 131600,
                rating: 98,
                imageUrl:
                  "https://tr.rbxcdn.com/180DAY-4dbfc3df4923f2c560014deed2a0cbbb/150/150/Image/Png/noFilter",
              },
            ],
      trySearching:
        trySearching.length > 0
          ? trySearching
          : ["Tycoon", "Escape", "Survival", "Story", "Escape Room", "Open World", "Tower Defense"],
    };
  });

export type SearchLiveResult = {
  query: string;
  games: Array<{
    universeId: number;
    name: string;
    playerCount: number;
    rating: number;
    imageUrl: string;
  }>;
  users: Array<{
    id: number;
    name: string;
    displayName: string;
  }>;
  categories: Array<{
    category: string;
    queryText: string;
    iconType: "play" | "person" | "bag" | "community" | "store";
  }>;
};

export const executeLiveSearchFn = createServerFn({ method: "GET" })
  .validator((data: { query: string }) => ({
    query: String(data?.query ?? "")
      .trim()
      .slice(0, 100),
  }))
  .handler(async ({ data }): Promise<SearchLiveResult> => {
    const cleanQuery = data.query.trim();

    if (!cleanQuery) {
      return {
        query: "",
        games: [],
        users: [],
        categories: [],
      };
    }

    const categories: SearchLiveResult["categories"] = [
      { iconType: "play", queryText: cleanQuery, category: "Experiencias" },
      { iconType: "person", queryText: cleanQuery, category: "Personas" },
      { iconType: "bag", queryText: cleanQuery, category: "Mercado" },
      { iconType: "community", queryText: cleanQuery, category: "Grupos" },
    ];

    // 1. Fetch live Users API from Roblox
    const users: SearchLiveResult["users"] = [];
    try {
      const usersRes = await fetch(
        `https://users.roblox.com/v1/users/search?keyword=${encodeURIComponent(
          cleanQuery,
        )}&limit=10`,
        { headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0" } },
      );
      if (usersRes.ok) {
        const ujson = await usersRes.json();
        for (const u of ujson.data ?? []) {
          users.push({
            id: u.id,
            name: u.name,
            displayName: u.displayName || u.name,
          });
        }
      }
    } catch {
      // User search fallback
    }

    // 2. Fetch live Games Recommendations Pool from Roblox API
    const matchedGamesMap: Record<
      number,
      { universeId: number; name: string; playerCount: number; rating: number; imageUrl: string }
    > = {};

    try {
      const recRes = await fetch(
        "https://games.roblox.com/v1/games/recommendations/game/7709344486?maxRows=50",
        { headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0" } },
      );
      if (recRes.ok) {
        const recData = await recRes.json();
        const lower = cleanQuery.toLowerCase();
        const allGames = recData.games ?? [];

        // Find matches in name
        const matches = allGames.filter((g: { name: string }) =>
          g.name.toLowerCase().includes(lower),
        );

        // If direct keyword match, use matches; if generic (e.g. roblox), use top recommended
        const targetList = matches.length > 0 ? matches : allGames.slice(0, 6);
        const uids = targetList.map((g: { universeId: number }) => g.universeId).slice(0, 6);

        if (uids.length > 0) {
          const uidsStr = uids.join(",");
          const [votesRes, thumbsRes] = await Promise.all([
            fetch(`https://games.roblox.com/v1/games/votes?universeIds=${uidsStr}`).catch(
              () => null,
            ),
            fetch(
              `https://thumbnails.roblox.com/v1/games/icons?universeIds=${uidsStr}&size=150x150&format=Png&isCircular=false`,
            ).catch(() => null),
          ]);

          const voteMap: Record<number, number> = {};
          if (votesRes?.ok) {
            const vjson = await votesRes.json();
            for (const v of vjson.data ?? []) {
              const up = v.upVotes ?? 0;
              const down = v.downVotes ?? 0;
              const tot = up + down;
              voteMap[v.id] = tot > 0 ? Math.round((up / tot) * 100) : 85;
            }
          }

          const thumbMap: Record<number, string> = {};
          if (thumbsRes?.ok) {
            const tjson = await thumbsRes.json();
            for (const t of tjson.data ?? []) {
              if (t.imageUrl) thumbMap[t.targetId] = t.imageUrl;
            }
          }

          for (const g of targetList.slice(0, 6)) {
            matchedGamesMap[g.universeId] = {
              universeId: g.universeId,
              name: g.name,
              playerCount: g.playerCount ?? 0,
              rating: voteMap[g.universeId] ?? 90,
              imageUrl:
                thumbMap[g.universeId] ??
                "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=256&h=256&fit=crop",
            };
          }
        }
      }
    } catch {
      // Games search fallback
    }

    const games = Object.values(matchedGamesMap);

    return {
      query: cleanQuery,
      games,
      users,
      categories,
    };
  });
