import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Package,
  FolderGit2,
  Inbox,
  Briefcase,
  HardDrive,
  LogOut,
  Plus,
  Trash2,
  Edit,
  Upload,
  CheckCircle,
  Eye,
  X,
  FileText,
  Search,
  ExternalLink,
  RefreshCw,
  ListPlus,
  ListOrdered,
  Download,
  Phone,
  Award,
  Zap,
  Settings,
  MapPin,
  Building2,
  Mail,
  Send,
  ShieldCheck
} from "lucide-react";

function formatWhatsAppUrl(phone: string, name?: string, subject?: string): string {
  if (!phone) return "#";
  let clean = phone.replace(/[^0-9]/g, "");
  if (clean.length === 10) {
    clean = "91" + clean;
  }
  const text = `Hello ${name || ''}, regarding your ${subject || 'enquiry'} at Shylendra Electronics...`;
  return `https://wa.me/${clean}?text=${encodeURIComponent(text)}`;
}

function formatTelUrl(phone: string): string {
  if (!phone) return "#";
  const clean = phone.replace(/[^0-9+]/g, "");
  return `tel:${clean}`;
}

import { products as staticCatalog, INDUSTRY_HIERARCHY } from "../data/products";
import { mergeProducts } from "../lib/use-catalog";

const DEFAULT_FALLBACK_BRANDS = [
  {
    id: "chauvin-arnoux",
    slug: "chauvin-arnoux",
    name: "Chauvin Arnoux",
    logo: "/assets/brands/chauvin-arnoux-new.png",
    country: "France",
    description: "Designs, manufactures and commercializes a broad offering of portable and laboratory measuring instruments for the electrical and electronics sectors and for measuring physical quantities.",
    website: "https://www.chauvin-arnoux.com",
    featured: true
  },
  {
    id: "doble",
    slug: "doble",
    name: "Doble",
    logo: "/assets/brands/doble.svg",
    country: "USA",
    description: "The world's most trusted brand in electrical diagnostics - equipping power system operators with the tools, knowledge and insights to meet tomorrow's demands.",
    website: "https://www.doble.com",
    featured: true
  },
  {
    id: "tietzsch",
    slug: "tietzsch",
    name: "Tietzsch",
    logo: "/assets/brands/tietzsch-logo.png",
    country: "Germany",
    description: "Voltage testers and testing devices - trust in safety, 60+ years of experience and quality, including Ex-proof devices.",
    website: "https://www.tietzsch.de",
    featured: true
  }
];

const DEFAULT_FALLBACK_SETTINGS: Record<string, string> = {
  company_name: "Shylendra Electronics",
  contact_email: "info@shylendraelectronics.in",
  contact_phone: "+91 98451 86114",
  landline_number: "+91-80-26633195",
  whatsapp_number: "+91 98451 86114",
  office_address: "3rd Floor, 52, 9th Main Rd, Jaya Nagar 1st Block, Jayanagar 3rd Block, Jayanagar, Bengaluru, Karnataka 560011, India",
  working_hours: "Monday – Saturday: 9:00 AM – 6:30 PM",
  google_maps_url: "https://www.google.com/maps?q=3rd+Floor,+52,+9th+Main+Rd,+Jayanagar,+Bengaluru,+Karnataka+560011&output=embed",
  smtp_host: "ns1.sslsecure.co.in",
  smtp_port: "465",
  smtp_secure: "true",
  smtp_user: "shylendraelectronics@roiclients.co.in",
  smtp_pass: "",
  smtp_from: "shylendraelectronics@roiclients.co.in",
  smtp_to: "info@shylendraelectronics.in",
  email_mode: "production",
};

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [activeTab, setActiveTab] = useState<"dashboard" | "products" | "brands" | "inquiries" | "careers" | "settings" | "storage">("products");

  // Dashboard Stats & Data Lists
  const [products, setProducts] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [industriesList, setIndustriesList] = useState<any[]>([]);
  const [siteSettings, setSiteSettings] = useState<Record<string, string>>({});
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [storageFiles, setStorageFiles] = useState<any[]>([]);
  const [selectedProductSection, setSelectedProductSection] = useState<string>("All");
  const [selectedSubSection, setSelectedSubSection] = useState<string>("All");
  const [dbStatus, setDbStatus] = useState<{
    status?: string;
    connected?: boolean;
    host?: string;
    database?: string;
    latencyMs?: number;
    counts?: any;
    error?: string;
  } | null>(null);

  // Modals & Form State
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [featuresText, setFeaturesText] = useState<string>("");
  const [specsList, setSpecsList] = useState<{ label: string; value: string }[]>([]);

  // SMTP Test Email & Verification State
  const [smtpTestEmail, setSmtpTestEmail] = useState("info@shylendraelectronics.in");
  const [smtpTesting, setSmtpTesting] = useState(false);
  const [smtpTestResult, setSmtpTestResult] = useState<{ success?: boolean; message?: string } | null>(null);
  const [smtpVerifying, setSmtpVerifying] = useState(false);
  const [smtpVerifyResult, setSmtpVerifyResult] = useState<{ success?: boolean; message?: string } | null>(null);

  const handleVerifyConnection = async () => {
    setSmtpVerifying(true);
    setSmtpVerifyResult(null);
    try {
      const res = await fetch("/api/admin/smtp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          host: siteSettings.smtp_host || "ns1.sslsecure.co.in",
          port: parseInt(siteSettings.smtp_port || "465", 10),
          secure: (siteSettings.smtp_secure ?? "true") !== "false",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSmtpVerifyResult({
          success: true,
          message: `✓ Connection verified! Host: ${data.host}, Port: ${data.port}, Handshake: OK.`,
        });
      } else {
        setSmtpVerifyResult({
          success: false,
          message: `✕ Verification failed: ${data.error || "Could not connect to SMTP server."}`,
        });
      }
    } catch (err: any) {
      setSmtpVerifyResult({
        success: false,
        message: `✕ Network error: ${err.message || String(err)}`,
      });
    } finally {
      setSmtpVerifying(false);
    }
  };

  const handleSendTestEmail = async () => {
    setSmtpTesting(true);
    setSmtpTestResult(null);
    try {
      const res = await fetch("/api/admin/smtp/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: smtpTestEmail || "info@shylendraelectronics.in",
          user: siteSettings.smtp_user || "",
          pass: siteSettings.smtp_pass || "",
          host: siteSettings.smtp_host || "ns1.sslsecure.co.in",
          port: parseInt(siteSettings.smtp_port || "465", 10),
          secure: (siteSettings.smtp_secure ?? "true") !== "false",
          from: siteSettings.smtp_from || siteSettings.smtp_user || "shylendraelectronics@roiclients.co.in",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSmtpTestResult({
          success: true,
          message: `✓ Test email delivered successfully to ${smtpTestEmail}! Please check inbox and spam folder.`,
        });
      } else {
        setSmtpTestResult({
          success: false,
          message: `✕ ${data.error || "Failed to send test email."}`,
        });
      }
    } catch (err: any) {
      setSmtpTestResult({
        success: false,
        message: `✕ Network error: ${err.message || String(err)}`,
      });
    } finally {
      setSmtpTesting(false);
    }
  };

  const handleSyncCatalog = async () => {
    if (!confirm(`Sync ${staticCatalog.length} products from Industry Catalog to the database?`)) return;
    setLoading(true);
    try {
      localStorage.removeItem("admin_products_override");
      const res = await fetch("/api/products/sync-all", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(staticCatalog),
      });
      const data = await res.json();
      if (data.success) {
        alert(`Successfully synced ${data.count} products to the backend database!`);
        fetchData();
      } else {
        alert(data.error || "Sync failed");
      }
    } catch (err: any) {
      alert("Error syncing catalog: " + (err.message || String(err)));
    } finally {
      setLoading(false);
    }
  };

  // Check login session on mount
  useEffect(() => {
    const savedToken = localStorage.getItem("admin_token");
    if (savedToken) {
      setToken(savedToken);
      fetchData();
    }

    const onInquiryUpdate = () => fetchData();
    window.addEventListener("shylendra_inquiries_changed", onInquiryUpdate);
    window.addEventListener("storage", onInquiryUpdate);
    return () => {
      window.removeEventListener("shylendra_inquiries_changed", onInquiryUpdate);
      window.removeEventListener("storage", onInquiryUpdate);
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Login failed");
      } else {
        localStorage.setItem("admin_token", data.token);
        setToken(data.token);
        setUsername("");
        setPassword("");
        setAuthError("");
        fetchData();
      }
    } catch (err) {
      setAuthError("Network error connecting to server");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    setToken(null);
    setUsername("");
    setPassword("");
    setAuthError("");
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [prodRes, brandRes, indRes, setRes, inqRes, appRes, storeRes, statusRes] = await Promise.all([
        fetch("/api/products").then((r) => r.json()).catch(() => null),
        fetch("/api/brands").then((r) => r.json()).catch(() => null),
        fetch("/api/industries").then((r) => r.json()).catch(() => null),
        fetch("/api/settings").then((r) => r.json()).catch(() => null),
        fetch("/api/admin/inquiries").then((r) => r.json()).catch(() => null),
        fetch("/api/admin/applications").then((r) => r.json()).catch(() => null),
        fetch("/api/storage/list?bucket=media").then((r) => r.json()).catch(() => null),
        fetch("/api/admin/db-status").then((r) => r.json()).catch(() => null),
      ]);

      if (statusRes && typeof statusRes === "object") {
        setDbStatus(statusRes);
      }

      // 1. Products: Use server products when available (so deletions stay deleted), else staticCatalog
      let baseProducts: any[] = [];
      if (Array.isArray(prodRes) && prodRes.length > 0) {
        baseProducts = mergeProducts(staticCatalog, prodRes);
        const serverKeys = new Set(
          prodRes.flatMap((p: any) => [
            p.slug ? String(p.slug).toLowerCase().trim() : "",
            p.id !== undefined ? String(p.id).toLowerCase().trim() : "",
          ]).filter(Boolean)
        );
        // Only keep static items not explicitly deleted on server (if server returned full catalog)
        if (statusRes?.connected === false || prodRes.length >= 20) {
          baseProducts = baseProducts.filter((p) => {
            const s = (p.slug || "").toLowerCase().trim();
            const id = String(p.id || "").toLowerCase().trim();
            return (s && serverKeys.has(s)) || (id && serverKeys.has(id));
          });
        }
      } else {
        baseProducts = [...staticCatalog];
      }

      // Merge client-side saved products (from localStorage)
      try {
        const localProds = JSON.parse(localStorage.getItem("admin_products_override") || "[]");
        if (Array.isArray(localProds) && localProds.length > 0) {
          baseProducts = mergeProducts(baseProducts, localProds);
        }
      } catch (_e) {}
      setProducts(baseProducts);

      // 2. Brands: Combine server brands, fallback brands, and local client edits
      let baseBrands = (Array.isArray(brandRes) && brandRes.length > 0) ? brandRes : [...DEFAULT_FALLBACK_BRANDS];
      try {
        const localBrands = JSON.parse(localStorage.getItem("admin_brands_override") || "[]");
        if (Array.isArray(localBrands) && localBrands.length > 0) {
          const bMap = new Map<string, any>();
          baseBrands.forEach((b) => bMap.set(b.slug || b.id, b));
          localBrands.forEach((b) => {
            if (b._deleted) {
              bMap.delete(b.slug || b.id);
            } else {
              bMap.set(b.slug || b.id, b);
            }
          });
          baseBrands = Array.from(bMap.values());
        }
      } catch (_e) {}
      setBrands(baseBrands);

      // 3. Industries
      if (Array.isArray(indRes) && indRes.length > 0) {
        setIndustriesList(indRes);
      } else {
        setIndustriesList(INDUSTRY_HIERARCHY.map((ind) => ({
          id: ind.id,
          slug: ind.id,
          name: ind.name,
          tagline: ind.description,
          description: ind.description,
          banner_image: "",
          icon_name: "Zap",
          applications: (ind.subcategories || []).map((s) => s.name)
        })));
      }

      // 4. Site Settings
      if (setRes && typeof setRes === "object" && Object.keys(setRes).length > 0 && !setRes.error) {
        setSiteSettings(setRes);
      } else {
        try {
          const localSettings = JSON.parse(localStorage.getItem("admin_site_settings") || "{}");
          setSiteSettings({ ...DEFAULT_FALLBACK_SETTINGS, ...localSettings });
        } catch {
          setSiteSettings(DEFAULT_FALLBACK_SETTINGS);
        }
      }

      // 5. Inquiries: Merge server inquiries + any client inquiries stored in localStorage
      let allInquiries = Array.isArray(inqRes) ? [...inqRes] : [];
      try {
        const localInquiries = JSON.parse(localStorage.getItem("client_inquiries") || "[]");
        const prodInquiries = JSON.parse(localStorage.getItem("product_enquiries") || "[]");
        const pendingInquiries = JSON.parse(localStorage.getItem("shylendra_enquiries_pending") || "[]");

        const normalizedProd = prodInquiries.map((p: any, idx: number) => ({
          id: p.id || `prod-inq-${p.ts || idx}`,
          name: p.name || "Customer",
          email: p.email || "",
          phone: p.phone || "",
          company: p.company || "",
          service_or_product: p.brand || p.sector || p.requirement || "Brand & Product Enquiry",
          message: [p.requirement ? `Requirement: ${p.requirement}` : "", p.message, p.city ? `City: ${p.city}` : ""].filter(Boolean).join("\n"),
          status: p.status || "new",
          created_at: p.ts || p.created_at || new Date().toISOString(),
        }));

        const normalizedPending = pendingInquiries.map((p: any, idx: number) => ({
          id: p.id || `home-inq-${p.submittedAt || idx}`,
          name: p.name || "Customer",
          email: p.email || "",
          phone: p.phone || "",
          company: p.company || "",
          service_or_product: p.industry || p.requirement || "Website Enquiry",
          message: p.message || "",
          status: p.status || "new",
          created_at: p.submittedAt || p.created_at || new Date().toISOString(),
        }));

        const allLocal = [...localInquiries, ...normalizedProd, ...normalizedPending];
        const seenIds = new Set(allInquiries.map((iq) => String(iq.id)));
        allLocal.forEach((iq) => {
          if (!seenIds.has(String(iq.id))) {
            allInquiries.unshift(iq);
            seenIds.add(String(iq.id));
          }
        });
      } catch {}
      setInquiries(allInquiries);

      if (Array.isArray(appRes)) setApplications(appRes);
      if (storeRes && storeRes.files) setStorageFiles(storeRes.files);
    } catch (err) {
      console.error("Error fetching data, using defaults:", err);
      setProducts(staticCatalog);
      setBrands(DEFAULT_FALLBACK_BRANDS);
      setSiteSettings(DEFAULT_FALLBACK_SETTINGS);
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = () => {
    setEditingItem({
      name: "",
      category: "Power Sector / GENERATING PLANT",
      brand: "Chauvin Arnoux",
      description: "",
      overview: "",
      image: "",
      industries: ["Power Sector"],
      powerSectorCategory: "generating-plant",
      power_sector_category: "generating-plant",
      featured: false
    });
    setFeaturesText("");
    setSpecsList([{ label: "", value: "" }]);
    setModalOpen(true);
  };

  const openEditModal = (p: any) => {
    let parsedIndustries = p.industries || [];
    if (typeof parsedIndustries === "string") {
      try { parsedIndustries = JSON.parse(parsedIndustries); } catch { parsedIndustries = [parsedIndustries]; }
    }
    if (!Array.isArray(parsedIndustries)) parsedIndustries = [];

    setEditingItem({
      ...p,
      industries: parsedIndustries,
      powerSectorCategory: p.powerSectorCategory || p.power_sector_category || "",
      power_sector_category: p.power_sector_category || p.powerSectorCategory || "",
      railwayCategory: p.railwayCategory || p.railway_category || "",
      railway_category: p.railway_category || p.railwayCategory || "",
    });
    const feat = p.features || [];
    setFeaturesText(Array.isArray(feat) ? feat.join("\n") : (feat || ""));
    let parsedSpecs = p.specs || [];
    if (typeof parsedSpecs === "string") {
      try { parsedSpecs = JSON.parse(parsedSpecs); } catch { parsedSpecs = []; }
    }
    setSpecsList(Array.isArray(parsedSpecs) && parsedSpecs.length > 0 ? parsedSpecs : [{ label: "", value: "" }]);
    setModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (editingItem?.isBrand) {
      try {
        await fetch("/api/brands", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingItem),
        });
      } catch (err) {
        console.error("Error saving brand via API:", err);
      }

      // Sync to LocalStorage
      try {
        const localBrands = JSON.parse(localStorage.getItem("admin_brands_override") || "[]");
        const filtered = localBrands.filter((b: any) => b.slug !== editingItem.slug && b.id !== editingItem.id);
        filtered.push(editingItem);
        localStorage.setItem("admin_brands_override", JSON.stringify(filtered));
        window.dispatchEvent(new Event("shylendra_brands_changed"));
      } catch {}

      setModalOpen(false);
      fetchData();
      setLoading(false);
      return;
    }

    if (editingItem?.isIndustry) {
      try {
        const apps = typeof editingItem.applications === "string"
          ? editingItem.applications.split("\n").map((s: string) => s.trim()).filter((s: string) => s.length > 0)
          : editingItem.applications;

        await fetch("/api/industries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...editingItem, applications: apps }),
        });
      } catch (err) {
        console.error("Error saving industry:", err);
      }
      setModalOpen(false);
      fetchData();
      setLoading(false);
      return;
    }

    if (editingItem?.isProject) {
      try {
        await fetch("/api/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editingItem),
        });
      } catch (err) {
        console.error("Error saving case study:", err);
      }
      try {
        const localProjects = JSON.parse(localStorage.getItem("admin_projects_override") || "[]");
        const filtered = localProjects.filter((p: any) => p.slug !== editingItem.slug && p.id !== editingItem.id);
        filtered.push(editingItem);
        localStorage.setItem("admin_projects_override", JSON.stringify(filtered));
        window.dispatchEvent(new Event("shylendra_projects_changed"));
      } catch {}
      setModalOpen(false);
      fetchData();
      setLoading(false);
      return;
    }

    const parsedFeatures = featuresText
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const filteredSpecs = specsList.filter((s) => s.label.trim().length > 0 || s.value.trim().length > 0);

    const generatedSlug = editingItem.slug || editingItem.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const generatedId = editingItem.id || generatedSlug;

    const resolvedPowerCat = editingItem.powerSectorCategory || editingItem.power_sector_category || undefined;
    const resolvedRailCat = editingItem.railwayCategory || editingItem.railway_category || undefined;
    const resolvedIndustries =
      Array.isArray(editingItem.industries) && editingItem.industries.length > 0
        ? editingItem.industries
        : resolvedPowerCat
          ? ["Power Sector"]
          : resolvedRailCat
            ? ["Railways & Metro"]
            : ["Power Sector"];

    const payload = {
      ...editingItem,
      id: generatedId,
      slug: generatedSlug,
      industries: resolvedIndustries,
      powerSectorCategory: resolvedPowerCat,
      power_sector_category: resolvedPowerCat || null,
      railwayCategory: resolvedRailCat,
      railway_category: resolvedRailCat || null,
      features: parsedFeatures,
      specs: filteredSpecs,
    };
    delete (payload as any)._deleted;

    let apiOk = false;
    try {
      const saveRes = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      apiOk = saveRes.ok;
      if (!saveRes.ok) {
        const errData = await saveRes.json().catch(() => ({}));
        console.error("Server error saving product:", errData);
      }
    } catch (err) {
      console.error("Error saving product to backend:", err);
    }

    // Persist to LocalStorage so edits and additions are immediately visible across all tabs/pages
    try {
      const localProds = JSON.parse(localStorage.getItem("admin_products_override") || "[]");
      const filtered = localProds.filter((p: any) => p.slug !== payload.slug && p.id !== payload.id);
      filtered.push(payload);
      localStorage.setItem("admin_products_override", JSON.stringify(filtered));
      window.dispatchEvent(new Event("shylendra_products_changed"));
    } catch {}

    setModalOpen(false);
    fetchData();
    setLoading(false);
    if (!apiOk) {
      alert("Saved locally in this browser, but the server API returned an error. Check server/DB status.");
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(siteSettings),
      });
    } catch (err) {
      console.error("Error saving settings:", err);
    }
    try {
      localStorage.setItem("admin_site_settings", JSON.stringify(siteSettings));
      window.dispatchEvent(new Event("shylendra_settings_changed"));
    } catch {}
    alert("Contact & Company Settings saved successfully!");
    fetchData();
    setLoading(false);
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-slate-100 text-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-8 shadow-xl">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-amber-100 border border-amber-300 rounded-xl flex items-center justify-center mx-auto mb-4 text-amber-700 font-extrabold text-xl shadow-xs">
              SE
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Shylendra Admin Portal</h1>
            <p className="text-sm text-slate-600 mt-1">Management Console & Asset Center</p>
          </div>

          {authError && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5" autoComplete="off">
            {/* Hidden dummy inputs to absorb aggressive browser autofill */}
            <input type="text" name="fake_user" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
            <input type="password" name="fake_pass" style={{ display: "none" }} tabIndex={-1} autoComplete="new-password" />

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Username / Email</label>
              <input
                type="text"
                name="shylendra_admin_identity"
                autoComplete="off"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Password</label>
              <input
                type="password"
                name="shylendra_admin_key"
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-md shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
            >
              {loading ? "Authenticating..." : "Sign In to Admin Panel"}
            </button>
          </form>

          <div className="mt-8 text-center text-xs text-slate-500 border-t border-slate-200 pt-4">
            Shylendra Electronics Management Console
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-200 p-6 flex flex-col justify-between shadow-sm">
        <div>
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-200">
            <div className="w-10 h-10 bg-amber-500 text-slate-950 rounded-lg flex items-center justify-center font-extrabold text-lg shadow-sm">
              SE
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-sm leading-tight">Shylendra Admin</h2>
              {dbStatus?.connected ? (
                <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  PostgreSQL Online ({dbStatus.latencyMs ? `${dbStatus.latencyMs}ms` : "Active"})
                </span>
              ) : (
                <span className="text-[11px] text-amber-600 font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  {dbStatus ? "Connecting to DB..." : "System Online"}
                </span>
              )}
            </div>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: "products", label: "Products Catalog", icon: Package, count: products.length },
              { id: "inquiries", label: "Inquiries & Quotes", icon: Inbox, count: inquiries.length },
              { id: "careers", label: "Applications", icon: Briefcase, count: applications.length },
              { id: "settings", label: "Contact & Settings", icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-amber-50 text-amber-800 border border-amber-300 shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? "text-amber-600" : "text-slate-500"}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.count !== undefined && (
                    <span className={`text-xs px-2.5 py-0.5 rounded-full border ${
                      isActive ? "bg-amber-200/60 text-amber-900 border-amber-300" : "bg-slate-100 text-slate-600 border-slate-200"
                    }`}>
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <header className="flex items-center justify-between pb-6 mb-8 border-b border-slate-200">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 capitalize">{activeTab}</h1>
            <p className="text-xs text-slate-500">Content & Asset Management Portal</p>
          </div>
          <div className="flex items-center gap-3">
            {dbStatus && (
              <span className={`text-[11px] px-2.5 py-1 rounded-full border font-semibold flex items-center gap-1.5 ${
                dbStatus.connected
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-red-50 text-red-700 border-red-200"
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${dbStatus.connected ? "bg-emerald-500" : "bg-red-500"}`}></span>
                {dbStatus.connected ? `DB: ${dbStatus.host || "168.119.64.101"}` : "DB Offline"}
              </span>
            )}
            <button
              onClick={fetchData}
              className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg border border-slate-300 shadow-sm transition-colors flex items-center gap-2"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-slate-500 ${loading ? "animate-spin" : ""}`} /> Refresh Data
            </button>
          </div>
        </header>

        {/* DASHBOARD TAB */}
        {activeTab === "dashboard" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Products", count: products.length, icon: Package, color: "text-blue-600", bg: "bg-blue-50 border-blue-200" },
                { title: "OEM Brands", count: brands.length, icon: Award, color: "text-purple-600", bg: "bg-purple-50 border-purple-200" },
                { title: "Contact Inquiries", count: inquiries.length, icon: Inbox, color: "text-amber-600", bg: "bg-amber-50 border-amber-200" },
                { title: "Job Applications", count: applications.length, icon: Briefcase, color: "text-emerald-600", bg: "bg-emerald-50 border-emerald-200" },
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-6 flex items-center justify-between shadow-sm">
                    <div>
                      <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{stat.title}</p>
                      <h3 className="text-3xl font-extrabold text-slate-900 mt-2">{stat.count}</h3>
                    </div>
                    <div className={`p-4 rounded-xl border ${stat.bg} ${stat.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Inquiries */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Inbox className="w-4 h-4 text-amber-600" /> Recent Contact Inquiries
                </h3>
                <div className="space-y-4">
                  {inquiries.slice(0, 5).map((inq) => (
                    <div key={inq.id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-sm text-slate-900">{inq.name}</h4>
                        <p className="text-xs text-slate-500">{inq.email} • {inq.service_or_product || "General Enquiry"}</p>
                      </div>
                      <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300 uppercase">
                        {inq.status || "new"}
                      </span>
                    </div>
                  ))}
                  {inquiries.length === 0 && <p className="text-sm text-slate-500">No inquiries yet.</p>}
                </div>
              </div>

              {/* Media Storage Info */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <HardDrive className="w-4 h-4 text-emerald-600" /> Media & Storage Buckets
                </h3>
                <div className="space-y-3">
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                    <div className="flex justify-between text-xs text-slate-600 mb-2">
                      <span>Buckets Active</span>
                      <span className="text-emerald-700 font-bold">2 Buckets (media, resumes)</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Stored Files</span>
                      <span className="text-slate-900 font-bold">{storageFiles.length} files uploaded</span>
                    </div>
                  </div>

                  <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl text-xs text-emerald-900 space-y-1.5">
                    <p className="font-bold text-emerald-800">✓ Secure Backend Storage</p>
                    <p className="text-slate-700">✓ Product photos, PDF resumes, and assets are securely managed and served directly from backend storage</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === "products" && (() => {
          // Calculate dynamic counts per industry sector
          const powerProds = products.filter((p) => (Array.isArray(p.industries) && p.industries.includes("Power Sector")) || p.power_sector_category || p.powerSectorCategory);
          const railwayProds = products.filter((p) => (Array.isArray(p.industries) && (p.industries.includes("Railways") || p.industries.includes("Railways & Metro"))) || p.railway_category || p.railwayCategory);
          const labProds = products.filter((p) => Array.isArray(p.industries) && (p.industries.includes("Laboratory") || p.industries.includes("Laboratory Equipment")));
          const petroProds = products.filter((p) => Array.isArray(p.industries) && (p.industries.includes("Petroleum") || p.industries.includes("Petroleum & Refinery")));
          const plantProds = products.filter((p) => Array.isArray(p.industries) && p.industries.includes("Plant Maintenance"));

          const displayedProducts = products.filter((p) => {
            const pInds = Array.isArray(p.industries) ? p.industries : [];
            const pSec = p.power_sector_category || p.powerSectorCategory;
            const rSec = p.railway_category || p.railwayCategory;

            if (selectedProductSection === "All") return true;

            if (selectedProductSection === "Power Sector") {
              const isPower = pInds.includes("Power Sector") || Boolean(pSec);
              if (!isPower) return false;
              if (selectedSubSection === "generating-plant") return pSec === "generating-plant";
              if (selectedSubSection === "transmission-segment") return pSec === "transmission-segment";
              if (selectedSubSection === "distribution") return pSec === "distribution";
              return true;
            }

            if (selectedProductSection === "Railways & Metro") {
              const isRailway = pInds.includes("Railways") || pInds.includes("Railways & Metro") || Boolean(rSec);
              if (!isRailway) return false;
              if (selectedSubSection === "metro-railways") return rSec === "metro-railways";
              if (selectedSubSection === "railway-application") return rSec === "railway-application";
              return true;
            }

            if (selectedProductSection === "Laboratory") {
              return pInds.includes("Laboratory") || pInds.includes("Laboratory Equipment");
            }

            if (selectedProductSection === "Petroleum & Refinery") {
              return pInds.includes("Petroleum") || pInds.includes("Petroleum & Refinery");
            }

            if (selectedProductSection === "Plant Maintenance") {
              return pInds.includes("Plant Maintenance");
            }

            return true;
          });

          return (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Product Catalog Management</h3>
                  <p className="text-xs text-slate-500">Manage products, feature bullet points, and technical specifications per industry section</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleSyncCatalog}
                    disabled={loading}
                    className="px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs rounded-xl border border-blue-200 flex items-center gap-1.5 transition-all cursor-pointer"
                    title="Sync backend PostgreSQL database with the front-end industry catalog"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                    <span>Sync Industry Catalog ({staticCatalog.length})</span>
                  </button>
                  <button
                    onClick={openCreateModal}
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-md shadow-amber-500/10 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add Product
                  </button>
                </div>
              </div>

              {/* Specific Section Filter Tabs */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
                  {[
                    { id: "All", label: `All Products (${products.length})` },
                    { id: "Power Sector", label: `Power Sector (${powerProds.length})` },
                    { id: "Railways & Metro", label: `Railways & Metro (${railwayProds.length})` },
                    { id: "Laboratory", label: `Laboratory (${labProds.length})` },
                    { id: "Petroleum & Refinery", label: `Petroleum & Refinery (${petroProds.length})` },
                    { id: "Plant Maintenance", label: `Plant Maintenance (${plantProds.length})` },
                  ].map((sec) => (
                    <button
                      key={sec.id}
                      onClick={() => {
                        setSelectedProductSection(sec.id);
                        setSelectedSubSection("All");
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        selectedProductSection === sec.id
                          ? "bg-white text-slate-900 shadow-xs border border-slate-200"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {sec.label}
                    </button>
                  ))}
                </div>

                {/* Sub-section Filter Tabs for Power Sector */}
                {selectedProductSection === "Power Sector" && (
                  <div className="flex flex-wrap items-center gap-2 bg-amber-50/70 p-2 rounded-xl border border-amber-200">
                    <span className="text-[11px] font-bold text-amber-900 px-1 uppercase tracking-wider">Sub-Segment:</span>
                    {[
                      { id: "All", label: `All Power Sector (${powerProds.length})` },
                      { id: "generating-plant", label: `Generating Plant (${powerProds.filter(p => (p.power_sector_category || p.powerSectorCategory) === "generating-plant").length})` },
                      { id: "transmission-segment", label: `Transmission Segment (${powerProds.filter(p => (p.power_sector_category || p.powerSectorCategory) === "transmission-segment").length})` },
                      { id: "distribution", label: `Distribution (${powerProds.filter(p => (p.power_sector_category || p.powerSectorCategory) === "distribution").length})` },
                    ].map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => setSelectedSubSection(sub.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          selectedSubSection === sub.id
                            ? "bg-amber-500 text-slate-950 shadow-xs"
                            : "text-amber-800 hover:bg-amber-100"
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}

                {/* Sub-section Filter Tabs for Railways & Metro */}
                {selectedProductSection === "Railways & Metro" && (
                  <div className="flex flex-wrap items-center gap-2 bg-blue-50/70 p-2 rounded-xl border border-blue-200">
                    <span className="text-[11px] font-bold text-blue-900 px-1 uppercase tracking-wider">Sub-Division:</span>
                    {[
                      { id: "All", label: `All Railways & Metro (${railwayProds.length})` },
                      { id: "metro-railways", label: `Metro Railways (${railwayProds.filter(p => (p.railway_category || p.railwayCategory) === "metro-railways").length})` },
                      { id: "railway-application", label: `Railway Application (${railwayProds.filter(p => (p.railway_category || p.railwayCategory) === "railway-application").length})` },
                    ].map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => setSelectedSubSection(sub.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          selectedSubSection === sub.id
                            ? "bg-blue-600 text-white shadow-xs"
                            : "text-blue-800 hover:bg-blue-100"
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-700">
                    <thead className="bg-slate-100 text-slate-700 uppercase text-[10px] font-bold tracking-wider border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4">Image</th>
                        <th className="px-6 py-4">Name</th>
                        <th className="px-6 py-4">Category / Subcategory</th>
                        <th className="px-6 py-4">Features</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {displayedProducts.map((p) => {
                        const feat = p.features || [];
                        const featureCount = Array.isArray(feat) ? feat.length : 0;
                        return (
                          <tr key={p.id || p.slug} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4">
                              <img
                                src={p.image || "/assets/product-placeholder.png"}
                                alt={p.name}
                                onError={(e) => { (e.target as HTMLImageElement).src = "/assets/product-placeholder.png"; }}
                                className="w-12 h-12 object-contain bg-slate-50 rounded-lg p-1 border border-slate-200 shadow-sm"
                              />
                            </td>
                            <td className="px-6 py-4">
                              <p className="font-bold text-slate-900">{p.name}</p>
                              <p className="text-[11px] text-slate-500 line-clamp-1">{p.description}</p>
                            </td>
                            <td className="px-6 py-4 text-xs font-medium text-slate-600">
                              <p>{p.category}</p>
                              {(p.power_sector_category || p.powerSectorCategory) && (
                                <span className="inline-block mt-1 px-2 py-0.5 text-[10px] bg-amber-100 text-amber-800 rounded font-semibold uppercase">
                                  {p.power_sector_category || p.powerSectorCategory}
                                </span>
                              )}
                              {(p.railway_category || p.railwayCategory) && (
                                <span className="inline-block mt-1 px-2 py-0.5 text-[10px] bg-blue-100 text-blue-800 rounded font-semibold uppercase">
                                  {p.railway_category || p.railwayCategory}
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4 text-xs text-slate-500">
                              <span className="font-semibold text-slate-700">{featureCount} Features</span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-1">
                                <button
                                  onClick={() => openEditModal(p)}
                                  className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 rounded-lg transition-colors font-semibold text-xs flex items-center gap-1 cursor-pointer"
                                  title="Edit Product Details"
                                >
                                  <Edit className="w-3.5 h-3.5" /> Edit
                                </button>
                                <button
                                  onClick={async () => {
                                    if (confirm(`Delete product "${p.name}"?`)) {
                                      try {
                                        await fetch(`/api/products/${p.slug}`, { method: "DELETE" });
                                      } catch {}
                                      try {
                                        const localProds = JSON.parse(localStorage.getItem("admin_products_override") || "[]");
                                        const filtered = localProds.filter((item: any) => item.slug !== p.slug && item.id !== p.id);
                                        filtered.push({ slug: p.slug, id: p.id, _deleted: true });
                                        localStorage.setItem("admin_products_override", JSON.stringify(filtered));
                                        window.dispatchEvent(new Event("shylendra_products_changed"));
                                      } catch {}
                                      fetchData();
                                    }
                                  }}
                                  className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                  title="Delete Product"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      {displayedProducts.length === 0 && (
                        <tr>
                          <td colSpan={5} className="px-6 py-10 text-center text-xs text-slate-500">
                            No products found in this section. Click &ldquo;Sync Industry Catalog&rdquo; above to synchronize backend products.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );
        })()}

        {/* BRANDS TAB */}
        {activeTab === "brands" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <p className="text-sm text-slate-600 font-medium">Manage OEM manufacturer brands, logos, and partner website links</p>
              <button
                onClick={() => {
                  setEditingItem({
                    isBrand: true,
                    name: "",
                    logo: "",
                    country: "Germany",
                    description: "",
                    website: "",
                    featured: true,
                  });
                  setModalOpen(true);
                }}
                className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-2 transition-all shadow-md shadow-amber-500/10"
              >
                <Plus className="w-4 h-4" /> Add New Brand
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-700">
                  <thead className="bg-slate-100 text-slate-700 uppercase text-[10px] font-bold tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-4">Brand Logo</th>
                      <th className="px-6 py-4">Brand Name</th>
                      <th className="px-6 py-4">Origin Country</th>
                      <th className="px-6 py-4">Description</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {brands.map((b) => (
                      <tr key={b.id || b.slug} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <img
                            src={b.logo || "/assets/product-placeholder.png"}
                            alt={b.name}
                            onError={(e) => { (e.target as HTMLImageElement).src = "/assets/product-placeholder.png"; }}
                            className="w-16 h-10 object-contain bg-slate-50 rounded-lg p-1 border border-slate-200 shadow-sm"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-900">{b.name}</p>
                          {b.website && (
                            <a href={b.website} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline flex items-center gap-1">
                              {b.website} <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </td>
                        <td className="px-6 py-4 text-xs font-semibold text-slate-700">
                          {b.country || "-"}
                        </td>
                        <td className="px-6 py-4 text-xs text-slate-600 max-w-xs">
                          {b.description || "-"}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => {
                                setEditingItem({ ...b, isBrand: true });
                                setModalOpen(true);
                              }}
                              className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 rounded-lg transition-colors font-semibold text-xs flex items-center gap-1"
                              title="Edit Brand"
                            >
                              <Edit className="w-3.5 h-3.5" /> Edit
                            </button>
                            <button
                              onClick={async () => {
                                if (confirm(`Delete brand "${b.name}"?`)) {
                                  await fetch(`/api/brands/${b.slug}`, { method: "DELETE" });
                                  fetchData();
                                }
                              }}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete Brand"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* CONTACT & COMPANY SETTINGS TAB */}
        {activeTab === "settings" && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm max-w-4xl">
              <h3 className="text-lg font-bold text-slate-900 mb-1">Company & Contact Us Details</h3>
              <p className="text-xs text-slate-500 mb-6">Manage live contact information, address, phone numbers, and company details displayed on the website</p>

              <form onSubmit={handleSaveSettings} className="space-y-5 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Company Name</label>
                    <input
                      type="text"
                      value={siteSettings.company_name || "Shylendra Electronics"}
                      onChange={(e) => setSiteSettings({ ...siteSettings, company_name: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Company Tagline</label>
                    <input
                      type="text"
                      value={siteSettings.company_tagline || ""}
                      onChange={(e) => setSiteSettings({ ...siteSettings, company_tagline: e.target.value })}
                      className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Contact Phone Number</label>
                    <input
                      type="text"
                      value={siteSettings.contact_phone || ""}
                      onChange={(e) => setSiteSettings({ ...siteSettings, contact_phone: e.target.value })}
                      placeholder="+91 9876543210"
                      className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-mono text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">WhatsApp Number</label>
                    <input
                      type="text"
                      value={siteSettings.whatsapp_number || ""}
                      onChange={(e) => setSiteSettings({ ...siteSettings, whatsapp_number: e.target.value })}
                      placeholder="+91 9876543210"
                      className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 font-mono text-sm font-semibold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Primary Sales Email</label>
                    <input
                      type="email"
                      value={siteSettings.contact_email || ""}
                      onChange={(e) => setSiteSettings({ ...siteSettings, contact_email: e.target.value })}
                      placeholder="sales@shylendra.co.in"
                      className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-xs font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Technical Support Email</label>
                    <input
                      type="email"
                      value={siteSettings.support_email || ""}
                      onChange={(e) => setSiteSettings({ ...siteSettings, support_email: e.target.value })}
                      placeholder="support@shylendra.co.in"
                      className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-xs font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Office Physical Address</label>
                  <textarea
                    rows={3}
                    value={siteSettings.office_address || ""}
                    onChange={(e) => setSiteSettings({ ...siteSettings, office_address: e.target.value })}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-xs leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Google Maps Embed URL</label>
                  <input
                    type="text"
                    value={siteSettings.google_maps_embed || ""}
                    onChange={(e) => setSiteSettings({ ...siteSettings, google_maps_embed: e.target.value })}
                    placeholder="https://www.google.com/maps/embed?pb=..."
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-xs font-mono"
                  />
                </div>

                <div className="pt-4 border-t border-slate-200 flex justify-end">
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-md transition-all text-xs flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    {loading ? "Saving Settings..." : "Save Contact & Company Settings"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* INQUIRIES TAB */}
        {activeTab === "inquiries" && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-700">
                  <thead className="bg-slate-100 text-slate-700 uppercase text-[10px] font-bold tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Contact</th>
                      <th className="px-6 py-4">Company</th>
                      <th className="px-6 py-4">Product / Service</th>
                      <th className="px-6 py-4">Message</th>
                      <th className="px-6 py-4">Email Dispatch</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {inquiries.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-6 py-10 text-center text-sm text-slate-500">
                          {dbStatus?.connected === false
                            ? "No local enquiries saved yet. (Production enquiries live in PostgreSQL on your Ubuntu server — this local PC cannot reach port 5432 on the server.)"
                            : "No enquiries submitted yet."}
                        </td>
                      </tr>
                    )}
                    {inquiries.map((inq) => (
                      <tr key={inq.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-xs text-slate-500 font-medium whitespace-nowrap">
                          {new Date(inq.created_at).toLocaleDateString()}
                          <span className="block text-[10px] text-slate-400">
                            {new Date(inq.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-900">{inq.name}</p>
                          <p className="text-xs text-slate-500">{inq.email}</p>
                          {inq.phone && (
                            <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                              <span className="text-xs font-mono font-medium text-slate-700">{inq.phone}</span>
                              <a
                                href={formatWhatsAppUrl(inq.phone, inq.name, inq.service_or_product ? `enquiry for ${inq.service_or_product}` : 'enquiry')}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded text-[10px] font-bold transition-all shadow-2xs"
                                title={`Chat with ${inq.name} on WhatsApp`}
                              >
                                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                                </svg>
                                WhatsApp
                              </a>
                              <a
                                href={formatTelUrl(inq.phone)}
                                className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded text-[10px] font-bold transition-colors"
                                title={`Call ${inq.phone}`}
                              >
                                <Phone className="w-3 h-3 text-slate-600" />
                                Call
                              </a>
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 text-xs font-medium text-slate-700">{inq.company || "-"}</td>
                        <td className="px-6 py-4 text-xs font-semibold text-amber-700">{inq.service_or_product || "-"}</td>
                        <td className="px-6 py-4 text-xs text-slate-600 max-w-xs">
                          <p className="line-clamp-2 whitespace-pre-line">{inq.message}</p>
                          {inq.source_url && (
                            <span className="block mt-1 text-[10px] text-slate-400 truncate max-w-[180px]" title={inq.source_url}>
                              Page: {inq.source_url.replace(/^https?:\/\/[^/]+/, '') || '/'}
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {inq.email_status === "sent" ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-[10px] font-bold">
                              <CheckCircle className="w-3 h-3 text-emerald-600" />
                              Delivered
                            </span>
                          ) : inq.email_status === "failed" ? (
                            <div className="inline-flex flex-col">
                              <span
                                className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-50 text-red-700 border border-red-200 rounded-full text-[10px] font-bold cursor-help"
                                title={inq.email_error || "Email delivery failed"}
                              >
                                <X className="w-3 h-3 text-red-600" />
                                Failed
                              </span>
                              {inq.email_error && (
                                <span className="text-[9px] text-red-500 truncate max-w-[110px] mt-0.5" title={inq.email_error}>
                                  {inq.email_error}
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-[10px] font-bold">
                              <RefreshCw className="w-3 h-3 text-amber-600" />
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <select
                              value={inq.status || "new"}
                              onChange={async (e) => {
                                const newStatus = e.target.value;
                                try {
                                  await fetch(`/api/admin/inquiries/${inq.id}`, {
                                    method: "PATCH",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({ status: newStatus }),
                                  });
                                } catch {}
                                try {
                                  const localInquiries = JSON.parse(localStorage.getItem("client_inquiries") || "[]");
                                  const updated = localInquiries.map((item: any) =>
                                    String(item.id) === String(inq.id) ? { ...item, status: newStatus } : item
                                  );
                                  localStorage.setItem("client_inquiries", JSON.stringify(updated));
                                } catch {}
                                fetchData();
                              }}
                              className="bg-white border border-slate-300 rounded-lg px-2.5 py-1 text-xs font-semibold text-amber-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                            >
                              <option value="new">New</option>
                              <option value="in_progress">In Progress</option>
                              <option value="resolved">Resolved</option>
                            </select>
                            <button
                              onClick={async () => {
                                if (confirm(`Delete enquiry from ${inq.name}?`)) {
                                  try {
                                    await fetch(`/api/admin/inquiries/${inq.id}`, { method: "DELETE" });
                                  } catch {}
                                  try {
                                    const localInquiries = JSON.parse(localStorage.getItem("client_inquiries") || "[]");
                                    const filtered = localInquiries.filter((item: any) => String(item.id) !== String(inq.id));
                                    localStorage.setItem("client_inquiries", JSON.stringify(filtered));
                                  } catch {}
                                  fetchData();
                                }
                              }}
                              title="Delete Enquiry"
                              className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* CAREERS / APPLICATIONS TAB */}
        {activeTab === "careers" && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-700">
                  <thead className="bg-slate-100 text-slate-700 uppercase text-[10px] font-bold tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Applicant</th>
                      <th className="px-6 py-4">Job Position</th>
                      <th className="px-6 py-4">Resume File</th>
                      <th className="px-6 py-4">Details / Message</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {applications.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-6 py-10 text-center text-sm text-slate-500">
                          {dbStatus?.connected === false
                            ? "No local job applications saved yet. (Production applications live in PostgreSQL on your Ubuntu server — this local PC cannot reach port 5432 on the server.)"
                            : "No job applications submitted yet."}
                        </td>
                      </tr>
                    )}
                    {applications.map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-xs text-slate-500 font-medium">
                          {new Date(app.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-slate-900">{app.applicant_name}</p>
                          <p className="text-xs text-slate-500">{app.email}</p>
                          {app.phone && (
                            <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                              <span className="text-xs font-mono font-medium text-slate-700">{app.phone}</span>
                              <a
                                href={formatWhatsAppUrl(app.phone, app.applicant_name, app.job_title ? `application for ${app.job_title}` : 'career application')}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded text-[10px] font-bold transition-all shadow-2xs"
                                title={`Chat with ${app.applicant_name} on WhatsApp`}
                              >
                                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                                </svg>
                                WhatsApp
                              </a>
                              <a
                                href={formatTelUrl(app.phone)}
                                className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 rounded text-[10px] font-bold transition-colors"
                                title={`Call ${app.phone}`}
                              >
                                <Phone className="w-3 h-3 text-slate-600" />
                                Call
                              </a>
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 text-xs font-semibold text-amber-700">
                          {app.job_title || "General Application"}
                        </td>
                        <td className="px-6 py-4 text-xs">
                          {app.resume_url ? (
                            <div className="flex items-center gap-2">
                              <a
                                href={app.resume_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-300 rounded-lg font-semibold hover:bg-blue-100 transition-colors shadow-2xs"
                                title="View PDF Resume in Browser"
                              >
                                <Eye className="w-3.5 h-3.5" /> View PDF
                              </a>
                              <a
                                href={`${app.resume_url}${app.resume_url.includes("?") ? "&" : "?"}download=1`}
                                download
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-300 rounded-lg font-semibold hover:bg-emerald-100 transition-colors shadow-2xs"
                                title="Download Resume File"
                              >
                                <Download className="w-3.5 h-3.5" /> Download
                              </a>
                            </div>
                          ) : (
                            <span className="text-slate-400 font-medium">No Resume Attached</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-xs text-slate-600 max-w-xs whitespace-pre-line">
                          {app.message || "-"}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={async () => {
                              if (confirm(`Delete application from ${app.applicant_name}?`)) {
                                await fetch(`/api/admin/applications/${app.id}`, { method: "DELETE" });
                                fetchData();
                              }
                            }}
                            title="Delete Application"
                            className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {applications.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-6 py-8 text-center text-slate-500 text-xs font-medium">
                          No job applications received yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* CONTACT & HOMEPAGE SECTIONS SETTINGS TAB */}
        {activeTab === "settings" && (
          <form onSubmit={handleSaveSettings} className="space-y-6 max-w-4xl">
            {/* HOMEPAGE SECTIONS CONTROL */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <LayoutDashboard className="w-5 h-5 text-amber-600" /> Homepage Sections Management
                </h3>
                <p className="text-xs text-slate-500 mt-1">Control visibility, titles, and stats for specific homepage sections live on the website.</p>
              </div>

              {/* 1. OUR TRUSTED BRANDS SECTION */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-xs">Section 1: Our Trusted Brands Carousel</span>
                  <select
                    value={siteSettings.show_brands_section ?? "true"}
                    onChange={(e) => setSiteSettings({ ...siteSettings, show_brands_section: e.target.value })}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg border ${
                      (siteSettings.show_brands_section ?? "true") === "true"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                        : "bg-red-50 text-red-700 border-red-300"
                    }`}
                  >
                    <option value="true">✓ Visible / Active on Home Page</option>
                    <option value="false">✕ Hidden / Removed from Home Page</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Section Eyebrow Text</label>
                    <input
                      type="text"
                      value={siteSettings.brands_section_eyebrow || "OUR TRUSTED BRANDS"}
                      onChange={(e) => setSiteSettings({ ...siteSettings, brands_section_eyebrow: e.target.value })}
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Section Main Title</label>
                    <input
                      type="text"
                      value={siteSettings.brands_section_title || "Authorized global partners and technology leaders."}
                      onChange={(e) => setSiteSettings({ ...siteSettings, brands_section_title: e.target.value })}
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-slate-900"
                    />
                  </div>
                </div>

                {/* ── BRAND LOGOS GRID (inline management) ── */}
                <div className="border-t border-slate-200 pt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-amber-600" /> Brand Logos in Carousel ({brands.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingItem({
                          isBrand: true,
                          name: "",
                          logo: "",
                          country: "",
                          description: "",
                          website: "",
                          featured: true,
                        });
                        setModalOpen(true);
                      }}
                      className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] rounded-lg flex items-center gap-1.5 transition-all shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Brand Logo
                    </button>
                  </div>

                  {brands.length === 0 ? (
                    <div className="text-center py-8 text-slate-400 text-xs">
                      No brand logos added yet. Click "Add Brand Logo" to get started.
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                      {brands.map((b: any) => (
                        <div
                          key={b.id || b.slug}
                          className="group relative bg-white border border-slate-200 rounded-xl p-3 flex flex-col items-center gap-2 shadow-sm hover:shadow-md hover:border-amber-300 transition-all"
                        >
                          {/* Delete button */}
                          <button
                            type="button"
                            onClick={async () => {
                              if (confirm(`Delete brand "${b.name}"?`)) {
                                await fetch(`/api/brands/${b.slug || b.id}`, { method: "DELETE" });
                                fetchData();
                              }
                            }}
                            className="absolute top-1.5 right-1.5 p-1 bg-red-50 hover:bg-red-100 text-red-500 rounded-md opacity-0 group-hover:opacity-100 transition-opacity border border-red-200"
                            title="Delete brand"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>

                          {/* Logo preview */}
                          <div className="w-full h-16 flex items-center justify-center bg-slate-50 rounded-lg border border-slate-100 p-2">
                            <img
                              src={b.logo || "/assets/product-placeholder.png"}
                              alt={b.name}
                              onError={(e) => { (e.target as HTMLImageElement).src = "/assets/product-placeholder.png"; }}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>

                          {/* Brand name */}
                          <span className="text-[11px] font-bold text-slate-800 text-center leading-tight truncate w-full">
                            {b.name}
                          </span>

                          {/* Edit button */}
                          <button
                            type="button"
                            onClick={() => {
                              setEditingItem({ ...b, isBrand: true });
                              setModalOpen(true);
                            }}
                            className="w-full px-2 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 rounded-lg transition-colors font-semibold text-[10px] flex items-center justify-center gap-1"
                          >
                            <Edit className="w-3 h-3" /> Edit
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* 2. SUCCESS IN NUMBERS / HIGHLIGHTS SECTION */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-xs">Section 2: Success in Numbers (Highlights)</span>
                  <select
                    value={siteSettings.show_highlights_section ?? "true"}
                    onChange={(e) => setSiteSettings({ ...siteSettings, show_highlights_section: e.target.value })}
                    className={`text-xs font-bold px-3 py-1.5 rounded-lg border ${
                      (siteSettings.show_highlights_section ?? "true") === "true"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                        : "bg-red-50 text-red-700 border-red-300"
                    }`}
                  >
                    <option value="true">✓ Visible / Active on Home Page</option>
                    <option value="false">✕ Hidden / Removed from Home Page</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1 text-xs">Section Main Heading</label>
                  <input
                    type="text"
                    value={siteSettings.highlights_section_title || "SE Success in Numbers"}
                    onChange={(e) => setSiteSettings({ ...siteSettings, highlights_section_title: e.target.value })}
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  {/* Stat 1 */}
                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-2">
                    <span className="font-bold text-slate-800 text-[11px]">Stat Card 1</span>
                    <input
                      type="number"
                      placeholder="500"
                      value={siteSettings.stat_1_value || "500"}
                      onChange={(e) => setSiteSettings({ ...siteSettings, stat_1_value: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs"
                    />
                    <input
                      type="text"
                      placeholder="+"
                      value={siteSettings.stat_1_suffix ?? "+"}
                      onChange={(e) => setSiteSettings({ ...siteSettings, stat_1_suffix: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Satisfied Customers"
                      value={siteSettings.stat_1_label || "Satisfied Customers"}
                      onChange={(e) => setSiteSettings({ ...siteSettings, stat_1_label: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs font-medium"
                    />
                  </div>

                  {/* Stat 2 */}
                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-2">
                    <span className="font-bold text-slate-800 text-[11px]">Stat Card 2</span>
                    <input
                      type="number"
                      placeholder="350"
                      value={siteSettings.stat_2_value || "350"}
                      onChange={(e) => setSiteSettings({ ...siteSettings, stat_2_value: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs"
                    />
                    <input
                      type="text"
                      placeholder="+"
                      value={siteSettings.stat_2_suffix ?? "+"}
                      onChange={(e) => setSiteSettings({ ...siteSettings, stat_2_suffix: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Projects Completed"
                      value={siteSettings.stat_2_label || "Projects Completed"}
                      onChange={(e) => setSiteSettings({ ...siteSettings, stat_2_label: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs font-medium"
                    />
                  </div>

                  {/* Stat 3 */}
                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-2">
                    <span className="font-bold text-slate-800 text-[11px]">Stat Card 3</span>
                    <input
                      type="number"
                      placeholder="25"
                      value={siteSettings.stat_3_value || "25"}
                      onChange={(e) => setSiteSettings({ ...siteSettings, stat_3_value: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs"
                    />
                    <input
                      type="text"
                      placeholder="+"
                      value={siteSettings.stat_3_suffix ?? "+"}
                      onChange={(e) => setSiteSettings({ ...siteSettings, stat_3_suffix: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Years of Experience"
                      value={siteSettings.stat_3_label || "Years of Experience"}
                      onChange={(e) => setSiteSettings({ ...siteSettings, stat_3_label: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs font-medium"
                    />
                  </div>

                  {/* Stat 4 */}
                  <div className="p-3 bg-white border border-slate-200 rounded-lg space-y-2">
                    <span className="font-bold text-slate-800 text-[11px]">Stat Card 4</span>
                    <input
                      type="number"
                      placeholder="200"
                      value={siteSettings.stat_4_value || "200"}
                      onChange={(e) => setSiteSettings({ ...siteSettings, stat_4_value: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs"
                    />
                    <input
                      type="text"
                      placeholder="+"
                      value={siteSettings.stat_4_suffix ?? "+"}
                      onChange={(e) => setSiteSettings({ ...siteSettings, stat_4_suffix: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Staff Members"
                      value={siteSettings.stat_4_label || "Staff Members"}
                      onChange={(e) => setSiteSettings({ ...siteSettings, stat_4_label: e.target.value })}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded text-xs font-medium"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* WEBSITE LOGO & BRANDING SETTINGS */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                    <Upload className="w-5 h-5 text-amber-600" /> Website Logo & Branding
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Upload or change the company logo displayed in the website navigation header, footer, and branding.
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Company Logo Asset URL</label>
                  <div className="flex gap-2 items-center">
                    <input
                      type="text"
                      value={siteSettings.site_logo || ""}
                      onChange={(e) => setSiteSettings({ ...siteSettings, site_logo: e.target.value })}
                      placeholder="/assets/logo.png"
                      className="flex-1 p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 text-xs focus:bg-white font-mono"
                    />
                    <label className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg border border-amber-400 cursor-pointer text-xs flex items-center gap-1.5 whitespace-nowrap shadow-xs transition-all">
                      <Upload className="w-4 h-4 text-slate-950" /> Upload New Logo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const fd = new FormData();
                          fd.append("file", file);
                          fd.append("bucket", "media");
                          try {
                            setLoading(true);
                            const res = await fetch("/api/storage/upload", { method: "POST", body: fd }).then((r) => r.json());
                            if (res.file && res.file.url) {
                              setSiteSettings((prev) => ({ ...prev, site_logo: res.file.url }));
                            }
                          } catch (err) {
                            console.error("Error uploading logo:", err);
                          } finally {
                            setLoading(false);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                {/* Logo Live Preview */}
                <div>
                  <label className="block text-slate-700 font-semibold mb-1.5">Live Logo Preview</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center gap-3 shadow-xs">
                      <img
                        src={siteSettings.site_logo || "/assets/logo.png"}
                        alt="Light header logo preview"
                        onError={(e) => { (e.target as HTMLImageElement).src = "/assets/logo.png"; }}
                        className="h-12 w-auto object-contain"
                      />
                      <div>
                        <span className="block text-[11px] font-bold text-slate-800">Light Background</span>
                        <span className="text-[10px] text-slate-500">Website Header / Navbar</span>
                      </div>
                    </div>

                    <div className="p-3 bg-[#061A30] border border-slate-800 rounded-xl flex items-center gap-3 shadow-xs">
                      <img
                        src={siteSettings.site_logo || "/assets/logo.png"}
                        alt="Dark footer logo preview"
                        onError={(e) => { (e.target as HTMLImageElement).src = "/assets/logo.png"; }}
                        className="h-12 w-auto object-contain"
                      />
                      <div>
                        <span className="block text-[11px] font-bold text-white">Dark Background</span>
                        <span className="text-[10px] text-slate-400">Website Footer & Dark Sections</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* COMPANY & CONTACT SETTINGS */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-amber-600" /> Company & Contact Settings
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Company Name</label>
                  <input
                    type="text"
                    value={siteSettings.company_name || "Shylendra Electronics"}
                    onChange={(e) => setSiteSettings({ ...siteSettings, company_name: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Primary Phone Number</label>
                  <input
                    type="text"
                    value={siteSettings.contact_phone || "+91 98451 86114"}
                    onChange={(e) => setSiteSettings({ ...siteSettings, contact_phone: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">WhatsApp Number</label>
                  <input
                    type="text"
                    value={siteSettings.whatsapp_number || "+91 98451 86114"}
                    onChange={(e) => setSiteSettings({ ...siteSettings, whatsapp_number: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Primary Email</label>
                  <input
                    type="email"
                    value={siteSettings.contact_email || "info@shylendraelectronics.in"}
                    onChange={(e) => setSiteSettings({ ...siteSettings, contact_email: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1 text-xs">Office Address</label>
                <textarea
                  rows={2}
                  value={siteSettings.office_address || "3rd Floor, 52, 9th Main Rd, Jaya Nagar 1st Block, Jayanagar 3rd Block, Jayanagar, Bengaluru, Karnataka 560011, India"}
                  onChange={(e) => setSiteSettings({ ...siteSettings, office_address: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 text-xs"
                />
              </div>
            </div>

            {/* SMTP EMAIL ENQUIRY SETTINGS & LIVE TESTING */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                    <Mail className="w-5 h-5 text-red-600" /> SMTP Email Enquiry Notifications
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Automatically route customer enquiries submitted anywhere on the website directly to company inbox.
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-[11px] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Anti-Spam Formatted
                </div>
              </div>

              {/* ACTIVE EMAIL ROUTING MODE BANNER */}
              <div className={`p-4 rounded-xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-3 ${
                (siteSettings.email_mode || "production") === "testing"
                  ? "bg-amber-50 border-amber-300 text-amber-900"
                  : "bg-emerald-50 border-emerald-300 text-emerald-900"
              }`}>
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                      (siteSettings.email_mode || "production") === "testing"
                        ? "bg-amber-600 text-white"
                        : "bg-emerald-700 text-white"
                    }`}>
                      {(siteSettings.email_mode || "production") === "testing" ? "Testing Mode Active" : "Production Mode Active"}
                    </span>
                    <span className="text-xs font-bold font-mono">
                      {(siteSettings.email_mode || "production") === "testing"
                        ? "smithag302@gmail.com"
                        : "info@shylendraelectronics.in"}
                    </span>
                  </div>
                  <p className="text-[11px] mt-1.5 opacity-90 max-w-xl">
                    {(siteSettings.email_mode || "production") === "testing"
                      ? "⚠️ Testing Mode: All customer form submissions on the website are routed to smithag302@gmail.com for testing. Switch to Production Mode for live business operations."
                      : "✓ Production Mode: All customer enquiries and quote requests go directly to official company inbox (info@shylendraelectronics.in)."}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setSiteSettings({
                        ...siteSettings,
                        email_mode: "production",
                        smtp_to: "info@shylendraelectronics.in"
                      });
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      (siteSettings.email_mode || "production") === "production"
                        ? "bg-emerald-700 text-white shadow-xs ring-2 ring-emerald-500"
                        : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    Set Production
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSiteSettings({
                        ...siteSettings,
                        email_mode: "testing",
                        smtp_to: "smithag302@gmail.com"
                      });
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      (siteSettings.email_mode || "production") === "testing"
                        ? "bg-amber-600 text-white shadow-xs ring-2 ring-amber-500"
                        : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    Set Testing
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">SMTP Server / Host</label>
                  <input
                    type="text"
                    value={siteSettings.smtp_host || "ns1.sslsecure.co.in"}
                    onChange={(e) => setSiteSettings({ ...siteSettings, smtp_host: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                    placeholder="ns1.sslsecure.co.in"
                  />
                  <span className="text-[10px] text-slate-500 mt-0.5 block">Configured: ns1.sslsecure.co.in</span>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">SMTP Port & Security</label>
                  <select
                    value={siteSettings.smtp_port || "465"}
                    onChange={(e) => {
                      const port = e.target.value;
                      setSiteSettings({
                        ...siteSettings,
                        smtp_port: port,
                        smtp_secure: port === "465" ? "true" : "false",
                      });
                    }}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  >
                    <option value="465">Port 465 (SSL / TLS)</option>
                    <option value="587">Port 587 (StartTLS)</option>
                  </select>
                  <span className="text-[10px] text-slate-500 mt-0.5 block">Recommended: 465 with SSL</span>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Notification Recipient (To)</label>
                  <input
                    type="email"
                    value={siteSettings.smtp_to || ((siteSettings.email_mode === "testing") ? "smithag302@gmail.com" : "info@shylendraelectronics.in")}
                    onChange={(e) => setSiteSettings({ ...siteSettings, smtp_to: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                    placeholder="info@shylendraelectronics.in"
                  />
                  <span className="text-[10px] text-slate-500 mt-0.5 block">Website form enquiries will be delivered here</span>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">SMTP Username / Mailbox</label>
                  <input
                    type="text"
                    value={siteSettings.smtp_user || ""}
                    onChange={(e) => setSiteSettings({ ...siteSettings, smtp_user: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                    placeholder="e.g. info@shylendraelectronics.in"
                  />
                  <span className="text-[10px] text-slate-500 mt-0.5 block">Mailbox account username</span>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">SMTP Password</label>
                  <input
                    type="password"
                    value={siteSettings.smtp_pass || ""}
                    onChange={(e) => setSiteSettings({ ...siteSettings, smtp_pass: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono"
                    placeholder="••••••••••••"
                  />
                  <span className="text-[10px] text-slate-500 mt-0.5 block">Mailbox password for authentication</span>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Sender Email (From)</label>
                  <input
                    type="email"
                    value={siteSettings.smtp_from || siteSettings.smtp_user || "shylendraelectronics@roiclients.co.in"}
                    onChange={(e) => setSiteSettings({ ...siteSettings, smtp_from: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                    placeholder="shylendraelectronics@roiclients.co.in"
                  />
                  <span className="text-[10px] text-slate-500 mt-0.5 block">Authenticated mailbox address (prevents spam/spoofing rejections)</span>
                </div>
              </div>

              {/* CONNECTION VERIFICATION & TEST DISPATCH SECTION */}
              <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="font-semibold text-xs text-slate-800 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-amber-600" /> Verify Connection & Send Test Email
                    </h4>
                    <span className="text-[11px] text-slate-500">Test server reachability and email delivery</span>
                  </div>
                  <button
                    type="button"
                    disabled={smtpVerifying}
                    onClick={handleVerifyConnection}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-60"
                  >
                    {smtpVerifying ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />}
                    Verify SMTP Port & Handshake
                  </button>
                </div>

                {smtpVerifyResult && (
                  <div
                    className={`p-3 rounded-lg text-xs font-medium border ${
                      smtpVerifyResult.success
                        ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                        : "bg-red-50 border-red-200 text-red-800"
                    }`}
                  >
                    {smtpVerifyResult.message}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2 border-t border-slate-200">
                  <input
                    type="email"
                    value={smtpTestEmail}
                    onChange={(e) => setSmtpTestEmail(e.target.value)}
                    placeholder="Target email (smithag302@gmail.com)"
                    className="flex-1 p-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900"
                  />
                  <button
                    type="button"
                    disabled={smtpTesting}
                    onClick={handleSendTestEmail}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-xs transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {smtpTesting ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        Sending Test Email...
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        Send Test Email
                      </>
                    )}
                  </button>
                </div>

                {smtpTestResult && (
                  <div
                    className={`p-3 rounded-lg text-xs font-medium border ${
                      smtpTestResult.success
                        ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                        : "bg-red-50 border-red-200 text-red-800"
                    }`}
                  >
                    {smtpTestResult.message}
                  </div>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-md transition-all text-xs flex items-center gap-2"
                >
                  {loading ? "Saving Settings..." : "Save All Settings & SMTP Configuration"}
                </button>
              </div>
            </div>
          </form>
        )}

      </main>

      {/* FULL FEATURED ADD / EDIT PRODUCT MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-2xl p-6 space-y-6 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-4 border-b border-slate-200">
              <div>
                <h3 className="font-bold text-slate-900 text-lg">
                  {editingItem?.isBrand
                    ? editingItem?.slug ? `Edit Brand: ${editingItem.name}` : "Add New Brand"
                    : editingItem?.isIndustry
                    ? editingItem?.slug ? `Edit Industry Sector: ${editingItem.name}` : "Add Industry Sector"
                    : editingItem?.slug ? `Edit Product: ${editingItem.name}` : "Add New Product"}
                </h3>
                <p className="text-xs text-slate-500">All changes will be updated live across the website</p>
              </div>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            {editingItem?.isBrand ? (
              <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Brand Name *</label>
                  <input
                    type="text"
                    required
                    value={editingItem?.name || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                    placeholder="e.g. Chauvin Arnoux"
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm font-semibold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Country of Origin</label>
                    <input
                      type="text"
                      value={editingItem?.country || ""}
                      onChange={(e) => setEditingItem({ ...editingItem, country: e.target.value })}
                      placeholder="e.g. Germany"
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Official Website URL</label>
                    <input
                      type="text"
                      value={editingItem?.website || ""}
                      onChange={(e) => setEditingItem({ ...editingItem, website: e.target.value })}
                      placeholder="https://..."
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Logo Image Asset / URL</label>
                  <div className="space-y-2">
                    <div className="flex gap-2 items-center">
                      <input
                        type="text"
                        value={editingItem?.logo || ""}
                        onChange={(e) => setEditingItem({ ...editingItem, logo: e.target.value })}
                        placeholder="/assets/brands/doble.png"
                        className="flex-1 p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 text-xs font-mono"
                      />
                      <label className="px-3 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-lg border border-slate-300 cursor-pointer text-xs flex items-center gap-1.5 whitespace-nowrap shadow-xs">
                        <Upload className="w-3.5 h-3.5 text-amber-600" /> Upload Image
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const fd = new FormData();
                            fd.append("file", file);
                            fd.append("bucket", "media");
                            setLoading(true);
                            try {
                              const res = await fetch("/api/storage/upload", { method: "POST", body: fd }).then((r) => r.json());
                              if (res.file) {
                                setEditingItem({ ...editingItem, logo: res.file.url });
                              }
                            } finally {
                              setLoading(false);
                            }
                          }}
                        />
                      </label>
                    </div>
                    {editingItem?.logo && (
                      <div className="flex items-center gap-3 p-2 bg-slate-50 border border-slate-200 rounded-lg">
                        <img
                          src={editingItem.logo}
                          alt="Preview"
                          onError={(e) => { (e.target as HTMLImageElement).src = "/assets/product-placeholder.png"; }}
                          className="w-12 h-12 object-contain rounded bg-white border border-slate-200 shadow-xs"
                        />
                        <span className="text-[11px] text-slate-600 font-mono truncate flex-1">{editingItem.logo}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Official Description</label>
                  <textarea
                    rows={3}
                    value={editingItem?.description || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                    placeholder="Describe the OEM brand..."
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-md transition-all text-xs"
                  >
                    {loading ? "Saving Brand..." : editingItem?.slug ? "Update Brand" : "Save Brand"}
                  </button>
                </div>
              </form>
            ) : editingItem?.isIndustry ? (
              <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Industry Sector Name *</label>
                  <input
                    type="text"
                    required
                    value={editingItem?.name || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                    placeholder="e.g. Power Sector"
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Tagline</label>
                  <input
                    type="text"
                    value={editingItem?.tagline || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, tagline: e.target.value })}
                    placeholder="e.g. Generating Plants, Transmission Lines & Distribution Networks"
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Banner Image Asset / URL</label>
                  <input
                    type="text"
                    value={editingItem?.banner_image || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, banner_image: e.target.value })}
                    placeholder="/assets/power-sector-banner.jpg"
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Industry Overview / Description</label>
                  <textarea
                    rows={3}
                    value={editingItem?.description || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                    placeholder="Describe the sector solutions..."
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Key Technical Applications (One per line)</label>
                  <textarea
                    rows={3}
                    value={editingItem?.applications || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, applications: e.target.value })}
                    placeholder="Generating Plant Diagnostics&#10;Substation Relay Testing&#10;Line Fault Testing"
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 font-mono"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-md transition-all text-xs"
                  >
                    {loading ? "Saving Industry..." : editingItem?.slug ? "Update Industry" : "Save Industry"}
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSaveProduct} className="space-y-5 text-xs">
              {/* Product Name */}
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Product Name / Title *</label>
                <input
                  type="text"
                  required
                  value={editingItem?.name || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  placeholder="e.g. Capacitance and Tan Delta testing kit"
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white text-sm font-semibold"
                />
              </div>

              {/* Main Industry Section, Sub Section & Brand */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Main Industry Section *</label>
                  <select
                    value={
                      (editingItem?.industries && editingItem?.industries[0]) ||
                      (editingItem?.category?.includes("Power") ? "Power Sector" :
                       editingItem?.category?.includes("Railway") || editingItem?.category?.includes("Metro") ? "Railways & Metro" :
                       editingItem?.category?.includes("Lab") ? "Laboratory Equipment" :
                       editingItem?.category?.includes("Petroleum") || editingItem?.category?.includes("Refinery") ? "Petroleum & Refinery" :
                       editingItem?.category?.includes("Plant") || editingItem?.category?.includes("Maintenance") ? "Plant Maintenance" :
                       editingItem?.category?.includes("Special") ? "Special Solutions" : "Power Sector")
                    }
                    onChange={(e) => {
                      const ind = e.target.value;
                      let pCat = editingItem?.powerSectorCategory || "";
                      let rCat = editingItem?.railwayCategory || "";
                      if (ind === "Power Sector" && !pCat) pCat = "generating-plant";
                      if (ind === "Railways & Metro" && !rCat) rCat = "metro-railways";
                      setEditingItem({
                        ...editingItem,
                        industries: [ind],
                        powerSectorCategory: pCat,
                        railwayCategory: rCat,
                        category: editingItem?.category || `${ind} Equipment`
                      });
                    }}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white font-medium"
                  >
                    <option value="Power Sector">Power Sector</option>
                    <option value="Railways & Metro">Railways & Metro</option>
                    <option value="Laboratory Equipment">Laboratory Equipment</option>
                    <option value="Petroleum & Refinery">Petroleum & Refinery</option>
                    <option value="Plant Maintenance">Plant Maintenance</option>
                    <option value="Special Solutions">Special Solutions</option>
                    <option value="General">General / All Industries</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Sub Section *</label>
                  {((editingItem?.industries && editingItem?.industries[0] === "Power Sector") || (!editingItem?.industries && (!editingItem?.category || editingItem?.category.includes("Power")))) ? (
                    <select
                      value={editingItem?.powerSectorCategory || "generating-plant"}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEditingItem({
                          ...editingItem,
                          powerSectorCategory: val,
                          category: `Power Sector / ${val.replace("-", " ").toUpperCase()}`
                        });
                      }}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white font-medium"
                    >
                      <option value="generating-plant">Generating Plant</option>
                      <option value="transmission-segment">Transmission Segment</option>
                      <option value="distribution">Distribution</option>
                    </select>
                  ) : ((editingItem?.industries && editingItem?.industries[0] === "Railways & Metro") || (editingItem?.category && (editingItem?.category.includes("Railway") || editingItem?.category.includes("Metro")))) ? (
                    <select
                      value={editingItem?.railwayCategory || "metro-railways"}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEditingItem({
                          ...editingItem,
                          railwayCategory: val,
                          category: `Railways & Metro / ${val.replace("-", " ").toUpperCase()}`
                        });
                      }}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white font-medium"
                    >
                      <option value="metro-railways">Metro & Railways</option>
                      <option value="railway-application">Railway Application</option>
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={editingItem?.category || ""}
                      onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                      placeholder="e.g. General Testing Equipment"
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Brand</label>
                  <input
                    type="text"
                    value={editingItem?.brand || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, brand: e.target.value })}
                    placeholder="e.g. Chauvin Arnoux"
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white"
                  />
                </div>
              </div>

              {/* Image Selection & File Upload */}
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Product Image Asset</label>
                <div className="space-y-2">
                  <div className="flex gap-2 items-center">
                    <input
                      type="text"
                      value={editingItem?.image || ""}
                      onChange={(e) => setEditingItem({ ...editingItem, image: e.target.value })}
                      placeholder="/assets/product-tan-delta-kit.png"
                      className="flex-1 p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 text-xs focus:bg-white font-mono"
                    />
                    <label className="px-3 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-lg border border-slate-300 cursor-pointer text-xs flex items-center gap-1.5 whitespace-nowrap shadow-xs">
                      <Upload className="w-3.5 h-3.5 text-amber-600" /> Upload File
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;

                          // Instant client-side preview via FileReader
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            if (event.target?.result) {
                              setEditingItem((prev: any) => ({ ...prev, image: event.target?.result as string }));
                            }
                          };
                          reader.readAsDataURL(file);

                          // Also attempt to upload to backend storage
                          try {
                            const fd = new FormData();
                            fd.append("file", file);
                            fd.append("bucket", "media");
                            const res = await fetch("/api/storage/upload", { method: "POST", body: fd }).then((r) => r.json());
                            if (res.file?.url) {
                              setEditingItem((prev: any) => ({ ...prev, image: res.file.url }));
                            }
                          } catch (_err) {
                            console.warn("Storage upload API error, keeping client image");
                          }
                        }}
                      />
                    </label>
                  </div>
                  {editingItem?.image && (
                    <div className="flex items-center gap-3 p-2 bg-slate-50 border border-slate-200 rounded-lg">
                      <img
                        src={editingItem.image}
                        alt="Preview"
                        onError={(e) => { (e.target as HTMLImageElement).src = "/assets/product-placeholder.png"; }}
                        className="w-12 h-12 object-contain rounded bg-white border border-slate-200 shadow-xs"
                      />
                      <span className="text-[11px] text-slate-600 font-mono truncate flex-1">{editingItem.image}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Short Description */}
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Short Card Description (Displayed on Product Card)</label>
                <textarea
                  rows={2}
                  value={editingItem?.description || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  placeholder="Compact fully-automatic 12 kV unit for transformers, generators and rotating machines."
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white"
                />
              </div>

              {/* Key Features Bullet Points */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-slate-700 font-semibold flex items-center gap-1.5">
                    <ListPlus className="w-3.5 h-3.5 text-amber-600" /> Key Feature Bullet Points (One feature per line)
                  </label>
                  <span className="text-[10px] text-slate-500 font-medium">Enter each bullet on a new line</span>
                </div>
                <textarea
                  rows={5}
                  value={featuresText}
                  onChange={(e) => setFeaturesText(e.target.value)}
                  placeholder={"Compact & lightweight ONE piece fully automatic test unit\nOutput voltage up to 12 kV\nVariable output frequency: 1 to 500 Hz\nCompensating reactor for generator/motor testing"}
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:bg-white font-mono leading-relaxed"
                />
              </div>

              {/* Technical Specifications */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-slate-700 font-semibold flex items-center gap-1.5">
                    <ListOrdered className="w-3.5 h-3.5 text-amber-600" /> Technical Specifications (Key - Value Pairs)
                  </label>
                  <button
                    type="button"
                    onClick={() => setSpecsList([...specsList, { label: "", value: "" }])}
                    className="text-[11px] font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1 bg-amber-50 border border-amber-300 px-2 py-0.5 rounded"
                  >
                    <Plus className="w-3 h-3" /> Add Spec Line
                  </button>
                </div>
                <div className="space-y-2">
                  {specsList.map((spec, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <input
                        type="text"
                        value={spec.label}
                        onChange={(e) => {
                          const updated = [...specsList];
                          updated[idx].label = e.target.value;
                          setSpecsList(updated);
                        }}
                        placeholder="Specification Name (e.g. Output Voltage)"
                        className="flex-1 p-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                      />
                      <input
                        type="text"
                        value={spec.value}
                        onChange={(e) => {
                          const updated = [...specsList];
                          updated[idx].value = e.target.value;
                          setSpecsList(updated);
                        }}
                        placeholder="Value (e.g. Up to 12 kV)"
                        className="flex-1 p-2 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
                      />
                      {specsList.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setSpecsList(specsList.filter((_, i) => i !== idx))}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex justify-end gap-3 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl shadow-md transition-all text-xs"
                >
                  {loading ? "Saving to Database..." : editingItem?.slug ? "Update Product Details" : "Save New Product"}
                </button>
              </div>
            </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
