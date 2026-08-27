import { useEffect, useState } from "react";
import { ChevronRight, MoreHorizontal } from "lucide-react";
import { fetchContinueGamesFn, type ContinueGameResult } from "@/lib/roblox.functions";

type Game = {
  universeId?: number;
  title: string;
  rating: number;
  image: string;
  players?: string;
  sponsored?: boolean;
};

const asset = (id: string) => `/cde-home/${id}.webp`;

function RecommendedVoteIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 32 16 16"
      className="size-4 shrink-0"
      aria-hidden="true"
    >
      <path
        fill="#000"
        fillOpacity=".5"
        fillRule="evenodd"
        d="m13.203 38.812-1.988.008a1.29 1.29 0 0 0-1.115.975L8.568 46.14a1.305 1.305 0 0 0 1.185 1.609l1.932-.003c.853 0 1.588-.603 1.756-1.44l1.084-5.406a1.79 1.79 0 0 0-1.322-2.088m-5.897 7.094 1.532-6.345c.065-.271.179-.52.327-.743l-1.098-.005.818-4.444A2 2 0 0 0 6.918 32a.775.775 0 0 0-.752.589l-1.225 5.093c-.179.704-.516 1.151-1.152 1.151A1.79 1.79 0 0 0 2 40.623v5.343c0 .989.801 1.79 1.789 1.79l3.87-.006a2.28 2.28 0 0 1-.353-1.844"
      />
    </svg>
  );
}

function PlayingCountIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 48 16 16"
      className="inline-block size-4 shrink-0"
      aria-hidden="true"
    >
      <path
        fill="#000"
        fillOpacity=".5"
        fillRule="evenodd"
        d="M14.85 62c0-2-1.71-3.84-3.16-5a5.9 5.9 0 0 0-1.74-1 3.05 3.05 0 0 0 2.18-2.92v-2a3 3 0 0 0-3.05-3H7a3.05 3.05 0 0 0-3 3.03v2a3 3 0 0 0 2.2 2.92 6.4 6.4 0 0 0-1.71.97C3 58.13 1.28 60 1.27 62v.14c0 .48 3.41 1.81 6.79 1.81s6.79-1.33 6.79-1.81zm-7 .42a.64.64 0 0 1-1-.51v-3.63a.64.64 0 0 1 1-.51L11 60.1z"
      />
    </svg>
  );
}

function SeeAllArrowIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="34 510 15 18"
      className="absolute right-0 top-0 size-4"
      fill="currentColor"
      aria-hidden="true"
    >
      <g id="next-on">
        <g id="XMLID_201_">
          <path
            id="XMLID_202_"
            d="M40 527c-.3 0-.5-.1-.7-.3-.4-.4-.4-1 0-1.4l7.3-7.3-7.3-7.3c-.4-.4-.4-1 0-1.4s1-.4 1.4 0l8 8c.4.4.4 1 0 1.4l-8 8c-.2.2-.4.3-.7.3"
          />
        </g>
        <g id="XMLID_199_">
          <path id="XMLID_200_" d="M47 519H35c-.6 0-1-.4-1-1s.4-1 1-1h12c.6 0 1 .4 1 1s-.4 1-1 1" />
        </g>
      </g>
    </svg>
  );
}

function FriendPresenceIcon({ presence }: { presence: "game" | "online" }) {
  if (presence === "game") {
    return (
      <svg
        viewBox="0 0 36 36"
        className="absolute -right-1 -bottom-1 size-8"
        aria-label="En un juego"
        role="img"
      >
        <g transform="translate(0 .313)">
          <circle cx="18" cy="18" r="16" fill="#02b757" />
          <path
            fill="none"
            stroke="#fff"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit="10"
            strokeWidth="2"
            d="M16 23h4l5 2h4V14l-4.8-3H12l-5 3v11h4zM11 18h4M13 16v4"
          />
          <path
            fill="#fff"
            d="M22 15c-.8 0-1.5.7-1.5 1.5S21.2 18 22 18s1.5-.7 1.5-1.5S22.8 15 22 15M25 18c-.8 0-1.5.7-1.5 1.5S24.2 21 25 21s1.5-.7 1.5-1.5S25.8 18 25 18"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 72 36 36"
      className="absolute -right-1 -bottom-1 size-8"
      aria-label="En línea"
      role="img"
    >
      <g transform="translate(0 .313)">
        <circle cx="18" cy="90" r="16" fill="#00a2ff" />
        <g
          fill="none"
          stroke="#fff"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeMiterlimit="10"
          strokeWidth="2"
        >
          <circle cx="18" cy="84" r="5" />
          <path d="M18 92s5 0 6 1 2 6 2 6-3.1 2-8 2-8-2-8-2 1-5 2-6 6-1 6-1" />
        </g>
      </g>
    </svg>
  );
}

function FriendChatIcon({ active }: { active: boolean }) {
  return active ? (
    <svg viewBox="30 1851 25 23" className="size-7 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M54 1852v14c0 .6-.4 1-1 1h-8.4l-4.8 5.6c-.2.2-.5.4-.8.4-.1 0-.2 0-.3-.1-.4-.1-.7-.5-.7-.9v-5h-7c-.6 0-1-.4-1-1v-14c0-.6.4-1 1-1h22c.6 0 1 .4 1 1m-16 7c0-1.1-.9-2-2-2s-2 .9-2 2 .9 2 2 2 2-.9 2-2m6 0c0-1.1-.9-2-2-2s-2 .9-2 2 .9 2 2 2 2-.9 2-2m6 0c0-1.1-.9-2-2-2s-2 .9-2 2 .9 2 2 2 2-.9 2-2" />
    </svg>
  ) : (
    <svg
      viewBox="0 1851 28 23"
      className="size-7 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 1873c-.1 0-.2 0-.3-.1-.4-.1-.7-.5-.7-.9v-5H3c-.6 0-1-.4-1-1v-14c0-.6.4-1 1-1h22c.6 0 1 .4 1 1v14c0 .6-.4 1-1 1h-8.4l-4.8 5.6c-.2.3-.5.4-.8.4" />
      <circle cx="8" cy="1859" r="1" fill="currentColor" />
      <circle cx="14" cy="1859" r="1" fill="currentColor" />
      <circle cx="20" cy="1859" r="1" fill="currentColor" />
    </svg>
  );
}

function FriendProfileIcon({ active }: { active: boolean }) {
  return active ? (
    <svg viewBox="30 1878 25 24" className="size-6 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="m53.7 1900.3-3.8-3.8c.7-1 1.1-2.2 1.1-3.5 0-3.3-2.7-6-6-6s-6 2.7-6 6 2.7 6 6 6c1.3 0 2.5-.4 3.5-1.1l3.8 3.8c.2.2.5.3.7.3s.5-.1.7-.3c.4-.4.4-1 0-1.4M45 1897c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4" />
      <path d="M41.2 1900c-.2-.1-.5-.2-.7-.4-2.2-1.5-3.6-4-3.6-6.7 0-.3 0-.7.1-1h-2c-.6 0-1-.4-1-1s.4-1 1-1h2.6c.3-.7.7-1.4 1.2-2H35c-.6 0-1-.4-1-1s.4-1 1-1h6.1c1.6-.9 3.6-1.3 5.7-.8.5.1 1.1-.2 1.2-.8v-5.5c0-.6-.4-1-1-1H31c-.6 0-1 .4-1 1v22c0 .6.4 1 1 1h10.3c.2-.1.4-.2.6-.5.1-.1.1-.3.1-.5v-.1c0-.2-.3-.5-.8-.7m-6.2-18h8c.6 0 1 .4 1 1s-.4 1-1 1h-8c-.6 0-1-.4-1-1s.4-1 1-1" />
    </svg>
  ) : (
    <svg
      width="24"
      height="24"
      viewBox="0 1880 28 24"
      className="size-6 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <g id="viewdetails" fill="#767985">
        <path d="M14 1902H3c-.6 0-1-.4-1-1v-22c0-.6.4-1 1-1h16c.6 0 1 .4 1 1v5c0 .6-.4 1-1 1s-1-.4-1-1v-4H4v20h10c.6 0 1 .4 1 1s-.4 1-1 1" />
        <path d="M17 1899c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6m0-10c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4" />
        <path d="M25 1902c-.3 0-.5-.1-.7-.3l-4-4c-.4-.4-.4-1 0-1.4s1-.4 1.4 0l4 4c.4.4.4 1 0 1.4-.2.2-.4.3-.7.3M15 1884H7c-.6 0-1-.4-1-1s.4-1 1-1h8c.6 0 1 .4 1 1s-.4 1-1 1M10 1888H7c-.6 0-1-.4-1-1s.4-1 1-1h3c.6 0 1 .4 1 1s-.4 1-1 1M8 1892H7c-.6 0-1-.4-1-1s.4-1 1-1h1c.6 0 1 .4 1 1s-.4 1-1 1" />
      </g>
    </svg>
  );
}

type Friend = {
  name: string;
  avatarUrl?: string;
  experience?: string;
  presence?: "game" | "online";
};

const friends: Friend[] = [
  {
    name: "Yaremixita",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-FF35A81CB5506679459D38BE31F52320-Png/150/150/AvatarHeadshot/Webp/noFilter",
    experience: "Brookhaven 🏡 R...",
    presence: "game",
  },
  {
    name: "eltorpedo2203",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-AD1102DEFFCADED2BF1507344B3D4BE3-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
  {
    name: "Chiarita",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-03A7F94334AD10C453EDD6D277E23692-Png/150/150/AvatarHeadshot/Webp/noFilter",
    presence: "online",
  },
  {
    name: "morenaaa123455",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-B20502E4FB6C3D9CE81F60AC039AAFD6-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
  { name: "gurila" },
  {
    name: "ll90ll",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-BAABD42C23E481D6EC669CF6331386C4-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
  {
    name: "chini",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-965A454AF94FD7F8EC4CDB8C04F6192E-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
  {
    name: "scarley437",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-776EBC028147C0854DC84CE24CDB3A27-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
  {
    name: "IVANZZZZZ129",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-F8444CB70957C84B86971C3BD9AC5475-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
  {
    name: "quirino4486",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-054C75BB091F7C477849FD7BBDA3272F-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
  {
    name: "lucas184987",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-9F1A4C05C7E4D081EDE77F9EC67BAB16-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
  {
    name: "Bique105",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-1E41553AEDDB39824C40A5EBBF7F17D5-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
  {
    name: "pepa_lamaspotaxie8",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-007C02449116299A561EFD8D166827CD-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
  {
    name: "Aitana222",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-62D8D41D055501A5A94D85250D990D73-Png/150/150/AvatarHeadshot/Webp/noFilter",
  },
];

const recommended: Game[] = [
  { title: "⚔️ Blox Fruits", rating: 92, image: "0cd24e23a66679bebe0317c2" },
  { title: "[UPD📚] Granja de cartas de anime", rating: 97, image: "7b04d7774f12489543d303aa" },
  { title: "Capybaras VS Plantas", rating: 97, image: "b9266447267e7cd459cc2205" },
  { title: "Creador de Avatar de Catálogo", rating: 93, image: "55e8a8f001a048602dbf03eb" },
  {
    title: "[👿] +1 Escape de teclado de velocidad",
    rating: 97,
    image: "25c2f789e272de262fdade0b",
  },
  {
    title: "Recolector de monstruos de anime",
    rating: 89,
    image: "fcdf5ec5e85744e85c9c5feb",
    sponsored: true,
  },
  { title: "Productores codiciosos 🌱", rating: 97, image: "5a33fd27776eeb192ed25eb1" },
  { title: "Cae por Brainrots! 🪂", rating: 98, image: "0bd9508080d940519b9406f2" },
  {
    title: "[Verano⛱️] Colección de cartas de anime",
    rating: 98,
    image: "54c1cba74255ec6f5f6253a9",
  },
  { title: "Mi zoológico multimillonario", rating: 97, image: "b77fe8ef70f56d1931b518ab" },
  { title: "Rodar un gnomo", rating: 92, image: "543c8a9a532f8346fe80f78d" },
  {
    title: "Merge & Throw Lucky Blocks!",
    rating: 88,
    image: "e2d0f46fc340c320de5db513",
    sponsored: true,
  },
];

const continuePlaying: Game[] = [
  {
    universeId: 7709344486,
    title: "[🐝] Roba un Brainrot",
    rating: 85,
    players: "221.5K",
    image: "33d35ae2ddad37895c62dc26",
  },
  {
    universeId: 10563114921,
    title: "Robar un huevo",
    rating: 93,
    players: "587.2K",
    image: "669e9b91bc5b6bf750eb0ca5",
  },
  {
    universeId: 10209534490,
    title: "[🔥UPD] Granja de Pollos 🐣",
    rating: 99,
    players: "17.1K",
    image: "c7e3e7beee663ebdb4c2d657",
  },
  {
    universeId: 10144280947,
    title: "[ARREGLADO] 🐒 +1 Escape de mono",
    rating: 98,
    players: "131.6K",
    image: "a3e8276080383a5cd4b41fb7",
  },
];

const formatCompactCount = (count: number) =>
  new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(count);

function GameCard({
  game,
  variant,
  liveGame,
}: {
  game: Game;
  variant: "recommended" | "continue";
  liveGame?: ContinueGameResult;
}) {
  const isRecommended = variant === "recommended";
  const imageSource = liveGame?.imageUrl ?? asset(game.image);
  const rating = liveGame?.rating || game.rating;
  const players = liveGame ? formatCompactCount(liveGame.playerCount) : game.players;
  return (
    <button
      type="button"
      className={`group shrink-0 text-left transition-colors duration-150 ${
        isRecommended
          ? "w-full rounded-xl p-2 hover:bg-[#000000]/[0.04]"
          : "flex h-[240px] w-[150px] flex-col overflow-hidden"
      }`}
      aria-label={`Abrir ${game.title}`}
    >
      <div
        className={`relative overflow-hidden rounded-lg shadow-sm ${isRecommended ? "aspect-[16/9] w-full bg-[rgba(27,37,75,0.12)]" : "size-[150px] bg-[rgba(27,37,75,0.12)]"}`}
      >
        <img
          src={imageSource}
          alt=""
          className="h-full w-full object-cover transition duration-200 group-hover:scale-[1.03]"
        />
        {isRecommended && (
          <div className="absolute right-2 top-2 z-10 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
            <span className="flex size-[30px] items-center justify-center rounded-full bg-white text-[#202227] shadow-[0_2px_6px_rgba(0,0,0,0.2)] transition-transform hover:scale-105">
              <MoreHorizontal className="size-5" />
            </span>
          </div>
        )}
      </div>
      <p
        className={`font-['Builder_Sans',sans-serif] font-bold text-[#202227] ${isRecommended ? "mt-2 truncate pr-2 text-[16px] leading-[22px]" : "mt-[6px] mb-1 line-clamp-2 text-[16px] leading-[22.4px]"}`}
      >
        {game.title}
      </p>
      {isRecommended ? (
        <p className="mt-1 flex h-5 items-center gap-1 text-[12px] font-medium leading-[18px] text-[#494d5a]">
          {game.sponsored ? "Anuncio • " : ""}
          <RecommendedVoteIcon /> Valoración {rating}%
        </p>
      ) : (
        <p className="mt-auto flex h-[22.4px] items-center text-[12px] font-medium leading-[18px] text-[#494d5a]">
          <RecommendedVoteIcon />
          <span className="pl-[3px] pr-3">{rating}%</span>
          <PlayingCountIcon />
          <span className="pl-[3px]">{players}</span>
        </p>
      )}
    </button>
  );
}

export function InicioDiscover({ onShowAllFriends }: { onShowAllFriends: () => void }) {
  const [liveContinueGames, setLiveContinueGames] = useState<Record<number, ContinueGameResult>>(
    {},
  );
  const [hoveredFriend, setHoveredFriend] = useState<Friend | null>(null);
  const [friendMenuPosition, setFriendMenuPosition] = useState({ left: 0, top: 0 });
  const [hoveredFriendAction, setHoveredFriendAction] = useState<"chat" | "profile" | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetchContinueGamesFn({ data: {} })
      .then((games) => {
        if (!isMounted || games.length === 0) return;
        setLiveContinueGames(Object.fromEntries(games.map((game) => [game.universeId, game])));
      })
      .catch(() => {
        // Se conserva la información visible de respaldo cuando Roblox no responde.
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="mx-auto w-full max-w-[1736px] px-5 py-8 sm:px-8">
      <h1 id="inicio-heading" className="mb-6 flex h-[30px] items-center">
        <img
          id="inicio-title-image"
          src="/images/inicio.svg"
          alt="Inicio"
          width={85}
          height={30}
          className="h-[30px] w-[85px] object-contain object-left select-none"
          draggable={false}
        />
      </h1>

      <section className="mb-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-['Builder_Sans',sans-serif] text-[20px] font-bold leading-7 text-[#202227]">
            Amigos <span className="text-[#202227]">(14)</span>
          </h2>
          <button
            type="button"
            onClick={onShowAllFriends}
            className="relative flex size-auto h-4 w-[83.4px] items-center whitespace-nowrap pr-5 font-['Builder_Sans',sans-serif] text-[16px] font-medium leading-4 text-[#393b3d] hover:underline"
          >
            Ver todo <SeeAllArrowIcon />
          </button>
        </div>
        <div
          className="flex justify-between gap-0 overflow-hidden pl-5"
          onMouseLeave={() => {
            setHoveredFriend(null);
            setHoveredFriendAction(null);
          }}
        >
          <button type="button" className="w-[96px] shrink-0 text-center">
            <span className="mx-auto grid size-[90px] place-items-center rounded-full bg-[#f0f1f2] text-[#1f1f1f] transition hover:bg-[#e9ebef]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 32 32"
                width="50"
                height="50"
                aria-hidden="true"
              >
                <path
                  d="M14.5 26V17.5H6C5.17157 17.5 4.5 16.8284 4.5 16C4.5 15.1716 5.17157 14.5 6 14.5H14.5V6C14.5 5.17157 15.1716 4.5 16 4.5C16.8284 4.5 17.5 5.17157 17.5 6V14.5H26L26.1533 14.5078C26.9097 14.5846 27.5 15.2233 27.5 16C27.5 16.7767 26.9097 17.4154 26.1533 17.4922L26 17.5H17.5V26C17.5 26.8284 16.8284 27.5 16 27.5C15.1716 27.5 14.5 26.8284 14.5 26Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className="mt-2 block whitespace-nowrap text-center font-['Builder_Sans',sans-serif] text-[12.8px] font-normal leading-4 text-[#202227]">
              Añadir amigos
            </span>
          </button>
          {friends.map((friend) => (
            <button
              type="button"
              key={friend.name}
              className="w-[96px] shrink-0 text-center"
              aria-label={`Abrir perfil de ${friend.name}`}
              onMouseEnter={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                setHoveredFriend(friend);
                setHoveredFriendAction(null);
                setFriendMenuPosition({ left: bounds.left + bounds.width / 2, top: bounds.bottom });
              }}
            >
              <span className="relative mx-auto block size-[90px]">
                {friend.avatarUrl ? (
                  <img
                    src={friend.avatarUrl}
                    alt=""
                    className="size-[90px] rounded-full bg-[#e9ebef] object-cover"
                  />
                ) : (
                  <span
                    className="grid size-[90px] place-items-center rounded-full bg-white"
                    aria-label="Avatar no disponible"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="90"
                      height="90"
                      viewBox="0 0 90 90"
                      className="size-full"
                      aria-hidden="true"
                    >
                      <path d="M0 0h90v90H0z" fill="#fff" />
                      <g opacity=".1">
                        <circle
                          cx="45"
                          cy="48.8"
                          r="10"
                          fill="none"
                          stroke="#000"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeMiterlimit="10"
                        />
                        <path
                          d="m38 41.7 14 14.1M32.5 23.5h-4v4M28.5 62.5v4h4M28.5 31.8v6M28.5 42v6M28.5 52.2v6M57.5 66.5h4v-4M61.5 58.2v-6M61.5 48v-6M61.5 37.8v-4M36.8 66.5h6M47.2 66.5h6M36.8 23.5h6M47.2 23.5h4M51.4 23.6l3.5 3.5M57.9 30.1l3.5 3.5M51.2 23.8v3M58.5 33.8h3M51.2 30.2v3.6h3.6"
                          fill="none"
                          stroke="#000"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeMiterlimit="10"
                        />
                      </g>
                    </svg>
                  </span>
                )}
                {friend.presence && <FriendPresenceIcon presence={friend.presence} />}
              </span>
              <span className="mt-2 block truncate text-center font-['Builder_Sans',sans-serif] text-[12.8px] font-normal leading-4 text-[#202227]">
                {friend.name}
              </span>
              {friend.experience && (
                <span className="mt-1 block truncate text-center font-['Builder_Sans',sans-serif] text-[12px] leading-3 text-[#6a6f81]">
                  {friend.experience}
                </span>
              )}
            </button>
          ))}
          {hoveredFriend && (
            <div
              className="fixed z-50 h-[98px] w-[240px] -translate-x-1/2 overflow-hidden rounded-b-lg bg-[#f7f7f8] shadow-[0_2px_4px_rgba(0,0,0,0.2)]"
              style={{ left: friendMenuPosition.left, top: friendMenuPosition.top }}
              onMouseEnter={() => setHoveredFriendAction(null)}
            >
              <button
                type="button"
                className="flex h-[49px] w-full items-center gap-2 border-b border-[#dfe0e3] px-3 text-left font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-normal leading-normal text-[#6a6f81]"
                onMouseEnter={() => setHoveredFriendAction("chat")}
              >
                <span
                  className={hoveredFriendAction === "chat" ? "text-[#393b3d]" : "text-[#767985]"}
                >
                  <FriendChatIcon active={hoveredFriendAction === "chat"} />
                </span>
                <span className="min-w-0 flex-1 truncate">Chatea con {hoveredFriend.name}</span>
              </button>
              <button
                type="button"
                className="flex h-[49px] w-full items-center gap-2 px-3 text-left font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-normal leading-normal text-[#6a6f81]"
                onMouseEnter={() => setHoveredFriendAction("profile")}
              >
                <span
                  className={
                    hoveredFriendAction === "profile" ? "text-[#393b3d]" : "text-[#767985]"
                  }
                >
                  <FriendProfileIcon active={hoveredFriendAction === "profile"} />
                </span>
                Ver perfil
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 font-['Builder_Sans',sans-serif] text-[20px] font-bold leading-6 text-[#202227]">
          Recomendadas para ti
        </h2>
        <div className="grid grid-cols-6 gap-x-4 gap-y-6">
          {recommended.map((game) => (
            <GameCard key={game.title} game={game} variant="recommended" />
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 flex items-center gap-1 font-['Builder_Sans',sans-serif] text-[20px] font-bold leading-6 tracking-[-0.01em] text-[#202227]">
          Continuar <ChevronRight className="size-4" />
        </h2>
        <div className="flex gap-x-[14px] overflow-x-auto pr-[14px]">
          {continuePlaying.map((game) => (
            <GameCard
              key={game.title}
              game={game}
              variant="continue"
              liveGame={game.universeId ? liveContinueGames[game.universeId] : undefined}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
