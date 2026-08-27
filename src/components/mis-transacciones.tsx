import * as React from "react";
import { useState } from "react";
import { NavRobuxIcon } from "./nav-icons";
import { Footer } from "./footer";
import { getStoredTransactions, type TransactionRecord } from "@/lib/transactions";
import robloxAvatarImg from "@/assets/images/regenerated_image_1786685551151.webp";

interface MisTransaccionesProps {
  username: string;
  balance: number | null;
  onBack: () => void;
  onBuyRobux: () => void;
  initialType?: string;
  initialNumItems?: string;
  initialDate?: string;
}

export function MisTransacciones({
  username,
  balance,
  onBack,
  onBuyRobux,
  initialType,
  initialNumItems,
  initialDate,
}: MisTransaccionesProps) {
  const typeKey = `roblox_user_trans_type_${username}`;
  const numItemsKey = `roblox_user_trans_num_items_${username}`;
  const dateKey = `roblox_user_trans_date_${username}`;

  const [selectedType, setSelectedType] = useState<string>(initialType || "Resumen");
  const [typeOpen, setTypeOpen] = useState<boolean>(false);

  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);

  React.useEffect(() => {
    const activeUsername = username || "LauBenix";
    setTransactions(getStoredTransactions(activeUsername));
    const handleUpdate = () => {
      setTransactions(getStoredTransactions(activeUsername));
    };
    window.addEventListener("roblox_transactions_updated", handleUpdate);
    return () => window.removeEventListener("roblox_transactions_updated", handleUpdate);
  }, [username]);

  const comprasMonedaTotal = transactions
    .filter((tx) => tx.type === "Compras de moneda")
    .reduce((sum, tx) => sum + tx.amount, 0);

  const ventaObjetosTotal = transactions
    .filter((tx) => tx.type === "Venta de objetos")
    .reduce((sum, tx) => sum + tx.amount, 0);

  const transferenciasRecibidasTotal = transactions
    .filter((tx) => tx.type === "Transferencias de Robux" && tx.isIncoming)
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalEntrantes = comprasMonedaTotal + ventaObjetosTotal + transferenciasRecibidasTotal;

  const comprasTotal = transactions
    .filter((tx) => tx.type === "Compras")
    .reduce((sum, tx) => sum + tx.amount, 0);

  const transferenciasEnviadasTotal = transactions
    .filter((tx) => tx.type === "Transferencias de Robux" && !tx.isIncoming)
    .reduce((sum, tx) => sum + tx.amount, 0);

  const totalSalientes = comprasTotal + transferenciasEnviadasTotal;

  const filteredTx = transactions.filter((tx) => tx.type === selectedType);
  const shiftDetailAmountsLeft = selectedType !== "Resumen";

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(typeKey, selectedType);
        document.cookie = `${typeKey}=${encodeURIComponent(selectedType)}; path=/; max-age=31536000; SameSite=Lax`;
      } catch (e) {
        console.error("Error saving selectedType:", e);
      }
    }
  }, [selectedType, typeKey]);

  const [selectedNumItems, setSelectedNumItems] = useState<string>(
    initialNumItems || "10 por página",
  );
  const [numItemsOpen, setNumItemsOpen] = useState<boolean>(false);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(numItemsKey, selectedNumItems);
        document.cookie = `${numItemsKey}=${encodeURIComponent(selectedNumItems)}; path=/; max-age=31536000; SameSite=Lax`;
      } catch (e) {
        console.error("Error saving selectedNumItems:", e);
      }
    }
  }, [selectedNumItems, numItemsKey]);

  const [selectedDate, setSelectedDate] = useState<string>(initialDate || "El año pasado");
  const [dateOpen, setDateOpen] = useState<boolean>(false);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(dateKey, selectedDate);
        document.cookie = `${dateKey}=${encodeURIComponent(selectedDate)}; path=/; max-age=31536000; SameSite=Lax`;
      } catch (e) {
        console.error("Error saving selectedDate:", e);
      }
    }
  }, [selectedDate, dateKey]);

  return (
    <main
      className="container-main content-no-ads touch relative w-full bg-white font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] text-[#202227] antialiased"
      id="container-main"
      tabIndex={-1}
      suppressHydrationWarning
    >
      <div className="alert-container">
        <noscript>
          <div>
            <div className="alert-info" role="alert">
              Please enable Javascript to use all the features on this site.
            </div>
          </div>
        </noscript>
        <div id="account-security-prompt-container" />
      </div>

      <div id="prompts-orchestrator" />

      <div
        className="content transactions-page-content mx-auto w-full max-w-[1338px] pt-[24px]"
        id="content"
      >
        <div id="transactions-web-app" className="w-full">
          <div className="user-transactions-container w-full">
            {/* Header section */}
            <div className="container-header my-[3px] mb-[6px]">
              <h1 id="transactions-heading" className="flex h-[30px] items-center py-[5px]">
                <img
                  id="transactions-title-image"
                  src="/images/mis-transacciones.svg"
                  alt="Mis transacciones"
                  width={282}
                  height={30}
                  className="-ml-[3px] -mt-[10px] h-[30px] w-[282px] object-contain object-left select-none"
                  draggable={false}
                />
              </h1>
              <div className="transactions-title-with-input pb-[5px]">
                <a
                  href={`https://www.roblox.com/users/profile`}
                  onClick={(e) => e.preventDefault()}
                  className="block font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[20px] font-bold leading-[28px] text-[#202227] transition-colors hover:underline"
                >
                  {username || "fadiaan_saip"}
                </a>
                <div className="balance-label icon-robux-container mt-[4px] flex flex-row items-center justify-between gap-4">
                  <span className="flex items-center gap-1.5 font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[20px] font-bold leading-[28px] text-[#202227]">
                    Mi saldo:{" "}
                    {balance !== null && (
                      <NavRobuxIcon className="inline-block size-[20px] shrink-0 text-[#202227]" />
                    )}
                    <span>{balance === null ? "" : balance.toLocaleString()}</span>
                  </span>
                  <button
                    type="button"
                    onClick={onBuyRobux}
                    className="btn-growth-md btn-more flex h-[36px] w-[134px] shrink-0 items-center justify-center rounded-[8px] border border-transparent bg-[#335fff] font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-medium leading-[16px] text-white antialiased transition-colors hover:bg-[#284cd1]"
                  >
                    Comprar Robux
                  </button>
                </div>
              </div>
            </div>

            {/* Dropdown Filters */}
            <div className="dropdown-container container-header my-[3px] mb-[6px] flex flex-wrap gap-4 pt-2">
              {/* Type Selection */}
              <div className="transaction-type-dropdown dropdown-btn relative w-[250px]">
                <label
                  id="type-selection-label"
                  htmlFor="type-selection"
                  className="font-caption-header text block font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[12px] font-medium text-[#494D5A]"
                >
                  Tipo de transacción
                </label>
                <div className="input-group-btn dropdown btn-group relative w-full">
                  <button
                    id="type-selection"
                    role="button"
                    aria-haspopup="true"
                    aria-expanded={typeOpen}
                    type="button"
                    onClick={() => setTypeOpen((prev) => !prev)}
                    className="input-dropdown-btn dropdown-toggle btn btn-default flex h-[38px] w-full items-center justify-between rounded-[8px] border border-[#494D5A] bg-white px-[12px] py-[5px] font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-medium leading-[26px] text-[#6A6F81] antialiased outline-none transition-colors hover:border-[#202227]"
                  >
                    <span className="rbx-selection-label truncate font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-medium leading-[26px] text-[#6A6F81] antialiased">
                      {selectedType}
                    </span>
                    <span className="icon-down-16x16 ml-1 flex shrink-0 items-center">
                      <svg
                        className={`size-4 text-[#6A6F81] transition-transform ${typeOpen ? "rotate-180" : ""}`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </button>
                  {typeOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setTypeOpen(false)} />
                      <ul
                        role="menu"
                        className="dropdown-menu absolute left-0 right-0 top-full z-20 mt-1 max-h-[200px] overflow-auto rounded-[4px] bg-[#f7f7f8] py-0 shadow-[0_0_8px_0_rgba(0,0,0,0.1)]"
                        aria-labelledby="type-selection"
                      >
                        {[
                          "Resumen",
                          "Compras de moneda",
                          "Venta de objetos",
                          "Transferencias de Robux",
                          "Compras",
                        ].map((option) => (
                          <li
                            key={option}
                            role="presentation"
                            className={`w-full ${selectedType === option ? "active bg-[rgba(0,0,0,0.1)]" : ""}`}
                          >
                            <a
                              role="menuitem"
                              tabIndex={-1}
                              href="#"
                              onClick={(e) => {
                                e.preventDefault();
                                setSelectedType(option);
                                setTypeOpen(false);
                              }}
                              className="block w-full px-[12px] py-[10px] text-[14px] font-medium text-[#494D5A] transition-colors hover:bg-[rgba(0,0,0,0.05)]"
                            >
                              {option}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </div>

              {/* Second Dropdown: Número de objetos or Rango de fecha */}
              {selectedType === "Resumen" ? (
                <div className="transaction-date-dropdown dropdown-btn relative w-[200px]">
                  <label
                    id="date-selection-label"
                    htmlFor="date-selection"
                    className="font-caption-header text block font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[12px] font-medium text-[#494D5A]"
                  >
                    Rango de fecha
                  </label>
                  <div className="input-group-btn dropdown btn-group relative w-full">
                    <button
                      id="date-selection"
                      role="button"
                      aria-haspopup="true"
                      aria-expanded={dateOpen}
                      type="button"
                      onClick={() => setDateOpen((prev) => !prev)}
                      className="input-dropdown-btn dropdown-toggle btn btn-default flex h-[38px] w-full items-center justify-between rounded-[8px] border border-[#494D5A] bg-white px-[12px] py-[5px] font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-medium leading-[26px] text-[#6A6F81] antialiased outline-none transition-colors hover:border-[#202227]"
                    >
                      <span className="rbx-selection-label truncate font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-medium leading-[26px] text-[#6A6F81] antialiased">
                        {selectedDate}
                      </span>
                      <span className="icon-down-16x16 ml-1 flex shrink-0 items-center">
                        <svg
                          className={`size-4 text-[#6A6F81] transition-transform ${dateOpen ? "rotate-180" : ""}`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </span>
                    </button>
                    {dateOpen && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setDateOpen(false)} />
                        <ul
                          role="menu"
                          className="dropdown-menu absolute left-0 right-0 top-full z-20 mt-1 max-h-[200px] overflow-auto rounded-[4px] bg-[#f7f7f8] py-0 shadow-[0_0_8px_0_rgba(0,0,0,0.1)]"
                          aria-labelledby="date-selection"
                        >
                          {[
                            "Día anterior",
                            "Últimos 7 días",
                            "Últimos 30 días",
                            "El año pasado",
                          ].map((option) => (
                            <li
                              key={option}
                              role="presentation"
                              className={`w-full ${selectedDate === option ? "active bg-[rgba(0,0,0,0.1)]" : ""}`}
                            >
                              <a
                                role="menuitem"
                                tabIndex={-1}
                                href="#"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setSelectedDate(option);
                                  setDateOpen(false);
                                }}
                                className="block w-full px-[12px] py-[10px] text-[14px] font-medium text-[#494D5A] transition-colors hover:bg-[rgba(0,0,0,0.05)]"
                              >
                                {option}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <div className="transaction-num-items-dropdown dropdown-btn relative w-[200px]">
                  <label
                    id="num-items-selection-label"
                    htmlFor="num-items-selection"
                    className="font-caption-header text block font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,sans-serif] text-[12px] font-medium text-[#494D5A]"
                  >
                    Número de objetos
                  </label>
                  <div className="input-group-btn dropdown btn-group relative w-full">
                    <button
                      id="num-items-selection"
                      role="button"
                      aria-haspopup="true"
                      aria-expanded={numItemsOpen}
                      type="button"
                      onClick={() => setNumItemsOpen((prev) => !prev)}
                      className="input-dropdown-btn dropdown-toggle btn btn-default flex h-[38px] w-full items-center justify-between rounded-[8px] border border-[#494D5A] bg-white px-[12px] py-[5px] font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-medium leading-[26px] text-[#6A6F81] antialiased outline-none transition-colors hover:border-[#202227]"
                    >
                      <span className="rbx-selection-label truncate font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] font-medium leading-[26px] text-[#6A6F81] antialiased">
                        {selectedNumItems}
                      </span>
                      <span className="icon-down-16x16 ml-1 flex shrink-0 items-center">
                        <svg
                          className={`size-4 text-[#6A6F81] transition-transform ${numItemsOpen ? "rotate-180" : ""}`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </span>
                    </button>
                    {numItemsOpen && (
                      <>
                        <div
                          className="fixed inset-0 z-10"
                          onClick={() => setNumItemsOpen(false)}
                        />
                        <ul
                          role="menu"
                          className="dropdown-menu absolute left-0 right-0 top-full z-20 mt-1 max-h-[200px] overflow-auto rounded-[4px] bg-[#f7f7f8] py-0 shadow-[0_0_8px_0_rgba(0,0,0,0.1)]"
                          aria-labelledby="num-items-selection"
                        >
                          {[
                            "10 por página",
                            "25 por página",
                            "50 por página",
                            "100 por página",
                          ].map((option) => (
                            <li
                              key={option}
                              role="presentation"
                              className={`w-full ${selectedNumItems === option ? "active bg-[rgba(0,0,0,0.1)]" : ""}`}
                            >
                              <a
                                role="menuitem"
                                tabIndex={-1}
                                href="#"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setSelectedNumItems(option);
                                  setNumItemsOpen(false);
                                }}
                                className="block w-full px-[12px] py-[10px] text-[14px] font-medium text-[#494D5A] transition-colors hover:bg-[rgba(0,0,0,0.05)]"
                              >
                                {option}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Main Content Area */}
            {selectedType === "Resumen" ? (
              <div className="summary mt-[4px] w-full overflow-x-hidden">
                <table className="table summary transactions-summary w-full border-collapse bg-white text-left font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif]">
                  <colgroup>
                    <col className="w-[78%]" />
                    <col className="w-[22%]" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th colSpan={2} className="p-[5px] text-left">
                        <h2 className="font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[20px] font-bold leading-[28px] text-[#202227]">
                          Resumen
                        </h2>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* ROBUX ENTRANTES */}
                    <tr className="border-b border-[#bcbec8]">
                      <th className="incoming-robux-label p-[9px] text-[16px] font-bold text-[#202227]">
                        Robux entrantes
                      </th>
                      <th className="amount p-[9px] text-left text-[16px] font-bold text-[#202227]">
                        Monto
                      </th>
                    </tr>
                    <tr>
                      <td className="summary-transaction-label p-[9px] text-[16px] font-normal text-[#202227]">
                        Compras de moneda
                      </td>
                      <td className="amount icon-robux-container p-[9px] text-left text-[16px] font-normal text-[#202227]">
                        <span className="amount-display inline-flex items-center justify-start gap-1.5">
                          <NavRobuxIcon className="size-[16px] shrink-0 text-[#202227]" />
                          <span>{comprasMonedaTotal.toLocaleString("en-US")}</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="summary-transaction-label p-[9px] text-[16px] font-normal text-[#202227]">
                        Venta de objetos
                      </td>
                      <td className="amount icon-robux-container p-[9px] text-left text-[16px] font-normal text-[#202227]">
                        <span className="amount-display inline-flex items-center justify-start gap-1.5">
                          <NavRobuxIcon className="size-[16px] shrink-0 text-[#202227]" />
                          <span>{ventaObjetosTotal.toLocaleString("en-US")}</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="summary-transaction-label p-[9px] text-[16px] font-normal text-[#202227]">
                        Transferencias de Robux recibidas
                        <button
                          type="button"
                          onClick={() => setSelectedType("Transferencias de Robux")}
                          className="btn-link summary-view-details ml-[8px] inline-block w-[43.5875px] font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[11px] font-medium leading-[normal] text-[#2A6496] hover:underline"
                        >
                          Ver todo
                        </button>
                      </td>
                      <td className="amount icon-robux-container p-[9px] text-left text-[16px] font-normal text-[#202227]">
                        <span className="amount-display inline-flex items-center justify-start gap-1.5">
                          <NavRobuxIcon className="size-[16px] shrink-0 text-[#202227]" />
                          <span>{transferenciasRecibidasTotal.toLocaleString("en-US")}</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="summary-transaction-label font-bold p-[9px] text-[16px] font-bold text-[#202227]">
                        Total
                      </td>
                      <td className="amount icon-robux-container font-bold p-[9px] text-left text-[16px] font-bold text-[#202227]">
                        <span className="amount-display inline-flex items-center justify-start gap-1.5">
                          <NavRobuxIcon className="size-[16px] shrink-0 text-[#202227]" />
                          <span>{totalEntrantes.toLocaleString("en-US")}</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="summary-transaction-pending-text text-disabled p-[9px] text-[16px] font-normal text-[#bcbec8]">
                        Robux pendientes
                      </td>
                      <td className="amount icon-robux-container text-disabled p-[9px] text-left text-[16px] font-normal text-[#bcbec8]">
                        <span className="amount-display inline-flex items-center justify-start gap-1.5">
                          <NavRobuxIcon className="size-[16px] shrink-0 text-[#bcbec8]" />
                          <span>0</span>
                        </span>
                      </td>
                    </tr>

                    {/* SPACER ROW */}
                    <tr className="h-6">
                      <td colSpan={2} />
                    </tr>

                    {/* ROBUX SALIENTES */}
                    <tr className="border-b border-[#bcbec8]">
                      <th className="outgoing-robux-label p-[9px] text-[16px] font-bold text-[#202227]">
                        Robux salientes
                      </th>
                      <th className="amount p-[9px] text-left text-[16px] font-bold text-[#202227]">
                        Monto
                      </th>
                    </tr>
                    <tr>
                      <td className="summary-transaction-label p-[9px] text-[16px] font-normal text-[#202227]">
                        Compras
                      </td>
                      <td className="amount icon-robux-container p-[9px] text-left text-[16px] font-normal text-[#202227]">
                        <span className="amount-display relative inline-flex items-center justify-start gap-1.5">
                          <span className="absolute -left-3 font-normal text-[#202227]">-</span>
                          <NavRobuxIcon className="size-[16px] shrink-0 text-[#202227]" />
                          <span>{comprasTotal.toLocaleString("en-US")}</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="summary-transaction-label p-[9px] text-[16px] font-normal text-[#202227]">
                        Transferencias de Robux enviadas
                        <button
                          type="button"
                          onClick={() => setSelectedType("Transferencias de Robux")}
                          className="btn-link summary-view-details ml-[8px] inline-block w-[43.5875px] font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[11px] font-medium leading-[normal] text-[#2A6496] hover:underline"
                        >
                          Ver todo
                        </button>
                      </td>
                      <td className="amount icon-robux-container p-[9px] text-left text-[16px] font-normal text-[#202227]">
                        <span className="amount-display relative inline-flex items-center justify-start gap-1.5">
                          <span className="absolute -left-3 font-normal text-[#202227]">-</span>
                          <NavRobuxIcon className="size-[16px] shrink-0 text-[#202227]" />
                          <span>{transferenciasEnviadasTotal.toLocaleString("en-US")}</span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="summary-transaction-label font-bold p-[9px] text-[16px] font-bold text-[#202227]">
                        Total
                      </td>
                      <td className="amount icon-robux-container font-bold p-[9px] text-left text-[16px] font-bold text-[#202227]">
                        <span className="amount-display relative inline-flex items-center justify-start gap-1.5">
                          <span className="absolute -left-3 font-bold text-[#202227]">-</span>
                          <NavRobuxIcon className="size-[16px] shrink-0 text-[#202227]" />
                          <span>{totalSalientes.toLocaleString("en-US")}</span>
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              /* Detail Table for Transferencias de Robux / Compras / Moneda / Objetos */
              <div className="transactions-container mt-[4px] w-full">
                <table className="table table-striped transactions transactions--has-row-actions w-full border-collapse bg-white text-left font-['Builder_Sans','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif] text-[16px] text-[#202227]">
                  <colgroup>
                    <col className="w-[140px]" />
                    <col className="w-[200px]" />
                    <col />
                    <col className="w-[120px]" />
                  </colgroup>
                  <tbody>
                    <tr>
                      <th className="date p-[9px] text-[16px] font-bold text-[#202227]">Fecha</th>
                      <th className="user p-[9px] text-[16px] font-bold text-[#202227]">Origen</th>
                      <th className="item p-[9px] text-[16px] font-bold text-[#202227]">
                        Descripción
                      </th>
                      <th
                        className={`amount p-[9px] text-[16px] font-bold text-[#202227] ${
                          shiftDetailAmountsLeft ? "-translate-x-[105px]" : ""
                        }`}
                      >
                        Monto
                      </th>
                    </tr>

                    {filteredTx.length === 0 ? (
                      <tr className="bg-white">
                        <td
                          colSpan={4}
                          className="py-12 text-center font-['Builder_Sans'] text-[15px] font-normal text-[#6A6F81]"
                        >
                          No hay transacciones registradas en "{selectedType}".
                        </td>
                      </tr>
                    ) : (
                      filteredTx.map((tx, idx) => (
                        <tr key={tx.id} className={idx % 2 === 0 ? "bg-[#f7f7f8]" : "bg-white"}>
                          <td className="date p-[9px]">
                            <div className="font-medium text-[#202227]">{tx.date}</div>
                            <div className="text-[12px] text-[#6A6F81]">{tx.time}</div>
                          </td>

                          <td className="user p-[9px]">
                            {tx.type === "Compras de moneda" ? (
                              <div className="avatar-card flex items-center gap-3">
                                <div className="avatar avatar-headshot-xs avatar-headshot relative size-[32px] shrink-0 overflow-hidden rounded-full bg-[rgba(27,37,75,0.12)]">
                                  <a
                                    className="avatar-card-link block size-full"
                                    href="#"
                                    onClick={(e) => e.preventDefault()}
                                  >
                                    <span className="thumbnail-2d-container avatar-card-image block size-full overflow-hidden rounded-full">
                                      <img
                                        className="size-full object-cover"
                                        src={robloxAvatarImg}
                                        alt="Roblox"
                                      />
                                    </span>
                                  </a>
                                </div>
                                <div className="avatar-card-caption">
                                  <a
                                    className="avatar-card-name text-name text-overflow font-medium text-[#202227] hover:underline"
                                    href="#"
                                    onClick={(e) => e.preventDefault()}
                                  >
                                    Roblox
                                  </a>
                                </div>
                              </div>
                            ) : tx.type === "Compras" || tx.isIncoming ? (
                              <div className="avatar-card flex items-center gap-3">
                                <div className="avatar avatar-headshot-xs avatar-headshot relative size-[32px] shrink-0 overflow-hidden rounded-full bg-[rgba(27,37,75,0.12)]">
                                  <a
                                    className="avatar-card-link block size-full"
                                    href="#"
                                    onClick={(e) => e.preventDefault()}
                                  >
                                    <span className="thumbnail-2d-container avatar-card-image block size-full overflow-hidden rounded-full">
                                      {tx.recipientAvatarUrl ? (
                                        <img
                                          className="size-full object-cover"
                                          src={tx.recipientAvatarUrl}
                                          alt={
                                            tx.recipientDisplayName ||
                                            tx.recipientUsername ||
                                            "Avatar"
                                          }
                                        />
                                      ) : (
                                        <div className="flex size-full items-center justify-center bg-gray-300 text-xs font-bold text-gray-700">
                                          {(tx.recipientDisplayName || tx.recipientUsername || "U")
                                            .charAt(0)
                                            .toUpperCase()}
                                        </div>
                                      )}
                                    </span>
                                  </a>
                                </div>
                                <div className="avatar-card-caption">
                                  <a
                                    className="avatar-card-name text-name text-overflow font-medium text-[#202227] hover:underline"
                                    href="#"
                                    onClick={(e) => e.preventDefault()}
                                  >
                                    {tx.recipientDisplayName || tx.recipientUsername || "Usuario"}
                                  </a>
                                </div>
                              </div>
                            ) : (
                              <div className="avatar-card flex items-center gap-3">
                                <div className="avatar avatar-headshot-xs avatar-headshot relative size-[32px] shrink-0 overflow-hidden rounded-full bg-[rgba(27,37,75,0.12)]">
                                  <a
                                    className="avatar-card-link block size-full"
                                    href="#"
                                    onClick={(e) => e.preventDefault()}
                                  >
                                    <span className="thumbnail-2d-container avatar-card-image block size-full overflow-hidden rounded-full">
                                      <img
                                        className="size-full object-cover"
                                        src="https://tr.rbxcdn.com/30DAY-AvatarHeadshot-00C07A804AC1EC843AFC8FE691DB0B7B-Png/150/150/AvatarHeadshot/Webp/noFilter"
                                        alt={username || "LauBenix"}
                                      />
                                    </span>
                                  </a>
                                </div>
                                <div className="avatar-card-caption">
                                  <a
                                    className="avatar-card-name text-name text-overflow font-medium text-[#202227] hover:underline"
                                    href="#"
                                    onClick={(e) => e.preventDefault()}
                                  >
                                    {username || "LauBenix"}
                                  </a>
                                </div>
                              </div>
                            )}
                          </td>

                          <td className="item p-[9px]">
                            {tx.type === "Compras de moneda" ? (
                              <div className="item-description font-normal text-[#202227]">
                                <div>Compra de moneda</div>
                              </div>
                            ) : (
                              <div className="item-format item-sale-format flex items-center gap-3">
                                <span className="item-card-image block size-[48px] shrink-0 overflow-hidden rounded-[8px]">
                                  <span className="thumbnail-2d-container block size-full overflow-hidden">
                                    {tx.itemImageUrl || tx.recipientAvatarUrl ? (
                                      <img
                                        className="size-full object-cover"
                                        src={tx.itemImageUrl || tx.recipientAvatarUrl}
                                        alt={tx.description}
                                      />
                                    ) : (
                                      <div className="flex size-full items-center justify-center bg-gray-200 text-sm font-semibold text-gray-600">
                                        {(tx.recipientDisplayName || tx.recipientUsername || "U")
                                          .charAt(0)
                                          .toUpperCase()}
                                      </div>
                                    )}
                                  </span>
                                </span>
                                <div className="item-description font-normal text-[#202227]">
                                  <div>{tx.description}</div>
                                  {tx.pricePaid && (
                                    <div className="text-[12px] text-[#6A6F81]">
                                      Precio: {tx.pricePaid}
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                          </td>

                          <td className="amount icon-robux-container p-[9px]">
                            <span
                              className={`amount-display inline-flex items-center gap-1 font-normal text-[#202227] ${
                                shiftDetailAmountsLeft ? "-translate-x-[105px]" : ""
                              }`}
                            >
                              {tx.isIncoming ? null : <span>-</span>}
                              <NavRobuxIcon className="icon-robux-16x16 size-[16px] shrink-0 text-[#202227]" />
                              <span>{tx.amount.toLocaleString("en-US")}</span>
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>

                {/* Pager Holder */}
                <div className="pager-holder my-6 flex items-center justify-center">
                  <ul className="pager flex items-center gap-2">
                    <li className="pager-prev">
                      <button
                        type="button"
                        disabled
                        title="left"
                        className="btn-generic-left-sm flex size-[30px] cursor-not-allowed items-center justify-center rounded-[8px] border border-[#BCBEC8] bg-white text-[#6A6F81] opacity-50"
                      >
                        <svg
                          className="size-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M15 18l-6-6 6-6" />
                        </svg>
                      </button>
                    </li>
                    <li className="pager-cur px-2">
                      <span
                        id="rbx-current-page"
                        className="font-['Builder_Sans'] text-[16px] font-medium text-[#494D5A]"
                      >
                        1
                      </span>
                    </li>
                    <li className="pager-next">
                      <button
                        type="button"
                        disabled
                        title="right"
                        className="btn-generic-right-sm flex size-[30px] cursor-not-allowed items-center justify-center rounded-[8px] border border-[#BCBEC8] bg-white text-[#6A6F81] opacity-50"
                      >
                        <svg
                          className="size-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M9 18l6-6-6-6" />
                        </svg>
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            <div className="sg-system-feedback">
              <div className="alert-system-feedback">
                <div className="alert">
                  <span className="alert-content" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </main>
  );
}
