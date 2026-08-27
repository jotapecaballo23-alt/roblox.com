export type TransactionType =
  "Resumen" | "Compras de moneda" | "Venta de objetos" | "Transferencias de Robux" | "Compras";

export type TransactionStatus = "CONFIRMADA" | "PENDIENTE" | "FALLIDA" | "CANCELADA";

export interface TransactionRecord {
  id: string;
  type: "Compras de moneda" | "Transferencias de Robux" | "Venta de objetos" | "Compras";
  date: string;
  time: string;
  timestamp: number;
  status: TransactionStatus;

  // Transfer fields
  recipientUsername?: string;
  recipientDisplayName?: string;
  recipientUserId?: string | number;
  recipientAvatarUrl?: string;
  itemImageUrl?: string;

  // Purchase fields
  coinAmount?: number;
  pricePaid?: string;
  paymentMethod?: string;
  currency?: string;

  amount: number;
  description: string;
  isIncoming: boolean;
}

const STORAGE_KEY_PREFIX = "roblox_user_transactions_v2_";
export const SEED_MARKER_KEY_PREFIX = "roblox_user_seed_v1_";
export const ITEM_PURCHASE_SEED_MARKER_KEY_PREFIX = "roblox_user_item_purchase_seed_v1_";
export const BASELINE_ROBUX_BALANCE = 22850;

export const BASELINE_TRANSACTIONS: TransactionRecord[] = [
  {
    id: "TX-BASE-008",
    type: "Compras de moneda",
    date: "11/07/2026",
    time: "19:50",
    timestamp: 1783809000000,
    status: "CONFIRMADA",
    coinAmount: 3625,
    pricePaid: "US$ 34,99",
    paymentMethod: "Roblox Checkout",
    currency: "USD",
    amount: 3625,
    description: "Compra de moneda",
    isIncoming: true,
  },
  {
    id: "TX-BASE-007",
    type: "Compras de moneda",
    date: "18/06/2026",
    time: "17:40",
    timestamp: 1781804400000,
    status: "CONFIRMADA",
    coinAmount: 5350,
    pricePaid: "US$ 49,99",
    paymentMethod: "Roblox Checkout",
    currency: "USD",
    amount: 5350,
    description: "Compra de moneda",
    isIncoming: true,
  },
  {
    id: "TX-BASE-006",
    type: "Compras de moneda",
    date: "09/05/2026",
    time: "13:05",
    timestamp: 1778331900000,
    status: "CONFIRMADA",
    coinAmount: 1000,
    pricePaid: "US$ 9,99",
    paymentMethod: "Roblox Checkout",
    currency: "USD",
    amount: 1000,
    description: "Compra de moneda",
    isIncoming: true,
  },
  {
    id: "TX-BASE-005",
    type: "Compras de moneda",
    date: "21/04/2026",
    time: "20:15",
    timestamp: 1776802500000,
    status: "CONFIRMADA",
    coinAmount: 3625,
    pricePaid: "US$ 34,99",
    paymentMethod: "Roblox Checkout",
    currency: "USD",
    amount: 3625,
    description: "Compra de moneda",
    isIncoming: true,
  },
  {
    id: "TX-BASE-004",
    type: "Compras de moneda",
    date: "05/04/2026",
    time: "16:30",
    timestamp: 1775406600000,
    status: "CONFIRMADA",
    coinAmount: 3625,
    pricePaid: "US$ 34,99",
    paymentMethod: "Roblox Checkout",
    currency: "USD",
    amount: 3625,
    description: "Compra de moneda",
    isIncoming: true,
  },
  {
    id: "TX-BASE-003",
    type: "Compras de moneda",
    date: "14/03/2026",
    time: "11:10",
    timestamp: 1773486600000,
    status: "CONFIRMADA",
    coinAmount: 1000,
    pricePaid: "US$ 9,99",
    paymentMethod: "Roblox Checkout",
    currency: "USD",
    amount: 1000,
    description: "Compra de moneda",
    isIncoming: true,
  },
  {
    id: "TX-BASE-002",
    type: "Compras de moneda",
    date: "27/02/2026",
    time: "18:45",
    timestamp: 1772217900000,
    status: "CONFIRMADA",
    coinAmount: 3625,
    pricePaid: "US$ 34,99",
    paymentMethod: "Roblox Checkout",
    currency: "USD",
    amount: 3625,
    description: "Compra de moneda",
    isIncoming: true,
  },
  {
    id: "TX-BASE-001",
    type: "Compras de moneda",
    date: "12/02/2026",
    time: "14:22",
    timestamp: 1770906120000,
    status: "CONFIRMADA",
    coinAmount: 1000,
    pricePaid: "US$ 9,99",
    paymentMethod: "Roblox Checkout",
    currency: "USD",
    amount: 1000,
    description: "Compra de moneda",
    isIncoming: true,
  },
];

export const BASELINE_ITEM_PURCHASES: TransactionRecord[] = [
  {
    id: "TX-ITEM-BASE-001",
    type: "Compras",
    date: "12/03/2026",
    time: "18:42",
    timestamp: 1773351720000,
    status: "CONFIRMADA",
    recipientUsername: "veloriax",
    recipientDisplayName: "veloriax",
    recipientUserId: "seed_seller_001",
    recipientAvatarUrl: "/images/transactions/sellers/veloriax.png",
    itemImageUrl: "/images/transactions/items/emerald-magma-armor.png",
    amount: 1000,
    description: "Emerald Magma Armor comprado",
    isIncoming: false,
  },
  {
    id: "TX-ITEM-BASE-002",
    type: "Compras",
    date: "28/04/2026",
    time: "21:17",
    timestamp: 1777421820000,
    status: "CONFIRMADA",
    recipientUsername: "astralyne",
    recipientDisplayName: "astralyne",
    recipientUserId: "seed_seller_002",
    recipientAvatarUrl: "/images/transactions/sellers/astralyne.png",
    itemImageUrl: "/images/transactions/items/valk-rojo-tiempo-brillante.png",
    amount: 1680,
    description: "Valk Rojo de Tiempo Brillante comprado",
    isIncoming: false,
  },
  {
    id: "TX-ITEM-BASE-003",
    type: "Compras",
    date: "19/06/2026",
    time: "16:08",
    timestamp: 1781896080000,
    status: "CONFIRMADA",
    recipientUsername: "nyxoria",
    recipientDisplayName: "nyxoria",
    recipientUserId: "seed_seller_003",
    recipientAvatarUrl: "/images/transactions/sellers/nyxoria.png",
    itemImageUrl: "/images/transactions/items/cursed-emote.png",
    amount: 275,
    description: "Cursed Emote comprado",
    isIncoming: false,
  },
];

function mergeMissingTransactions(
  current: TransactionRecord[],
  baseline: TransactionRecord[],
): TransactionRecord[] {
  const existingIds = new Set(current.map((tx) => tx.id));
  const missing = baseline.filter((tx) => !existingIds.has(tx.id));
  return [...current, ...missing].sort((a, b) => b.timestamp - a.timestamp);
}

function initializeItemPurchaseSeed(
  username: string,
  current: TransactionRecord[],
): TransactionRecord[] {
  const markerKey = `${ITEM_PURCHASE_SEED_MARKER_KEY_PREFIX}${username}`;
  if (localStorage.getItem(markerKey)) return current;

  const merged = mergeMissingTransactions(current, BASELINE_ITEM_PURCHASES);
  localStorage.setItem(`${STORAGE_KEY_PREFIX}${username}`, JSON.stringify(merged));
  localStorage.setItem(markerKey, "1");
  return merged;
}

export function formatDateEs(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

export function formatTimeEs(date: Date): string {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

export function getStoredTransactions(username: string): TransactionRecord[] {
  if (typeof window === "undefined") {
    return mergeMissingTransactions(BASELINE_TRANSACTIONS, BASELINE_ITEM_PURCHASES);
  }
  try {
    const raw = localStorage.getItem(`${STORAGE_KEY_PREFIX}${username}`);
    const seedMarker = localStorage.getItem(`${SEED_MARKER_KEY_PREFIX}${username}`);

    if (!raw && !seedMarker) {
      const initialized = [...BASELINE_TRANSACTIONS];
      localStorage.setItem(`${STORAGE_KEY_PREFIX}${username}`, JSON.stringify(initialized));
      localStorage.setItem(`${SEED_MARKER_KEY_PREFIX}${username}`, "1");
      return initializeItemPurchaseSeed(username, initialized);
    }

    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        if (!seedMarker) {
          if (parsed.length === 0) {
            localStorage.setItem(
              `${STORAGE_KEY_PREFIX}${username}`,
              JSON.stringify(BASELINE_TRANSACTIONS),
            );
            localStorage.setItem(`${SEED_MARKER_KEY_PREFIX}${username}`, "1");
            return initializeItemPurchaseSeed(username, [...BASELINE_TRANSACTIONS]);
          } else {
            const merged = mergeMissingTransactions(parsed, BASELINE_TRANSACTIONS);
            localStorage.setItem(`${STORAGE_KEY_PREFIX}${username}`, JSON.stringify(merged));
            localStorage.setItem(`${SEED_MARKER_KEY_PREFIX}${username}`, "1");
            return initializeItemPurchaseSeed(username, merged);
          }
        }
        return initializeItemPurchaseSeed(username, parsed);
      }
    }

    return initializeItemPurchaseSeed(username, [...BASELINE_TRANSACTIONS]);
  } catch (e) {
    console.error("Error loading stored transactions:", e);
  }
  return mergeMissingTransactions(BASELINE_TRANSACTIONS, BASELINE_ITEM_PURCHASES);
}

export function saveTransactions(username: string, list: TransactionRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(`${STORAGE_KEY_PREFIX}${username}`, JSON.stringify(list));
    window.dispatchEvent(
      new CustomEvent("roblox_transactions_updated", { detail: { username, list } }),
    );
  } catch (e) {
    console.error("Error saving transactions:", e);
  }
}

export function addTransactionRecord(username: string, tx: TransactionRecord): TransactionRecord[] {
  const current = getStoredTransactions(username);
  // Deduplicate using transaction id
  if (current.some((item) => item.id === tx.id)) {
    return current;
  }
  const updated = [tx, ...current];
  saveTransactions(username, updated);
  return updated;
}
