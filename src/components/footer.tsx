import * as React from "react";

export function Footer() {
  return (
    <footer className="mt-[35px] mb-[20px] mx-auto w-full max-w-[1045px] px-5 pt-[20px] sm:px-0">
      <nav className="flex flex-wrap justify-between gap-y-3">
        {[
          "Quiénes somos",
          "Empleo",
          "Sala de prensa",
          "Padres",
          "Comprar tarjetas regalo",
          "Ayuda",
          "Términos",
          "Accesibilidad",
          "Privacidad",
        ].map((l) => (
          <button
            key={l}
            type="button"
            className="transition-colors hover:text-black/80 inline font-['Builder_Sans',sans-serif] text-[16px] font-medium text-[#202227]"
            style={{ paddingRight: "0px" }}
          >
            {l}
          </button>
        ))}
      </nav>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-y-2">
        <button
          type="button"
          className="transition-colors hover:text-black/80 inline-flex items-center gap-1 font-['Builder_Sans',sans-serif] text-[16px] font-medium text-[#202227]"
          style={{
            marginRight: "0px",
            paddingRight: "0px",
            paddingLeft: "-7px",
            marginLeft: "-15px",
          }}
        >
          Tus opciones de privacidad
          <img
            src="data:image/webp;base64,UklGRrADAABXRUJQVlA4WAoAAAAQAAAAOwAAHAAAQUxQSOsAAAABgGNt2zHnHdaetLadLtmNsQDbdlLbtsqkHpSxbX/zj/U9G4iICSCX4uiiGdPdq8/vTNOFUWLyNGXwlFk4ZSf9ye6pKm4tXN+UK90IXLBwPxfgImDPArjr70Q5b4GcUTiUWjCFYiJKvAaxXMaTqMcC2yUKP8I5DM39x/nPmrAAjxqQ9LdIdy9Ir3dI9yYk4zTSZBHDYfnRpzgnkZIhnAExpd+j3KYSiepQqkVEpF3HWNWQY/gBwn4YOY/Y5m8znFz7tT7z9dTsR+5KMkdvBF6Em+EMMXkoTyvfPv/6Z+6aBc/N/1/n22WpcnIJAFZQOCCeAgAAsA4AnQEqPAAdAD6ROJhIJaMiITAb+ACwEglsAJ0yhHXno/mCVb+y7BwXfr7x7eqjbAeYD9bPVz9BvlAdYb6AHlp/uB8G3+A/4Pphu/TXQhi//S809EB69BEZldQNIV/eNVlDmUDW33lPn0iGBlkHEoP7xzvxv4W7IPVKwg+gAO9wOYzsI8BSlu/ljXZqxJsDV2tD+qayuJoxUFkUptaQf93n7fV4hUgJ+Uf/kpj4AqJAtsX5hJKtHHJlA0l7tylf+1SOJ1un0rrDm2Up4a6mCFRb/+W/vzfxAH3D9myHP/NfjX7ifoc/H7vgudmvtLqz+hb9lyHGakbAh+at5OqNY8Lo7/c/Rd1YFFWBSYBdcwPiQzjecF1Xv8R2dj9vKtM9tG+6SEBuPEV31LvRnBpXZ2XjpXFA9v38V7MMCzD2xxa06JeC+cVPiHvpVzfH8c63KCGOBFLltx9UIWiwO/c0fNzieqYIEsY2OIkx/wrhbV4GMtEp1U/7N3a7/Qq9r/h+LEI8sYOrGm1MU2P/BL4fYeBDZFMdJZ519a6U9S4K0wTMro82cnTukNfm7VyZ5hONbhEmAOc3OOYiFKgqzFC716CnyAatzIyDr0CosyN1Uh1epW+K2w7UmZ36T6i2+3vzCUz+pCLHl5zfc3yHC5sTR9yT368/W2zLQGXLxDmulSMj6HAO2VABHUwOJFjwIZT/+SB3RcruT4FqGiItnt6evy0vY4eSL9ALvRwkehZMB6Xj/2dzV507O+xEyOf7DL0zpSV3B/Oxz2jju+fUOFvOLM2J+VLuONA8wTfqy78vrhQfIVlpkdzQ+ZzJ3vL/FVZIgcqzYBBbKgUTEjq/+jSvW3vcOy7IA539GoeB3ydM4gyDy0h9FTsf9CO0fQAAAA=="
            alt=""
            className="h-[18px]"
          />
        </button>
        <button
          type="button"
          className="transition-colors hover:text-black/80 inline font-['Builder_Sans',sans-serif] text-[16px] font-medium text-[#202227] mr-[470px]"
        >
          Mapa del sitio
        </button>
      </div>

      <div className="mt-8 flex flex-col border-t border-[#DFE0E3] pt-6 sm:flex-row sm:items-start justify-between w-full">
        <select
          aria-label="Idioma"
          className="shrink-0 rounded-md border border-[#B8B9BD] bg-white px-3 outline-none"
          style={{
            fontFamily:
              '"Builder Sans", "Helvetica Neue", Helvetica, Arial, "Lucida Grande", sans-serif',
            fontSize: "16px",
            fontWeight: 500,
            color: "#202227",
            width: "260px",
            height: "38px",
            appearance: "none",
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23202227' stroke-width='1.5'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5'/%3E%3C/svg%3E\")",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 12px center",
            backgroundSize: "16px",
          }}
        >
          <option>Español (España)</option>
          <option>English (US)</option>
          <option>Português (Brasil)</option>
        </select>
        <p
          className="text-footer footer-note mt-4 sm:mt-0"
          style={{
            fontFamily:
              '"Builder Sans", "Helvetica Neue", Helvetica, Arial, "Lucida Grande", sans-serif',
            fontSize: "10px",
            fontWeight: 500,
            color: "#494D5A",
            lineHeight: "15px",
            margin: "0px 0px 0px 45px",
            maxWidth: "760.5px",
          }}
        >
          ©2026 Roblox Corporation. Roblox, el logotipo de Roblox y Powering Imagination son algunas
          de nuestras marcas registradas y no registradas en los Estados Unidos y otros países.
        </p>
      </div>
    </footer>
  );
}
