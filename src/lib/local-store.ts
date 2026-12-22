import fs from "node:fs";
import path from "node:path";
import { fallbackProducts, fallbackInquiries, fallbackApplications } from "./static-fallback";

type LocalStoreData = {
  products: Record<string, any>;
  deletedProductKeys: string[];
  settings: Record<string, string>;
  inquiries: any[];
  applications: any[];
};

const STORE_DIR = path.resolve(process.cwd(), "data");
const STORE_PATH = path.join(STORE_DIR, "local-store.json");

function seedStore(): LocalStoreData {
  return {
    products: {},
    deletedProductKeys: [],
    settings: {},
    inquiries: Array.isArray(fallbackInquiries) ? fallbackInquiries.map((i) => ({ ...i })) : [],
    applications: Array.isArray(fallbackApplications) ? fallbackApplications.map((a) => ({ ...a })) : [],
  };
}

function readStore(): LocalStoreData {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      const seeded = seedStore();
      writeStore(seeded);
      return seeded;
    }
    const raw = fs.readFileSync(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return {
      products: parsed.products && typeof parsed.products === "object" ? parsed.products : {},
      deletedProductKeys: Array.isArray(parsed.deletedProductKeys) ? parsed.deletedProductKeys : [],
      settings: parsed.settings && typeof parsed.settings === "object" ? parsed.settings : {},
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      applications: Array.isArray(parsed.applications) ? parsed.applications : [],
    };
  } catch {
    return seedStore();
  }
}

function writeStore(data: LocalStoreData): void {
  try {
    if (!fs.existsSync(STORE_DIR)) {
      fs.mkdirSync(STORE_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch (err: any) {
    console.error("[LocalStore] Failed to write local-store.json:", err?.message);
  }
}

// ─── PRODUCTS ───────────────────────────────────────────────

export function localGetAllProducts(): any[] {
  const store = readStore();
  const deletedSet = new Set(store.deletedProductKeys.map((k) => k.toLowerCase()));
  const bySlug = new Map<string, any>();

  for (const p of fallbackProducts) {
    const slug = (p.slug || p.id || "").toLowerCase();
    const id = String(p.id || slug).toLowerCase();
    if (deletedSet.has(slug) || deletedSet.has(id)) continue;
    bySlug.set(slug, { ...p });
  }

  for (const [key, item] of Object.entries(store.products)) {
    const slug = (item.slug || item.id || key).toLowerCase();
    const id = String(item.id || slug).toLowerCase();
    if (deletedSet.has(slug) || deletedSet.has(id)) continue;
    const prev = bySlug.get(slug);
    bySlug.set(slug, prev ? { ...prev, ...item } : item);
  }

  return Array.from(bySlug.values());
}

export function localGetProductBySlugOrId(slugOrId: string): any | null {
  const target = slugOrId.toLowerCase().trim();
  const all = localGetAllProducts();
  return (
    all.find(
      (p) =>
        (p.slug && String(p.slug).toLowerCase() === target) ||
        (p.id && String(p.id).toLowerCase() === target)
    ) || null
  );
}

export function localUpsertProduct(item: any): void {
  const store = readStore();
  const slug = (item.slug || item.id || `prod-${Date.now()}`).toLowerCase().trim();
  const id = String(item.id || slug).toLowerCase().trim();
  store.deletedProductKeys = store.deletedProductKeys.filter(
    (k) => k.toLowerCase() !== slug && k.toLowerCase() !== id
  );
  store.products[slug] = {
    ...item,
    id: item.id || slug,
    slug: item.slug || slug,
    updated_at: new Date().toISOString(),
  };
  writeStore(store);
}

export function localDeleteProduct(idOrSlug: string): void {
  const store = readStore();
  const key = idOrSlug.toLowerCase().trim();
  if (!store.deletedProductKeys.includes(key)) {
    store.deletedProductKeys.push(key);
  }
  for (const [k, v] of Object.entries(store.products)) {
    if (
      k.toLowerCase() === key ||
      (v.slug && String(v.slug).toLowerCase() === key) ||
      (v.id && String(v.id).toLowerCase() === key)
    ) {
      delete store.products[k];
    }
  }
  writeStore(store);
}

// ─── SETTINGS ───────────────────────────────────────────────

export function localGetSettings(): Record<string, string> {
  return readStore().settings;
}

export function localSaveSettings(entries: Record<string, any>): void {
  const store = readStore();
  for (const [k, v] of Object.entries(entries)) {
    store.settings[k] = String(v);
  }
  writeStore(store);
}

// ─── INQUIRIES ──────────────────────────────────────────────

export function localGetInquiries(): any[] {
  return readStore().inquiries;
}

export function localAddInquiry(inquiry: any): void {
  const store = readStore();
  store.inquiries.unshift(inquiry);
  writeStore(store);
}

export function localUpdateInquiryStatus(id: string, status: string): void {
  const store = readStore();
  const target = store.inquiries.find((i) => String(i.id) === String(id));
  if (target) {
    target.status = status;
    writeStore(store);
  }
}

export function localDeleteInquiry(id: string): void {
  const store = readStore();
  store.inquiries = store.inquiries.filter((i) => String(i.id) !== String(id));
  writeStore(store);
}

// ─── APPLICATIONS ───────────────────────────────────────────

export function localGetApplications(): any[] {
  return readStore().applications;
}

export function localAddApplication(app: any): void {
  const store = readStore();
  store.applications.unshift(app);
  writeStore(store);
}

export function localDeleteApplication(id: string): void {
  const store = readStore();
  store.applications = store.applications.filter((a) => String(a.id) !== String(id));
  writeStore(store);
}
