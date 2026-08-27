import { useEffect, useState } from "react";
import { RobuxIcon } from "@/components/robux-icon";

export type Pack = {
  amount: number;
  old: number;
  bonus: number;
  price: string;
};

type Stage = "method" | "loading" | "authorizing" | "done";

function Coin({ className = "size-6" }: { className?: string }) {
  return <RobuxIcon className={className} />;
}

function Steps({ active }: { active: number }) {
  return (
    <div className="flex items-center justify-center gap-2">
      {[1, 2, 3].map((n) => (
        <div key={n} className="flex items-center gap-2">
          <span
            className={`flex size-6 items-center justify-center rounded-full text-xs font-semibold ${
              n === active ? "bg-success text-background" : "bg-muted text-muted-foreground"
            }`}
          >
            {n}
          </span>
          {n < 3 && <span className="h-px w-16 bg-border" />}
        </div>
      ))}
    </div>
  );
}

function VisaMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="32" viewBox="0 0 44 32" fill="none">
      <path
        fill="#fff"
        stroke="#d9d9d9"
        d="M39 2.5H5A2.5 2.5 0 0 0 2.5 5v22A2.5 2.5 0 0 0 5 29.5h34a2.5 2.5 0 0 0 2.5-2.5V5A2.5 2.5 0 0 0 39 2.5Z"
      />
      <path
        fill="#172b85"
        fillRule="evenodd"
        d="M14.143 20.968H11.72L9.903 13.89c-.086-.325-.27-.613-.539-.749a7.8 7.8 0 0 0-2.221-.749v-.272h3.903c.54 0 .943.409 1.01.884L13 18.11l2.422-5.99h2.356zm4.981 0h-2.288l1.884-8.847h2.289zm4.846-6.396c.067-.477.47-.75.942-.75a4.2 4.2 0 0 1 2.222.409l.404-1.905a5.7 5.7 0 0 0-2.087-.41c-2.221 0-3.837 1.226-3.837 2.927 0 1.294 1.145 1.973 1.953 2.383.874.408 1.21.68 1.143 1.088 0 .612-.673.885-1.345.885-.809 0-1.617-.204-2.356-.545l-.404 1.906c.808.34 1.682.476 2.49.476 2.49.068 4.039-1.157 4.039-2.994 0-2.315-3.165-2.45-3.165-3.47m11.173 6.396-1.817-8.847h-1.952c-.404 0-.808.272-.943.68l-3.365 8.167h2.356l.47-1.293h2.895l.27 1.293zm-3.432-6.465.672 3.335h-1.885z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function MasterCardMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="32" viewBox="0 32 44 32" fill="none">
      <path
        fill="#fff"
        stroke="#d9d9d9"
        d="M39 34.5H5A2.5 2.5 0 0 0 2.5 37v22A2.5 2.5 0 0 0 5 61.5h34a2.5 2.5 0 0 0 2.5-2.5V37a2.5 2.5 0 0 0-2.5-2.5Z"
      />
      <path
        fill="#ed0006"
        fillRule="evenodd"
        d="M27.345 55.94c4.307 0 7.798-3.605 7.798-8.053s-3.491-8.054-7.798-8.054c-1.93 0-3.697.725-5.06 1.924a7.62 7.62 0 0 0-5.058-1.924c-4.307 0-7.798 3.606-7.798 8.054s3.491 8.053 7.798 8.053c1.93 0 3.697-.724 5.059-1.924a7.62 7.62 0 0 0 5.059 1.924"
        clipRule="evenodd"
      />
      <path
        fill="#f9a000"
        fillRule="evenodd"
        d="M22.286 54.016a8.15 8.15 0 0 0 2.74-6.13 8.15 8.15 0 0 0-2.74-6.129 7.62 7.62 0 0 1 5.058-1.924c4.308 0 7.8 3.606 7.8 8.054s-3.492 8.053-7.8 8.053a7.62 7.62 0 0 1-5.058-1.924"
        clipRule="evenodd"
      />
      <path
        fill="#ff5e00"
        fillRule="evenodd"
        d="M22.286 54.016a8.15 8.15 0 0 0 2.74-6.13 8.15 8.15 0 0 0-2.74-6.129 8.15 8.15 0 0 0-2.74 6.13 8.15 8.15 0 0 0 2.74 6.13"
        clipRule="evenodd"
      />
    </svg>
  );
}

function DiscoverMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="32" viewBox="0 64 44 32" fill="none">
      <path
        fill="#fff"
        stroke="#d9d9d9"
        d="M39 66.5H5A2.5 2.5 0 0 0 2.5 69v22A2.5 2.5 0 0 0 5 93.5h34a2.5 2.5 0 0 0 2.5-2.5V69a2.5 2.5 0 0 0-2.5-2.5Z"
      />
      <path
        fill="#000"
        fillRule="evenodd"
        d="M37.126 77.213c1.242 0 1.925.564 1.925 1.63.062.814-.497 1.504-1.242 1.63l1.677 2.318h-1.304l-1.428-2.256h-.124v2.256h-1.056v-5.578zm-.496 2.57h.31c.683 0 .994-.314.994-.878 0-.501-.31-.815-.994-.815h-.31zM31.91 82.79h2.98v-.94h-1.924v-1.504h1.862v-.94h-1.862v-1.254h1.924v-.94h-2.98zm-3.105-1.817-1.428-3.761h-1.117l2.297 5.704h.559l2.297-5.704h-1.117zm-12.603-.94c0 1.566 1.241 2.883 2.794 2.883.496 0 .93-.126 1.365-.314V81.35c-.31.376-.745.626-1.241.626-.994 0-1.8-.752-1.8-1.755v-.125c-.063-1.003.744-1.88 1.738-1.943.496 0 .993.25 1.303.627v-1.254c-.372-.25-.869-.313-1.303-.313-1.615-.126-2.857 1.19-2.857 2.82m-1.925-.69c-.621-.25-.808-.376-.808-.69.063-.376.373-.69.746-.626.31 0 .62.188.869.438l.559-.752c-.435-.376-.994-.627-1.553-.627-.869-.062-1.614.627-1.676 1.505v.062c0 .752.31 1.191 1.304 1.505.248.062.497.188.745.313a.66.66 0 0 1 .31.564c0 .439-.372.815-.745.815h-.062c-.497 0-.931-.313-1.117-.752l-.683.69c.372.689 1.117 1.065 1.862 1.065.994.063 1.8-.69 1.863-1.692v-.189c-.062-.752-.372-1.128-1.614-1.63m-3.601 3.447h1.055v-5.578h-1.055zM5.77 77.213h1.863a2.72 2.72 0 0 1 2.608 2.82c0 .815-.373 1.567-.994 2.132-.558.438-1.241.689-1.924.626H5.77zm1.366 4.638c.497.063 1.056-.125 1.428-.439.373-.376.56-.877.56-1.441 0-.502-.187-1.003-.56-1.38-.372-.313-.93-.5-1.428-.438h-.31v3.698z"
        clipRule="evenodd"
      />
      <path
        fill="#fd6020"
        fillRule="evenodd"
        d="M23.529 77.083a2.86 2.86 0 0 0-2.856 2.884 2.957 2.957 0 0 0 2.856 2.946c1.614.062 2.856-1.254 2.918-2.884-.062-1.63-1.304-2.946-2.918-2.946"
        clipRule="evenodd"
      />
      <path fill="#fd6020" d="M19 93h20a2 2 0 0 0 2-2v-5z" />
    </svg>
  );
}

function AmexMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="32" viewBox="0 96 44 32" fill="none">
      <path
        fill="#1f72cd"
        stroke="#d9d9d9"
        d="M39 98.5H5a2.5 2.5 0 0 0-2.5 2.5v22a2.5 2.5 0 0 0 2.5 2.5h34a2.5 2.5 0 0 0 2.5-2.5v-22a2.5 2.5 0 0 0-2.5-2.5Z"
      />
      <path
        fill="#fff"
        fillRule="evenodd"
        d="m9.171 107.917-3.742 8.454h4.48l.555-1.348h1.27l.555 1.348h4.932v-1.029l.44 1.029h2.55l.44-1.05v1.05h10.256l1.247-1.313 1.168 1.313 5.268.011-3.755-4.214 3.755-4.251h-5.187l-1.213 1.288-1.131-1.288H19.9l-.958 2.182-.98-2.182h-4.471v.994l-.498-.994zm15.316 1.2h5.89l1.8 1.987 1.86-1.987h1.802l-2.737 3.049 2.737 3.014h-1.883l-1.802-2.009-1.869 2.009h-5.798zm1.454 2.364v-1.108l3.675-.001 1.604 1.771-1.675 1.781h-3.604v-1.209h3.213v-1.234zm-15.903-2.364h2.184l2.482 5.733v-5.733h2.393l1.917 4.111 1.767-4.111h2.38v6.067h-1.448l-.012-4.754-2.111 4.754h-1.296l-2.123-4.754v4.754h-2.98l-.565-1.36H9.574l-.564 1.359H7.414zm.057 3.45 1.005-2.423 1.005 2.423z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function PaypalMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="44"
      height="32"
      viewBox="0 160 44 32"
      fill="none"
    >
      <path
        fill="#fff"
        stroke="#d9d9d9"
        d="M39 162.5H5a2.5 2.5 0 0 0-2.5 2.5v22a2.5 2.5 0 0 0 2.5 2.5h34a2.5 2.5 0 0 0 2.5-2.5v-22a2.5 2.5 0 0 0-2.5-2.5Z"
      />
      <path
        fill="#253b80"
        fillRule="evenodd"
        d="M13.314 179.781h-1.777a.25.25 0 0 0-.245.213l-.719 4.654a.15.15 0 0 0 .147.174h.849c.121 0 .225-.09.244-.213l.194-1.255a.25.25 0 0 1 .244-.213h.562c1.172 0 1.847-.578 2.024-1.725.08-.501.003-.895-.227-1.172-.252-.303-.7-.463-1.296-.463m.206 1.7c-.098.651-.585.651-1.056.651h-.269l.188-1.216a.15.15 0 0 1 .147-.128h.123c.32 0 .624 0 .78.187.094.112.122.277.087.506m5.109-.021h-.852a.15.15 0 0 0-.146.128l-.038.243-.06-.088c-.184-.273-.594-.365-1.005-.365-.94 0-1.744.728-1.9 1.748-.082.509.034.996.317 1.335.26.312.63.442 1.072.442.758 0 1.178-.497 1.178-.497l-.038.241a.15.15 0 0 0 .146.175h.767c.122 0 .225-.09.244-.213l.46-2.974a.15.15 0 0 0-.145-.175m-1.187 1.692c-.082.496-.468.829-.96.829-.248 0-.445-.081-.572-.234-.126-.152-.174-.369-.134-.611.077-.492.47-.836.954-.836.242 0 .439.082.568.237.13.156.181.374.144.615m4.866-1.692h.855c.12 0 .19.137.122.237l-2.846 4.193a.25.25 0 0 1-.203.109h-.854c-.12 0-.19-.139-.121-.239l.886-1.277-.943-2.823a.15.15 0 0 1 .141-.2h.84c.11 0 .206.073.238.18l.5 1.705 1.18-1.774a.25.25 0 0 1 .204-.111"
        clipRule="evenodd"
      />
      <path
        fill="#179bd7"
        fillRule="evenodd"
        d="m31.583 184.648.73-4.739a.15.15 0 0 1 .146-.128h.822c.09 0 .16.083.145.175l-.719 4.653a.25.25 0 0 1-.244.213h-.734a.15.15 0 0 1-.146-.174m-5.588-4.867h-1.778a.25.25 0 0 0-.244.213l-.719 4.654a.15.15 0 0 0 .146.174h.913a.174.174 0 0 0 .17-.149l.204-1.319a.25.25 0 0 1 .244-.213h.563c1.171 0 1.847-.578 2.024-1.725.08-.501.003-.896-.227-1.172-.253-.303-.7-.463-1.296-.463m.206 1.7c-.098.651-.585.651-1.056.651h-.268l.188-1.216a.15.15 0 0 1 .146-.128h.123c.32 0 .624 0 .78.187.094.112.122.277.087.506m5.108-.021h-.85a.15.15 0 0 0-.147.128l-.037.243-.06-.088c-.184-.273-.595-.365-1.005-.365-.941 0-1.744.728-1.9 1.748-.082.509.033.996.316 1.335.26.312.63.442 1.072.442.758 0 1.179-.497 1.179-.497l-.038.241a.15.15 0 0 0 .146.175h.767c.121 0 .225-.09.244-.213l.46-2.974a.15.15 0 0 0-.147-.175m-1.186 1.692c-.082.496-.469.829-.96.829-.248 0-.446-.081-.573-.234-.125-.152-.173-.369-.133-.611.077-.492.469-.836.954-.836.242 0 .438.082.568.237.13.156.181.374.144.615"
        clipRule="evenodd"
      />
      <path
        fill="#253b80"
        d="m19.894 178.116.218-1.417-.487-.012H17.3l1.616-10.457a.14.14 0 0 1 .045-.082.13.13 0 0 1 .086-.033h3.92c1.302 0 2.2.277 2.669.822.22.256.36.524.427.818.071.309.073.678.003 1.128l-.005.033v.288l.22.128q.276.15.445.346.283.33.361.827c.053.339.036.743-.051 1.199-.1.526-.263.984-.482 1.358a2.8 2.8 0 0 1-.762.854c-.291.21-.637.37-1.027.473q-.571.15-1.284.151h-.306c-.218 0-.43.08-.596.224a.95.95 0 0 0-.31.567l-.024.127-.386 2.498-.018.092c-.004.029-.012.043-.024.053a.06.06 0 0 1-.04.015z"
      />
      <path
        fill="#179bd7"
        d="M26.49 168.949a7 7 0 0 1-.04.235c-.518 2.71-2.286 3.646-4.545 3.646h-1.15a.56.56 0 0 0-.552.483l-.59 3.812-.166 1.08a.3.3 0 0 0 .29.348h2.04a.494.494 0 0 0 .485-.423l.02-.105.384-2.488.025-.137a.49.49 0 0 1 .485-.423h.305c1.976 0 3.523-.819 3.975-3.19.19-.99.091-1.817-.408-2.398a2 2 0 0 0-.559-.44"
      />
      <path
        fill="#222d65"
        d="M25.948 168.73a3.5 3.5 0 0 0-.502-.114 6 6 0 0 0-1.014-.076h-3.073a.5.5 0 0 0-.212.049.5.5 0 0 0-.272.374l-.654 4.226-.019.124a.56.56 0 0 1 .552-.483h1.15c2.26 0 4.028-.937 4.545-3.646q.022-.12.04-.234a2.7 2.7 0 0 0-.54-.22"
      />
      <path
        fill="#253b80"
        d="M20.875 168.963a.5.5 0 0 1 .484-.423h3.073q.548 0 1.014.076a4 4 0 0 1 .619.151q.228.076.425.183c.154-1.002-.002-1.683-.532-2.301-.584-.679-1.64-.97-2.99-.97h-3.92a.56.56 0 0 0-.554.483l-1.633 10.565a.342.342 0 0 0 .333.398h2.42l.607-3.936z"
      />
    </svg>
  );
}

function RobloxMark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="44"
      height="32"
      viewBox="0 192 44 32"
      fill="none"
    >
      <path
        fill="#232527"
        stroke="#d9d9d9"
        d="M39 194.5H5a2.5 2.5 0 0 0-2.5 2.5v22a2.5 2.5 0 0 0 2.5 2.5h34a2.5 2.5 0 0 0 2.5-2.5v-22a2.5 2.5 0 0 0-2.5-2.5Z"
      />
      <path
        fill="#fff"
        d="m16.767 198.936-3.83 14.297 14.296 3.831 3.83-14.297zm6.696 11.598-3.995-1.071 1.07-3.995 3.997 1.071z"
      />
    </svg>
  );
}

function OtherCardMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="32" viewBox="0 0 44 32" fill="none">
      <g transform="translate(0,-226.5)">
        <path
          fill="#a4a4a4"
          stroke="#d9d9d9"
          d="M39 226.5H5a2.5 2.5 0 0 0-2.5 2.5v22a2.5 2.5 0 0 0 2.5 2.5h34a2.5 2.5 0 0 0 2.5-2.5v-22a2.5 2.5 0 0 0-2.5-2.5Z"
        />
        <path fill="#343434" stroke="#343434" strokeWidth="0.5" d="M40.75 231.75H3.25v5.5h37.5z" />
        <path fill="#d9d9d9" d="M18.076 247.539H5.014v2.051h13.062z" />
      </g>
    </svg>
  );
}

const METHODS = [
  {
    id: "card",
    label: "Tarjeta de crédito o débito",
    logos: (
      <>
        <VisaMark />
        <MasterCardMark />
        <DiscoverMark />
        <AmexMark />
      </>
    ),
  },
  {
    id: "paypal",
    label: "Paypal",
    logos: <PaypalMark />,
  },
  {
    id: "gift",
    label: "Canjear tarjetas de Roblox",
    logos: <RobloxMark />,
  },
  {
    id: "other",
    label: "Otro",
    logos: <OtherCardMark />,
  },
] as const;

// ── SVG SYMBOLS SPRITE FOR PAYPAL MODAL ───────────────────────────────────────
function PayPalSvgSprite() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" className="absolute hidden">
      <defs>
        <symbol id="xo:icons:chevron-down-v5" fill="currentColor" viewBox="0 0 24 24">
          <path d="m20.03 9.53-7.5 7.5a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 1 1 1.06-1.06L12 15.44l6.97-6.97a.75.75 0 0 1 1.06 1.06"></path>
        </symbol>
        <symbol id="xo:icons:add" fill="currentColor" viewBox="0 0 24 24">
          <path d="M13 5a1 1 0 1 0-2 0v6H5a1 1 0 1 0 0 2h6v6a1 1 0 1 0 2 0v-6h6a1 1 0 1 0 0-2h-6z"></path>
        </symbol>
        <symbol id="xo:icons:shop-v5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.5 6h-3a4.5 4.5 0 1 0-9 0h-3A1.5 1.5 0 0 0 3 7.5v12.75a1.5 1.5 0 0 0 1.5 1.5h15a1.5 1.5 0 0 0 1.5-1.5V7.5A1.5 1.5 0 0 0 19.5 6M12 3a3 3 0 0 1 3 3H9a3 3 0 0 1 3-3m7.5 17.25h-15V7.5h3V9A.75.75 0 0 0 9 9V7.5h6V9a.75.75 0 1 0 1.5 0V7.5h3z"></path>
        </symbol>
        <symbol id="xo:icons:block" fill="none" viewBox="0 0 24 24">
          <g id="xo:icons:Group 36" stroke="#9198a0">
            <rect
              id="xo:icons:radio"
              width="23"
              height="23"
              x=".5"
              y=".5"
              fill="transparent"
              rx="11.5"
            ></rect>
            <path id="xo:icons:Vector 1" d="M3.86814 20.1317 20.1316 3.86827"></path>
          </g>
        </symbol>
      </defs>
    </svg>
  );
}

// ── PAYPAL FLOATING MODAL (EXACT SPEC FROM PROMPT) ───────────────────────────
type PaymentInstrument = {
  id: string;
  name: string;
  type: string;
  lastDigits: string;
  imgSrc: string;
  imgSrcSet: string;
  showPrice?: boolean;
};

const INSTRUMENTS: PaymentInstrument[] = [
  {
    id: "CC-ZQQ7SXG82ATXC",
    name: "Visa debito Banco Ciudad",
    type: "Débito",
    lastDigits: "0317",
    imgSrc:
      "https://pics.paypal.com/00/s/OTY5WDE1MzZYUE5H/p/YjQ0NDE3ZmUtMGE1NC00MzdmLWE3MWEtNGI4OTA4MzI2MTFj/image_0.png?format=auto&width=128&quality=85",
    imgSrcSet:
      "https://pics.paypal.com/00/s/OTY5WDE1MzZYUE5H/p/YjQ0NDE3ZmUtMGE1NC00MzdmLWE3MWEtNGI4OTA4MzI2MTFj/image_0.png?format=auto&width=64&quality=85 1x, https://pics.paypal.com/00/s/OTY5WDE1MzZYUE5H/p/YjQ0NDE3ZmUtMGE1NC00MzdmLWE3MWEtNGI4OTA4MzI2MTFj/image_0.png?format=auto&width=128&quality=85 2x",
    showPrice: true,
  },
  {
    id: "CC-G9N4UPADNRVEA",
    name: "Banco de la Nacion Argentina",
    type: "Débito",
    lastDigits: "4005",
    imgSrc:
      "https://pics.paypal.com/00/s/OTY5WDE1MzZYSlBH/p/MjZlMjllNTUtMTQ4OC00YjA1LWI4ODYtOWZhODQ2ZDJjMWVm/image_0.png?format=auto&width=128&quality=85",
    imgSrcSet:
      "https://pics.paypal.com/00/s/OTY5WDE1MzZYSlBH/p/MjZlMjllNTUtMTQ4OC00YjA1LWI4ODYtOWZhODQ2ZDJjMWVm/image_0.png?format=auto&width=64&quality=85 1x, https://pics.paypal.com/00/s/OTY5WDE1MzZYSlBH/p/MjZlMjllNTUtMTQ4OC00YjA1LWI4ODYtOWZhODQ2ZDJjMWVm/image_0.png?format=auto&width=128&quality=85 2x",
    showPrice: false,
  },
  {
    id: "CC-TQTTRPJM6BQK8",
    name: "Tarjeta Prepaga Mercado Pago",
    type: "Cuenta",
    lastDigits: "6931",
    imgSrc:
      "https://pics.paypal.com/00/s/OTY5WDE1MzZYSlBH/p/ZmNkM2JkYzUtNDhkYi00YTBiLWI3OWQtMDRmYWI5YTAzZjUy/image_0.png?format=auto&width=128&quality=85",
    imgSrcSet:
      "https://pics.paypal.com/00/s/OTY5WDE1MzZYSlBH/p/ZmNkM2JkYzUtNDhkYi00YTBiLWI3OWQtMDRmYWI5YTAzZjUy/image_0.png?format=auto&width=64&quality=85 1x, https://pics.paypal.com/00/s/OTY5WDE1MzZYSlBH/p/ZmNkM2JkYzUtNDhkYi00YTBiLWI3OWQtMDRmYWI5YTAzZjUy/image_0.png?format=auto&width=128&quality=85 2x",
    showPrice: false,
  },
];

function PayPalModal({
  pack,
  onClose,
  onSubmit,
}: {
  pack: Pack;
  onClose: () => void;
  onSubmit: () => void;
}) {
  const [selectedFI, setSelectedFI] = useState<string>("CC-ZQQ7SXG82ATXC");
  const [payWithOpen, setPayWithOpen] = useState<boolean>(true);
  const [orderInfoOpen, setOrderInfoOpen] = useState<boolean>(false);

  // Conversion rates (1 ARS = 0,00064 USD => ~1562.5 ARS per USD, so 199.99 USD * (1 / 0.00064) = 312,484.375 or scaled proportionally)
  const isArsConverted = selectedFI === "CC-G9N4UPADNRVEA" || selectedFI === "CC-TQTTRPJM6BQK8";

  // Parse pack price robustly (handling string formats like "49,99", "199.99", etc.)
  const numPrice = (() => {
    if (typeof pack.price === "number") return pack.price;
    const cleanStr = String(pack.price).trim().replace(",", ".");
    const parsed = parseFloat(cleanStr.replace(/[^0-9.]/g, ""));
    return isNaN(parsed) ? 199.99 : parsed;
  })();

  // Formatted ARS price based on PayPal exchange rate (1 ARS = 0.00063666667 USD, giving 49.99 USD -> 78.518,32 ARS and 199.99 USD -> 314.120,41 ARS)
  const arsAmount = (numPrice / 0.00063666667).toLocaleString("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  // Close on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4 overflow-y-auto animate-in fade-in duration-200"
      style={{
        fontFamily:
          '"PayPal Open Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      <PayPalSvgSprite />

      <div
        className="paypalopenfont_5639bd3e-module__2blzQa__className my-auto rounded-3xl overflow-hidden flex flex-col shadow-2xl"
        style={{
          width: "570px",
          height: "700px",
          maxWidth: "100%",
        }}
      >
        <div className="text-[#001435] h-full flex flex-col" data-color-theme="experimental">
          <div className="sm:overflow-hidden h-full flex flex-col">
            <div className="sm:flex sm:items-center sm:justify-center h-full">
              <div
                id="responsive-template"
                className="w-full h-full flex flex-col text-[#001435] rounded-3xl overflow-hidden"
                style={{
                  backgroundColor: "#f1f2f3",
                }}
              >
                {/* ── STICKY HEADER ── */}
                <div
                  className="sticky top-0 z-50 px-4 flex h-[60px] items-center justify-between text-[#545d68]"
                  style={{
                    borderStyle: "none",
                    backgroundColor: "#f1f2f3",
                  }}
                >
                  <div className="w-[72px]">
                    <a
                      data-fpti="modxo_review_page_profile_icon_clicked"
                      className="block cursor-pointer"
                      title="Seleccionar para ver tu perfil"
                    >
                      <span
                        className="flex aspect-square items-center justify-center rounded-full bg-white relative shrink-0 overflow-hidden border border-[#d2d5d8] text-[14px] size-8"
                        data-testid="user-avatar"
                      >
                        <img
                          className="aspect-square size-full object-cover"
                          alt="Seleccionar para ver tu perfil"
                          src="https://pics.paypal.com/00/s/MjAwWDIwMFhQTkc/p/Y2U0MzliYmUtZTYzYi00OTgyLTk2ZDktOTU0MGRiNDQ2M2I1/image_2.jpg"
                        />
                      </span>
                    </a>
                  </div>

                  <h1 className="h-full flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="85"
                      height="32"
                      fill="none"
                      className="w-[85px] h-[32px]"
                      viewBox="0 0 85 32"
                    >
                      <path
                        d="M84.22 4v20.92h-4.76V4h4.76Zm-6.52 7.06v13.88h-4.22v-1.2a5.7 5.7 0 0 1-4.04 1.65c-1 0-1.91-.19-2.76-.56a7.06 7.06 0 0 1-2.21-1.58 7.65 7.65 0 0 1-1.5-2.33 8.05 8.05 0 0 1-.52-2.92 7.56 7.56 0 0 1 2.02-5.25 6.69 6.69 0 0 1 2.2-1.55 6.53 6.53 0 0 1 2.77-.59c.8 0 1.53.15 2.22.45a5.5 5.5 0 0 1 1.82 1.2v-1.2h4.23Zm-7.49 10.1c.87 0 1.58-.29 2.13-.88.57-.6.86-1.35.86-2.28 0-.93-.29-1.69-.86-2.28a2.79 2.79 0 0 0-2.13-.89c-.86 0-1.58.3-2.15.9a3.2 3.2 0 0 0-.83 2.27c0 .93.27 1.69.83 2.28.57.59 1.29.89 2.15.89ZM55.67 4c1.25 0 2.32.18 3.2.53.89.35 1.64.84 2.25 1.47a6.9 6.9 0 0 1 1.99 4.92 6.9 6.9 0 0 1-2 4.91 6.27 6.27 0 0 1-2.24 1.47c-.88.36-1.95.53-3.2.53h-2.3v7.11h-4.84V4h7.13Zm-.7 9.53c.65 0 1.15-.07 1.5-.2a2.42 2.42 0 0 0 1.66-2.42c0-.77-.25-1.4-.75-1.86-.24-.22-.54-.4-.91-.52a3.94 3.94 0 0 0-1.5-.22h-1.6v5.22h1.6ZM30.7 11.06h5.25l3.57 6.66h.06l3.18-6.66h4.86L37.2 32h-4.84l4.75-9.58-6.41-11.36Zm-.94 0v13.88h-4.23v-1.2a5.7 5.7 0 0 1-4.04 1.65c-1 0-1.92-.19-2.76-.56a7.06 7.06 0 0 1-2.21-1.58 7.65 7.65 0 0 1-1.5-2.33A8.05 8.05 0 0 1 14.5 18a7.56 7.56 0 0 1 2.02-5.25 6.69 6.69 0 0 1 2.2-1.55 6.54 6.54 0 0 1 2.77-.59c.8 0 1.53.15 2.21.45.69.28 1.3.67 1.83 1.2v-1.2h4.23Zm-7.5 10.1c.87 0 1.58-.29 2.13-.88.58-.6.86-1.35.86-2.28a3.1 3.1 0 0 0-.86-2.28 2.8 2.8 0 0 0-2.13-.89c-.86 0-1.58.3-2.16.9a3.2 3.2 0 0 0-.83 2.27c0 .93.28 1.69.84 2.28.57.59 1.29.89 2.15.89ZM7.91 4c1.26 0 2.32.18 3.21.53.89.35 1.63.84 2.24 1.47a6.9 6.9 0 0 1 1.99 4.92 6.9 6.9 0 0 1-1.99 4.91 6.27 6.27 0 0 1-2.24 1.47c-.89.36-1.95.53-3.2.53h-2.3v7.11H.78V4H7.9Zm-.69 9.53c.65 0 1.15-.07 1.5-.2a2.42 2.42 0 0 0 1.66-2.42c0-.77-.25-1.4-.75-1.86-.24-.22-.54-.4-.91-.52a3.94 3.94 0 0 0-1.5-.22h-1.6v5.22h1.6Z"
                        fill="#000"
                      />
                    </svg>
                  </h1>

                  <div className="w-[72px] flex justify-end">
                    <button
                      type="button"
                      onClick={onClose}
                      className="p-1 rounded-full text-[#545d68] hover:text-[#001435] hover:bg-black/5 transition-colors"
                      aria-label="Cerrar modal"
                    >
                      <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* ── SCROLLABLE BODY / ACCORDION ── */}
                <div
                  className="flex-1 overflow-y-auto px-5 py-4"
                  style={{
                    borderStyle: "none",
                    backgroundColor: "#f1f2f3",
                    marginBottom: "30px",
                  }}
                >
                  <div data-testid="modules-accordion">
                    <div
                      className="rounded-2xl bg-white border border-[#e1e7eb] shadow-sm overflow-hidden"
                      data-orientation="vertical"
                    >
                      {/* Accordion Item: Pagar con */}
                      <div
                        data-state={payWithOpen ? "open" : "closed"}
                        data-orientation="vertical"
                        className="flex flex-col border-b border-[#e1e7eb] group/accordion-item"
                      >
                        <div className="group/trigger">
                          <h2 data-orientation="vertical" className="flex flex-1 m-0">
                            <button
                              type="button"
                              aria-expanded={payWithOpen}
                              onClick={() => setPayWithOpen(!payWithOpen)}
                              id="radix-_r_c_"
                              className="group/trigger w-full flex flex-1 items-center justify-between px-4 py-3.5 hover:bg-slate-50 transition-colors text-left"
                              data-dd-action-name="Pagar con Tab"
                            >
                              <div className="mr-2 flex grow gap-3">
                                <div
                                  aria-label="Pagar con"
                                  className="min-w-[68px] text-start font-bold text-[17px] text-[#001435]"
                                  data-dd-privacy="allow"
                                >
                                  Pagar con
                                </div>
                              </div>
                              <span className="mt-0.5">
                                <svg
                                  aria-hidden="true"
                                  className={`size-4 text-[#545d68] transition-transform duration-200 ${
                                    payWithOpen ? "rotate-180" : ""
                                  }`}
                                  focusable="false"
                                  data-testid="chevron-icon"
                                  id="chevronIcon"
                                >
                                  <use href="#xo:icons:chevron-down-v5"></use>
                                </svg>
                              </span>
                            </button>
                          </h2>
                        </div>

                        {payWithOpen && (
                          <div
                            id="radix-_r_d_"
                            role="region"
                            aria-labelledby="radix-_r_c_"
                            className="pb-2"
                          >
                            <fieldset
                              role="radiogroup"
                              aria-required="false"
                              dir="ltr"
                              className="grid divide-y divide-[#f0f2f5]"
                              aria-label="Seleccioná la forma de pago."
                            >
                              {INSTRUMENTS.map((inst) => {
                                const isChecked = selectedFI === inst.id;
                                return (
                                  <div
                                    key={inst.id}
                                    onClick={() => setSelectedFI(inst.id)}
                                    className={`flex items-center cursor-pointer transition-colors py-3 px-4 hover:bg-[#f8f9fa] ${
                                      isChecked ? "bg-[#f5f8ff]/50" : ""
                                    }`}
                                    data-dd-action-name={`Funding Instrument ${inst.name}`}
                                    data-testid={`row-${inst.id}`}
                                  >
                                    <div className="pe-3 flex items-center">
                                      <button
                                        type="button"
                                        role="radio"
                                        aria-checked={isChecked}
                                        className={`size-5 rounded-full border flex items-center justify-center transition-all ${
                                          isChecked
                                            ? "border-[#001435] bg-[#001435]"
                                            : "border-[#8c94a0] bg-white hover:border-[#001435]"
                                        }`}
                                        id={inst.id}
                                      >
                                        {isChecked && (
                                          <span className="size-2 rounded-full bg-white block" />
                                        )}
                                      </button>
                                    </div>

                                    <div className="grid w-full">
                                      <div className="flex items-start justify-between gap-2">
                                        <label
                                          className="flex-auto cursor-pointer"
                                          htmlFor={inst.id}
                                          id={`${inst.id}-group-item-label`}
                                        >
                                          <div className="flex items-center flex-1 gap-3">
                                            <div className="shrink-0">
                                              <img
                                                alt=""
                                                loading="eager"
                                                width="54"
                                                height="36"
                                                className="w-[54px] h-[36px] object-cover rounded-sm border border-[#e1e7eb] shadow-2xs"
                                                srcSet={inst.imgSrcSet}
                                                src={inst.imgSrc}
                                              />
                                            </div>
                                            <div className="flex flex-col items-start justify-center text-left">
                                              <span className="text-[15px] font-semibold text-[#001435] leading-tight">
                                                {inst.name}
                                              </span>
                                              <div className="flex items-center gap-1.5 text-[13px] text-[#545d68] mt-0.5">
                                                <span data-dd-privacy="allow">{inst.type}</span>
                                                <span data-testid="card-last-digits">
                                                  <span className="sr-only">
                                                    Últimos cuatro dígitos {inst.lastDigits}
                                                  </span>
                                                  <span aria-hidden="true">
                                                    ••{inst.lastDigits}
                                                  </span>
                                                </span>
                                              </div>
                                            </div>
                                          </div>
                                        </label>

                                        {isChecked && (
                                          <div className="shrink-0 text-right pt-[2px]">
                                            {inst.id === "CC-ZQQ7SXG82ATXC" ? (
                                              <div
                                                style={{
                                                  fontFamily:
                                                    'paypalOpenFont, "paypalOpenFont Fallback", "Helvetica Neue", Arial, sans-serif',
                                                  fontSize: "14px",
                                                  fontWeight: 400,
                                                  fontStyle: "normal",
                                                  lineHeight: "18px",
                                                  letterSpacing: "normal",
                                                  wordSpacing: "0px",
                                                  color: "rgb(1, 1, 1)",
                                                }}
                                              >
                                                US$ {pack.price}
                                              </div>
                                            ) : (
                                              <div className="flex flex-col items-end text-right">
                                                <div
                                                  style={{
                                                    fontFamily:
                                                      'paypalOpenFont, "paypalOpenFont Fallback", "Helvetica Neue", Arial, sans-serif',
                                                    fontSize: "14px",
                                                    fontWeight: 400,
                                                    fontStyle: "normal",
                                                    lineHeight: "18px",
                                                    letterSpacing: "normal",
                                                    wordSpacing: "0px",
                                                    color: "rgb(1, 1, 1)",
                                                  }}
                                                >
                                                  $ {arsAmount}
                                                </div>
                                                <div
                                                  style={{
                                                    fontFamily:
                                                      'paypalOpenFont, "paypalOpenFont Fallback", "Helvetica Neue", Arial, sans-serif',
                                                    fontSize: "14px",
                                                    fontWeight: 400,
                                                    fontStyle: "normal",
                                                    lineHeight: "18px",
                                                    letterSpacing: "normal",
                                                    wordSpacing: "0px",
                                                    color: "rgb(105, 105, 105)",
                                                  }}
                                                >
                                                  ARS
                                                </div>
                                              </div>
                                            )}
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </fieldset>

                            <div className="flex gap-2 px-2 pt-2 border-t border-[#f0f2f5] text-[14px]">
                              <a
                                aria-label="Agregar tarjeta"
                                className="relative flex flex-row gap-2 bg-[#f8f9fa] text-start items-center py-2.5 px-4 rounded-xl grow text-[#0070ba] font-semibold hover:bg-[#eff3f8] transition-colors cursor-pointer"
                                data-atomic-wait-intent="Add_New_Card"
                              >
                                <svg
                                  aria-hidden="true"
                                  className="size-4 text-[#0070ba]"
                                  focusable="false"
                                >
                                  <use href="#xo:icons:add"></use>
                                </svg>
                                <span
                                  className="text-[15px]"
                                  style={{
                                    color: "#383535",
                                    fontSize: "15px",
                                  }}
                                  data-dd-privacy="allow"
                                >
                                  Agregar tarjeta
                                </span>
                              </a>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Accordion Item: Información del pedido */}
                      <div
                        data-state={orderInfoOpen ? "open" : "closed"}
                        data-orientation="vertical"
                        className="flex flex-col group/accordion-item"
                      >
                        <div className="group/trigger">
                          <h2 data-orientation="vertical" className="flex flex-1 m-0">
                            <button
                              type="button"
                              aria-expanded={orderInfoOpen}
                              onClick={() => setOrderInfoOpen(!orderInfoOpen)}
                              id="radix-_r_a_"
                              className={`group/trigger w-full flex flex-1 items-center justify-between px-4 py-3.5 hover:bg-slate-50 transition-colors text-left ${
                                orderInfoOpen ? "bg-white" : ""
                              }`}
                              data-dd-action-name="Información del pedido Tab"
                            >
                              {orderInfoOpen ? (
                                <span
                                  className="text-[16px] font-semibold text-[#001435]"
                                  style={{
                                    fontFamily:
                                      'paypalOpenFont, "paypalOpenFont Fallback", "Helvetica Neue", Arial, sans-serif',
                                    fontWeight: 700,
                                    fontSize: "16px",
                                    lineHeight: "22px",
                                    color: "rgb(1, 1, 1)",
                                  }}
                                >
                                  Información del pedido
                                </span>
                              ) : (
                                <div className="mr-2 flex grow items-center gap-3">
                                  <div
                                    aria-label="Información del pedido"
                                    className="size-9 rounded-full bg-[#f2f4f7] flex items-center justify-center shrink-0 text-[#001435]"
                                    data-dd-privacy="allow"
                                  >
                                    <svg aria-hidden="true" className="size-5" focusable="false">
                                      <use href="#xo:icons:shop-v5"></use>
                                    </svg>
                                  </div>
                                  <div className="text-left">
                                    <div className="text-[15px] font-semibold text-[#001435]">
                                      <span>US$&nbsp;{pack.price}</span>
                                    </div>
                                    <div className="text-[12px] text-[#545d68]">
                                      Roblox • {pack.amount.toLocaleString("es-ES")} Robux
                                    </div>
                                  </div>
                                </div>
                              )}
                              <svg
                                aria-hidden="true"
                                className={`size-4 text-[#545d68] transition-transform duration-200 ${
                                  orderInfoOpen ? "rotate-180" : ""
                                }`}
                              >
                                <use href="#xo:icons:chevron-down-v5"></use>
                              </svg>
                            </button>
                          </h2>
                        </div>

                        {orderInfoOpen && (
                          <div
                            id="radix-_r_b_"
                            className="px-4 pb-4 pt-1 bg-white text-[14px]"
                            style={{
                              fontFamily:
                                'paypalOpenFont, "paypalOpenFont Fallback", "Helvetica Neue", Arial, sans-serif',
                            }}
                          >
                            {/* Total USD row */}
                            <div className="flex justify-between items-center py-2 text-[15px] text-[#001435]">
                              <span className="text-[15px] font-normal text-[rgb(1,1,1)]">
                                Total
                              </span>
                              <span className="text-[15px] font-normal text-[rgb(1,1,1)]">
                                $ {pack.price} USD
                              </span>
                            </div>

                            {/* Total en ARS row */}
                            {isArsConverted ? (
                              <>
                                <div className="flex justify-between items-center py-2.5">
                                  <span className="text-[15px] font-normal text-[rgb(1,1,1)]">
                                    Total en ARS
                                  </span>
                                  <span
                                    style={{
                                      fontFamily:
                                        'paypalOpenFont, "paypalOpenFont Fallback", "Helvetica Neue", Arial, sans-serif',
                                      fontSize: "20px",
                                      fontWeight: 500,
                                      fontStyle: "normal",
                                      fontStretch: "100%",
                                      lineHeight: "24px",
                                      letterSpacing: "normal",
                                      wordSpacing: "0px",
                                      color: "rgb(1, 1, 1)",
                                    }}
                                  >
                                    $ {arsAmount} ARS
                                  </span>
                                </div>

                                <div className="border-t border-[#e5e7eb] my-2" />

                                {/* Exchange rate note & link */}
                                <div className="pt-1">
                                  <p
                                    style={{
                                      fontFamily:
                                        'paypalOpenFont, "paypalOpenFont Fallback", "Helvetica Neue", Arial, sans-serif',
                                      fontSize: "13px",
                                      fontWeight: 400,
                                      fontStyle: "normal",
                                      fontStretch: "100%",
                                      lineHeight: "18px",
                                      letterSpacing: "normal",
                                      wordSpacing: "0px",
                                      color: "rgb(1, 1, 1)",
                                    }}
                                  >
                                    Tipo de cambio de PayPal: 1,00 ARS = 0,00064 USD
                                  </p>
                                  <a
                                    href="#opciones-divisas"
                                    onClick={(e) => e.preventDefault()}
                                    className="cursor-pointer inline-block mt-0.5"
                                    style={{
                                      fontFamily:
                                        'paypalOpenFont, "paypalOpenFont Fallback", "Helvetica Neue", Arial, sans-serif',
                                      fontSize: "13px",
                                      textDecorationLine: "underline",
                                      fontWeight: 400,
                                      fontStyle: "normal",
                                      fontStretch: "100%",
                                      lineHeight: "18px",
                                      letterSpacing: "normal",
                                      wordSpacing: "0px",
                                      color: "rgb(17, 110, 202)",
                                    }}
                                  >
                                    Opciones de divisas disponibles y garantía del tipo de cambio de
                                    72 horas
                                  </a>
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="flex justify-between py-1 text-[13px] text-[#545d68]">
                                  <span>Artículo:</span>
                                  <span className="font-medium text-[#001435]">
                                    {pack.amount.toLocaleString("es-ES")} Robux (+{pack.bonus}{" "}
                                    bonus)
                                  </span>
                                </div>
                                <div className="flex justify-between py-1 text-[13px] text-[#545d68]">
                                  <span>Comercio:</span>
                                  <span className="font-medium text-[#001435]">Roblox</span>
                                </div>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* ── STICKY FOOTER ── */}
                <footer
                  className="sticky bottom-0 border-t border-[#e1e7eb] px-5 py-4 [box-shadow:0_-4px_12px_rgba(0,0,0,0.04)]"
                  style={{
                    backgroundColor: "#f1f2f3",
                    paddingLeft: "20px",
                    paddingTop: "16px",
                    marginLeft: "0px",
                    marginTop: "0px",
                  }}
                >
                  <div className="flex flex-col gap-3">
                    <p
                      className="self-stretch text-start text-caption"
                      style={{
                        fontFamily:
                          'paypalOpenFont, "paypalOpenFont Fallback", "Helvetica Neue", Arial, sans-serif',
                        fontSize: "14.9px",
                        fontWeight: 400,
                        lineHeight: "18px",
                        color: "rgb(1, 1, 1)",
                        boxSizing: "border-box",
                      }}
                    >
                      El importe de la compra puede cambiar cuando se complete esta transacción para
                      reflejar los gastos de envío, los impuestos y las actualizaciones de tu
                      compra.
                    </p>

                    <button
                      id="one-time-cta"
                      type="button"
                      onClick={onSubmit}
                      className="relative cursor-pointer items-center justify-center rounded-full transition-all outline-none border flex w-full h-12 px-6 text-[16px] font-medium border-[#0070ba] bg-[#0070ba] text-white hover:bg-[#005ea6] active:scale-[0.99] shadow-sm"
                      data-dd-action-name="Pagar"
                    >
                      <div className="contents">
                        <div
                          aria-hidden="false"
                          className="flex flex-auto items-center justify-between w-full"
                        >
                          <div
                            className="pe-2"
                            style={{
                              fontFamily:
                                'paypalOpenFont, "paypalOpenFont Fallback", "Helvetica Neue", Arial, sans-serif',
                              fontWeight: 500,
                              fontSize: "16px",
                              lineHeight: "20px",
                              wordSpacing: "0px",
                              fontStretch: "100%",
                              textRendering: "auto",
                              fontKerning: "auto",
                              padding: "0px 8px 0px 0px",
                            }}
                          >
                            Pagar
                          </div>
                          <div
                            className="ms-auto border-s border-white/30 ps-3"
                            style={{
                              fontFamily:
                                'paypalOpenFont, "paypalOpenFont Fallback", "Helvetica Neue", Arial, sans-serif',
                              fontSize: "15px",
                              fontWeight: 500,
                              fontStyle: "normal",
                              fontStretch: "100%",
                              lineHeight: "20px",
                              letterSpacing: "normal",
                              wordSpacing: "0px",
                              color: "rgb(255, 255, 255)",
                            }}
                          >
                            {isArsConverted ? `$ ${arsAmount} ARS` : `US$ ${pack.price}`}
                          </div>
                        </div>
                      </div>
                    </button>

                    <div className="text-center pt-1">
                      <a
                        id="cancelLink"
                        onClick={onClose}
                        className="cursor-pointer underline"
                        style={{
                          fontFamily:
                            'paypalOpenFont, "paypalOpenFont Fallback", "Helvetica Neue", Arial, sans-serif',
                          fontSize: "14px",
                          fontWeight: 500,
                          fontStyle: "normal",
                          fontStretch: "100%",
                          lineHeight: "18px",
                          letterSpacing: "normal",
                          wordSpacing: "0px",
                          color: "rgb(17, 110, 202)",
                          textDecorationLine: "underline",
                        }}
                        data-dd-privacy="allow"
                      >
                        Volver a Roblox
                      </a>
                    </div>
                  </div>
                </footer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── MAIN CHECKOUT FLOW COMPONENT ─────────────────────────────────────────────
export function CheckoutFlow({
  pack,
  onCancel,
  onComplete,
}: {
  pack: Pack;
  onCancel: () => void;
  onComplete: (amount: number, pack?: Pack) => void;
}) {
  const [stage, setStage] = useState<Stage>("method");
  const [showPayPalModal, setShowPayPalModal] = useState<boolean>(false);

  useEffect(() => {
    if (stage === "loading") {
      const t = setTimeout(() => setStage("authorizing"), 1200);
      return () => clearTimeout(t);
    }
    if (stage === "authorizing") {
      const t = setTimeout(() => {
        setStage("done");
        onComplete(pack.amount, pack);
      }, 1800);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [stage, onComplete, pack]);

  if (stage === "loading" || stage === "authorizing") {
    return (
      <div className="py-16">
        <Steps active={2} />
        <p className="mt-16 text-center font-semibold text-foreground">
          {stage === "loading" ? "Procesando…" : "Autorizando pago"}
        </p>
        <div className="mt-6 flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="size-2.5 animate-pulse rounded-sm bg-border"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (stage === "done") {
    return (
      <div className="py-8">
        <h1 className="mt-8 text-3xl font-bold text-foreground">Hecho</h1>
        <div className="mt-8 grid gap-8 md:grid-cols-[220px_1fr]">
          <div className="text-center md:mr-[90px]">
            <p className="text-sm text-[#353333]">{new Date().toLocaleDateString("es-ES")}</p>
            <p className="font-bold text-foreground">{pack.amount.toLocaleString("es-ES")} Robux</p>
            <svg
              id="done-robux-icon"
              xmlns="http://www.w3.org/2000/svg"
              width="55px"
              height="55px"
              viewBox="30 0 28 28"
              version="1.1"
              className="mx-auto mt-3 size-[55px]"
            >
              <g id="robux_gray" fill="none" fillRule="evenodd">
                <path
                  d="M51.402,5.571 C53.009,6.499 54,8.215 54,10.071 L54,17.927 C54,19.784 53.009,21.499 51.402,22.427 L44.597,26.356 C42.99,27.284 41.009,27.284 39.402,26.356 L32.597,22.427 C30.99,21.499 30,19.784 30,17.927 L30,10.071 C30,8.215 30.99,6.499 32.597,5.571 L39.402,1.643 C41.009,0.715 42.99,0.715 44.597,1.643 L51.402,5.571 Z M40.313,3.426 L33.686,7.252 C32.642,7.855 32,8.968 32,10.174 L32,17.825 C32,19.03 32.642,20.144 33.686,20.747 L40.313,24.572 C41.357,25.175 42.642,25.175 43.686,24.572 L50.313,20.747 C51.357,20.144 52,19.03 52,17.825 L52,10.174 C52,8.968 51.357,7.855 50.313,7.252 L43.686,3.426 C42.642,2.823 41.357,2.823 40.313,3.426 L40.313,3.426 Z M43.385,5.564 L48.614,8.582 C49.471,9.077 50,9.992 50,10.983 L50,17.02 C50,18.01 49.471,18.925 48.614,19.42 L43.385,22.439 C42.528,22.934 41.471,22.934 40.614,22.439 L35.385,19.42 C34.528,18.925 34,18.01 34,17.02 L34,10.983 C34,9.992 34.528,9.077 35.385,8.582 L40.614,5.564 C41.471,5.069 42.528,5.069 43.385,5.564 L43.385,5.564 Z M39,17.001 L45,17.001 L45,11.001 L39,11.001 L39,17.001 Z"
                  id="Fill-1"
                  fillOpacity="0.5"
                  fill="#000000"
                />
              </g>
            </svg>
            <p className="mt-3 text-sm text-[#353333]">US$ {pack.price}</p>
          </div>
          <div className="mr-0 pr-0 -ml-[25px]">
            <h2 className="text-[27px] font-bold text-foreground">¡Gracias por tu compra!</h2>
            <p className="mt-4 text-sm text-[#353333]">
              ¡Gracias por tu compra! Tu cuenta se actualizará en breve. Echa un vistazo a los
              <br />
              <a href="#" className="text-[#353333] hover:underline hover:text-foreground">
                conjuntos de avatar más recomendados
              </a>{" "}
              para ti.
            </p>
            <p className="mt-4 text-sm text-[#353333]">
              Visita la página de Asistencia técnica si tienes algún problema o pregunta.
            </p>
            <p className="mt-4 text-sm text-[#353333]">
              Una vez más, gracias.
              <br />
              El equipo de Roblox
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 py-2 relative" style={{ marginTop: "0px", marginBottom: "80px" }}>
      {/* ── FLOATING PAYPAL MODAL WHEN ACTIVE ── */}
      {showPayPalModal && (
        <PayPalModal
          pack={pack}
          onClose={() => setShowPayPalModal(false)}
          onSubmit={() => {
            setShowPayPalModal(false);
            setStage("loading");
          }}
        />
      )}

      <h3
        className="mb-5 flex items-center gap-small content-emphasis text-heading-small large:text-heading-large"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontFamily: '"Builder Sans", sans-serif',
          fontSize: "28px",
          fontWeight: 700,
          lineHeight: "33.6px",
          letterSpacing: "-0.28px",
          color: "rgb(32, 34, 39)",
          boxSizing: "border-box",
        }}
      >
        <span
          aria-hidden="true"
          data-testid="foundation-web-icon"
          className="grow-0 shrink-0 basis-auto icon icon-filled-lock-closed size-[var(--icon-size-large)]"
          style={{
            display: "block",
            width: "24px",
            height: "24px",
            boxSizing: "border-box",
            color: "rgb(32, 34, 39)",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C9.23858 2 7 4.23858 7 7V9H6C4.89543 9 4 9.89543 4 11V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V11C20 9.89543 19.1046 9 18 9H17V7C17 4.23858 14.7614 2 12 2ZM9 7C9 5.34315 10.3431 4 12 4C13.6569 4 15 5.34315 15 7V9H9V7ZM12 14C12.8284 14 13.5 14.6716 13.5 15.5C13.5 16.0353 13.2188 16.505 12.7937 16.7648L13.5 20H10.5L11.2063 16.7648C10.7812 16.505 10.5 16.0353 10.5 15.5C10.5 14.6716 11.1716 14 12 14Z"
            />
          </svg>
        </span>
        Pago seguro
      </h3>

      <div className="grid items-start gap-5 lg:grid-cols-[480px_1fr]">
        <div
          className="flex flex-col gap-large radius-medium stroke-standard stroke-default width-full padding-medium product-card bg-card"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            borderRadius: "8px",
            border: "1px solid rgba(27, 37, 75, 0.12)",
            width: "100%",
            padding: "12px",
            boxSizing: "border-box",
          }}
        >
          <div
            className="flex flex-col gap-small"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              boxSizing: "border-box",
            }}
          >
            <div
              className="flex items-center"
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                boxSizing: "border-box",
              }}
            >
              <div
                className="flex gap-small items-center grow-1"
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: "8px",
                  flexGrow: 1,
                  boxSizing: "border-box",
                }}
              >
                <div
                  className="flex gap-xsmall items-center"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: "4px",
                    boxSizing: "border-box",
                  }}
                >
                  <span
                    aria-hidden="true"
                    data-testid="foundation-web-icon"
                    className="grow-0 shrink-0 basis-auto icon icon-regular-robux size-[var(--icon-size-large)]"
                    style={{ display: "block", boxSizing: "border-box" }}
                  >
                    <Coin className="size-6 text-[rgb(32,34,39)]" />
                  </span>
                  <span
                    className="text-heading-medium content-emphasis"
                    style={{
                      fontFamily: '"Builder Sans", sans-serif',
                      fontSize: "24px",
                      fontWeight: 700,
                      lineHeight: "28.8px",
                      letterSpacing: "-0.24px",
                      color: "rgb(32, 34, 39)",
                      boxSizing: "border-box",
                    }}
                  >
                    {pack.amount.toLocaleString("es-ES")}
                  </span>
                </div>

                <div
                  className="flex gap-xsmall items-center relative content-muted"
                  style={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: "4px",
                    color: "rgb(106, 111, 129)",
                    boxSizing: "border-box",
                  }}
                >
                  <div
                    className="selected-product-row-redesign__strikethrough-bar"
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
                    className="grow-0 shrink-0 basis-auto icon icon-regular-robux size-[var(--icon-size-small)] color-strikethrough"
                    style={{ display: "block", boxSizing: "border-box" }}
                  >
                    <Coin className="size-4 text-[rgb(106,111,129)]" />
                  </span>
                  <span
                    className="text-title-large color-strikethrough"
                    style={{
                      fontFamily: '"Builder Sans", sans-serif',
                      fontSize: "16px",
                      fontWeight: 700,
                      lineHeight: "22.4px",
                      color: "rgb(106, 111, 129)",
                      boxSizing: "border-box",
                    }}
                  >
                    {pack.old.toLocaleString("es-ES")}
                  </span>
                </div>
              </div>

              <div
                className="flex items-center text-heading-small"
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  boxSizing: "border-box",
                }}
              >
                <div
                  className="d-flex-inline gap-1 justify-content-start align-items-center"
                  style={{
                    display: "inline-flex",
                    flexDirection: "row",
                    justifyContent: "flex-start",
                    alignItems: "center",
                    gap: "4px",
                    boxSizing: "border-box",
                  }}
                >
                  <span
                    className="price-tag selected-product-row-redesign__fiat-price"
                    style={{
                      fontFamily: '"Builder Sans", sans-serif',
                      fontSize: "20px",
                      fontWeight: 700,
                      lineHeight: "24px",
                      letterSpacing: "-0.2px",
                      color: "rgb(32, 34, 39)",
                      boxSizing: "border-box",
                    }}
                  >
                    US$&nbsp;{pack.price}
                  </span>
                </div>
              </div>
            </div>

            <div
              className="foundation-web-badge flex items-center select-none gap-[var(--size-150)] radius-circle height-600 width-[fit-content] padding-x-small bg-shift-200 content-emphasis stroke-none"
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                userSelect: "none",
                gap: "6px",
                borderRadius: "9999px",
                height: "24px",
                width: "fit-content",
                padding: "0px 8px",
                backgroundColor: "rgba(27, 37, 75, 0.08)",
                color: "rgb(32, 34, 39)",
                border: "none",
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
                +{pack.bonus.toLocaleString("es-ES")} bonificación
              </span>
            </div>
          </div>
        </div>

        <div>
          <div
            className="content-default text-title-large large:text-heading-small"
            style={{
              fontFamily: '"Builder Sans", sans-serif',
              fontSize: "20px",
              fontWeight: 700,
              lineHeight: "24px",
              letterSpacing: "-0.2px",
              color: "rgb(73, 77, 90)",
              boxSizing: "border-box",
            }}
          >
            Seleccionar el tipo de pago:
          </div>
          <div className="mt-3">
            {METHODS.map(({ id, label, logos }, index) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  if (id === "paypal") {
                    setShowPayPalModal(true);
                  } else {
                    setStage("loading");
                  }
                }}
                className="flex w-[438px] max-w-full h-[50px] items-center justify-between gap-3 px-4 py-2 text-left transition-colors hover:bg-[rgba(27,37,75,0.04)] cursor-pointer box-border"
                style={{
                  width: "438px",
                  height: "50px",
                  backgroundColor: "#F7F7F8",
                  border: "1px solid rgba(27, 37, 75, 0.12)",
                  borderRadius: "8px",
                  outline: "3px none rgb(73, 77, 90)",
                  boxSizing: "border-box",
                  marginBottom: index < METHODS.length - 1 ? "13px" : "0px",
                  paddingBottom: "8px",
                }}
              >
                <span className="flex flex-1 items-center gap-1.5">{logos}</span>
                <span
                  style={{
                    fontFamily:
                      '"Builder Sans", "Helvetica Neue", Helvetica, Arial, "Lucida Grande", sans-serif',
                    fontSize: "16px",
                    fontWeight: 400,
                    wordSpacing: "0px",
                    fontStretch: "100%",
                    color: "#494D5A",
                    WebkitFontSmoothing: "antialiased",
                    fontKerning: "auto",
                    boxSizing: "border-box",
                  }}
                >
                  {label}
                </span>
              </button>
            ))}
          </div>
          <p
            className="padding-right-medium text-body-small content-secondary mt-2"
            style={{
              fontFamily: '"Builder Sans", sans-serif',
              fontSize: "12px",
              fontWeight: 400,
              lineHeight: "16.8px",
              color: "rgb(73, 77, 90)",
              padding: "15px 12px 0px 0px",
              paddingTop: "15px",
              width: "438px",
              maxWidth: "100%",
              minHeight: "33.6px",
              boxSizing: "border-box",
            }}
          >
            Al comprar Robux, aceptas nuestros{" "}
            <a
              href="https://www.roblox.com/es/info/terms"
              className="text-link"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: '"Builder Sans", sans-serif',
                fontSize: "12px",
                fontWeight: 500,
                lineHeight: "16.8px",
                color: "rgb(32, 34, 39)",
                boxSizing: "border-box",
              }}
            >
              Términos de uso
            </a>
            , incluida la cláusula de arbitraje y la política de revocación.
          </p>
        </div>
      </div>
    </div>
  );
}
