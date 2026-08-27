import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, Info, Loader2, Users, X } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { getRobloxUserDetails, searchRobloxUsers } from "@/lib/roblox.functions";
import { RobloxPlusIcon } from "@/components/nav-icons";
import { RobuxIcon } from "@/components/robux-icon";

export type MockUser = {
  id: string;
  displayName: string;
  username: string;
  joinedYear: number;
  mutualFriends: number;
  userId?: number;
  avatarUrl?: string | null;
};

const DEFAULT_FRIENDS: MockUser[] = [
  {
    id: "eltorpedo2203",
    username: "eltorpedo2203",
    displayName: "eltorpedo2203",
    joinedYear: 2020,
    mutualFriends: 0,
    userId: 1762302269,
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-AD1102DEFFCADED2BF1507344B3D4BE3-Png/48/48/AvatarHeadshot/Png/noFilter",
  },
  {
    id: "CHERRY",
    username: "CHERRY",
    displayName: "CHERRY",
    joinedYear: 2021,
    mutualFriends: 0,
    userId: 8880398250,
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-1F2C0E73965B375E51EFFE04B79443C5-Png/48/48/AvatarHeadshot/Png/noFilter",
  },
  {
    id: "IVANZZZZZ129",
    username: "IVANZZZZZ129",
    displayName: "IVANZZZZZ129",
    joinedYear: 2022,
    mutualFriends: 0,
    userId: 8420317081,
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-F8444CB70957C84B86971C3BD9AC5475-Png/48/48/AvatarHeadshot/Png/noFilter",
  },
  {
    id: "ll90ll",
    username: "ll90ll",
    displayName: "ll90ll",
    joinedYear: 2021,
    mutualFriends: 0,
    userId: 10222434062,
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-E41D2EB92A82960BCE3D18310B529E2C-Png/48/48/AvatarHeadshot/Png/noFilter",
  },
  {
    id: "Chiarita",
    username: "Chiarita",
    displayName: "Chiarita",
    joinedYear: 2022,
    mutualFriends: 0,
    userId: 7788923799,
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-C88C5397B2A150A62B52BC441D90598F-Png/48/48/AvatarHeadshot/Png/noFilter",
  },
  {
    id: "morenaaa123455",
    username: "morenaaa123455",
    displayName: "morenaaa123455",
    joinedYear: 2023,
    mutualFriends: 0,
    userId: 8844483815,
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-B20502E4FB6C3D9CE81F60AC039AAFD6-Png/48/48/AvatarHeadshot/Png/noFilter",
  },
  {
    id: "scarley437",
    username: "scarley437",
    displayName: "scarley437",
    joinedYear: 2023,
    mutualFriends: 0,
    userId: 9594216515,
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-776EBC028147C0854DC84CE24CDB3A27-Png/48/48/AvatarHeadshot/Png/noFilter",
  },
  {
    id: "gurila",
    username: "gurila",
    displayName: "gurila",
    joinedYear: 2021,
    mutualFriends: 0,
    userId: 4295135341,
    avatarUrl: null,
  },
  {
    id: "chini",
    username: "chini",
    displayName: "chini",
    joinedYear: 2023,
    mutualFriends: 0,
    userId: 9699827718,
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-965A454AF94FD7F8EC4CDB8C04F6192E-Png/48/48/AvatarHeadshot/Png/noFilter",
  },
  {
    id: "quirino4486",
    username: "quirino4486",
    displayName: "quirino4486",
    joinedYear: 2023,
    mutualFriends: 0,
    userId: 9934235096,
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-054C75BB091F7C477849FD7BBDA3272F-Png/48/48/AvatarHeadshot/Png/noFilter",
  },
  {
    id: "lucas184987",
    username: "lucas184987",
    displayName: "lucas184987",
    joinedYear: 2023,
    mutualFriends: 0,
    userId: 9342616702,
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-9F1A4C05C7E4D081EDE77F9EC67BAB16-Png/48/48/AvatarHeadshot/Png/noFilter",
  },
  {
    id: "Bique105",
    username: "Bique105",
    displayName: "Bique105",
    joinedYear: 2022,
    mutualFriends: 0,
    userId: 8375710077,
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-1E41553AEDDB39824C40A5EBBF7F17D5-Png/48/48/AvatarHeadshot/Png/noFilter",
  },
  {
    id: "pepa_lamaspotaxie8",
    username: "pepa_lamaspotaxie8",
    displayName: "pepa_lamaspotaxie8",
    joinedYear: 2023,
    mutualFriends: 0,
    userId: 9867977757,
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-007C02449116299A561EFD8D166827CD-Png/48/48/AvatarHeadshot/Png/noFilter",
  },
  {
    id: "Aitana222",
    username: "Aitana222",
    displayName: "Aitana222",
    joinedYear: 2023,
    mutualFriends: 0,
    userId: 9606264222,
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-62D8D41D055501A5A94D85250D990D73-Png/48/48/AvatarHeadshot/Png/noFilter",
  },
];

export const ROBLOX_DEFAULT_AVATAR_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='32' height='32'%3E%3Cpath d='M11.7142 2.56785C12.0165 1.43977 13.176 0.770309 14.3041 1.07258L20.4318 2.7145C21.5599 3.01678 22.2294 4.17631 21.9271 5.3044L20.2852 11.4321C19.9829 12.5602 18.8234 13.2297 17.6953 12.9274L11.5676 11.2855C10.4395 10.9832 9.77001 9.82369 10.0723 8.6956L11.7142 2.56785Z' fill='black'/%3E %3Cpath d='M6.83768 18.9378C7.33735 16.6394 9.37144 15 11.7236 15H20.2758C22.628 15 24.6621 16.6394 25.1617 18.9379L26.8927 26.9004C26.9975 27.3824 26.9375 28.0411 26.4234 28.5242C25.4616 29.4282 22.8109 31 15.9997 31C9.18851 31 6.53782 29.4282 5.57598 28.5242C5.06195 28.0411 5.00192 27.3824 5.1067 26.9004L6.83768 18.9378Z' fill='black'/%3E%3C/svg%3E";

function Coin({ className = "size-5" }: { className?: string }) {
  return <RobuxIcon className={className} />;
}

const withCommas = (n: number) => n.toLocaleString("en-US");

function Avatar({
  user,
  size = 48,
  className = "",
}: {
  user: MockUser;
  size?: number;
  className?: string;
}) {
  const [imgSrc, setImgSrc] = useState<string>(user.avatarUrl || ROBLOX_DEFAULT_AVATAR_SVG);

  useEffect(() => {
    setImgSrc(user.avatarUrl || ROBLOX_DEFAULT_AVATAR_SVG);
  }, [user.avatarUrl]);

  return (
    <div
      className={`shrink-0 overflow-hidden rounded-full bg-[#f2f2f3] flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src={imgSrc}
        alt={user.displayName || user.username}
        width={size}
        height={size}
        className="size-full object-cover"
        onError={() => setImgSrc(ROBLOX_DEFAULT_AVATAR_SVG)}
      />
    </div>
  );
}

function UserRow({
  user,
  onSelect,
  compact = false,
}: {
  user: MockUser;
  onSelect: (u: MockUser) => void;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <button
        type="button"
        onClick={() => onSelect(user)}
        className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left transition-colors duration-150 hover:bg-muted"
      >
        <Avatar user={user} size={36} />
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-sm font-medium text-foreground">
            {user.displayName}
          </span>
          <span className="block truncate text-xs text-muted-foreground">@{user.username}</span>
        </span>
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={() => onSelect(user)}
      className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors duration-150 hover:bg-muted"
    >
      <Avatar user={user} />
      <span className="min-w-0">
        <span className="block truncate font-medium text-foreground">{user.displayName}</span>
        <span className="block truncate text-sm text-muted-foreground">@{user.username}</span>
      </span>
    </button>
  );
}

export function SendCreditsModal({
  open,
  onClose,
  balance,
  onSend,
}: {
  open: boolean;
  onClose: () => void;
  balance: number | null;
  onSend: (amount: number, recipient?: MockUser | null) => void;
}) {
  const [step, setStep] = useState(1);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<MockUser | null>(null);
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const amountRef = useRef<HTMLInputElement>(null);
  const [sent, setSent] = useState(0);
  const [results, setResults] = useState<MockUser[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const cacheRef = useRef<Map<string, MockUser[]>>(new Map());
  const requestIdRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const search = useServerFn(searchRobloxUsers);
  const loadDetails = useServerFn(getRobloxUserDetails);

  useEffect(() => {
    if (open) {
      setStep(1);
      setQuery("");
      setSelected(null);
      setAmount("");
      setLoading(false);
      setResults([]);
      setSearching(false);
      setSearchError(null);

      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [open]);

  useEffect(() => {
    if (open && step === 2) amountRef.current?.focus();
  }, [open, step]);

  useEffect(() => {
    const term = query.trim();
    if (term.length < 2) {
      requestIdRef.current += 1;
      setResults([]);
      setSearching(false);
      setSearchError(null);
      return;
    }

    const cached = cacheRef.current.get(term.toLowerCase());
    if (cached) {
      requestIdRef.current += 1;
      setResults(cached);
      setSearching(false);
      setSearchError(null);
      return;
    }

    setSearching(true);
    setSearchError(null);
    const timer = setTimeout(() => {
      // cancela cualquier búsqueda anterior ignorando su resultado
      requestIdRef.current += 1;
      const requestId = requestIdRef.current;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      search({ data: { keyword: term }, signal: controller.signal })
        .then((users) => {
          if (requestId !== requestIdRef.current) return;
          const mapped = users as MockUser[];
          if (mapped.length > 0) cacheRef.current.set(term.toLowerCase(), mapped);
          setResults(mapped);
          setSearching(false);
        })
        .catch(() => {
          if (requestId !== requestIdRef.current || controller.signal.aborted) return;
          setResults([]);
          setSearchError("No se pudo buscar usuarios. Intenta de nuevo.");
          setSearching(false);
        });
    }, 300);

    return () => clearTimeout(timer);
  }, [query, search]);

  if (!open) return null;

  const numeric = Number(amount) || 0;
  const currentBal = balance ?? 0;
  const insufficient = balance !== null && numeric > currentBal;

  const pick = (u: MockUser) => {
    setSelected(u);
    setQuery(u.username);
    setResults([]);
    setStep(2);
    if (u.userId) {
      loadDetails({ data: { userId: u.userId } })
        .then((d) =>
          setSelected((prev) =>
            prev && prev.id === u.id
              ? { ...prev, joinedYear: d.joinedYear, mutualFriends: d.friends }
              : prev,
          ),
        )
        .catch(() => undefined);
    }
  };

  const confirm = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(numeric);
      onSend(numeric, selected);
      setStep(4);
    }, 1500);
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] flex items-start justify-center overflow-y-auto bg-black/60 p-4 pt-[200px]"
      onClick={onClose}
    >
      <div
        className={`flex w-[480px] max-w-full flex-col overflow-hidden rounded-[20px] bg-white p-6 shadow-2xl ${
          step === 1 ? "h-[458.41px]" : ""
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div className="flex flex-row items-center gap-1">
            <span
              aria-hidden="true"
              data-testid="foundation-web-icon"
              className="grow-0 shrink-0 basis-auto icon icon-regular-roblox-plus size-[var(--icon-size-large,24px)] inline-flex items-center justify-center text-[rgb(32,34,39)]"
            >
              <RobloxPlusIcon className="size-[24px] text-[rgb(32,34,39)]" />
            </span>
            <h2 className="font-['Builder_Sans',sans-serif] text-[20px] font-bold leading-[24px] tracking-[-0.2px] text-[rgb(32,34,39)]">
              Enviar Robux
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 font-semibold leading-none text-[#1f1f1f]">
              {balance !== null && <Coin className="size-5" />}
              <span className="leading-none">{balance === null ? "" : withCommas(balance)}</span>
            </span>

            <button
              type="button"
              aria-label="Cerrar"
              onClick={onClose}
              className="rounded-lg p-1 text-muted-foreground transition-colors hover:bg-muted"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        {step === 1 && (
          <div className="flex flex-1 flex-col overflow-hidden">
            <div className="relative">
              <input
                type="text"
                maxLength={30}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por nombre de usuario"
                className="h-[48px] w-full rounded-[10px] border border-[rgba(27,37,75,0.5)] bg-transparent px-4 font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[16px] font-normal text-[rgb(32,34,39)] shadow-none outline-none transition placeholder:text-[rgba(27,37,75,0.5)] focus:border-[#3860fb] focus:ring-1 focus:ring-[#3860fb]"
              />
              {searching && (
                <Loader2 className="pointer-events-none absolute right-3 top-3.5 size-5 animate-spin text-muted-foreground" />
              )}
              {!searching && query.length > 0 && (
                <button
                  type="button"
                  aria-label="Limpiar búsqueda"
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-3.5 cursor-pointer rounded-full p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              )}
              {query.trim().length >= 2 && !searching && (
                <div
                  className={`absolute left-0 top-[54px] z-10 w-full ${
                    results.length > 0
                      ? "max-h-[220px] overflow-y-auto rounded-xl border border-border bg-popover p-1.5 shadow-lg"
                      : "flex items-center justify-center rounded-[20px] border border-[rgba(27,37,75,0.12)] bg-white py-2.5 px-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                  }`}
                >
                  {results.length > 0 ? (
                    results.map((u) => <UserRow key={u.id} user={u} onSelect={pick} compact />)
                  ) : (
                    <span className="font-['Builder_Sans',sans-serif] text-[14px] font-normal leading-[19.6px] text-[rgb(106,111,129)] antialiased">
                      Sin resultados
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-1 flex-col overflow-hidden">
              <div className="mb-2">
                <span className="font-['Builder_Sans',sans-serif] text-[16px] font-bold leading-[22.4px] text-[rgb(73,77,90)]">
                  Mis amistades ({DEFAULT_FRIENDS.length})
                </span>
              </div>

              <div
                className="flex flex-col overflow-y-auto hide-scrollbar friends-listbox-cap flex-1 pr-1"
                role="listbox"
                aria-label={`Mis amistades (${DEFAULT_FRIENDS.length})`}
              >
                {(query.trim().length > 0
                  ? DEFAULT_FRIENDS.filter(
                      (u) =>
                        u.username.toLowerCase().includes(query.toLowerCase()) ||
                        u.displayName.toLowerCase().includes(query.toLowerCase()),
                    )
                  : DEFAULT_FRIENDS
                ).map((u) => (
                  <div
                    key={u.id}
                    className="flex flex-row items-center gap-[12px] p-[6px] width-full cursor-pointer shrink-0 bg-none hover:bg-[rgba(27,37,75,0.06)]"
                    role="option"
                    tabIndex={0}
                    aria-selected={false}
                    aria-label={u.username}
                    style={{ borderRadius: "12px" }}
                    onClick={() => pick(u)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        pick(u);
                      }
                    }}
                  >
                    <Avatar user={u} size={36} />
                    <div className="flex flex-row items-center gap-xsmall min-w-0">
                      <span className="font-['Builder_Sans',sans-serif] text-[16px] font-normal leading-[20px] text-[rgb(32,34,39)] truncate">
                        {u.username}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && selected && (
          <div className="text-center">
            <div className="mx-auto mb-3 w-fit">
              <Avatar user={selected} size={80} />
            </div>
            <p className="text-lg font-semibold text-foreground">{selected.displayName}</p>
            <div className="mt-6 flex items-center justify-center gap-2">
              <Coin className="size-14" />
              <input
                ref={amountRef}
                inputMode="numeric"
                aria-label="Cantidad de Robux"
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="0"
                className="w-32 border-none bg-transparent text-center text-5xl font-bold text-foreground outline-none placeholder:text-muted-foreground/50"
              />
            </div>

            {insufficient && (
              <p className="mt-2 text-sm font-medium text-destructive">Saldo insuficiente</p>
            )}
            <div className="mt-6 flex justify-center gap-2">
              {[25, 50, 100, 200].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setAmount(String(v))}
                  className="flex items-center gap-1.5 rounded-lg bg-[#c9c9ce] px-4 py-2 font-medium text-foreground transition-colors hover:bg-[#bcbcc2]"
                >
                  <Coin className="size-4" />
                  {v}
                </button>
              ))}
            </div>
            <button
              type="button"
              disabled={numeric <= 0 || insufficient}
              onClick={() => setStep(3)}
              className="mt-6 h-12 w-full rounded-lg bg-brand font-semibold text-brand-foreground transition-colors hover:bg-brand/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Siguiente
            </button>
            <p className="mt-4 text-sm text-muted-foreground">
              Los Robux se envían al instante sin comisiones
            </p>
          </div>
        )}

        {step === 3 && selected && (
          <div>
            <div className="rounded-xl bg-muted p-4 text-center">
              <div className="mx-auto mb-2 w-fit">
                <Avatar user={selected} size={64} />
              </div>
              <p className="font-semibold text-foreground">{selected.displayName}</p>
              <p className="text-sm text-muted-foreground">@{selected.username}</p>
              <div className="mt-3 flex justify-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Users className="size-4" /> 0 amistades en común
                </span>
                <span className="flex items-center gap-1.5">
                  <Info className="size-4" /> Se unió en {selected.joinedYear}
                </span>
              </div>
            </div>
            <div className="mt-4 rounded-xl bg-muted p-5 text-center">
              <div className="flex items-center justify-center gap-2">
                <Coin className="size-10" />
                <span className="text-5xl font-bold leading-none text-foreground">
                  {withCommas(numeric)}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                El destinatario recibirá {withCommas(numeric)} Robux.
              </p>
            </div>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                disabled={loading}
                onClick={confirm}
                className="flex h-11 flex-1 items-center justify-center rounded-lg bg-brand font-semibold text-brand-foreground transition-colors hover:bg-brand/90 disabled:opacity-70"
              >
                {loading ? <Loader2 className="size-5 animate-spin" /> : "Confirmar"}
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => setStep(2)}
                className="h-11 flex-1 rounded-lg bg-muted font-semibold text-foreground transition-colors hover:bg-border"
              >
                Editar
              </button>
            </div>
            <p className="mt-4 text-[11px] leading-snug text-muted-foreground">
              Necesitas una comprobación de edad o el consentimiento de tus padres para enviar
              Robux. Una vez que envíes Robux, no podrás cancelar la acción.
            </p>
          </div>
        )}

        {step === 4 && (
          <div className="flex flex-col items-center pt-3 pb-1 text-center">
            <CheckCircle2 className="size-[52px] text-[#393b44]" strokeWidth={1.5} />
            <p className="mt-4 font-['Builder_Sans',sans-serif] text-[16px] font-normal text-[#202227]">
              Enviaste {withCommas(sent)} Robux
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-7 h-[48px] w-full rounded-[12px] bg-[#3860fb] font-medium text-white transition-colors hover:bg-[#2f52eb]"
            >
              Aceptar
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
