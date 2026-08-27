import { createFileRoute } from "@tanstack/react-router";
import * as React from "react";
import { useState, useEffect, useRef, useCallback } from "react";
import {
  debouncedSearch,
  fetchSearchLanding,
  SearchGameResult,
  SearchLandingData,
  SearchResponse,
} from "@/lib/searchService";
import {
  Menu,
  ChevronDown,
  Bell,
  Settings,
  ShoppingBag,
  User,
  Users,
  X,
  PlayCircle,
  Store,
} from "lucide-react";
import {
  HouseIcon,
  PersonIcon,
  RobloxPlusIcon,
  SpeechBubbleIcon,
  TwoPeopleIcon,
  PersonStandingIcon,
  BackpackIcon,
  HandArrowsIcon,
  ThreePeopleIcon,
  PenNibIcon,
  StoreIcon,
  GiftCardIcon,
  VerifiedBadgeIcon,
  NavRobuxIcon,
  NotificationBellIcon,
  SettingsGearIcon,
} from "@/components/nav-icons";
import { MisTransacciones } from "@/components/mis-transacciones";
import { Footer } from "@/components/footer";
import { InicioDiscover } from "@/components/inicio-discover";
import { MisAmistades } from "@/components/mis-amistades";
import { ChatPanel } from "@/components/chat-panel";

const formatCompactCount = (n: number): string => {
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(n);
  if (abs < 1000) return `${sign}${abs}`;
  if (abs < 1000000) {
    const kStr = (abs / 1000).toFixed(1).replace(/\.0$/, "");
    return `${sign}${kStr}K`;
  }
  const mStr = (abs / 1000000).toFixed(1).replace(/\.0$/, "");
  return `${sign}${mStr}M`;
};

const formatRobux = (n: number | null): string => {
  if (n === null) return "";
  return formatCompactCount(n);
};

// Formato oficial estilo Roblox para el contador junto a "Enviar"

const formatRobuxCounter = (n: number | null): string => {
  if (n === null) return "";
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(n);
  if (abs < 1000000) {
    return sign + abs.toLocaleString("en-US");
  }
  const mStr = (abs / 1000000).toFixed(1).replace(/\.0$/, "");
  return `${sign}${mStr}M`;
};

const bonusBanner = "/bonus-banner.png";

const ROBLOX_LOGO_URL =
  "https://attractionsmagazine.com/wp-content/uploads/2025/04/Roblox-wordmark-logo-black_courtesy-of-Roblox-1200x222.png";
import { RobuxIcon } from "@/components/robux-icon";
import { SendCreditsModal, type MockUser } from "@/components/send-credits-modal";
import { CheckoutFlow, type Pack } from "@/components/checkout-flow";
import { getInitialNavState } from "@/lib/navServer";
import {
  addTransactionRecord,
  BASELINE_ROBUX_BALANCE,
  formatDateEs,
  formatTimeEs,
  SEED_MARKER_KEY_PREFIX,
  type TransactionRecord,
} from "@/lib/transactions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Robux Arcade — Demo de transferencias" },
      {
        name: "description",
        content:
          "Plataforma gaming: paquetes de Robux virtuales y flujo de transferencia entre usuarios en 4 pasos.",
      },
      { property: "og:title", content: "Robux Arcade — Demo de transferencias" },
      {
        property: "og:description",
        content: "Plataforma gaming con moneda virtual y flujo de envío de Robux.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: async () => {
    try {
      return await getInitialNavState();
    } catch (e) {
      console.warn("Could not fetch server nav state:", e);
      return {
        initialView: "home" as const,
        initialTransType: "Resumen",
        initialTransNumItems: "10 por página",
        initialTransDate: "El año pasado",
      };
    }
  },
  component: Index,
});

const TOP_NAV: string[] = ["Destacadas", "Mercado", "Crear", "Robux"];

const NAV_WIDTHS: Record<string, number> = {
  Destacadas: 195,
  Mercado: 175,
  Crear: 150,
  Robux: 155,
};

const AVATAR_URL =
  "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-00C07A804AC1EC843AFC8FE691DB0B7B-Png/150/150/AvatarHeadshot/Webp/noFilter";

const DEFAULT_ROBLOX_LOGO_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 28' fill='%23202227'%3E%3Cpath d='M0 0h22.4v22.4H0z' transform='rotate(-8 11.2 11.2)'/%3E%3Ctext x='30' y='22' font-family='Builder Sans, sans-serif' font-weight='900' font-size='22' fill='%23202227'%3EROBLOX%3C/text%3E%3C/svg%3E";

const DEFAULT_AVATAR_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23DFE0E3'/%3E%3Ccircle cx='50' cy='38' r='20' fill='%23202227'/%3E%3Cpath d='M20 85c0-16.5 13.5-30 30-30s30 13.5 30 30' fill='%23202227'/%3E%3C/svg%3E";

const DARK_COMMON_SMALL_SVG =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSI2NCIgcHJlc2VydmVBc3BlY3RSYXRpbz0ibm9uZSIgdmlld0JveD0iMCAwIDMyIDY0Ij48dGl0bGU+ZGFya19jb21tb25fc21hbGw8L3RpdGxlPjxnIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PHBhdGggZmlsbD0iIzM5M2IzZCIgZD0iTTEyLjcxMyA0LjI4N0E2LjAwMiA2LjAwMiAwIDAgMCAyLjM0MSA2SC4yNTJhOC4wMDMgOC4wMDMgMCAwIDEgMTMuODgzLTMuMTM1bDEuMDExLTEuMDExYS41LjUgMCAwIDEgLjg1NC4zNTNWNmgtMy43OTNhLjUuNSAwIDAgMS0uMzUzLS44NTR6bS05LjQyNiA3LjQyNkE2LjAwMiA2LjAwMiAwIDAgMCAxMy42NTkgMTBoMi4wODlhOC4wMDMgOC4wMDMgMCAwIDEtMTMuODgzIDMuMTM1TC44NTQgMTQuMTQ2QS41LjUgMCAwIDEgMCAxMy43OTNWMTBoMy43OTNhLjUuNSAwIDAgMSAuMzUzLjg1NHpNMTEuMzcyIDI0Ljg3OSA2LjQ5IDI5Ljc2YS44ODkuODg5IDAgMSAwIDEuMjU3IDEuMjU3bDYuMzk4LTYuMzk4YS44OS44OSAwIDAgMCAwLTEuMjU3bC02LjM5OC02LjM5OGEuODg5Ljg4OSAwIDAgMC0xLjI1NyAxLjI1N2w0Ljg3OSA0Ljg3OUguODg5YS44ODkuODg5IDAgMSAwIDAgMS43Nzh6Ii8+PHBhdGggZmlsbD0iIzAwMCIgZmlsbC1vcGFjaXR5PSIuNSIgZD0ibTE3LjA3OSAzOC44MTItMS45ODguMDA4YTEuMjkgMS4yOSAwIDAgMC0xLjExNS45NzVMOC41NjggNDYuMTRhMS4zMDUgMS4zMDUgMCAwIDAgMS4xODUgMS42MDlsMS45MzItLjAwM2MuODUzIDAgMS41ODgtLjYwMyAxLjc1Ni0xLjQ0bDEuMDg0LTUuNDA2YTEuNzkgMS43OSAwIDAgMC0xLjMyMi0yLjA4OG0tNS44OTcgNy4wOTQgMS41MzItNi4zNDVjLjA2NS0uMjcxLjE3OS0uNTIuMzI3LS43NDNsLTEuMDk4LS4wMDUuODE4LTQuNDQ0QTIgMiAwIDAgMCA2LjkxOCAzMmEuNzc1Ljc3NSAwIDAgMC0uNzUyLjU4OWwtMS4yMjUgNS4wOTNjLS4xNzkuNzA0LS41MTYgMS4xNTEtMS4xNTIgMS4xNTFBMS43OSAxLjc5IDAgMCAwIDIgNDAuNjIzdjUuMzQzYzAgLjk4OS44MDEgMS43OSAxLjc4OSAxLjc5bDMuODctLjAwNmEyLjI4IDIuMjggMCAwIDEtLjM1My0xLjg0NE0xNC44NSA2MmMwLTItMS43MS0zLjg0LTMuMTYtNWE1LjkgNS45IDAgMCAwLTEuNzQtMSAzLjA1IDMuMDUgMCAwIDAgMi4xOC0yLjkydi0yYTMgMyAwIDAgMC0zLjA1LTNIN2EzLjA1IDMuMDUgMCAwIDAtMyAzLjAzdjJhMyAzIDAgMCAwIDIuMiAyLjkyIDYuNCA2LjQgMCAwIDAtMS43MS45N0MzIDU4LjEzAxLjI4IDYwIDEuMjcgNjJ2LjE0YzAgLjQ4IDMuNDEgMS44MSA2Ljc5IDEuODFzNi43OS0xLjMzIDYuNzktMS44MXptLTcgLjQyYS42NC42NCAwIDAgMS0xLS41lhYTMuNjNhLjY0LjY0IDAgMCAxIDEtLjUxTDExIDYwLjF6Ii8+PC9nPjwvc3ZnPg==";

function IconVotesGray({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 32 16 16"
      className={`inline-block size-[16px] shrink-0 ${className}`}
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

function IconPlayingCountsGray({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 48 16 16"
      className={`inline-block size-[16px] shrink-0 ${className}`}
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

function TrySearchingCarousel({
  tags,
  onSelectTag,
}: {
  tags: string[];
  onSelectTag: (tag: string) => void;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(false);

  const checkScroll = React.useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  }, []);

  React.useEffect(() => {
    checkScroll();
    const el = containerRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll, tags]);

  const scrollBy = (offset: number) => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full">
      {/* Left scroll arrow */}
      {canScrollLeft && (
        <div className="absolute left-0 top-1/2 z-10 -translate-y-1/2">
          <button
            type="button"
            onClick={() => scrollBy(-180)}
            aria-label="Flecha anterior del carrusel"
            className="flex h-[35px] w-[30px] items-center justify-center bg-white/85 transition-colors hover:bg-white/95 active:bg-black/10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              width="28"
              height="28"
              role="img"
              aria-label="Flecha anterior del carrusel"
            >
              <path
                id="XMLID_190_"
                fill="rgb(32,34,39)"
                d="M46 443c-.3 0-.5-.1-.7-.3l-8-8c-.4-.4-.4-1 0-1.4l8-8c.4-.4 1-.4 1.4 0s.4 1 0 1.4l-7.3 7.3 7.3 7.3c.4.4.4 1 0 1.4-.2.2-.4.3-.7.3"
                transform="translate(-31.5, -419)"
              />
            </svg>
          </button>
        </div>
      )}

      {/* Scrollable tags container */}
      <div
        ref={containerRef}
        className="flex w-full items-center gap-2 overflow-x-auto whitespace-nowrap scroll-smooth py-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => onSelectTag(tag)}
            className="shrink-0 rounded-full bg-[rgba(27,37,75,0.12)] px-3.5 py-1.5 font-['Builder_Sans',sans-serif] text-[14px] font-semibold leading-[14px] text-[#202227] transition-colors hover:bg-[rgba(27,37,75,0.18)]"
          >
            <span>{tag}</span>
          </button>
        ))}
      </div>

      {/* Right scroll arrow */}
      {canScrollRight && (
        <div className="absolute right-0 top-1/2 z-10 -translate-y-1/2">
          <button
            type="button"
            onClick={() => scrollBy(180)}
            aria-label="Flecha siguiente del carrusel"
            className="flex h-[35px] w-[30px] items-center justify-center bg-white/85 transition-colors hover:bg-white/95 active:bg-black/10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              width="28"
              height="28"
              role="img"
              aria-label="Flecha siguiente del carrusel"
            >
              <path
                id="XMLID_188_"
                fill="rgb(32,34,39)"
                d="M39 415c-.3 0-.5-.1-.7-.3-.4-.4-.4-1 0-1.4l7.3-7.3-7.3-7.3c-.4-.4-.4-1 0-1.4s1-.4 1.4 0l8 8c.4.4.4 1 0 1.4l-8 8c-.2.2-.4.3-.7.3"
                transform="translate(-31.5, -391.5)"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

type NavItem =
  | { type: "profile"; label: string; username: string; avatar: string; verified?: boolean }
  | { type: "link"; icon: typeof HouseIcon; label: string; badge?: number };

const NAV: NavItem[] = [
  {
    type: "profile",
    label: "Perfil",
    username: "LauBenix",
    avatar: AVATAR_URL,
    verified: true,
  },
  { type: "link", icon: HouseIcon, label: "Inicio" },
  { type: "link", icon: PersonIcon, label: "Perfil" },
  { type: "link", icon: RobloxPlusIcon, label: "Roblox Plus" },
  { type: "link", icon: SpeechBubbleIcon, label: "Mensajes", badge: 1 },
  { type: "link", icon: TwoPeopleIcon, label: "Amigos" },
  { type: "link", icon: PersonStandingIcon, label: "Avatar" },
  { type: "link", icon: BackpackIcon, label: "Inventario" },
  { type: "link", icon: HandArrowsIcon, label: "Intercambiar" },
  { type: "link", icon: ThreePeopleIcon, label: "Comunidades" },
  { type: "link", icon: PenNibIcon, label: "Blog" },
  { type: "link", icon: StoreIcon, label: "Tienda oficial" },
  { type: "link", icon: GiftCardIcon, label: "Comprar tarjetas regalo" },
];

const PACKS = [
  { amount: 24000, old: 22500, bonus: 1500, price: "199,99" },
  { amount: 11000, old: 10000, bonus: 1000, price: "99,99" },
  { amount: 5250, old: 4500, bonus: 750, price: "49,99" },
  { amount: 3625, old: 3150, bonus: 475, price: "34,99" },
  { amount: 2000, old: 1700, bonus: 300, price: "19,99" },
  { amount: 1500, old: 1200, bonus: 300, price: "14,99" },
  { amount: 1000, old: 800, bonus: 200, price: "9,99" },
  { amount: 500, old: 400, bonus: 100, price: "4,99" },
];
const ROBUX_PACKS = PACKS;

const HEADING_STYLE: React.CSSProperties = {
  fontFamily: '"Builder Sans", sans-serif',
  fontSize: "28px",
  fontWeight: 700,
  lineHeight: "33.6px",
  letterSpacing: "-0.28px",
  wordSpacing: "0px",
  fontStretch: "100%",
  textRendering: "auto",
  WebkitFontSmoothing: "antialiased",
  fontKerning: "auto",
  color: "#272930",
  margin: "0px",
  padding: "0px",
  position: "static",
};

const ROW_HEIGHT = "60px";

function formatNumber(n: number) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: "¿Qué son los Robux?",
    a: "Robux es la moneda virtual que puedes comprar con tu moneda local o con los créditos de la tarjeta de regalo de Roblox. Permite a los usuarios personalizar su avatar y comprar habilidades y objetos especiales dentro de las experiencias.",
  },
  {
    q: "¿Dónde están mis Robux?",
    a: (
      <>
        Puedes encontrar tu saldo de Robux y el historial de transacciones en{" "}
        <strong>Mis transacciones</strong>.<br />
        <br />
        Para ver tu saldo de Robux en la aplicación móvil y de escritorio, inicia sesión en la
        cuenta donde se compraron o ganaron, toca el ícono de Robux en la parte superior derecha de
        la aplicación y consulta tu saldo en la parte superior.
        <br />
        <br />
        En el navegador web, inicia sesión en la cuenta donde se compraron o ganaron los Robux y tu
        saldo se muestra en la esquina superior derecha.
      </>
    ),
  },
  {
    q: "¿Los Robux caducan?",
    a: "Los Robux no caducan. Una vez comprados, permanecerán en la cuenta del usuario hasta que se gasten. Los usuarios pueden conservar y utilizar sus Robux en cualquier momento.",
  },
  {
    q: "¿Cómo canjear tu tarjeta de regalo?",
    a: (
      <>
        Las tarjetas de regalo de Roblox se pueden canjear en un navegador en{" "}
        <strong>roblox.com/redeem</strong>.
      </>
    ),
  },
];

const CURRENT_USERNAME = "LauBenix";
const BALANCE_STORAGE_KEY = `roblox_user_balance_${CURRENT_USERNAME}`;
const NAV_VIEW_STORAGE_KEY = `roblox_user_nav_view_${CURRENT_USERNAME}`;
const SEARCH_QUERY_STORAGE_KEY = `roblox_user_search_query_${CURRENT_USERNAME}`;
const MODAL_OPEN_STORAGE_KEY = `roblox_user_modal_open_${CURRENT_USERNAME}`;
const CHECKOUT_PACK_STORAGE_KEY = `roblox_user_checkout_pack_${CURRENT_USERNAME}`;

function Index() {
  const loaderData = Route.useLoaderData();

  const [activeView, setActiveView] = useState<"home" | "inicio" | "friends" | "transactions">(
    loaderData?.initialView || "home",
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const hash = window.location.hash;
        if (hash === "#transactions") {
          setActiveView("transactions");
        } else if (hash === "#friends") {
          setActiveView("friends");
        } else if (hash === "#inicio") {
          setActiveView("inicio");
        } else if (hash === "#home") {
          setActiveView("home");
        } else {
          const urlParams = new URLSearchParams(window.location.search);
          const viewParam = urlParams.get("view");
          if (
            viewParam === "transactions" ||
            viewParam === "friends" ||
            viewParam === "inicio" ||
            viewParam === "home"
          ) {
            setActiveView(viewParam);
          } else {
            const saved = localStorage.getItem(NAV_VIEW_STORAGE_KEY);
            if (
              saved === "transactions" ||
              saved === "friends" ||
              saved === "inicio" ||
              saved === "home"
            ) {
              setActiveView(saved);
            }
          }
        }
      } catch (e) {
        console.error("Error syncing navigation view on mount:", e);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(NAV_VIEW_STORAGE_KEY, activeView);
        document.cookie = `${NAV_VIEW_STORAGE_KEY}=${activeView}; path=/; max-age=31536000; SameSite=Lax`;
        const url = new URL(window.location.href);
        url.hash = activeView;
        window.history.replaceState(null, "", url.toString());
      } catch (e) {
        console.error("Error saving navigation view:", e);
      }
    }
  }, [activeView]);

  const [balance, setBalance] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(BALANCE_STORAGE_KEY);
        const seedMarker = localStorage.getItem(`${SEED_MARKER_KEY_PREFIX}${CURRENT_USERNAME}`);
        if (saved !== null) {
          const parsed = Number(saved);
          if (!isNaN(parsed)) {
            if (parsed === 135 && !seedMarker) {
              localStorage.setItem(BALANCE_STORAGE_KEY, BASELINE_ROBUX_BALANCE.toString());
              setBalance(BASELINE_ROBUX_BALANCE);
              return;
            }
            setBalance(parsed);
            return;
          }
        }
        localStorage.setItem(BALANCE_STORAGE_KEY, BASELINE_ROBUX_BALANCE.toString());
        setBalance(BASELINE_ROBUX_BALANCE);
      } catch (e) {
        console.error("Error loading balance from localStorage:", e);
      }
    }
  }, []);

  useEffect(() => {
    if (balance !== null && typeof window !== "undefined") {
      try {
        localStorage.setItem(BALANCE_STORAGE_KEY, balance.toString());
      } catch (e) {
        console.error("Error saving balance to localStorage:", e);
      }
    }
  }, [balance]);

  const handleCoinPurchaseComplete = useCallback((amount: number, pack?: Pack) => {
    setBalance((b) => (b !== null ? b + amount : amount));
    const now = new Date();
    const tx: TransactionRecord = {
      id: `TX-COIN-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      type: "Compras de moneda",
      date: formatDateEs(now),
      time: formatTimeEs(now),
      timestamp: now.getTime(),
      status: "CONFIRMADA",
      coinAmount: amount,
      pricePaid: pack ? `US$ ${pack.price}` : undefined,
      paymentMethod: "Roblox Checkout",
      currency: "USD",
      amount: amount,
      description: "Compra de moneda",
      isIncoming: true,
    };
    addTransactionRecord(CURRENT_USERNAME, tx);
  }, []);

  const handleRobuxSendComplete = useCallback((amount: number, recipient?: MockUser | null) => {
    setBalance((b) => (b !== null ? b - amount : -amount));
    const now = new Date();
    const recipientName = recipient?.displayName || recipient?.username || "Usuario";
    const tx: TransactionRecord = {
      id: `TX-ROBUX-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      type: "Transferencias de Robux",
      date: formatDateEs(now),
      time: formatTimeEs(now),
      timestamp: now.getTime(),
      status: "CONFIRMADA",
      recipientUsername: recipient?.username,
      recipientDisplayName: recipient?.displayName,
      recipientUserId: recipient?.userId || recipient?.id,
      recipientAvatarUrl: recipient?.avatarUrl || undefined,
      amount: amount,
      description: `Se enviaron Robux a ${recipientName}.`,
      isIncoming: false,
    };
    addTransactionRecord(CURRENT_USERNAME, tx);
  }, []);

  const [modalOpen, setModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get("modal") === "send") {
          setModalOpen(true);
        } else {
          const saved = localStorage.getItem(MODAL_OPEN_STORAGE_KEY);
          if (saved === "true") setModalOpen(true);
        }
      } catch (e) {
        console.error("Error loading modal open state:", e);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        if (modalOpen) {
          localStorage.setItem(MODAL_OPEN_STORAGE_KEY, "true");
        } else {
          localStorage.removeItem(MODAL_OPEN_STORAGE_KEY);
        }
      } catch (e) {
        console.error("Error saving modal open state:", e);
      }
    }
  }, [modalOpen]);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openFaqs, setOpenFaqs] = useState<number[]>([0]);

  const [checkoutPack, setCheckoutPack] = useState<Pack | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const packAmount = urlParams.get("pack");
        const savedAmount = packAmount || localStorage.getItem(CHECKOUT_PACK_STORAGE_KEY);
        if (savedAmount) {
          const parsed = Number(savedAmount);
          const found = ROBUX_PACKS.find((p) => p.amount === parsed);
          if (found) setCheckoutPack(found);
        }
      } catch (e) {
        console.error("Error loading checkout pack:", e);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        if (checkoutPack) {
          localStorage.setItem(CHECKOUT_PACK_STORAGE_KEY, checkoutPack.amount.toString());
        } else {
          localStorage.removeItem(CHECKOUT_PACK_STORAGE_KEY);
        }
      } catch (e) {
        console.error("Error saving checkout pack:", e);
      }
    }
  }, [checkoutPack]);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [robuxMenuOpen, setRobuxMenuOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const q = urlParams.get("q");
        if (q !== null) {
          setSearchQuery(q);
        } else {
          const saved = localStorage.getItem(SEARCH_QUERY_STORAGE_KEY);
          if (saved !== null) setSearchQuery(saved);
        }
      } catch (e) {
        console.error("Error loading search query:", e);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        if (searchQuery) {
          localStorage.setItem(SEARCH_QUERY_STORAGE_KEY, searchQuery);
        } else {
          localStorage.removeItem(SEARCH_QUERY_STORAGE_KEY);
        }
      } catch (e) {
        console.error("Error saving search query:", e);
      }
    }
  }, [searchQuery]);

  const [searchFocused, setSearchFocused] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get("q")) {
          setSearchFocused(true);
        } else {
          const saved = localStorage.getItem(SEARCH_QUERY_STORAGE_KEY);
          if (saved) setSearchFocused(true);
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, []);
  const [landingData, setLandingData] = useState<SearchLandingData>({
    recentlyVisited: [],
    trySearching: [],
  });
  const [searchResults, setSearchResults] = useState<SearchResponse & { loading: boolean }>({
    query: "",
    games: [],
    categories: [],
    loading: false,
  });

  // Fetch search landing data on component mount
  useEffect(() => {
    fetchSearchLanding().then((data) => setLandingData(data));
  }, []);

  // Execute debounced search when searchQuery changes
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults({ query: "", games: [], categories: [], loading: false });
      return;
    }

    setSearchResults((prev) => ({ ...prev, loading: true }));
    const cancel = debouncedSearch(searchQuery, (res) => {
      setSearchResults({
        ...res,
        loading: false,
      });
    });

    return () => cancel();
  }, [searchQuery]);

  const toggleFaq = (index: number) => {
    setOpenFaqs((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      <header
        className="sticky top-0 z-30 flex h-10 items-center px-3 text-header-foreground"
        style={{ backgroundColor: "rgb(247, 247, 248)" }}
      >
        <button
          type="button"
          aria-label="Abrir menú"
          onClick={() => setSidebarOpen((v) => !v)}
          className="-ml-1 mr-1 cursor-pointer rounded-md p-1 transition-colors duration-150 hover:bg-header-hover md:hidden"
        >
          <Menu className="size-[18px]" />
        </button>

        <div
          className="flex h-10 w-[175px] shrink-0 cursor-pointer items-center justify-start"
          onClick={() => setActiveView("home")}
        >
          <img
            src={ROBLOX_LOGO_URL}
            alt="Roblox"
            width={118}
            height={40}
            onError={(e) => {
              (e.target as HTMLImageElement).src = DEFAULT_ROBLOX_LOGO_SVG;
            }}
            className="ml-[8px] h-10 w-[118px] object-contain"
          />
        </div>

        <nav className="hidden h-8 shrink-0 items-center lg:flex">
          <ul
            className="m-0 flex h-8 items-center gap-0 space-x-0 list-none p-0"
            style={{ width: "675px", height: "32px", marginLeft: "-24px" }}
          >
            {TOP_NAV.map((label) => (
              <li
                key={label}
                className="flex h-8 shrink-0 items-center justify-center"
                style={{ width: `${NAV_WIDTHS[label]}px`, height: "32px" }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveView("home");
                  }}
                  style={{
                    fontFamily:
                      '"Builder Sans", "Helvetica Neue", Helvetica, Arial, "Lucida Grande", sans-serif',
                    fontWeight: 500,
                    fontSize: "16px",
                    color: "#202227",
                  }}
                  className="mt-[5px] flex h-full w-full cursor-pointer items-center justify-center border-b-2 border-transparent transition-colors duration-150 hover:border-[#202227]"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative ml-[5px] hidden h-[28px] min-w-0 w-full max-w-[474.25px] shrink md:block">
          <svg
            viewBox="0 0 18 18"
            className="pointer-events-none absolute left-[10px] top-1/2 z-10 size-[18px] -translate-y-1/2"
            fill="none"
            aria-hidden="true"
          >
            <path
              fill="#121212"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M11.5 8a5 5 0 1 1-10 0 5 5 0 0 1 10 0M0 8a6.5 6.5 0 0 0 10.436 5.173l4.075 4.072a.87.87 0 0 0 1.234-.002.876.876 0 0 0-.002-1.237l-4.071-4.068A6.5 6.5 0 1 0 0 8"
            />
          </svg>
          <input
            id="navbar-search-input"
            type="search"
            name="search-bar"
            data-testid="navigation-search-input-field"
            placeholder="Buscar"
            aria-label="Buscar"
            maxLength={120}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onClick={() => setSearchFocused(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === "Escape") {
                setSearchFocused(false);
              }
            }}
            className="form-control input-field new-input-field flex h-[28px] w-full items-center rounded-[8px] border border-[rgba(27,37,75,0.12)] bg-[rgba(27,37,75,0.08)] py-[5px] pl-[33px] pr-[30px] font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-normal leading-[22.4px] text-[rgb(32,34,39)] outline-none transition-all duration-150 placeholder:font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] placeholder:text-[rgb(118,121,133)] focus:border-[rgba(27,37,75,0.24)] focus:bg-white focus:shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSearchQuery("");
              }}
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-0.5 text-[rgb(118,121,133)] hover:bg-neutral-200 hover:text-black"
            >
              <X className="size-3.5" />
            </button>
          )}

          {searchFocused && (
            <>
              <div
                className="fixed inset-0 z-40 bg-black/10"
                onClick={() => setSearchFocused(false)}
              />
              <div
                className={`absolute -left-[220px] top-[calc(100%+8px)] z-50 w-[800px] max-w-[90vw] overflow-hidden rounded-[8px] border border-[#d8d8dc] bg-white shadow-[0_1px_4px_rgba(25,25,25,0.3)] text-[#202227] ${
                  searchQuery.trim() === "" ? "p-[15px_15px_18px]" : "py-0"
                }`}
              >
                {searchQuery.trim() === "" ? (
                  <section className="search-landing-container">
                    {/* Visitadas recientemente */}
                    <div className="mb-4">
                      <div className="mb-2.5">
                        <h2 className="font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[20px] font-bold leading-[28px] text-[#202227]">
                          <span>Visitadas recientemente</span>
                        </h2>
                      </div>
                      <div className="flex gap-3.5 overflow-x-auto pb-1 scrollbar-none">
                        {landingData.recentlyVisited.map((game) => (
                          <div
                            key={game.universeId}
                            onClick={() => {
                              setSearchQuery(game.name);
                              setSearchFocused(false);
                            }}
                            className="w-[140px] shrink-0 cursor-pointer group"
                          >
                            <div className="relative mb-1.5 aspect-square overflow-hidden rounded-[8px] bg-[rgba(27,37,75,0.12)]">
                              <img
                                src={game.imageUrl}
                                alt={game.name}
                                className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src =
                                    "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=150&h=150&fit=crop";
                                }}
                              />
                            </div>
                            <div className="font-['Builder_Sans',sans-serif] text-[15px] font-bold leading-[22.4px] text-[#202227] line-clamp-2 h-[45px]">
                              {game.name}
                            </div>
                            <div className="mt-1 flex items-center gap-2 font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[12px] font-medium leading-[18px] text-[#494D5A] antialiased">
                              <span className="flex items-center gap-1">
                                <IconVotesGray />
                                <span className="font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[12px] font-medium leading-[18px] text-[#494D5A] border-0 rounded-none outline-none">
                                  {game.rating}%
                                </span>
                              </span>
                              <span className="flex items-center gap-1">
                                <IconPlayingCountsGray />
                                <span className="font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[12px] font-medium leading-[18px] text-[#494D5A] border-0 rounded-none outline-none">
                                  {formatCompactCount(game.playerCount)}
                                </span>
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Intenta buscar */}
                    <div>
                      <div className="mb-2">
                        <h2 className="font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[20px] font-bold leading-[28px] text-[#202227]">
                          <span>Intenta buscar</span>
                        </h2>
                      </div>
                      <TrySearchingCarousel
                        tags={landingData.trySearching}
                        onSelectTag={(tag) => {
                          setSearchQuery(tag);
                          setSearchFocused(false);
                        }}
                      />
                    </div>
                  </section>
                ) : (
                  <div className="flex flex-col py-1">
                    {/* Live Game Match Cards inside Search Dropdown */}
                    {searchResults.games.length > 0 && (
                      <div className="border-b border-[#e8e8ec] p-3">
                        <div className="mb-2 text-[13px] font-bold uppercase tracking-wider text-[#656874]">
                          Experiencias encontradas ({searchResults.games.length})
                        </div>
                        <div className="grid grid-cols-2 gap-2.5">
                          {searchResults.games.map((g) => (
                            <div
                              key={g.universeId}
                              onClick={() => {
                                setSearchQuery(g.name);
                                setSearchFocused(false);
                              }}
                              className="flex cursor-pointer items-center gap-2.5 rounded-lg p-1.5 hover:bg-[#f2f2f4]"
                            >
                              <img
                                src={g.imageUrl}
                                alt={g.name}
                                className="size-11 rounded-md object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="truncate text-[14px] font-bold text-[#19191c]">
                                  {g.name}
                                </div>
                                <div className="flex items-center gap-2 text-[11px] text-[#656874]">
                                  <span>👍 {g.rating}%</span>
                                  <span>👤 {g.playerCount.toLocaleString()}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {searchResults.categories.map((item, idx) => {
                      return (
                        <div
                          key={idx}
                          onClick={() => {
                            setSearchQuery(item.queryText);
                            setSearchFocused(false);
                          }}
                          className="group flex w-full cursor-pointer items-center gap-3.5 px-4 py-2.5 transition-colors hover:bg-[#e8e8ec] active:bg-[#dddde2]"
                        >
                          {item.iconType === "play" && (
                            <svg
                              className="size-[20px] shrink-0 text-[#202227]"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <circle cx="12" cy="12" r="9" />
                              <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" />
                            </svg>
                          )}
                          {item.iconType === "person" && (
                            <User
                              className="size-[20px] shrink-0 text-[#202227]"
                              strokeWidth={1.8}
                            />
                          )}
                          {item.iconType === "bag" && (
                            <ShoppingBag
                              className="size-[20px] shrink-0 text-[#202227]"
                              strokeWidth={1.8}
                            />
                          )}
                          {item.iconType === "community" && (
                            <Users
                              className="size-[20px] shrink-0 text-[#202227]"
                              strokeWidth={1.8}
                            />
                          )}
                          {item.iconType === "store" && (
                            <svg
                              className="size-[20px] shrink-0 text-[#202227]"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M3 3v18h18" />
                              <path d="M18 17V9" />
                              <path d="M13 17V5" />
                              <path d="M8 17v-3" />
                            </svg>
                          )}
                          <div className="font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[15px] font-normal leading-tight text-[#19191c]">
                            <span className="font-bold">{item.queryText}</span>{" "}
                            <span className="text-[#656874]">en {item.category}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        <div className="hidden min-w-0 shrink grow basis-[275px] md:block" />

        <div className="ml-auto flex h-10 w-[292.109px] min-w-[292.109px] shrink-0 items-center justify-end gap-2.5">
          <span className="ml-[8px] mr-[20px] hidden items-center gap-2 sm:flex">
            <img
              src={AVATAR_URL}
              alt=""
              onError={(e) => {
                (e.target as HTMLImageElement).src = DEFAULT_AVATAR_SVG;
              }}
              className="size-[26px] rounded-full border border-border object-cover"
            />
            <span className="text-[13px] font-medium leading-none text-header-foreground">
              LauBenix
            </span>
            <VerifiedBadgeIcon className="-ml-1 size-[16px] shrink-0 text-[rgb(32,34,39)]" />
          </span>
          <button
            type="button"
            aria-label="Notificaciones"
            className="relative mr-[10px] flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-[10px] transition-colors duration-150 hover:bg-header-hover"
          >
            <NotificationBellIcon className="size-[26px] text-header-foreground" />
            <span className="absolute right-0.5 top-0.5 flex size-3.5 items-center justify-center rounded-full bg-destructive text-[9px] font-bold text-destructive-foreground">
              2
            </span>
          </button>
          <div className="relative">
            <li
              id="navbar-robux"
              className="navbar-icon-item relative block list-none h-[40px] w-[62px] p-[2px]"
            >
              <button
                type="button"
                className="btn-navigation-nav-robux-md inline-flex h-[36px] w-[58px] cursor-pointer items-center justify-center rounded-[8px] p-[4px] text-[rgb(106,111,129)] transition-colors duration-150 hover:bg-[#e3e3e5]"
                aria-label={balance === null ? "Robux" : `Robux: ${balance}`}
                aria-haspopup="true"
                onClick={() => setRobuxMenuOpen((prev) => !prev)}
              >
                <span
                  id="nav-robux-icon"
                  className="nav-robux-icon rbx-menu-item relative flex items-center justify-center"
                  suppressHydrationWarning
                >
                  {balance !== null && (
                    <span
                      id="nav-robux"
                      className="icon-robux-28x28 roblox-popover-close block h-[30px] w-[30px]"
                    >
                      <NavRobuxIcon className="mb-0 h-[30px] w-[30px] pb-[5px] shrink-0 text-[rgb(32,34,39)]" />
                    </span>
                  )}
                  <span
                    id="nav-robux-amount"
                    className="rbx-text-navbar-right mx-[3px] my-0 block p-0 font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-medium leading-[16px] antialiased"
                    style={{
                      color: "#202227",
                      fontStretch: "100%",
                      wordSpacing: "0px",
                    }}
                  >
                    {formatRobux(balance)}
                  </span>
                  <span className="notification-red robux-badge hidden" />
                </span>
              </button>
            </li>

            {robuxMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setRobuxMenuOpen(false)} />
                <div className="absolute -right-[38px] top-full z-50 mt-[8px] w-[243px]">
                  <div className="absolute -top-[6px] right-[63px] size-0 border-x-[6px] border-x-transparent border-b-[6px] border-b-[#f7f7f8]" />
                  <ul
                    id="robux-popover-menu"
                    className="border border-black/5 flex h-[129px] w-[243px] flex-col overflow-hidden rounded-[8px] bg-[#f7f7f8] py-0 shadow-[0_4px_16px_rgba(0,0,0,0.12)]"
                  >
                    {[
                      {
                        label: "Comprar Robux",
                        onClick: () => {
                          setActiveView("home");
                          setCheckoutPack(null);
                          setRobuxMenuOpen(false);
                        },
                      },
                      {
                        label: "Mis transacciones",
                        onClick: () => {
                          setActiveView("transactions");
                          setRobuxMenuOpen(false);
                        },
                      },
                      {
                        label: "Canjear códigos de Roblox",
                        onClick: () => setRobuxMenuOpen(false),
                      },
                    ].map((item) => (
                      <li key={item.label} className="flex-1 w-full">
                        <button
                          type="button"
                          onClick={item.onClick}
                          className="rbx-menu-item flex h-full w-full items-center px-[18px] text-left font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-normal leading-[28px] text-[#4f5466] transition-colors hover:bg-[rgb(220,221,225)] hover:text-[#19191c]"
                        >
                          {item.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              aria-label="Configuración"
              onClick={() => setSettingsOpen((prev) => !prev)}
              className="mr-[5px] flex size-[32px] cursor-pointer items-center justify-center rounded-[10px] transition-colors duration-150 hover:bg-header-hover"
            >
              <SettingsGearIcon className="size-[26px] text-header-foreground" />
            </button>

            {settingsOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setSettingsOpen(false)} />
                <ul
                  id="settings-popover-menu"
                  className="absolute -right-[2px] top-full z-50 mt-[18px] w-[185px] overflow-hidden rounded-[4px] bg-[#f7f7f8] shadow-[0_4px_16px_rgba(0,0,0,0.12)]"
                >
                  {[
                    "Configuración",
                    "Inicio de sesión rápido",
                    "Ayuda y seguridad",
                    "Cambiar cuentas",
                    "Cerrar sesión",
                  ].map((item) => (
                    <li key={item} className="h-[43px] w-full">
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          setSettingsOpen(false);
                        }}
                        className="rbx-menu-item flex h-[43px] w-full items-center px-[12px] text-left font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[16px] font-normal leading-[22.8571px] text-[rgb(73,77,90)] transition-colors hover:bg-[rgb(220,221,225)]"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="flex items-start">
        <aside
          className={`${sidebarOpen ? "block" : "hidden"} shrink-0 border-b border-[#DFE0E3] bg-white md:sticky md:top-10 md:block md:w-[288px] overflow-hidden md:border-b-0 md:border-r`}
        >
          <div
            className="flex h-full flex-col px-4 py-3"
            style={{ width: "288px", height: "908px" }}
          >
            <nav className="flex flex-col gap-1" style={{ height: "618px" }}>
              {NAV.map((item) =>
                item.type === "profile" ? (
                  <button
                    key={item.username}
                    type="button"
                    className="flex h-[44px] w-full items-center gap-4 rounded-lg px-2 text-left transition-colors hover:bg-[#F2F3F5]"
                  >
                    <span className="flex size-[28px] shrink-0 items-center justify-center">
                      <img
                        src={item.avatar}
                        alt={item.username}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = DEFAULT_AVATAR_SVG;
                        }}
                        className="size-[28px] rounded-full object-cover"
                        loading="lazy"
                      />
                    </span>
                    <span className="flex min-w-0 items-center gap-1.5">
                      <span
                        style={{
                          fontFamily:
                            '"Builder Sans", "Helvetica Neue", Helvetica, Arial, sans-serif',
                          fontSize: "16px",
                          fontWeight: 700,
                          color: "#202227",
                          lineHeight: "22.4px",
                        }}
                        className="truncate"
                      >
                        {item.username}
                      </span>
                      {item.verified ? (
                        <RobloxPlusIcon className="size-[18px] shrink-0 text-[#202227]" />
                      ) : null}
                    </span>
                  </button>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setActiveView(
                        item.label === "Inicio"
                          ? "inicio"
                          : item.label === "Amigos"
                            ? "friends"
                            : "home",
                      );
                    }}
                    className={`flex h-[44px] w-full items-center gap-4 rounded-lg px-2 text-left transition-colors hover:bg-[#F2F3F5] ${
                      (item.label === "Inicio" && activeView === "inicio") ||
                      (item.label === "Amigos" && activeView === "friends")
                        ? "bg-[#F2F3F5]"
                        : ""
                    }`}
                  >
                    <span className="flex size-[28px] shrink-0 items-center justify-center">
                      <item.icon
                        style={{ color: "#202227" }}
                        className={`shrink-0 ${
                          item.label === "Roblox Plus" ? "size-[26px]" : "size-[24px]"
                        }`}
                      />
                    </span>
                    <span
                      style={{
                        fontFamily:
                          '"Builder Sans", "Helvetica Neue", Helvetica, Arial, sans-serif',
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "#202227",
                        lineHeight: "22.4px",
                      }}
                      className="min-w-0 truncate"
                    >
                      {item.label}
                    </span>
                    {item.badge ? (
                      <span className="ml-auto flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#1F1F1F] font-['Builder_Sans',sans-serif] text-[12px] font-semibold text-white">
                        {item.badge}
                      </span>
                    ) : null}
                  </button>
                ),
              )}
            </nav>
          </div>
        </aside>

        {activeView === "transactions" ? (
          <div className="relative min-w-0 flex-1 overflow-x-clip">
            <MisTransacciones
              username={CURRENT_USERNAME}
              balance={balance}
              onBack={() => setActiveView("home")}
              onBuyRobux={() => setActiveView("home")}
              initialType={loaderData?.initialTransType}
              initialNumItems={loaderData?.initialTransNumItems}
              initialDate={loaderData?.initialTransDate}
            />
          </div>
        ) : activeView === "inicio" ? (
          <div className="min-w-0 flex-1 overflow-x-clip bg-white">
            <InicioDiscover onShowAllFriends={() => setActiveView("friends")} />
            <Footer />
          </div>
        ) : activeView === "friends" ? (
          <div className="min-w-0 flex-1 overflow-x-clip bg-white">
            <MisAmistades />
            <Footer />
          </div>
        ) : (
          <div className="relative min-w-0 flex-1 overflow-x-clip">
            {!checkoutPack && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-0 flex justify-center"
              >
                <div
                  className="h-[350px] w-full max-w-[1050px] overflow-hidden"
                  style={{
                    backgroundImage: `url(/fondo-buy-robux-light.png)`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "top center",
                    backgroundSize: "contain",
                    WebkitMaskImage:
                      "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
                    maskImage:
                      "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)",
                  }}
                />
              </div>
            )}
            <main
              className="relative mx-auto flex min-h-[calc(100vh-64px)] w-full max-w-[1200px] flex-col justify-between px-4 pb-0 pt-8"
              style={{ marginTop: "12px" }}
              suppressHydrationWarning
            >
              {!checkoutPack && (
                <div className="relative mb-2 flex justify-end">
                  <div
                    className="flex w-fit items-center gap-4 rounded-full"
                    style={{
                      backgroundColor: "rgb(247, 247, 248)",
                      padding: "12px 20px",
                      paddingLeft: "20px",
                      transform: "translateX(70px)",
                    }}
                  >
                    <span className="flex items-center gap-1">
                      {balance !== null && (
                        <RobuxIcon className="size-6" style={{ color: "rgb(32, 34, 39)" }} />
                      )}
                      <span
                        style={{
                          fontFamily: '"Builder Extended", "Builder Sans", sans-serif',
                          fontSize: "24px",
                          fontWeight: 700,
                          fontStyle: "normal",
                          lineHeight: "33.6px",
                          letterSpacing: "normal",
                          textTransform: "none",
                          whiteSpace: "nowrap",
                          fontKerning: "auto",
                          WebkitFontSmoothing: "antialiased",
                          MozOsxFontSmoothing: "grayscale",
                          textRendering: "geometricPrecision",
                          color: "#1f1f1f",
                        }}
                      >
                        {formatRobuxCounter(balance)}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalOpen(true)}
                      className="flex items-center justify-center gap-1 transition-colors"
                      style={{
                        height: "32px",
                        padding: "0 12px 0 8px",
                        backgroundColor: "rgba(27, 37, 75, 0.12)",
                        borderRadius: "8px",
                        fontFamily: '"Builder Sans", "Inter", sans-serif',
                        fontSize: "12px",
                        fontWeight: 600,
                        lineHeight: "12px",
                        color: "rgb(32, 34, 39)",
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 32 32"
                        width="16"
                        height="16"
                        className="shrink-0"
                      >
                        <path
                          d="M27 25.9999C27.5523 25.9999 28 26.4476 28 26.9999C28 27.5522 27.5523 28 27 28H5C4.44772 28 4 27.5522 4 26.9999C4 26.4476 4.44772 25.9999 5 25.9999H27Z"
                          fill="currentColor"
                        />
                        <path
                          d="M15.293 4.29289C15.6835 3.90237 16.3165 3.90237 16.707 4.29289L22.707 10.2929C23.0975 10.6834 23.0975 11.3165 22.707 11.707C22.3165 12.0974 21.6835 12.0974 21.293 11.707L17 7.41399V20.9999C17 21.5522 16.5523 22 16 22C15.4477 22 15 21.5522 15 20.9999V7.41399L10.707 11.707C10.3165 12.0974 9.68347 12.0974 9.29297 11.707C8.90247 11.3165 8.90252 10.6834 9.29297 10.2929L15.293 4.29289Z"
                          fill="currentColor"
                        />
                      </svg>
                      Enviar
                    </button>
                  </div>
                </div>
              )}

              {checkoutPack ? (
                <CheckoutFlow
                  pack={checkoutPack}
                  onCancel={() => setCheckoutPack(null)}
                  onComplete={handleCoinPurchaseComplete}
                />
              ) : (
                <>
                  <h1
                    className="relative mx-auto mt-20 max-w-[600px] px-4 text-center text-foreground"
                    style={{
                      fontFamily: '"Builder Extended", sans-serif',
                      fontSize: "56px",
                      fontWeight: 700,
                      fontStyle: "normal",
                      lineHeight: "110%",
                      letterSpacing: "-0.56px",
                    }}
                  >
                    Disfruta de hasta un 25% más de Robux
                  </h1>

                  <section className="mx-auto mt-12 w-full max-w-[752px]">
                    <div
                      className="flex items-center gap-[24px]"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "24px",
                        padding: "0px",
                        margin: "0px",
                      }}
                    >
                      <h2 style={HEADING_STYLE} className="text-foreground">
                        Objetos de avatar por tiempo limitado
                      </h2>
                      <div
                        className="foundation-web-badge flex items-center select-none gap-[var(--size-150)] radius-circle height-600 width-[fit-content] padding-x-small bg-system-contrast content-inverse-emphasis stroke-none shrink-0"
                        style={{
                          height: "24px",
                          width: "fit-content",
                          padding: "0px 8px",
                          gap: "6px",
                          borderRadius: "9999px",
                          backgroundColor: "rgb(32, 34, 39)",
                          color: "rgb(247, 247, 248)",
                          boxSizing: "border-box",
                          flexShrink: 0,
                          userSelect: "none",
                        }}
                      >
                        <span
                          className="text-no-wrap text-truncate-split text-label-small padding-y-xsmall padding-x-xxsmall content-inverse-emphasis"
                          style={{
                            display: "block",
                            overflow: "hidden",
                            whiteSpace: "nowrap",
                            fontFamily:
                              '"Builder Sans", "Helvetica Neue", Helvetica, Arial, "Lucida Grande", sans-serif',
                            fontSize: "12px",
                            fontWeight: 600,
                            lineHeight: "12px",
                            color: "rgb(247, 247, 248)",
                            padding: "4px 2px",
                            boxSizing: "border-box",
                          }}
                        >
                          Quedan 5 días
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 overflow-hidden rounded-2xl bg-[#EEF0F3] shadow-sm">
                      <div className="flex flex-col items-center px-6 pt-6 pb-4">
                        <img
                          src="https://images.rbxcdn.com/192a7bd92c19b511.gif"
                          alt="Corona de oro de Ozymandias"
                          className="radius-medium object-contain shrink-0 h-[150px] width-auto max-width-full rounded-[8px]"
                          style={{
                            height: "150px",
                            width: "auto",
                            maxWidth: "100%",
                            borderRadius: "8px",
                            boxSizing: "border-box",
                          }}
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "/corona-ozymandias.gif";
                          }}
                        />
                        <div className="mt-4 w-full text-left">
                          <h3
                            className="text-title-large text-[#202227]"
                            style={{
                              fontFamily: '"Builder Sans", sans-serif',
                              fontSize: "24px",
                              fontWeight: 700,
                              lineHeight: "28.8px",
                              letterSpacing: "-0.24px",
                              wordSpacing: "0px",
                              fontStretch: "100%",
                              textRendering: "auto",
                              WebkitFontSmoothing: "antialiased",
                              fontKerning: "auto",
                              color: "#202227",
                            }}
                          >
                            Corona de oro de Ozymandias
                          </h3>
                          <div
                            className="mt-1 flex items-center"
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                              columnGap: "4px",
                              rowGap: "4px",
                            }}
                          >
                            <span
                              className="text-body-medium"
                              style={{
                                fontFamily: '"Builder Sans", sans-serif',
                                fontSize: "14px",
                                fontWeight: 400,
                                lineHeight: "19.6px",
                                color: "#202227",
                                wordSpacing: "0px",
                                fontStretch: "100%",
                                textRendering: "auto",
                                WebkitFontSmoothing: "antialiased",
                                fontKerning: "auto",
                              }}
                            >
                              Roblox
                            </span>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 12 12"
                              fill="none"
                              style={{ width: "16px", height: "16px", boxSizing: "border-box" }}
                              aria-label="blue check icon"
                              role="img"
                            >
                              <g clipPath="url(#blue-badge-check)">
                                <path fill="#06f" d="m2.523 0 9.476 2.539-2.54 9.476-9.475-2.54z" />
                                <path
                                  fill="#f7f7f8"
                                  fillRule="evenodd"
                                  d="m8.804 3.75.003.003a.66.66 0 0 1 0 .932L5.064 8.428 3.193 6.556a.66.66 0 0 1 0-.932l.003-.003a.66.66 0 0 1 .932 0l.936.936L7.872 3.75a.66.66 0 0 1 .932 0"
                                  clipRule="evenodd"
                                />
                              </g>
                              <defs>
                                <clipPath id="blue-badge-check">
                                  <path fill="#fff" d="M0 0h12v12H0z" />
                                </clipPath>
                              </defs>
                            </svg>
                          </div>
                        </div>
                      </div>

                      <div
                        className="flex items-center justify-between px-6"
                        style={{
                          backgroundColor: "rgba(27, 37, 75, 0.16)",
                          backgroundSize: "auto",
                          backgroundPosition: "0% 0%",
                          backgroundRepeat: "repeat",
                          marginTop: "0px",
                          marginBottom: "0px",
                          paddingTop: "20px",
                          paddingBottom: "20px",
                        }}
                      >
                        <div
                          className="flex flex-col medium:flex-row justify-start medium:items-center gap-small medium:gap-large wrap"
                          style={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "flex-start",
                            alignItems: "center",
                            gap: "16px",
                            flexWrap: "wrap",
                            boxSizing: "border-box",
                          }}
                        >
                          <div
                            className="flex gap-small items-center"
                            style={{ display: "flex", alignItems: "center", gap: "8px" }}
                          >
                            <div
                              className="flex flex-row justify-start items-center gap-small margin-right-xsmall large:width-[230px] wrap"
                              style={{
                                display: "flex",
                                flexDirection: "row",
                                justifyContent: "flex-start",
                                alignItems: "center",
                                gap: "8px",
                                width: "230px",
                                flexWrap: "wrap",
                                boxSizing: "border-box",
                              }}
                            >
                              <div
                                className="flex flex-row justify-start items-center gap-xsmall content-emphasis"
                                style={{
                                  display: "flex",
                                  flexDirection: "row",
                                  justifyContent: "flex-start",
                                  alignItems: "center",
                                  gap: "4px",
                                  color: "rgb(32, 34, 39)",
                                  boxSizing: "border-box",
                                }}
                              >
                                <span
                                  aria-hidden="true"
                                  data-testid="foundation-web-icon"
                                  className="grow-0 shrink-0 basis-auto icon icon-filled-robux size-[var(--icon-size-xlarge)]"
                                  style={{ display: "block", boxSizing: "border-box" }}
                                >
                                  <RobuxIcon
                                    size={28}
                                    style={{
                                      width: "28px",
                                      height: "28px",
                                      color: "rgb(32, 34, 39)",
                                    }}
                                  />
                                </span>
                                <span
                                  className="text-heading-large"
                                  style={{
                                    fontFamily: '"Builder Sans", sans-serif',
                                    fontSize: "28px",
                                    fontWeight: 700,
                                    lineHeight: "28px",
                                    letterSpacing: "-0.28px",
                                    color: "rgb(32, 34, 39)",
                                    boxSizing: "border-box",
                                    whiteSpace: "nowrap",
                                  }}
                                >
                                  {formatNumber(PACKS[0].amount)}
                                </span>
                              </div>

                              <div
                                className="flex flex-row justify-start items-center gap-xsmall relative text-overflow content-muted"
                                style={{
                                  position: "relative",
                                  display: "flex",
                                  flexDirection: "row",
                                  justifyContent: "flex-start",
                                  alignItems: "center",
                                  gap: "4px",
                                  overflow: "hidden",
                                  color: "rgb(106, 111, 129)",
                                  boxSizing: "border-box",
                                }}
                              >
                                <div
                                  className="robux-amount-strike-through"
                                  style={{
                                    position: "absolute",
                                    display: "block",
                                    width: "100%",
                                    height: "2px",
                                    backgroundColor: "rgb(106, 111, 129)",
                                    top: "50%",
                                    transform: "translateY(-50%)",
                                    boxSizing: "border-box",
                                  }}
                                />
                                <span
                                  aria-hidden="true"
                                  data-testid="foundation-web-icon"
                                  className="grow-0 shrink-0 basis-auto icon icon-filled-robux size-[var(--icon-size-large)]"
                                  style={{ display: "block", boxSizing: "border-box" }}
                                >
                                  <RobuxIcon
                                    size={24}
                                    style={{
                                      width: "24px",
                                      height: "24px",
                                      color: "rgb(106, 111, 129)",
                                    }}
                                  />
                                </span>
                                <span
                                  className="text-heading-small"
                                  style={{
                                    fontFamily: '"Builder Sans", sans-serif',
                                    fontSize: "20px",
                                    fontWeight: 700,
                                    lineHeight: "24px",
                                    letterSpacing: "-0.2px",
                                    whiteSpace: "nowrap",
                                    color: "rgb(106, 111, 129)",
                                    boxSizing: "border-box",
                                  }}
                                >
                                  {formatNumber(PACKS[0].old)}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div
                            className="flex flex-row gap-small"
                            style={{ display: "flex", flexDirection: "row", gap: "8px" }}
                          >
                            <div
                              className="hidden large:block"
                              data-testid="bonus-pill"
                              style={{ display: "block", boxSizing: "border-box" }}
                            >
                              <div
                                className="foundation-web-badge flex items-center select-none gap-[var(--size-150)] radius-circle height-600 width-[fit-content] padding-x-small bg-shift-200 content-emphasis stroke-none text-overflow"
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  userSelect: "none",
                                  gap: "6px",
                                  borderRadius: "9999px",
                                  height: "24px",
                                  width: "fit-content",
                                  padding: "0px 8px",
                                  backgroundColor: "rgba(27, 37, 75, 0.08)",
                                  color: "rgb(32, 34, 39)",
                                  overflow: "hidden",
                                  boxSizing: "border-box",
                                }}
                              >
                                <span
                                  className="text-no-wrap text-truncate-split text-label-small padding-y-xsmall padding-x-xxsmall content-emphasis"
                                  style={{
                                    display: "block",
                                    overflow: "hidden",
                                    whiteSpace: "nowrap",
                                    fontFamily: '"Builder Sans", sans-serif',
                                    fontSize: "12px",
                                    fontWeight: 600,
                                    lineHeight: "12px",
                                    color: "rgb(32, 34, 39)",
                                    padding: "4px 2px",
                                    boxSizing: "border-box",
                                  }}
                                >
                                  {PACKS[0].bonus} más
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setCheckoutPack(PACKS[0])}
                          className="w-full max-w-[200px] rounded-lg py-2.5 text-sm font-semibold text-secondary-foreground shadow-sm transition-colors hover:bg-[rgba(27,37,75,0.2)]"
                          style={{
                            backgroundColor: "rgba(27, 37, 75, 0.12)",
                            backgroundSize: "auto",
                            backgroundPosition: "0% 0%",
                            backgroundRepeat: "repeat",
                          }}
                        >
                          US$ {PACKS[0].price}
                        </button>
                      </div>
                    </div>
                  </section>

                  <section className="mx-auto mt-12 w-full max-w-[752px]">
                    <h2 style={HEADING_STYLE} className="text-foreground">
                      Paquetes de Robux
                    </h2>
                    <div
                      className="mt-4 overflow-hidden bg-white"
                      style={{
                        paddingTop: "10px",
                        paddingBottom: "10px",
                        border: "1px solid rgba(27, 37, 75, 0.12)",
                        borderRadius: "16px",
                        boxShadow: "none",
                        outline: "rgb(32, 34, 39) none 3px",
                      }}
                    >
                      {PACKS.slice(1).map((p, idx) => {
                        const isRecommended = idx === PACKS.slice(1).length - 1; // 500 Robux pack
                        return (
                          <div
                            key={p.amount}
                            style={{ height: ROW_HEIGHT }}
                            className="relative flex items-center gap-x-4 px-6"
                          >
                            <span className="flex items-center gap-[6px] font-['Builder_Sans',sans-serif] text-[28px] font-bold leading-[28px] tracking-[-0.28px] text-[rgb(32,34,39)]">
                              <RobuxIcon className="size-[28px]" />
                              <span>{formatNumber(p.amount)}</span>
                            </span>
                            <span className="relative -ml-2 inline-flex items-center gap-1 font-['Builder_Sans',sans-serif] text-[20px] font-bold leading-[24px] tracking-[-0.2px] text-[rgb(106,111,129)]">
                              <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-current" />
                              <RobuxIcon className="size-[24px]" />
                              <span>{formatNumber(p.old)}</span>
                            </span>

                            <div className="absolute left-[280px] flex items-center gap-2">
                              <span className="inline-flex h-[24px] items-center justify-center rounded-full bg-[rgba(27,37,75,0.08)] px-3 font-['Builder_Sans',sans-serif] text-[12px] font-semibold leading-[12px] text-[rgb(32,34,39)] whitespace-nowrap">
                                {p.bonus} más
                              </span>
                              {isRecommended && (
                                <span className="inline-flex h-[24px] items-center gap-1 rounded-full bg-[rgba(27,37,75,0.08)] px-2.5 font-['Builder_Sans',sans-serif] text-[12px] font-semibold leading-[12px] text-[rgb(32,34,39)] whitespace-nowrap">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 16 16"
                                    className="size-3.5 fill-current"
                                  >
                                    <circle
                                      cx="8"
                                      cy="8"
                                      r="7"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="1.2"
                                    />
                                    <polygon
                                      points="8,3.8 9.2,6.5 12.2,6.8 9.9,8.9 10.6,11.8 8,10.3 5.4,11.8 6.1,8.9 3.8,6.8 6.8,6.5"
                                      fill="currentColor"
                                    />
                                  </svg>
                                  <span>Para ti</span>
                                </span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => setCheckoutPack(p)}
                              className={`ml-auto flex h-[36px] w-[172px] items-center justify-center rounded-lg transition-colors ${
                                isRecommended
                                  ? "bg-[#0066FF] text-white hover:bg-[#0055EE]"
                                  : "bg-[rgba(27,37,75,0.08)] text-[rgb(32,34,39)] hover:bg-[rgba(27,37,75,0.14)]"
                              }`}
                              style={{
                                fontFamily:
                                  "'Builder Sans', Helvetica Neue, Helvetica, Arial, Lucida Grande, sans-serif",
                                fontSize: "14px",
                                fontWeight: 600,
                                lineHeight: "14px",
                                WebkitFontSmoothing: "antialiased",
                                boxShadow: "none",
                              }}
                            >
                              US$ {p.price}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  <section className="mx-auto mt-12 w-full max-w-[752px]">
                    <h2 style={HEADING_STYLE} className="text-foreground">
                      Preguntas frecuentes
                    </h2>
                    <div className="mt-4 flex flex-col gap-4">
                      {FAQ.map((item, i) => (
                        <div
                          key={item.q}
                          className="overflow-hidden rounded-lg border border-[#DFE0E3] bg-card"
                        >
                          <button
                            type="button"
                            onClick={() => toggleFaq(i)}
                            className="flex w-full items-center justify-between px-[24px] py-[24px] text-left"
                          >
                            <span
                              style={{
                                fontFamily: '"Builder Sans", sans-serif',
                                fontSize: "14px",
                                fontWeight: 700,
                                color: "#494D5A",
                                lineHeight: "19.6px",
                              }}
                            >
                              {item.q}
                            </span>
                            <ChevronDown
                              className={`size-5 text-[#202227] transition-transform ${openFaqs.includes(i) ? "rotate-180" : ""}`}
                            />
                          </button>
                          {openFaqs.includes(i) && (
                            <div
                              className="px-[24px] pb-[24px]"
                              style={{
                                fontFamily: '"Builder Sans", sans-serif',
                                fontSize: "14px",
                                fontWeight: 400,
                                color: "#494D5A",
                                lineHeight: "19.6px",
                                whiteSpace: "pre-wrap",
                              }}
                            >
                              {item.a}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                </>
              )}

              <Footer />
            </main>
          </div>
        )}
      </div>

      <SendCreditsModal
        open={modalOpen && activeView === "home"}
        onClose={() => setModalOpen(false)}
        balance={balance}
        onSend={handleRobuxSendComplete}
      />
      <ChatPanel />
    </div>
  );
}
