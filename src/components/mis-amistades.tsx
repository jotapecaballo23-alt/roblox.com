import { useMemo, useState } from "react";

type Friend = {
  name: string;
  username: string;
  avatarUrl?: string;
  status: "Conectado" | "Sin conexión";
};

const friends: Friend[] = [
  {
    name: "Chiarita",
    username: "Chiarita171",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-03A7F94334AD10C453EDD6D277E23692-Png/150/150/AvatarHeadshot/Webp/noFilter",
    status: "Sin conexión",
  },
  {
    name: "morenaaa123455",
    username: "morenaaa123455",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-B20502E4FB6C3D9CE81F60AC039AAFD6-Png/150/150/AvatarHeadshot/Webp/noFilter",
    status: "Sin conexión",
  },
  { name: "gurila", username: "uvajeja", status: "Sin conexión" },
  {
    name: "ll90ll",
    username: "Pualucin",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-BAABD42C23E481D6EC669CF6331386C4-Png/150/150/AvatarHeadshot/Webp/noFilter",
    status: "Sin conexión",
  },
  {
    name: "chini",
    username: "cloe_23246",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-965A454AF94FD7F8EC4CDB8C04F6192E-Png/150/150/AvatarHeadshot/Webp/noFilter",
    status: "Sin conexión",
  },
  {
    name: "scarley437",
    username: "scarley437",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-776EBC028147C0854DC84CE24CDB3A27-Png/150/150/AvatarHeadshot/Webp/noFilter",
    status: "Sin conexión",
  },
  {
    name: "CHERRY",
    username: "EspartaOfficial1",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-313DBDE9A8CB2A117DA0019A1CC15C3C-Png/150/150/AvatarHeadshot/Webp/noFilter",
    status: "Conectado",
  },
  {
    name: "Yaremixita",
    username: "Y4r3m1pr0",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-FF35A81CB5506679459D38BE31F52320-Png/150/150/AvatarHeadshot/Webp/noFilter",
    status: "Sin conexión",
  },
  {
    name: "IVANZZZZZ129",
    username: "IVANZZZZZ129",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-F8444CB70957C84B86971C3BD9AC5475-Png/150/150/AvatarHeadshot/Webp/noFilter",
    status: "Sin conexión",
  },
  {
    name: "eltorpedo2203",
    username: "eltorpedo2203",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-AD1102DEFFCADED2BF1507344B3D4BE3-Png/150/150/AvatarHeadshot/Webp/noFilter",
    status: "Sin conexión",
  },
  {
    name: "quirino4486",
    username: "quirino4486",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-054C75BB091F7C477849FD7BBDA3272F-Png/150/150/AvatarHeadshot/Webp/noFilter",
    status: "Sin conexión",
  },
  {
    name: "lucas184987",
    username: "lucas184987",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-9F1A4C05C7E4D081EDE77F9EC67BAB16-Png/150/150/AvatarHeadshot/Webp/noFilter",
    status: "Sin conexión",
  },
  {
    name: "Bique105",
    username: "Bique1058",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-1E41553AEDDB39824C40A5EBBF7F17D5-Png/150/150/AvatarHeadshot/Webp/noFilter",
    status: "Sin conexión",
  },
  {
    name: "pepa_lamaspotaxie8",
    username: "pepa_lamaspotaxie8",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-007C02449116299A561EFD8D166827CD-Png/150/150/AvatarHeadshot/Webp/noFilter",
    status: "Sin conexión",
  },
  {
    name: "Aitana222",
    username: "DglAitanael24",
    avatarUrl:
      "https://tr.rbxcdn.com/30DAY-AvatarHeadshot-62D8D41D055501A5A94D85250D990D73-Png/150/150/AvatarHeadshot/Webp/noFilter",
    status: "Sin conexión",
  },
];

function UnavailableAvatar() {
  return (
    <svg viewBox="0 0 90 90" className="size-full" aria-hidden="true">
      <path d="M0 0h90v90H0z" fill="#fff" />
      <g
        opacity=".1"
        fill="none"
        stroke="#000"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit="10"
      >
        <circle cx="45" cy="48.8" r="10" />
        <path d="m38 41.7 14 14.1M32.5 23.5h-4v4M28.5 62.5v4h4M28.5 31.8v6M28.5 42v6M28.5 52.2v6M57.5 66.5h4v-4M61.5 58.2v-6M61.5 48v-6M61.5 37.8v-4M36.8 66.5h6M47.2 66.5h6M36.8 23.5h6M47.2 23.5h4M51.4 23.6l3.5 3.5M57.9 30.1l3.5 3.5M51.2 23.8v3M58.5 33.8h3M51.2 30.2v3.6h3.6" />
      </g>
    </svg>
  );
}

function MoreInfoIcon() {
  return (
    <svg
      viewBox="0 283 28 22"
      className="inline-block size-5 align-[-4px] text-[#767985]"
      fill="currentColor"
      aria-hidden="true"
    >
      <g id="moreinfo">
        <g id="XMLID_144_">
          <path
            id="XMLID_145_"
            d="M14 305c-6.1 0-11-4.9-11-11s4.9-11 11-11 11 4.9 11 11-4.9 11-11 11m0-20c-5 0-9 4-9 9s4 9 9 9 9-4 9-9-4-9-9-9"
          />
        </g>
        <g id="XMLID_142_">
          <path
            id="XMLID_143_"
            d="M14 300c-.3 0-.5-.1-.7-.3s-.3-.5-.3-.7.1-.5.3-.7c.4-.4 1-.4 1.4 0 .2.2.3.4.3.7s-.1.5-.3.7-.4.3-.7.3"
          />
        </g>
        <g id="XMLID_140_">
          <path
            id="XMLID_141_"
            d="M14 297c-.6 0-1-.4-1-1 0-2.1 1.2-3 2.1-3.8.7-.6.9-.8.9-1.2 0-1.1-.9-2-2-2s-2 .9-2 2c0 .6-.4 1-1 1s-1-.4-1-1c0-2.2 1.8-4 4-4s4 1.8 4 4c0 1.4-.9 2.2-1.7 2.8S15 294.9 15 296c0 .6-.4 1-1 1"
          />
        </g>
      </g>
    </svg>
  );
}

function FriendsSearchIcon() {
  return (
    <svg
      viewBox="0 30 26 24"
      className="size-5 shrink-0 text-[#494d5a]"
      fill="currentColor"
      aria-hidden="true"
    >
      <g id="search">
        <g id="XMLID_39_">
          <path
            id="XMLID_40_"
            d="M12 49c-5 0-9-4-9-9s4-9 9-9 9 4 9 9-4 9-9 9m0-16c-3.9 0-7 3.1-7 7s3.1 7 7 7 7-3.1 7-7-3.1-7-7-7"
          />
        </g>
        <g id="XMLID_37_">
          <path
            id="XMLID_38_"
            d="M24 53c-.3 0-.5-.1-.7-.3l-6-6c-.4-.4-.4-1 0-1.4s1-.4 1.4 0l6 6c.4.4.4 1 0 1.4-.2.2-.4.3-.7.3"
          />
        </g>
        <g id="XMLID_35_">
          <path
            id="XMLID_36_"
            d="M16 41c-.6 0-1-.4-1-1 0-1.7-1.3-3-3-3-.6 0-1-.4-1-1s.4-1 1-1c2.8 0 5 2.2 5 5 0 .6-.4 1-1 1"
          />
        </g>
      </g>
    </svg>
  );
}

export function MisAmistades() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"Todos" | "Confiable">("Todos");
  const [tab, setTab] = useState("Amigos");

  const visibleFriends = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return friends.filter(
      (friend) =>
        (filter === "Todos" || friend.status === "Conectado") &&
        (!normalized ||
          friend.name.toLowerCase().includes(normalized) ||
          friend.username.toLowerCase().includes(normalized)),
    );
  }, [filter, query]);

  return (
    <main
      className={`mx-auto w-full max-w-[970px] px-5 py-10 sm:px-0 ${tab === "Amigos" ? "" : "pb-[500px]"}`}
    >
      <h1 id="mis-amistades-heading" className="-mt-2.5 flex h-[30px] items-center">
        <img
          id="mis-amistades-title-image"
          src="/images/mis-amistades.svg"
          alt="Mis amistades"
          width={230}
          height={30}
          className="h-[30px] w-[230px] object-contain object-left select-none"
          draggable={false}
        />
      </h1>

      <div className="mt-4 grid grid-cols-4 bg-[#f7f7f8] font-['Builder_Sans',sans-serif]">
        {["Amigos", "Siguiendo", "Seguidores", "Solicitudes"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={`h-10 border-b-[3.5px] font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-medium leading-4 text-[#202227] ${tab === item ? "border-[#202227]" : "border-transparent hover:border-[#b7b8c0]"}`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-['Builder_Sans',sans-serif] text-[24px] font-bold leading-7 text-[#202227]">
          {tab === "Amigos" ? `Amigos (${friends.length})` : `${tab} (0)`} <MoreInfoIcon />
        </h2>
        {tab === "Amigos" && (
          <label className="flex h-9 w-full max-w-[300px] items-center gap-2 rounded-lg border border-[#b7b8c0] bg-[#f2f3f5] px-3 text-[#494d5a] focus-within:border-[#202227]">
            <FriendsSearchIcon />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-light leading-[22px] text-[#494d5a] outline-none placeholder:text-[#494d5a]"
              placeholder="Buscar amigos"
              aria-label="Buscar amigos"
            />
          </label>
        )}
      </div>

      {tab === "Amigos" ? (
        <>
          <div className="mt-5 flex gap-2">
            {(["Todos", "Confiable"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`inline-flex h-8 items-center justify-center rounded-full font-['Builder_Sans',sans-serif] text-[14px] font-semibold leading-[14px] ${item === "Todos" ? "w-[62px]" : "w-[86px]"} ${filter === item ? "bg-[#202227] text-[#f7f7f8]" : "bg-[#e4e5eb] text-[#202227]"}`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
            {visibleFriends.map((friend) => (
              <article
                key={friend.name}
                className="flex h-[120px] items-center gap-4 bg-[#f7f7f8] p-3"
              >
                <div className="relative size-24 shrink-0 overflow-hidden rounded-full bg-white">
                  {friend.avatarUrl ? (
                    <img
                      src={friend.avatarUrl}
                      alt=""
                      className="size-full bg-[#e4e5eb] object-cover"
                    />
                  ) : (
                    <UnavailableAvatar />
                  )}
                  {friend.status === "Conectado" && (
                    <span
                      className="absolute bottom-0 right-0 flex size-7 items-center justify-center rounded-full border-2 border-white bg-[#00a2ff] text-sm font-bold text-white"
                      aria-label="En línea"
                    >
                      ●
                    </span>
                  )}
                </div>
                <div className="mb-10 min-w-0 font-['Builder_Sans',sans-serif] text-[#202227]">
                  <h3 className="truncate text-[16px] font-medium leading-[normal]">
                    {friend.name}
                  </h3>
                  <p className="truncate text-[12px] font-normal leading-[15.6px] text-[#494d5a]">
                    @{friend.username}
                  </p>
                  <p className="text-[12px] font-normal leading-[15.6px] text-[#494d5a]">
                    {friend.status}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </>
      ) : (
        <p className="mt-12 text-center font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-normal leading-[normal] text-[#494d5a]">
          Sin resultados.
        </p>
      )}
    </main>
  );
}
