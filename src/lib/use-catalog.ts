import { useState, useEffect, useMemo } from "react";
import {
  products as staticCatalog,
  canonicalBrand,
  brandSlug,
  type Product,
} from "../data/products";
import { caseStudies as staticCaseStudies, type CaseStudy } from "../data/caseStudies";

export type { Product, CaseStudy };

export const DEFAULT_FALLBACK_BRANDS = [
  {
    id: "chauvin-arnoux",
    slug: "chauvin-arnoux",
    name: "Chauvin Arnoux",
    logo: "/assets/brands/chauvin-arnoux-new.png",
    country: "France",
    description: "Designs, manufactures and commercializes a broad offering of portable and laboratory measuring instruments.",
    website: "https://www.chauvin-arnoux.com",
    featured: true,
  },
  {
    id: "doble",
    slug: "doble",
    name: "Doble",
    logo: "/assets/brands/doble.svg",
    country: "USA",
    description: "The world's most trusted brand in electrical diagnostics — equipping power system operators.",
    website: "https://www.doble.com",
    featured: true,
  },
  {
    id: "tietzsch",
    slug: "tietzsch",
    name: "Tietzsch",
    logo: "/assets/brands/tietzsch-logo.png",
    country: "Germany",
    description: "Voltage testers and testing devices — trust in safety, 60+ years of experience and quality.",
    website: "https://www.tietzsch.de",
    featured: true,
  },
];

export function normalizeProduct(raw: any): Product {
  let specs = raw.specs;
  if (typeof specs === "string") {
    try { specs = JSON.parse(specs); } catch { specs = []; }
  }
  if (!Array.isArray(specs)) specs = [];

  let downloads = raw.downloads;
  if (typeof downloads === "string") {
    try { downloads = JSON.parse(downloads); } catch { downloads = []; }
  }
  if (!Array.isArray(downloads)) downloads = [];

  let features = raw.features;
  if (typeof features === "string") {
    try { features = JSON.parse(features); } catch { features = [features]; }
  }
  if (!Array.isArray(features)) features = [];

  let applications = raw.applications;
  if (typeof applications === "string") {
    try { applications = JSON.parse(applications); } catch { applications = [applications]; }
  }
  if (!Array.isArray(applications)) applications = [];

  let industries = raw.industries;
  if (typeof industries === "string") {
    try { industries = JSON.parse(industries); } catch { industries = [industries]; }
  }
  if (!Array.isArray(industries)) industries = [];

  let gallery = raw.gallery;
  if (typeof gallery === "string") {
    try { gallery = JSON.parse(gallery); } catch { gallery = []; }
  }
  if (!Array.isArray(gallery)) gallery = [];

  const slug = raw.slug || (raw.name ? raw.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") : `prod-${Date.now()}`);

  return {
    id: String(raw.id || slug),
    slug: slug,
    name: raw.name || "Untitled Instrument",
    category: raw.category || "General",
    brand: raw.brand || "Chauvin Arnoux",
    image: raw.image || "",
    gallery,
    description: raw.description || "",
    overview: raw.overview || raw.description || "",
    features,
    specs,
    applications,
    industries,
    downloads,
    featured: Boolean(raw.featured),
    powerSectorCategory: raw.powerSectorCategory || raw.power_sector_category || undefined,
    railwayCategory: raw.railwayCategory || raw.railway_category || undefined,
    createdAt: raw.createdAt || raw.created_at || new Date().toISOString(),
  };
}

export function mergeProducts(baseList: Product[], overrides: any[]): Product[] {
  const result: Product[] = [...baseList.map((p) => ({ ...p }))];

  for (const raw of overrides) {
    if (!raw) continue;
    const rawSlug = (raw.slug || "").toLowerCase().trim();
    const rawId = (raw.id ? String(raw.id) : "").toLowerCase().trim();

    if (!rawSlug && !rawId) continue;

    const existingIndex = result.findIndex((p) => {
      const pSlug = (p.slug || "").toLowerCase().trim();
      const pId = (p.id ? String(p.id) : "").toLowerCase().trim();
      return (
        (rawSlug && pSlug === rawSlug) ||
        (rawId && pId === rawId) ||
        (rawSlug && pId === rawSlug) ||
        (rawId && pSlug === rawId)
      );
    });

    if (raw._deleted) {
      if (existingIndex !== -1) {
        result.splice(existingIndex, 1);
      }
    } else {
      const normalized = normalizeProduct(raw);
      if (existingIndex !== -1) {
        const existing = result[existingIndex];
        // Preserve rich local asset image if server image is blank or generic placeholder
        if ((!normalized.image || normalized.image.includes("placeholder")) && existing.image) {
          normalized.image = existing.image;
        }
        result[existingIndex] = { ...existing, ...normalized };
      } else {
        result.push(normalized);
      }
    }
  }

  return result;
}

export function getLocalProductOverrides(): any[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = JSON.parse(localStorage.getItem("admin_products_override") || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function getDeletedProductKeys(): Set<string> {
  const keys = new Set<string>();
  for (const item of getLocalProductOverrides()) {
    if (item && item._deleted) {
      if (item.slug) keys.add(String(item.slug).toLowerCase().trim());
      if (item.id) keys.add(String(item.id).toLowerCase().trim());
    }
  }
  return keys;
}

export async function fetchLiveProductsWithOverrides(): Promise<any[]> {
  let serverProds: any[] = [];
  try {
    const res = await fetch("/api/products");
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) serverProds = data;
    }
  } catch {}

  const local = getLocalProductOverrides();
  const byKey = new Map<string, any>();

  for (const p of serverProds) {
    if (!p) continue;
    const key = (p.slug || p.id || "").toLowerCase().trim();
    if (key) byKey.set(key, p);
  }

  for (const p of local) {
    if (!p) continue;
    const key = (p.slug || p.id || "").toLowerCase().trim();
    if (!key) continue;
    if (p._deleted) {
      byKey.delete(key);
    } else {
      const prev = byKey.get(key);
      byKey.set(key, prev ? { ...prev, ...p } : p);
    }
  }

  return Array.from(byKey.values());
}

export function isProductDeleted(item: { slug?: string; id?: string | number }, deletedKeys: Set<string>): boolean {
  const s = item.slug ? String(item.slug).toLowerCase().trim() : "";
  const id = item.id !== undefined ? String(item.id).toLowerCase().trim() : "";
  return (Boolean(s) && deletedKeys.has(s)) || (Boolean(id) && deletedKeys.has(id));
}

export function getInitialProducts(): Product[] {
  if (typeof window === "undefined") {
    return staticCatalog;
  }
  try {
    const local = JSON.parse(localStorage.getItem("admin_products_override") || "[]");
    if (Array.isArray(local) && local.length > 0) {
      return mergeProducts(staticCatalog, local);
    }
  } catch {}
  return staticCatalog;
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(getInitialProducts);
  const [loading, setLoading] = useState(false);

  const refreshProducts = async () => {
    setLoading(true);
    let combined = [...staticCatalog];

    try {
      const res = await fetch("/api/products");
      if (res.ok) {
        const serverProds = await res.json();
        if (Array.isArray(serverProds) && serverProds.length > 0) {
          combined = serverProds.map((p) => normalizeProduct(p));
        }
      }
    } catch (_err) {
      // Backend unavailable, stay with staticCatalog
    }

    try {
      const local = getLocalProductOverrides();
      if (local.length > 0) {
        combined = mergeProducts(combined, local);
      }
    } catch {}

    setProducts(combined);
    setLoading(false);
  };

  useEffect(() => {
    refreshProducts();

    const handleStorage = () => refreshProducts();
    window.addEventListener("storage", handleStorage);
    window.addEventListener("shylendra_products_changed", handleStorage);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("shylendra_products_changed", handleStorage);
    };
  }, []);

  const brands = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      const c = canonicalBrand(p.brand) || p.brand;
      if (c) set.add(c);
    });
    return ["All", ...Array.from(set)];
  }, [products]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["All", ...Array.from(set)];
  }, [products]);

  return { products, loading, brands, categories, refreshProducts };
}

export function useProduct(slug: string, initialProduct?: Product | null) {
  const [product, setProduct] = useState<Product | null>(() => {
    if (initialProduct) return initialProduct;
    const all = getInitialProducts();
    return all.find((p) => p.slug === slug || p.id === slug) || null;
  });
  const [loading, setLoading] = useState(!product);

  useEffect(() => {
    let mounted = true;

    const findProduct = async () => {
      // 1. Check local storage
      try {
        const local = JSON.parse(localStorage.getItem("admin_products_override") || "[]");
        const found = local.find((p: any) => !p._deleted && (p.slug === slug || p.id === slug));
        if (found && mounted) {
          setProduct(normalizeProduct(found));
          setLoading(false);
          return;
        }
      } catch {}

      // 2. Fetch from backend API
      try {
        const res = await fetch(`/api/products/${slug}`);
        if (res.ok) {
          const data = await res.json();
          if (data && !data.error && mounted) {
            setProduct(normalizeProduct(data));
            setLoading(false);
            return;
          }
        }
      } catch {}

      // 3. Fallback to /api/products list
      try {
        const res = await fetch("/api/products");
        if (res.ok) {
          const list = await res.json();
          if (Array.isArray(list)) {
            const found = list.find((p: any) => p.slug === slug || p.id === slug);
            if (found && mounted) {
              setProduct(normalizeProduct(found));
              setLoading(false);
              return;
            }
          }
        }
      } catch {}

      // 4. Check static catalog
      const staticFound = staticCatalog.find((p) => p.slug === slug || p.id === slug);
      if (staticFound && mounted) {
        setProduct(staticFound);
      }

      if (mounted) setLoading(false);
    };

    findProduct();

    const handleUpdate = () => findProduct();
    window.addEventListener("shylendra_products_changed", handleUpdate);
    return () => {
      mounted = false;
      window.removeEventListener("shylendra_products_changed", handleUpdate);
    };
  }, [slug]);

  return { product, loading };
}

// ----------------------------------------------------
// BRANDS HOOK
// ----------------------------------------------------
export function mergeBrands(baseList: any[], overrides: any[]): any[] {
  const map = new Map<string, any>();
  for (const b of baseList) {
    map.set((b.slug || b.id).toLowerCase(), b);
  }
  for (const b of overrides) {
    const key = (b.slug || b.id || "").toLowerCase();
    if (!key) continue;
    if (b._deleted) {
      map.delete(key);
    } else {
      map.set(key, b);
    }
  }
  return Array.from(map.values());
}

export function useBrands() {
  const [brands, setBrands] = useState<any[]>(() => {
    if (typeof window === "undefined") return DEFAULT_FALLBACK_BRANDS;
    try {
      const local = JSON.parse(localStorage.getItem("admin_brands_override") || "[]");
      if (Array.isArray(local) && local.length > 0) {
        return mergeBrands(DEFAULT_FALLBACK_BRANDS, local);
      }
    } catch {}
    return DEFAULT_FALLBACK_BRANDS;
  });

  const refreshBrands = async () => {
    let combined = DEFAULT_FALLBACK_BRANDS;
    try {
      const res = await fetch("/api/brands");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          combined = data;
        }
      }
    } catch {}

    try {
      const local = JSON.parse(localStorage.getItem("admin_brands_override") || "[]");
      if (Array.isArray(local) && local.length > 0) {
        combined = mergeBrands(combined, local);
      }
    } catch {}

    setBrands(combined);
  };

  useEffect(() => {
    refreshBrands();
    const handleUpdate = () => refreshBrands();
    window.addEventListener("storage", handleUpdate);
    window.addEventListener("shylendra_brands_changed", handleUpdate);
    return () => {
      window.removeEventListener("storage", handleUpdate);
      window.removeEventListener("shylendra_brands_changed", handleUpdate);
    };
  }, []);

  return { brands, refreshBrands };
}

// ----------------------------------------------------
// PROJECTS / CASE STUDIES HOOK
// ----------------------------------------------------
export function mapToCaseStudy(raw: any): CaseStudy {
  return {
    slug: raw.slug || (raw.title ? raw.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") : `project-${Date.now()}`),
    title: raw.title || "Case Study",
    industry: raw.industry || "General",
    serviceType: raw.serviceType || raw.service_type || "Electrical Testing",
    productCategory: raw.productCategory || raw.product_category || "Diagnostics",
    clientType: raw.clientType || raw.client_type || "Utility",
    image: raw.image || "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1600&q=80",
    challenge: raw.challenge || "",
    solution: raw.solution || "",
    result: raw.result || "",
    productsUsed: Array.isArray(raw.productsUsed) ? raw.productsUsed : (Array.isArray(raw.products_used) ? raw.products_used : []),
    servicesProvided: Array.isArray(raw.servicesProvided) ? raw.servicesProvided : (Array.isArray(raw.services_provided) ? raw.services_provided : []),
    resultsAchieved: Array.isArray(raw.resultsAchieved) ? raw.resultsAchieved : (Array.isArray(raw.results_achieved) ? raw.results_achieved : []),
    gallery: Array.isArray(raw.gallery) ? raw.gallery : [],
  };
}

export function mergeProjects(baseList: CaseStudy[], overrides: any[]): CaseStudy[] {
  const map = new Map<string, CaseStudy>();
  for (const c of baseList) {
    map.set(c.slug.toLowerCase(), c);
  }
  for (const c of overrides) {
    const key = (c.slug || c.id || "").toLowerCase();
    if (!key) continue;
    if (c._deleted) {
      map.delete(key);
    } else {
      map.set(key, mapToCaseStudy(c));
    }
  }
  return Array.from(map.values());
}

export function useProjects() {
  const [projects, setProjects] = useState<CaseStudy[]>(() => {
    if (typeof window === "undefined") return staticCaseStudies;
    try {
      const local = JSON.parse(localStorage.getItem("admin_projects_override") || "[]");
      if (Array.isArray(local) && local.length > 0) {
        return mergeProjects(staticCaseStudies, local);
      }
    } catch {}
    return staticCaseStudies;
  });

  const refreshProjects = async () => {
    let combined = [...staticCaseStudies];
    try {
      const res = await fetch("/api/projects");
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          combined = data.map(mapToCaseStudy);
        }
      }
    } catch {}

    try {
      const local = JSON.parse(localStorage.getItem("admin_projects_override") || "[]");
      if (Array.isArray(local) && local.length > 0) {
        combined = mergeProjects(combined, local);
      }
    } catch {}

    setProjects(combined);
  };

  useEffect(() => {
    refreshProjects();
    const handleUpdate = () => refreshProjects();
    window.addEventListener("storage", handleUpdate);
    window.addEventListener("shylendra_projects_changed", handleUpdate);
    return () => {
      window.removeEventListener("storage", handleUpdate);
      window.removeEventListener("shylendra_projects_changed", handleUpdate);
    };
  }, []);

  const industries = useMemo(() => Array.from(new Set(projects.map((c) => c.industry))), [projects]);
  const serviceTypes = useMemo(() => Array.from(new Set(projects.map((c) => c.serviceType))), [projects]);
  const productCategories = useMemo(() => Array.from(new Set(projects.map((c) => c.productCategory))), [projects]);

  return { projects, industries, serviceTypes, productCategories, refreshProjects };
}

export function useProject(slug: string, initialStudy?: CaseStudy | null) {
  const [study, setStudy] = useState<CaseStudy | null>(() => {
    if (initialStudy) return initialStudy;
    const match = staticCaseStudies.find((c) => c.slug === slug);
    return match || null;
  });
  const [loading, setLoading] = useState(!study);

  useEffect(() => {
    let mounted = true;

    const findStudy = async () => {
      // 1. Local override
      try {
        const local = JSON.parse(localStorage.getItem("admin_projects_override") || "[]");
        const match = local.find((c: any) => !c._deleted && (c.slug === slug || c.id === slug));
        if (match && mounted) {
          setStudy(mapToCaseStudy(match));
          setLoading(false);
          return;
        }
      } catch {}

      // 2. Fetch API
      try {
        const res = await fetch(`/api/projects/${slug}`);
        if (res.ok) {
          const data = await res.json();
          if (data && !data.error && mounted) {
            setStudy(mapToCaseStudy(data));
            setLoading(false);
            return;
          }
        }
      } catch {}

      // 3. Static fallback
      const found = staticCaseStudies.find((c) => c.slug === slug);
      if (found && mounted) {
        setStudy(found);
      }

      if (mounted) setLoading(false);
    };

    findStudy();
    const handleUpdate = () => findStudy();
    window.addEventListener("shylendra_projects_changed", handleUpdate);
    return () => {
      mounted = false;
      window.removeEventListener("shylendra_projects_changed", handleUpdate);
    };
  }, [slug]);

  return { study, loading };
}
