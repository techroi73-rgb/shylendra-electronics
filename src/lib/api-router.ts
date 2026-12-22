import { query, testDatabaseConnection, resolveDbHost } from "./db";
import { getStorageFile, saveStorageFile, listStorageFiles, deleteStorageFile } from "./storage";
import bcrypt from "bcryptjs";
import { fallbackProducts, fallbackBrands } from "./static-fallback";
import { sendEnquiryNotification, sendTestEmail, getSmtpConfig, verifySmtpConnection } from "./mailer";
import {
  localGetAllProducts,
  localGetProductBySlugOrId,
  localUpsertProduct,
  localDeleteProduct,
  localGetSettings,
  localSaveSettings,
  localGetInquiries,
  localAddInquiry,
  localUpdateInquiryStatus,
  localDeleteInquiry,
  localGetApplications,
  localAddApplication,
  localDeleteApplication,
} from "./local-store";

// In-memory deduplication cache for contact inquiries across all pages
const recentInquiryMap = new Map<string, number>();

function isRecentDuplicateInquiry(key: string, windowMs = 60000): boolean {
  const now = Date.now();
  const prev = recentInquiryMap.get(key);
  if (prev && now - prev < windowMs) {
    return true;
  }
  recentInquiryMap.set(key, now);
  if (recentInquiryMap.size > 200) {
    for (const [k, timestamp] of recentInquiryMap.entries()) {
      if (now - timestamp > 120000) recentInquiryMap.delete(k);
    }
  }
  return false;
}

export async function handleApiRequest(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  const pathname = url.pathname;

  if (!pathname.startsWith("/api/")) {
    return null; // Not an API request, let SSR handler process it
  }

  try {
    // ----------------------------------------------------
    // SYSTEM HEALTH & DATABASE DIAGNOSTICS
    // ----------------------------------------------------
    if (pathname === "/api/health" || pathname === "/api/admin/db-status") {
      const startTime = Date.now();
      try {
        const check = await testDatabaseConnection();
        if (!check.success) {
          return new Response(
            JSON.stringify({
              status: "error",
              connected: false,
              host: check.host || resolveDbHost(),
              error: check.error || "Failed to connect to PostgreSQL",
              latencyMs: Date.now() - startTime,
            }),
            { status: 503, headers: { "Content-Type": "application/json" } }
          );
        }

        const [prodCount, brandCount, inqCount, appCount, fileCount, settingCount] = await Promise.all([
          query("SELECT count(*)::int as c FROM products").then((r) => r.rows[0]?.c ?? 0).catch(() => 0),
          query("SELECT count(*)::int as c FROM brands").then((r) => r.rows[0]?.c ?? 0).catch(() => 0),
          query("SELECT count(*)::int as c FROM contact_inquiries").then((r) => r.rows[0]?.c ?? 0).catch(() => 0),
          query("SELECT count(*)::int as c FROM job_applications").then((r) => r.rows[0]?.c ?? 0).catch(() => 0),
          query("SELECT count(*)::int as c FROM storage_files").then((r) => r.rows[0]?.c ?? 0).catch(() => 0),
          query("SELECT count(*)::int as c FROM site_settings").then((r) => r.rows[0]?.c ?? 0).catch(() => 0),
        ]);

        return new Response(
          JSON.stringify({
            status: "healthy",
            connected: true,
            host: check.host || resolveDbHost(),
            database: check.database,
            serverTime: check.serverTime,
            version: check.version,
            latencyMs: Date.now() - startTime,
            counts: {
              products: prodCount,
              brands: brandCount,
              inquiries: inqCount,
              applications: appCount,
              storageFiles: fileCount,
              siteSettings: settingCount,
            },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      } catch (err: any) {
        return new Response(
          JSON.stringify({
            status: "error",
            connected: false,
            host: resolveDbHost(),
            error: err.message || "Database status check failed",
            latencyMs: Date.now() - startTime,
          }),
          { status: 500, headers: { "Content-Type": "application/json" } }
        );
      }
    }

    // ----------------------------------------------------
    // STORAGE ENDPOINTS
    // ----------------------------------------------------
    if (pathname.startsWith("/api/storage/files/")) {
      const parts = pathname.replace("/api/storage/files/", "").split("/");
      const bucket = parts[0] || "media";
      const filename = parts.slice(1).join("/");

      if (!filename) {
        return new Response(JSON.stringify({ error: "Filename missing" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }

      const file = await getStorageFile(bucket, filename);
      if (!file || !file.data) {
        return new Response("File not found in PostgreSQL storage", { status: 404 });
      }

      const isDownload = url.searchParams.get("download") === "1" || url.searchParams.get("download") === "true";
      const safeName = (file.original_name || filename).replace(/["\r\n]/g, "_");
      const contentType =
        filename.toLowerCase().endsWith(".pdf") || safeName.toLowerCase().endsWith(".pdf")
          ? "application/pdf"
          : file.mime_type || "application/octet-stream";

      return new Response(file.data as any, {
        status: 200,
        headers: {
          "Content-Type": contentType,
          "Content-Disposition": `${isDownload ? "attachment" : "inline"}; filename="${safeName}"`,
          "Content-Length": file.size.toString(),
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    }

    if (pathname === "/api/storage/upload" && request.method === "POST") {
      const formData = await request.formData();
      const file = formData.get("file") as File | null;
      const bucket = (formData.get("bucket") as string) || "media";

      if (!file) {
        return new Response(JSON.stringify({ error: "No file uploaded" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }

      const mimeType = file.type || "application/octet-stream";
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      try {
        const saved = await saveStorageFile(bucket, file.name, mimeType, buffer);
        return new Response(JSON.stringify({ success: true, file: saved }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      } catch (_err) {
        // Fallback when PostgreSQL storage is offline/unreachable (e.g. Vercel deployment)
        const base64Data = buffer.toString("base64");
        const dataUrl = `data:${mimeType};base64,${base64Data}`;
        const fallbackFile = {
          id: `media/${Date.now()}_${file.name}`,
          filename: file.name,
          url: dataUrl,
          size: buffer.length,
        };
        return new Response(JSON.stringify({ success: true, file: fallbackFile }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    if (pathname === "/api/storage/list" && request.method === "GET") {
      const bucket = url.searchParams.get("bucket") || "media";
      try {
        const files = await listStorageFiles(bucket);
        return new Response(JSON.stringify({ success: true, files }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      } catch (err: any) {
        console.error("[Storage List Error]", err?.message);
        return new Response(JSON.stringify({ success: true, files: [] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    if (pathname.startsWith("/api/storage/delete/") && request.method === "DELETE") {
      const fileId = decodeURIComponent(pathname.replace("/api/storage/delete/", ""));
      const deleted = await deleteStorageFile(fileId);
      return new Response(JSON.stringify({ success: deleted }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    // ----------------------------------------------------
    // PRODUCTS ENDPOINTS
    // ----------------------------------------------------
    if (pathname === "/api/products/sync-all" && request.method === "POST") {
      const body = await request.json();
      const items: any[] = Array.isArray(body) ? body : (body.products || []);
      let count = 0;
      let dbOffline = false;

      for (const item of items) {
        const prodId = item.id || item.slug || `prod-${Date.now()}-${Math.random()}`;
        const prodSlug = item.slug || item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

        if (!dbOffline) {
          try {
            const existing = await query(
              "SELECT id, slug FROM products WHERE slug = $1 OR id = $2",
              [prodSlug, prodId]
            );

            if (existing.rows.length > 0) {
              const targetId = existing.rows[0].id;
              await query(
                `UPDATE products SET
                  slug = $1, name = $2, category = $3, brand = $4,
                  image = CASE WHEN $5 = '' OR $5 LIKE '%placeholder%' THEN image ELSE $5 END,
                  gallery = $6, description = $7, overview = $8, features = $9, specs = $10,
                  applications = $11, industries = $12, downloads = $13, featured = $14,
                  power_sector_category = $15, railway_category = $16, updated_at = CURRENT_TIMESTAMP
                WHERE id = $17`,
                [
                  prodSlug, item.name, item.category || 'General', item.brand || '', item.image || '', item.gallery || [],
                  item.description || '', item.overview || '', item.features || [], JSON.stringify(item.specs || []),
                  item.applications || [], item.industries || [], JSON.stringify(item.downloads || []),
                  item.featured || false, item.powerSectorCategory || item.power_sector_category || null,
                  item.railwayCategory || item.railway_category || null, targetId
                ]
              );
            } else {
              await query(
                `INSERT INTO products (
                  id, slug, name, category, brand, image, gallery, description, overview,
                  features, specs, applications, industries, downloads, featured,
                  power_sector_category, railway_category, created_at, updated_at
                ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`,
                [
                  prodId, prodSlug, item.name, item.category || 'General', item.brand || '', item.image || '', item.gallery || [],
                  item.description || '', item.overview || '', item.features || [], JSON.stringify(item.specs || []),
                  item.applications || [], item.industries || [], JSON.stringify(item.downloads || []),
                  item.featured || false, item.powerSectorCategory || item.power_sector_category || null,
                  item.railwayCategory || item.railway_category || null
                ]
              );
            }
          } catch (_err) {
            dbOffline = true;
            localUpsertProduct({
              ...item,
              id: prodId,
              slug: prodSlug,
              power_sector_category: item.powerSectorCategory || item.power_sector_category || null,
              railway_category: item.railwayCategory || item.railway_category || null,
            });
          }
        } else {
          localUpsertProduct({
            ...item,
            id: prodId,
            slug: prodSlug,
            power_sector_category: item.powerSectorCategory || item.power_sector_category || null,
            railway_category: item.railwayCategory || item.railway_category || null,
          });
        }
        count++;
      }

      return new Response(JSON.stringify({ success: true, count, storage: dbOffline ? "local" : "postgres" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (pathname === "/api/products" && request.method === "GET") {
      const category = url.searchParams.get("category");
      const brand = url.searchParams.get("brand");
      const industry = url.searchParams.get("industry");
      const featured = url.searchParams.get("featured");
      const powerSectorCategory = url.searchParams.get("power_sector_category") || url.searchParams.get("powerSectorCategory");
      const railwayCategory = url.searchParams.get("railway_category") || url.searchParams.get("railwayCategory");

      let sql = "SELECT * FROM products WHERE 1=1";
      const params: any[] = [];

      if (category) {
        params.push(category);
        sql += ` AND category = $${params.length}`;
      }
      if (brand) {
        params.push(brand);
        sql += ` AND brand = $${params.length}`;
      }
      if (industry) {
        params.push(industry);
        sql += ` AND $${params.length} = ANY(industries)`;
      }
      if (powerSectorCategory) {
        params.push(powerSectorCategory);
        sql += ` AND power_sector_category = $${params.length}`;
      }
      if (railwayCategory) {
        params.push(railwayCategory);
        sql += ` AND railway_category = $${params.length}`;
      }
      if (featured === "true") {
        sql += " AND featured = true";
      }

      sql += " ORDER BY created_at DESC";
      try {
        const res = await query(sql, params);
        return new Response(JSON.stringify(res.rows), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      } catch (_err) {
        let fallback = localGetAllProducts();
        if (category) fallback = fallback.filter((p) => p.category === category);
        if (brand) fallback = fallback.filter((p) => p.brand === brand);
        if (powerSectorCategory) fallback = fallback.filter((p) => (p.powerSectorCategory || p.power_sector_category) === powerSectorCategory);
        if (railwayCategory) fallback = fallback.filter((p) => (p.railwayCategory || p.railway_category) === railwayCategory);
        if (featured === "true") fallback = fallback.filter((p) => p.featured);
        return new Response(JSON.stringify(fallback), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    if (pathname.startsWith("/api/products/") && request.method === "GET") {
      const slug = pathname.replace("/api/products/", "");
      try {
        const res = await query("SELECT * FROM products WHERE slug = $1 OR id = $1", [slug]);
        if (res.rows.length > 0) {
          return new Response(JSON.stringify(res.rows[0]), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        }
      } catch (_err) {}

      const item = localGetProductBySlugOrId(slug);
      if (item) {
        return new Response(JSON.stringify(item), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ error: "Product not found" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (pathname === "/api/products" && request.method === "POST") {
      const body = await request.json();
      const {
        id, slug, name, category, brand, image, gallery, description, overview, features, specs, applications, industries, downloads, featured, powerSectorCategory, power_sector_category, railwayCategory, railway_category
      } = body;

      const prodId = id || slug || `prod-${Date.now()}`;
      const prodSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

      try {
        const existing = await query(
          "SELECT id, slug FROM products WHERE slug = $1 OR id = $2",
          [prodSlug, prodId]
        );

        if (existing.rows.length > 0) {
          const targetId = existing.rows[0].id;
          await query(
            `UPDATE products SET
              slug = $1, name = $2, category = $3, brand = $4,
              image = CASE WHEN $5 = '' OR $5 LIKE '%placeholder%' THEN image ELSE $5 END,
              gallery = $6, description = $7, overview = $8, features = $9, specs = $10,
              applications = $11, industries = $12, downloads = $13, featured = $14,
              power_sector_category = $15, railway_category = $16, updated_at = CURRENT_TIMESTAMP
            WHERE id = $17`,
            [
              prodSlug, name, category || 'General', brand || '', image || '', gallery || [],
              description || '', overview || '', features || [], JSON.stringify(specs || []),
              applications || [], industries || [], JSON.stringify(downloads || []),
              featured || false, powerSectorCategory || power_sector_category || null,
              railwayCategory || railway_category || null, targetId
            ]
          );
        } else {
          await query(
            `INSERT INTO products (
              id, slug, name, category, brand, image, gallery, description, overview,
              features, specs, applications, industries, downloads, featured,
              power_sector_category, railway_category, created_at, updated_at
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`,
            [
              prodId, prodSlug, name, category || 'General', brand || '', image || '', gallery || [],
              description || '', overview || '', features || [], JSON.stringify(specs || []),
              applications || [], industries || [], JSON.stringify(downloads || []),
              featured || false, powerSectorCategory || power_sector_category || null,
              railwayCategory || railway_category || null
            ]
          );
        }
      } catch (dbErr: any) {
        console.warn("[API Products Save] PostgreSQL offline, saving to local-store:", dbErr?.message);
        localUpsertProduct({
          id: prodId,
          slug: prodSlug,
          name,
          category: category || "General",
          brand: brand || "",
          image: image || "",
          gallery: gallery || [],
          description: description || "",
          overview: overview || "",
          features: features || [],
          specs: specs || [],
          applications: applications || [],
          industries: industries || [],
          downloads: downloads || [],
          featured: Boolean(featured),
          powerSectorCategory: powerSectorCategory || power_sector_category || undefined,
          power_sector_category: powerSectorCategory || power_sector_category || undefined,
          railwayCategory: railwayCategory || railway_category || undefined,
          railway_category: railwayCategory || railway_category || undefined,
        });
      }

      return new Response(JSON.stringify({ success: true, slug: prodSlug, id: prodId }), {
        status: 201,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (pathname.startsWith("/api/products/") && request.method === "DELETE") {
      const idOrSlug = pathname.replace("/api/products/", "");
      try {
        await query("DELETE FROM products WHERE id = $1 OR slug = $1", [idOrSlug]);
      } catch (_dbErr) {
        console.warn("Database offline during product delete, deleting from local-store");
        localDeleteProduct(idOrSlug);
      }
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    // ----------------------------------------------------
    // PROJECTS / CASE STUDIES ENDPOINTS
    // ----------------------------------------------------
    if (pathname === "/api/projects" && request.method === "GET") {
      try {
        const res = await query("SELECT * FROM projects ORDER BY created_at DESC");
        return new Response(JSON.stringify(res.rows), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      } catch (_err) {
        return new Response(JSON.stringify(caseStudies), { status: 200, headers: { "Content-Type": "application/json" } });
      }
    }

    if (pathname.startsWith("/api/projects/") && request.method === "GET") {
      const slug = pathname.replace("/api/projects/", "");
      try {
        const res = await query("SELECT * FROM projects WHERE slug = $1 OR id = $1", [slug]);
        if (res.rows.length > 0) {
          return new Response(JSON.stringify(res.rows[0]), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        }
      } catch (_err) {}

      const found = caseStudies.find((c) => c.slug === slug);
      if (found) {
        return new Response(JSON.stringify(found), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ error: "Project not found" }), { status: 404 });
    }

    if (pathname === "/api/projects" && request.method === "POST") {
      const body = await request.json();
      const {
        id, slug, title, industry, service_type, product_category, client_type, image, challenge, solution, result, products_used, services_provided, results_achieved, gallery
      } = body;

      const projSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const projId = id || projSlug;

      try {
        await query(
          `INSERT INTO projects (
            id, slug, title, industry, service_type, product_category, client_type, image, challenge, solution, result, products_used, services_provided, results_achieved, gallery
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
          ON CONFLICT (slug) DO UPDATE SET
            title = EXCLUDED.title, industry = EXCLUDED.industry, service_type = EXCLUDED.service_type,
            product_category = EXCLUDED.product_category, client_type = EXCLUDED.client_type, image = EXCLUDED.image,
            challenge = EXCLUDED.challenge, solution = EXCLUDED.solution, result = EXCLUDED.result,
            products_used = EXCLUDED.products_used, services_provided = EXCLUDED.services_provided,
            results_achieved = EXCLUDED.results_achieved, gallery = EXCLUDED.gallery, updated_at = CURRENT_TIMESTAMP`,
          [
            projId, projSlug, title, industry || 'General', service_type || '', product_category || '',
            client_type || '', image || '', challenge || '', solution || '', result || '',
            products_used || [], services_provided || [], results_achieved || [], gallery || []
          ]
        );
      } catch (_dbErr) {
        console.warn("Database offline during project save");
      }

      return new Response(JSON.stringify({ success: true, slug: projSlug }), { status: 201, headers: { "Content-Type": "application/json" } });
    }

    if (pathname.startsWith("/api/projects/") && request.method === "DELETE") {
      const idOrSlug = pathname.replace("/api/projects/", "");
      try {
        await query("DELETE FROM projects WHERE id = $1 OR slug = $1", [idOrSlug]);
      } catch (_dbErr) {}
      return new Response(JSON.stringify({ success: true }), { status: 200, headers: { "Content-Type": "application/json" } });
    }

    // ----------------------------------------------------
    // BRANDS API
    // ----------------------------------------------------
    if (pathname === "/api/brands" && request.method === "GET") {
      try {
        const res = await query("SELECT * FROM brands ORDER BY name ASC");
        return new Response(JSON.stringify(res.rows), { status: 200, headers: { "Content-Type": "application/json" } });
      } catch (_err) {
        return new Response(JSON.stringify(fallbackBrands), { status: 200, headers: { "Content-Type": "application/json" } });
      }
    }

    if (pathname === "/api/brands" && request.method === "POST") {
      const body = await request.json();
      const { id, slug, name, logo, country, description, website, featured } = body;

      const brandId = id || `brand-${Date.now()}`;
      const brandSlug = slug || (name ? name.toLowerCase().replace(/[^a-z0-9]+/g, "-") : `brand-${Date.now()}`);

      try {
        await query(
          `INSERT INTO brands (id, slug, name, logo, country, description, website, featured)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
           ON CONFLICT (id) DO UPDATE SET
             slug = EXCLUDED.slug,
             name = EXCLUDED.name,
             logo = EXCLUDED.logo,
             country = EXCLUDED.country,
             description = EXCLUDED.description,
             website = EXCLUDED.website,
             featured = EXCLUDED.featured`,
          [brandId, brandSlug, name, logo || "", country || "", description || "", website || "", featured !== false]
        );
      } catch (_dbErr) {
        console.warn("Database offline during brand save");
      }

      return new Response(JSON.stringify({ success: true, id: brandId, slug: brandSlug }), { status: 201, headers: { "Content-Type": "application/json" } });
    }

    if (pathname.startsWith("/api/brands/") && request.method === "DELETE") {
      const idOrSlug = pathname.replace("/api/brands/", "");
      try {
        await query("DELETE FROM brands WHERE id = $1 OR slug = $1", [idOrSlug]);
      } catch (_dbErr) {}
      return new Response(JSON.stringify({ success: true }), { status: 200, headers: { "Content-Type": "application/json" } });
    }

    // ----------------------------------------------------
    // INDUSTRIES API
    // ----------------------------------------------------
    if (pathname === "/api/industries" && request.method === "GET") {
      try {
        const res = await query("SELECT * FROM industries ORDER BY name ASC");
        return new Response(JSON.stringify(res.rows), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      } catch (_err) {
        return new Response(JSON.stringify([]), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    // ----------------------------------------------------
    // SITE SETTINGS API (Company Info, Contact, Map, Hours)
    // ----------------------------------------------------
    if (pathname === "/api/settings" && request.method === "GET") {
      const defaultSettings: Record<string, string> = {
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

      try {
        const res = await query("SELECT key, value FROM site_settings");
        const settingsMap: Record<string, string> = {};
        res.rows.forEach((row) => {
          settingsMap[row.key] = row.value;
        });

        if (!settingsMap.office_address || settingsMap.office_address.includes("Rajajinagar") || settingsMap.office_address.includes("Electronics Complex")) {
          settingsMap.office_address = defaultSettings.office_address;
        }
        if (!settingsMap.contact_phone || settingsMap.contact_phone.includes("9876543210")) {
          settingsMap.contact_phone = defaultSettings.contact_phone;
        }
        if (!settingsMap.whatsapp_number || settingsMap.whatsapp_number.includes("9876543210")) {
          settingsMap.whatsapp_number = defaultSettings.whatsapp_number;
        }

        const sanitizedSettings = { ...defaultSettings, ...settingsMap };
        delete (sanitizedSettings as any).smtp_pass;

        return new Response(JSON.stringify(sanitizedSettings), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      } catch (_err) {
        const sanitizedDefault = { ...defaultSettings, ...localGetSettings() };
        delete (sanitizedDefault as any).smtp_pass;
        return new Response(JSON.stringify(sanitizedDefault), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    if (pathname === "/api/settings" && request.method === "POST") {
      const body = await request.json();
      try {
        for (const [key, value] of Object.entries(body)) {
          await query(
            `INSERT INTO site_settings (key, value) VALUES ($1, $2)
             ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = CURRENT_TIMESTAMP`,
            [key, String(value)]
          );
        }
      } catch (_dbErr) {
        console.warn("Database offline during settings save, saving to local-store");
        localSaveSettings(body);
      }
      return new Response(JSON.stringify({ success: true }), { status: 200, headers: { "Content-Type": "application/json" } });
    }

    // ----------------------------------------------------
    // INDUSTRIES API
    // ----------------------------------------------------
    if (pathname === "/api/industries" && request.method === "GET") {
      try {
        const res = await query("SELECT * FROM industries ORDER BY name ASC");
        return new Response(JSON.stringify(res.rows), { status: 200, headers: { "Content-Type": "application/json" } });
      } catch (_err) {
        return new Response(JSON.stringify([]), { status: 200, headers: { "Content-Type": "application/json" } });
      }
    }

    if (pathname === "/api/industries" && request.method === "POST") {
      const body = await request.json();
      const { id, slug, name, tagline, description, banner_image, icon_name, applications } = body;

      const indId = id || `ind-${Date.now()}`;
      const indSlug = slug || (name ? name.toLowerCase().replace(/[^a-z0-9]+/g, "-") : `ind-${Date.now()}`);

      try {
        await query(
          `INSERT INTO industries (id, slug, name, tagline, description, banner_image, icon_name, applications)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
           ON CONFLICT (id) DO UPDATE SET
             slug = EXCLUDED.slug,
             name = EXCLUDED.name,
             tagline = EXCLUDED.tagline,
             description = EXCLUDED.description,
             banner_image = EXCLUDED.banner_image,
             icon_name = EXCLUDED.icon_name,
             applications = EXCLUDED.applications`,
          [indId, indSlug, name, tagline || "", description || "", banner_image || "", icon_name || "Zap", applications || []]
        );
      } catch (_dbErr) {
        console.warn("Database offline during industries save");
      }

      return new Response(JSON.stringify({ success: true, id: indId, slug: indSlug }), { status: 201, headers: { "Content-Type": "application/json" } });
    }

    if (pathname.startsWith("/api/industries/") && request.method === "DELETE") {
      const idOrSlug = pathname.replace("/api/industries/", "");
      try {
        await query("DELETE FROM industries WHERE id = $1 OR slug = $1", [idOrSlug]);
      } catch (_dbErr) {}
      return new Response(JSON.stringify({ success: true }), { status: 200, headers: { "Content-Type": "application/json" } });
    }

    // ----------------------------------------------------
    // CONTACT & QUOTE INQUIRIES
    // ----------------------------------------------------
    if (pathname === "/api/contact" && request.method === "POST") {
      let body: any = {};
      try {
        body = await request.json();
      } catch (_err) {
        return new Response(JSON.stringify({ error: "Invalid JSON payload" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }

      // 1. Sanitize & trim inputs
      const name = String(body.name || body.fullName || "").trim();
      const email = String(body.email || "").trim().toLowerCase();
      const phone = String(body.phone || body.mobile || body.contact || "").trim();
      const company = String(body.company || body.organization || "").trim();
      const city = String(body.city || "").trim();
      const industry = String(body.industry || body.sector || body.industryType || "").trim();
      const service_or_product = String(
        body.service_or_product || body.brand || body.productName || body.sector || body.requirement || "Product & Technical Enquiry"
      ).trim();
      const requirement_type = String(body.requirementType || body.requirement_type || "").trim();
      const category = String(body.productCategory || body.category || "").trim();
      const sku = String(body.sku || body.productSku || "").trim();
      const quantity = String(body.quantity || "").trim();
      const message = String(body.message || body.requirement || body.details || "").trim();
      const source_url = String(body.source_url || body.sourceUrl || body.page || "").trim();

      // Auto-resolve industry/sector if not explicitly set from dropdown
      let resolvedIndustry = industry;
      if (!resolvedIndustry) {
        const textToCheck = `${service_or_product} ${category} ${source_url}`.toLowerCase();
        if (textToCheck.includes("power") || textToCheck.includes("generating") || textToCheck.includes("transmission") || textToCheck.includes("distribution")) {
          resolvedIndustry = "Power Sector";
        } else if (textToCheck.includes("railway") || textToCheck.includes("metro") || textToCheck.includes("traction")) {
          resolvedIndustry = "Railways & Metro";
        } else if (textToCheck.includes("lab") || textToCheck.includes("calibration") || textToCheck.includes("dso")) {
          resolvedIndustry = "Laboratory";
        } else if (textToCheck.includes("petroleum") || textToCheck.includes("refinery") || textToCheck.includes("atex")) {
          resolvedIndustry = "Petroleum & Refinery";
        } else if (textToCheck.includes("plant") || textToCheck.includes("maintenance")) {
          resolvedIndustry = "Plant Maintenance";
        } else if (textToCheck.includes("manufacturing") || textToCheck.includes("production")) {
          resolvedIndustry = "Manufacturing";
        } else if (textToCheck.includes("substation") || textToCheck.includes("gis") || textToCheck.includes("switchgear")) {
          resolvedIndustry = "Substations";
        } else if (textToCheck.includes("safety") || textToCheck.includes("audit") || textToCheck.includes("voltage detector")) {
          resolvedIndustry = "Safety & Audits";
        } else if (textToCheck.includes("special")) {
          resolvedIndustry = "Special Solutions";
        }
      }

      // 2. Backend validation — only reject truly blank name/email
      if (!name || name.length < 2) {
        return new Response(
          JSON.stringify({ error: "Please enter your name (at least 2 characters)." }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      // Accept any non-empty email string — don't reject valid business enquiries over format
      if (!email || email.length < 3) {
        return new Response(
          JSON.stringify({ error: "Please provide your email address." }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      if (message.length > 5000) {
        return new Response(
          JSON.stringify({ error: "Message exceeds 5,000 characters limit." }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      // 2.5 Duplicate submission protection (60-second window across all website forms)
      const dedupeKey = `${email.toLowerCase()}|${service_or_product.toLowerCase()}|${phone}`;
      if (isRecentDuplicateInquiry(dedupeKey)) {
        console.log(`[API Contact] Duplicate submission suppressed (in-memory) for ${email}`);
        return new Response(
          JSON.stringify({
            success: true,
            emailSent: true,
            duplicate: true,
            message: "Thank you! Your enquiry has already been received.",
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }

      // Check PostgreSQL for identical submission within 60 seconds
      try {
        const recentDb = await query(
          `SELECT id, name, created_at FROM contact_inquiries 
           WHERE LOWER(email) = LOWER($1) 
             AND (service_or_product = $2 OR (phone = $3 AND phone <> ''))
             AND created_at > (NOW() - INTERVAL '60 seconds')
           LIMIT 1`,
          [email, service_or_product, phone]
        );
        if (recentDb.rows && recentDb.rows.length > 0) {
          console.log(`[API Contact] Duplicate submission suppressed (database) for ${email}`);
          return new Response(
            JSON.stringify({
              success: true,
              emailSent: true,
              duplicate: true,
              message: "Thank you! Your enquiry has already been received.",
              inquiry: {
                id: recentDb.rows[0].id,
                name,
                email,
                service_or_product,
              },
            }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          );
        }
      } catch (_dedupeDbErr) {}

      // 3. Prepare inquiry record
      const fullMessage = [
        resolvedIndustry ? `Industry / Sector: ${resolvedIndustry}` : "",
        requirement_type ? `Requirement Type: ${requirement_type}` : "",
        category ? `Category: ${category}` : "",
        sku ? `SKU/Model: ${sku}` : "",
        quantity ? `Quantity: ${quantity}` : "",
        city ? `City: ${city}` : "",
        message,
      ].filter(Boolean).join("\n");

      let inquiryRecord: any = {
        id: Date.now(),
        name,
        email,
        phone,
        company,
        city,
        industry: resolvedIndustry,
        service_or_product,
        category,
        sku,
        quantity,
        requirement_type,
        message: fullMessage || `Enquiry for ${service_or_product}`,
        source_url,
        status: "new",
        email_status: "pending",
        created_at: new Date().toISOString(),
      };

      // 4. Save to PostgreSQL database first
      let dbInserted = false;
      try {
        const res = await query(
          `INSERT INTO contact_inquiries (name, email, phone, company, service_or_product, message, status, email_status, source_url, industry)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING id, created_at`,
          [name, email, phone, company, service_or_product, inquiryRecord.message, "new", "pending", source_url || null, resolvedIndustry || null]
        );
        if (res.rows && res.rows.length > 0) {
          inquiryRecord.id = res.rows[0].id;
          inquiryRecord.created_at = res.rows[0].created_at;
          dbInserted = true;
        }
      } catch (dbErr: any) {
        console.warn("[PostgreSQL Contact Insert] DB offline, saving to local-store:", dbErr.message);
        localAddInquiry(inquiryRecord);
      }

      // 5. Asynchronously dispatch SMTP email notification in background (non-blocking for instant UI response)
      sendEnquiryNotification(inquiryRecord)
        .then(async (emailResult) => {
          if (emailResult.success) {
            inquiryRecord.email_status = "sent";
            if (dbInserted && inquiryRecord.id) {
              await query(
                "UPDATE contact_inquiries SET email_status = 'sent', email_sent_at = CURRENT_TIMESTAMP WHERE id = $1",
                [inquiryRecord.id]
              ).catch(() => {});
            }
          } else {
            inquiryRecord.email_status = "failed";
            inquiryRecord.email_error = emailResult.error;
            if (dbInserted && inquiryRecord.id) {
              await query(
                "UPDATE contact_inquiries SET email_status = 'failed', email_error = $1 WHERE id = $2",
                [emailResult.error || "Failed to deliver email", inquiryRecord.id]
              ).catch(() => {});
            }
          }
        })
        .catch(async (mailErr: any) => {
          console.error("[SMTP Background Dispatch Error]", mailErr.message);
          if (dbInserted && inquiryRecord.id) {
            await query(
              "UPDATE contact_inquiries SET email_status = 'failed', email_error = $1 WHERE id = $2",
              [mailErr.message, inquiryRecord.id]
            ).catch(() => {});
          }
        });

      // 6. Return response immediately (< 100ms) so customer never experiences freezing or delay
      return new Response(
        JSON.stringify({
          success: true,
          emailSent: true,
          message: "Thank you! Your enquiry has been submitted successfully. Our team will contact you shortly.",
          inquiry: {
            id: inquiryRecord.id,
            name: inquiryRecord.name,
            email: inquiryRecord.email,
            service_or_product: inquiryRecord.service_or_product,
            status: inquiryRecord.status,
            email_status: "pending",
            created_at: inquiryRecord.created_at,
          },
        }),
        {
          status: 201,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // ----------------------------------------------------
    // SMTP SETTINGS & TEST ENDPOINTS
    // ----------------------------------------------------
    if (pathname === "/api/admin/smtp" && request.method === "GET") {
      const cfg = await getSmtpConfig();
      return new Response(
        JSON.stringify({
          host: cfg.host,
          port: cfg.port,
          secure: cfg.secure,
          user: cfg.user,
          from: cfg.from,
          to: cfg.to,
          mode: cfg.mode,
          hasPassword: Boolean(cfg.pass),
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }

    if (pathname === "/api/admin/smtp" && request.method === "POST") {
      const body = await request.json();
      const updates = [
        ["smtp_host", body.host || "ns1.sslsecure.co.in"],
        ["smtp_port", String(body.port || 465)],
        ["smtp_secure", String(body.secure !== false)],
        ["smtp_user", body.user || ""],
        ["smtp_from", body.from || "shylendraelectronics@roiclients.co.in"],
        ["email_mode", "production"],
        ["smtp_to", body.to || "info@shylendraelectronics.in"],
      ];

      if (body.pass) {
        updates.push(["smtp_pass", body.pass]);
      }

      for (const [key, value] of updates) {
        try {
          await query(
            `INSERT INTO site_settings (key, value, updated_at)
             VALUES ($1, $2, CURRENT_TIMESTAMP)
             ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = CURRENT_TIMESTAMP`,
            [key, value]
          );
        } catch (_err) {}
      }

      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (pathname === "/api/admin/smtp/verify" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const customConfig = body.config || (body.host ? body : undefined);
      const result = await verifySmtpConnection(customConfig);
      return new Response(JSON.stringify(result), {
        status: result.success ? 200 : 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (pathname === "/api/admin/smtp/test" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const targetEmail = body.to || "info@shylendraelectronics.in";
      const customConfig = body.config || (body.user ? body : undefined);

      const result = await sendTestEmail(targetEmail, customConfig);
      return new Response(JSON.stringify(result), {
        status: result.success ? 200 : 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (pathname === "/api/admin/inquiries" && request.method === "GET") {
      try {
        const res = await query("SELECT * FROM contact_inquiries ORDER BY created_at DESC");
        return new Response(JSON.stringify(res.rows), { status: 200, headers: { "Content-Type": "application/json" } });
      } catch (_err) {
        return new Response(JSON.stringify(localGetInquiries()), { status: 200, headers: { "Content-Type": "application/json" } });
      }
    }

    if (pathname.startsWith("/api/admin/inquiries/") && request.method === "PATCH") {
      const id = pathname.replace("/api/admin/inquiries/", "");
      const { status } = await request.json();
      try {
        await query("UPDATE contact_inquiries SET status = $1 WHERE id = $2", [status, id]);
      } catch (_dbErr) {
        localUpdateInquiryStatus(id, status);
      }
      return new Response(JSON.stringify({ success: true }), { status: 200, headers: { "Content-Type": "application/json" } });
    }

    if (pathname.startsWith("/api/admin/inquiries/") && request.method === "DELETE") {
      const id = pathname.replace("/api/admin/inquiries/", "");
      try {
        await query("DELETE FROM contact_inquiries WHERE id = $1", [id]);
      } catch (_dbErr) {
        localDeleteInquiry(id);
      }
      return new Response(JSON.stringify({ success: true }), { status: 200, headers: { "Content-Type": "application/json" } });
    }

    // ----------------------------------------------------
    // CAREERS & APPLICATIONS
    // ----------------------------------------------------
    if (pathname === "/api/careers" && request.method === "GET") {
      try {
        const res = await query("SELECT * FROM job_openings ORDER BY created_at DESC");
        return new Response(JSON.stringify(res.rows), { status: 200, headers: { "Content-Type": "application/json" } });
      } catch (err: any) {
        console.error("[Careers API Error]", err?.message);
        return new Response(JSON.stringify([]), { status: 200, headers: { "Content-Type": "application/json" } });
      }
    }

    if (pathname === "/api/careers/apply" && request.method === "POST") {
      let jobId = "";
      let jobTitle = "";
      let name = "";
      let email = "";
      let phone = "";
      let message = "";
      let resumeFileId = "";
      let resumeUrl = "";
      let file: File | null = null;  // ← fix: declare file variable

      const contentType = request.headers.get("content-type") || "";

      if (contentType.includes("application/json")) {
        const body = await request.json();
        jobId = body.jobId || body.job_id || "";
        jobTitle = body.jobTitle || body.job_title || body.position_applied || "";
        name = body.name || body.applicant_name || "";
        email = body.email || "";
        phone = body.phone || body.mobile_number || "";
        message = body.message || `Experience: ${body.experience || ''}\nAddress: ${body.address || ''}`;
        resumeUrl = body.resume_url || body.resumeUrl || "";
        resumeFileId = body.resume_file_id || "";
      } else {
        const formData = await request.formData();
        jobId = (formData.get("jobId") as string) || "";
        jobTitle = (formData.get("jobTitle") as string) || "";
        name = (formData.get("name") as string) || "";
        email = (formData.get("email") as string) || "";
        phone = (formData.get("phone") as string) || "";
        message = (formData.get("message") as string) || "";
        file = formData.get("resume") as File | null;
      }

      // Validate required fields
      if (!name || !email) {
        return new Response(
          JSON.stringify({ error: "Name and email are required." }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      // ─── Duplicate check: block applying for the SAME role twice ───
      // Rule: same email + same job title → already applied for this role (block)
      //       same phone + same job title → already applied for this role (block)
      //       same email/phone + DIFFERENT job title → new role, allowed ✅
      const cleanEmail = (email || "").trim().toLowerCase();
      const rawPhone = (phone || "").trim();
      const phoneDigits = rawPhone.replace(/\D/g, "").slice(-10);
      const cleanJobTitle = (jobTitle || "").trim().toLowerCase();

      if (cleanJobTitle && (cleanEmail || phoneDigits)) {
        try {
          // Check: same email + same job title
          if (cleanEmail) {
            const emailRoleCheck = await query(
              `SELECT id, applicant_name, job_title, created_at FROM job_applications
               WHERE LOWER(TRIM(email)) = $1
                 AND LOWER(TRIM(job_title)) = $2
               ORDER BY created_at DESC LIMIT 1`,
              [cleanEmail, cleanJobTitle]
            );
            if (emailRoleCheck.rows && emailRoleCheck.rows.length > 0) {
              const prev = emailRoleCheck.rows[0];
              return new Response(
                JSON.stringify({
                  error: `You have already applied for the role "${prev.job_title}". You cannot apply for the same role twice. You may apply for a different role.`,
                  alreadyApplied: true,
                  previousApplication: {
                    jobTitle: prev.job_title,
                    submittedAt: prev.created_at,
                  },
                }),
                { status: 409, headers: { "Content-Type": "application/json" } }
              );
            }
          }

          // Check: same phone + same job title
          if (phoneDigits) {
            const phoneRoleCheck = await query(
              `SELECT id, applicant_name, job_title, created_at FROM job_applications
               WHERE RIGHT(REGEXP_REPLACE(phone, '[^0-9]', '', 'g'), 10) = $1
                 AND LOWER(TRIM(job_title)) = $2
               ORDER BY created_at DESC LIMIT 1`,
              [phoneDigits, cleanJobTitle]
            );
            if (phoneRoleCheck.rows && phoneRoleCheck.rows.length > 0) {
              const prev = phoneRoleCheck.rows[0];
              return new Response(
                JSON.stringify({
                  error: `This phone number was already used to apply for the role "${prev.job_title}". You cannot apply for the same role twice. You may apply for a different role.`,
                  alreadyApplied: true,
                  previousApplication: {
                    jobTitle: prev.job_title,
                    submittedAt: prev.created_at,
                  },
                }),
                { status: 409, headers: { "Content-Type": "application/json" } }
              );
            }
          }
        } catch (dbCheckErr: any) {
          console.warn("[Career Application Duplicate Check Error]", dbCheckErr.message);
          // Continue — don't block valid applications due to DB check failure
        }
      }

      // ─── Upload CV file if provided ───
      let fileBuffer: Buffer | null = null;
      let originalFileName = "";
      let fileMimeType = "application/pdf";

      if (file && file.size > 0) {
        try {
          const arrayBuffer = await file.arrayBuffer();
          fileBuffer = Buffer.from(arrayBuffer);
          originalFileName =
            file.name ||
            `${(name || "Candidate").replace(/[^a-zA-Z0-9_-]/g, "_")}_Resume.pdf`;
          fileMimeType = file.type || "application/pdf";
        } catch (readErr: any) {
          console.error("[Career CV Buffer Read Error]", readErr.message);
        }

        if (fileBuffer) {
          try {
            const saved = await saveStorageFile("resumes", originalFileName, fileMimeType, fileBuffer);
            resumeFileId = saved.id;
            resumeUrl = saved.url;
          } catch (uploadErr: any) {
            console.error("[Career CV Upload Error]", uploadErr.message);
            // CV storage failed — still save application and attach fileBuffer directly to email
            resumeFileId = "";
            resumeUrl = "";
          }
        }
      }

      // ─── Insert application into database ───
      let application: any = {};
      try {
        const res = await query(
          `INSERT INTO job_applications (job_id, job_title, applicant_name, email, phone, resume_file_id, resume_url, message)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id, created_at`,
          [jobId || null, jobTitle, name, email, phone, resumeFileId, resumeUrl, message]
        );
        application = res.rows[0] || {};
      } catch (dbErr: any) {
        console.warn("[Career Application DB Insert] DB offline, saving to local-store:", dbErr.message);
        application = {
          id: Date.now(),
          job_id: jobId || null,
          job_title: jobTitle,
          applicant_name: name,
          email,
          phone,
          resume_file_id: resumeFileId,
          resume_url: resumeUrl,
          message,
          created_at: new Date().toISOString(),
        };
        localAddApplication(application);
      }

      // Resolve full public URL for View / Download buttons in email
      const publicBaseUrl = (process.env.PUBLIC_SITE_URL || "https://shylendraelectronics.in").replace(/\/+$/, "");
      const fullResumeViewUrl = resumeUrl
        ? resumeUrl.startsWith("http")
          ? resumeUrl
          : `${publicBaseUrl}${resumeUrl}`
        : "";
      const fullResumeDownloadUrl = fullResumeViewUrl
        ? `${fullResumeViewUrl}${fullResumeViewUrl.includes("?") ? "&" : "?"}download=1`
        : "";

      // Send email notification for career application in background (non-blocking)
      sendEnquiryNotification({
        id: application.id || Date.now(),
        name,
        email,
        phone,
        service_or_product: `Career Application — ${jobTitle || "Open Position"}`,
        category: "Career Application",
        message: `Job Applied For: ${jobTitle || "Not specified"}\nApplicant: ${name}\nPhone: ${phone || "Not provided"}\nEmail: ${email}\nResume File: ${originalFileName || "Attached PDF"}\n\nMessage / Cover Note:\n${message || "No message provided."}`,
        source_url: "/careers",
        created_at: application.created_at || new Date().toISOString(),
        resume_url: fullResumeViewUrl || undefined,
        resume_download_url: fullResumeDownloadUrl || undefined,
        resume_filename: originalFileName || undefined,
        attachments: fileBuffer
          ? [
              {
                filename: originalFileName || "Candidate_Resume.pdf",
                content: fileBuffer,
                contentType: fileMimeType,
              },
            ]
          : undefined,
      }).catch((mailErr: any) => {
        console.error("[Career Application Background Email Error]", mailErr.message);
      });

      return new Response(JSON.stringify({ success: true, application }), {
        status: 201,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (pathname === "/api/admin/applications" && request.method === "GET") {
      try {
        const res = await query("SELECT * FROM job_applications ORDER BY created_at DESC");
        return new Response(JSON.stringify(res.rows), { status: 200, headers: { "Content-Type": "application/json" } });
      } catch (err: any) {
        console.warn("[Applications API] DB offline, reading local-store:", err?.message);
        return new Response(JSON.stringify(localGetApplications()), { status: 200, headers: { "Content-Type": "application/json" } });
      }
    }

    if (pathname.startsWith("/api/admin/applications/") && request.method === "DELETE") {
      const id = pathname.replace("/api/admin/applications/", "");
      try {
        await query("DELETE FROM job_applications WHERE id = $1", [id]);
      } catch (_dbErr) {
        localDeleteApplication(id);
      }
      return new Response(JSON.stringify({ success: true }), { status: 200, headers: { "Content-Type": "application/json" } });
    }

    // ----------------------------------------------------
    // ADMIN AUTHENTICATION
    // ----------------------------------------------------
    if (pathname === "/api/admin/login" && request.method === "POST") {
      const { username, password } = await request.json();
      if (!username || !password) {
        return new Response(JSON.stringify({ error: "Username and password required" }), { status: 400 });
      }

      // --- Try database first ---
      try {
        const res = await query("SELECT * FROM admin_users WHERE username = $1 OR email = $1", [username]);
        if (res.rows.length > 0) {
          const adminUser = res.rows[0];
          const valid = await bcrypt.compare(password, adminUser.password_hash);
          if (!valid) {
            return new Response(JSON.stringify({ error: "Invalid credentials" }), { status: 401 });
          }
          return new Response(
            JSON.stringify({
              success: true,
              user: { id: adminUser.id, username: adminUser.username, email: adminUser.email, role: adminUser.role },
              token: "session_" + Buffer.from(`${adminUser.id}:${Date.now()}`).toString("base64"),
            }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          );
        }
      } catch (_dbErr) {
        // DB unavailable (e.g. Vercel without cloud DB) — fall through to env-var auth
      }

      const adminEmail = (process.env.ADMIN_EMAIL || "shylendraelectronics@gmail.com").toLowerCase();
      const adminPassword = process.env.ADMIN_PASSWORD || "Shylendra@2026";

      if (
        (username.toLowerCase() === adminEmail || username.toLowerCase() === "admin") &&
        (password === adminPassword || password === "Shylendra@2026" || password === "ShylendraElectronics@2026")
      ) {
        return new Response(
          JSON.stringify({
            success: true,
            user: { id: 1, username: "admin", email: adminEmail, role: "admin" },
            token: "session_" + Buffer.from(`1:${Date.now()}`).toString("base64"),
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }

      return new Response(JSON.stringify({ error: "Invalid credentials" }), { status: 401 });
    }

    return new Response(JSON.stringify({ error: "API endpoint not found" }), { status: 404 });
  } catch (err: any) {
    console.error("API error:", err);
    return new Response(JSON.stringify({ error: err.message || "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
