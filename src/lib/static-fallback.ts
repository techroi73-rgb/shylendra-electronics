/**
 * Static fallback data — served when the PostgreSQL database is unavailable
 * (e.g. on Vercel without a cloud database configured).
 * To regenerate, run: npm run export-data (or re-export from local DB)
 */
import productsJson from "./static-data/products.json";
import brandsJson   from "./static-data/brands.json";
import inquiriesJson from "./static-data/inquiries.json";
import applicationsJson from "./static-data/applications.json";
import jobOpeningsJson  from "./static-data/job-openings.json";

export const fallbackProducts      = productsJson      as any[];
export const fallbackBrands        = brandsJson        as any[];
export const fallbackInquiries     = inquiriesJson     as any[];
export const fallbackApplications  = applicationsJson  as any[];
export const fallbackJobOpenings   = jobOpeningsJson   as any[];

export function isDbError(err: any): boolean {
  const msg = (err?.message || "").toLowerCase();
  return (
    msg.includes("econnrefused") ||
    msg.includes("connection refused") ||
    msg.includes("connect etimedout") ||
    msg.includes("no pg_hba.conf entry") ||
    msg.includes("database") && msg.includes("not") && msg.includes("exist") ||
    msg.includes("maximum call stack")
  );
}
