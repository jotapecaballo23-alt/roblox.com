import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test, { beforeEach } from "node:test";
import {
  BASELINE_ITEM_PURCHASES,
  BASELINE_ROBUX_BALANCE,
  BASELINE_TRANSACTIONS,
  ITEM_PURCHASE_SEED_MARKER_KEY_PREFIX,
  SEED_MARKER_KEY_PREFIX,
  addTransactionRecord,
  getStoredTransactions,
} from "./transactions.ts";

class MemoryStorage {
  #values = new Map();

  get length() {
    return this.#values.size;
  }

  clear() {
    this.#values.clear();
  }

  getItem(key) {
    return this.#values.has(key) ? this.#values.get(key) : null;
  }

  key(index) {
    return [...this.#values.keys()][index] ?? null;
  }

  removeItem(key) {
    this.#values.delete(key);
  }

  setItem(key, value) {
    this.#values.set(key, String(value));
  }
}

const USERNAME = "LauBenix-test";
const STORAGE_KEY = `roblox_user_transactions_v2_${USERNAME}`;

beforeEach(() => {
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: { dispatchEvent() {} },
  });
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: new MemoryStorage(),
  });
  Object.defineProperty(globalThis, "CustomEvent", {
    configurable: true,
    value: class CustomEvent {
      constructor(type, init) {
        this.type = type;
        this.detail = init?.detail;
      }
    },
  });
});

test("item purchase fixture has exactly three valid independent purchases", () => {
  assert.equal(BASELINE_ITEM_PURCHASES.length, 3);
  assert.deepEqual(
    BASELINE_ITEM_PURCHASES.map((tx) => tx.amount),
    [1000, 1680, 275],
  );
  assert.equal(
    BASELINE_ITEM_PURCHASES.reduce((total, tx) => total + tx.amount, 0),
    2955,
  );
  assert.equal(new Set(BASELINE_ITEM_PURCHASES.map((tx) => tx.id)).size, 3);
  assert.equal(new Set(BASELINE_ITEM_PURCHASES.map((tx) => tx.timestamp)).size, 3);
  assert.equal(new Set(BASELINE_ITEM_PURCHASES.map((tx) => tx.recipientUserId)).size, 3);
  assert.ok(BASELINE_ITEM_PURCHASES.every((tx) => tx.type === "Compras"));
  assert.ok(BASELINE_ITEM_PURCHASES.every((tx) => tx.itemImageUrl));
  assert.ok(BASELINE_ITEM_PURCHASES.every((tx) => tx.recipientAvatarUrl));
  assert.ok(BASELINE_ITEM_PURCHASES.every((tx) => tx.description.endsWith(" comprado")));
  assert.ok(BASELINE_ITEM_PURCHASES.every((tx) => !tx.description.includes("comprado comprado")));
});

test("fresh state seeds item purchases once and preserves Robux history and balance", () => {
  localStorage.setItem("roblox_user_balance", String(BASELINE_ROBUX_BALANCE));

  const first = getStoredTransactions(USERNAME);
  const second = getStoredTransactions(USERNAME);
  const third = getStoredTransactions(USERNAME);

  assert.equal(first.filter((tx) => tx.type === "Compras").length, 3);
  assert.equal(first.filter((tx) => tx.type === "Compras de moneda").length, 8);
  assert.deepEqual(second, first);
  assert.deepEqual(third, first);
  assert.equal(new Set(third.map((tx) => tx.id)).size, third.length);
  assert.equal(localStorage.getItem("roblox_user_balance"), String(BASELINE_ROBUX_BALANCE));
  assert.equal(localStorage.getItem(`${ITEM_PURCHASE_SEED_MARKER_KEY_PREFIX}${USERNAME}`), "1");
});

test("existing and future transactions survive seeding and reloads", () => {
  const existingCoin = { ...BASELINE_TRANSACTIONS[0], id: "TX-EXISTING-COIN" };
  const existingPurchase = {
    ...BASELINE_ITEM_PURCHASES[0],
    id: "TX-REAL-ITEM-001",
    timestamp: 1785000000000,
    description: "Compra real comprado",
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify([existingPurchase, existingCoin]));
  localStorage.setItem(`${SEED_MARKER_KEY_PREFIX}${USERNAME}`, "1");

  const seeded = getStoredTransactions(USERNAME);
  assert.equal(seeded.filter((tx) => tx.type === "Compras").length, 4);
  assert.ok(seeded.some((tx) => tx.id === existingPurchase.id));
  assert.ok(seeded.some((tx) => tx.id === existingCoin.id));

  const futurePurchase = {
    ...BASELINE_ITEM_PURCHASES[2],
    id: "TX-REAL-ITEM-002",
    timestamp: 1786000000000,
    description: "Compra futura comprado",
  };
  addTransactionRecord(USERNAME, futurePurchase);
  const reloaded = getStoredTransactions(USERNAME);

  assert.equal(reloaded.filter((tx) => tx.type === "Compras").length, 5);
  assert.ok(reloaded.some((tx) => tx.id === existingPurchase.id));
  assert.ok(reloaded.some((tx) => tx.id === futurePurchase.id));
  assert.equal(getStoredTransactions(USERNAME).length, reloaded.length);
});

test("an existing item seed marker preserves storage without reinserting baseline", () => {
  const existingPurchase = { ...BASELINE_ITEM_PURCHASES[0], id: "TX-ONLY-REAL" };
  localStorage.setItem(STORAGE_KEY, JSON.stringify([existingPurchase]));
  localStorage.setItem(`${SEED_MARKER_KEY_PREFIX}${USERNAME}`, "1");
  localStorage.setItem(`${ITEM_PURCHASE_SEED_MARKER_KEY_PREFIX}${USERNAME}`, "1");

  assert.deepEqual(getStoredTransactions(USERNAME), [existingPurchase]);
});

test("seed ordering and the existing Robux formatter remain deterministic", () => {
  const transactions = getStoredTransactions(USERNAME);
  assert.deepEqual(
    transactions.map((tx) => tx.timestamp),
    [...transactions].map((tx) => tx.timestamp).sort((a, b) => b - a),
  );
  assert.deepEqual(
    BASELINE_ITEM_PURCHASES.map((tx) => tx.amount.toLocaleString("en-US")),
    ["1,000", "1,680", "275"],
  );
});

test("all item and seller assets are local, present, and correctly paired", () => {
  for (const tx of BASELINE_ITEM_PURCHASES) {
    assert.match(tx.itemImageUrl, /^\/images\/transactions\/items\//);
    assert.match(tx.recipientAvatarUrl, /^\/images\/transactions\/sellers\//);
    assert.ok(existsSync(`public${tx.itemImageUrl}`));
    assert.ok(existsSync(`public${tx.recipientAvatarUrl}`));
    assert.doesNotMatch(tx.itemImageUrl, /^[A-Za-z]:[\\/]/);
    assert.doesNotMatch(tx.recipientAvatarUrl, /^[A-Za-z]:[\\/]/);
  }
});

test("purchase rows continue to come from the transaction renderer", () => {
  const component = readFileSync("src/components/mis-transacciones.tsx", "utf8");
  assert.match(component, /filteredTx\.map/);
  assert.match(component, /tx\.itemImageUrl \|\| tx\.recipientAvatarUrl/);
  assert.doesNotMatch(component, /veloriax|astralyne|nyxoria|Cursed Emote/);
});
