import { fetchSearchLandingFn, executeLiveSearchFn } from "./roblox.functions";

export interface SearchGameResult {
  universeId: number;
  rootPlaceId?: number;
  name: string;
  playerCount: number;
  rating: number;
  imageUrl: string;
}

export interface SearchLandingData {
  recentlyVisited: SearchGameResult[];
  trySearching: string[];
}

export interface SearchResponse {
  query: string;
  games: SearchGameResult[];
  users?: Array<{ id: number; name: string; displayName: string }>;
  categories: Array<{
    category: string;
    queryText: string;
    iconType: "play" | "person" | "bag" | "community" | "store";
  }>;
}

let searchAbortController: AbortController | null = null;

/**
 * Fetch Search Landing / Recommendations Data directly from Roblox API
 */
export async function fetchSearchLanding(
  sessionId = "e9649103-4673-4377-9ddd-3a626ed206d6",
): Promise<SearchLandingData> {
  try {
    const res = await fetchSearchLandingFn({ data: { sessionId } });
    if (res && res.recentlyVisited) {
      return {
        recentlyVisited: res.recentlyVisited,
        trySearching: res.trySearching,
      };
    }
  } catch {
    // Fallback if server call fails
  }

  return {
    recentlyVisited: [
      {
        universeId: 7709344486,
        rootPlaceId: 109983668079237,
        name: "[🐝] Roba un Brainrot",
        playerCount: 221500,
        rating: 85,
        imageUrl:
          "https://tr.rbxcdn.com/180DAY-b6d19693e04ab70e438d33dde653c1de/150/150/Image/Png/noFilter",
      },
      {
        universeId: 10563114921,
        rootPlaceId: 107778070777162,
        name: "Robar un huevo",
        playerCount: 587200,
        rating: 93,
        imageUrl:
          "https://tr.rbxcdn.com/180DAY-8e03d7c5af27fc74aa1642899d5c65bf/150/150/Image/Png/noFilter",
      },
      {
        universeId: 10209534490,
        rootPlaceId: 137233438285284,
        name: "[🔥UPD] Granja de Pollos 🐣 ",
        playerCount: 17100,
        rating: 99,
        imageUrl:
          "https://tr.rbxcdn.com/180DAY-7a53449923bfc40ff22545c048d67a9d/150/150/Image/Png/noFilter",
      },
      {
        universeId: 10144280947,
        rootPlaceId: 114697347887839,
        name: "[ARREGLADO] 🐒 +1 Escape de mono de velocidad ",
        playerCount: 131600,
        rating: 98,
        imageUrl:
          "https://tr.rbxcdn.com/180DAY-4dbfc3df4923f2c560014deed2a0cbbb/150/150/Image/Png/noFilter",
      },
    ],
    trySearching: [
      "Tycoon",
      "Escape",
      "Survival",
      "Story",
      "Escape Room",
      "Open World",
      "Tower Defense",
    ],
  };
}

/**
 * Execute dynamic live search query directly from Roblox API
 */
export async function executeSearchQuery(
  query: string,
  _signal?: AbortSignal,
): Promise<SearchResponse> {
  const cleanQuery = query.trim();

  if (!cleanQuery) {
    return {
      query: "",
      games: [],
      categories: [],
    };
  }

  try {
    const res = await executeLiveSearchFn({ data: { query: cleanQuery } });
    if (res) {
      return {
        query: res.query,
        games: res.games ?? [],
        users: res.users ?? [],
        categories: res.categories ?? [],
      };
    }
  } catch {
    // Graceful error fallback
  }

  return {
    query: cleanQuery,
    games: [],
    categories: [
      { iconType: "play", queryText: cleanQuery, category: "Experiencias" },
      { iconType: "person", queryText: cleanQuery, category: "Personas" },
      { iconType: "bag", queryText: cleanQuery, category: "Mercado" },
      { iconType: "community", queryText: cleanQuery, category: "Grupos" },
    ],
  };
}

/**
 * Debounced search handler with AbortController
 */
export function debouncedSearch(
  query: string,
  callback: (res: SearchResponse) => void,
  delayMs = 250,
) {
  if (searchAbortController) {
    searchAbortController.abort();
  }

  searchAbortController = new AbortController();
  const signal = searchAbortController.signal;

  const timer = setTimeout(async () => {
    if (signal.aborted) return;
    const res = await executeSearchQuery(query, signal);
    if (!signal.aborted) {
      callback(res);
    }
  }, delayMs);

  return () => {
    clearTimeout(timer);
    if (searchAbortController) {
      searchAbortController.abort();
    }
  };
}
