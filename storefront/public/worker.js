/**
 * JoyCraft Pet Store — Cloudflare Workers Edge API (Medusa v2 Schema Compatible)
 * Serves static storefront + Admin Dashboard (/admin.html) + full KV-backed CRUD API.
 */

const DEFAULT_CATEGORIES = [
  { id: "all", labelEn: "All Pets", labelAr: "الكل", icon: "grid" },
  { id: "dogs", labelEn: "Dogs", labelAr: "الكلاب", icon: "bone" },
  { id: "cats", labelEn: "Cats", labelAr: "القطط", icon: "cat" },
  { id: "birds", labelEn: "Birds", labelAr: "الطيور", icon: "feather" },
  { id: "small-pets", labelEn: "Small Pets", labelAr: "حيوانات صغيرة", icon: "leaf" },
  { id: "care-grooming", labelEn: "Care & Groom", labelAr: "العناية", icon: "spark" },
];

const DEFAULT_SETTINGS = {
  storeName: "JoyCraft Pet Store",
  announcementEn: "Free US Shipping on orders over $50 | JoyCraft Official Pet Store",
  announcementAr: "شحن مجاني للطلبات فوق 50 دولار | متجر جوي كرافت الرسمي للحيوانات الأليفة",
  freeShippingThreshold: 50,
  supportEmail: "support@joycraft.shop",
  locationText: "Austin, Texas",
};

const DEFAULT_PRODUCTS = [
  {
    id: "prod_jc_puzzle",
    handle: "golden-joy-puzzle-toy",
    title: "Golden Joy Interactive Puzzle Toy",
    description:
      "Food-safe BPA-free sliding puzzle with non-slip base engineered to sharpen problem-solving and slow down fast eaters.",
    thumbnail: "./products/puzzle-toy.jpg",
    metadata: {
      category: "dogs",
      tagEn: "Best Seller",
      tagAr: "الأكثر مبيعاً",
      titleAr: "لعبة الذكاء التفاعلية للكلاب جولدن جوي",
      descAr: "لعبة ذكاء آمنة خالية من BPA بقاعدة مانعة للانزلاق لتنشيط ذهن الكلب وتبطيء تناول الطعام.",
      compareAt: 32.0,
      rating: 4.9,
      reviews: 184,
    },
    variants: [
      { id: "var_puz_l1", sku: "JC-DOG-PUZ-L1", title: "Level 1 - Starter", titleAr: "المستوى 1 - مبتدئ", prices: [{ amount: 2499, currency_code: "usd" }] },
      { id: "var_puz_l2", sku: "JC-DOG-PUZ-L2", title: "Level 2 - Genius", titleAr: "المستوى 2 - متقدم", prices: [{ amount: 2999, currency_code: "usd" }] },
    ],
  },
  {
    id: "prod_jc_lounger",
    handle: "cloudpurr-orthopedic-cat-lounger",
    title: "CloudPurr Orthopedic Cat Lounger",
    description:
      "Ultra-plush cloud-shaped bed with memory-foam bolsters, navy piping, and a machine-washable calming cover.",
    thumbnail: "./products/cat-lounger.jpg",
    metadata: {
      category: "cats",
      tagEn: "Top Rated",
      tagAr: "الأعلى تقييماً",
      titleAr: "سرير كلاود بير الطبي للقطط",
      descAr: "سرير سحابي فائق النعومة بحواف ميموري فوم داعمة وغطاء قابل للغسيل في الغسالة لنوم هادئ ومريح.",
      compareAt: 62.0,
      rating: 4.9,
      reviews: 241,
    },
    variants: [
      { id: "var_bed_std", sku: "JC-CAT-BED-STD", title: "Standard (20 in)", titleAr: "قياسي (20 بوصة)", prices: [{ amount: 4999, currency_code: "usd" }] },
      { id: "var_bed_lrg", sku: "JC-CAT-BED-LRG", title: "Large (26 in)", titleAr: "كبير (26 بوصة)", prices: [{ amount: 6499, currency_code: "usd" }] },
    ],
  },
  {
    id: "prod_jc_bird",
    handle: "rainbow-macaw-foraging-kit",
    title: "Rainbow Macaw Foraging & Perch Kit",
    description:
      "Natural hardwood perch paired with vegetable-dyed chew blocks and woven seagrass foraging cups for curious birds.",
    thumbnail: "./products/bird-foraging-kit.jpg",
    metadata: {
      category: "birds",
      tagEn: "New Arrival",
      tagAr: "وصل حديثاً",
      titleAr: "مجموعة ألعاب ومجثم الببغاء التفاعلية",
      descAr: "مجثم خشبي طبيعي مع مكعبات مضغ ملونة بأصباغ نباتية وأكواب استكشاف منسوجة للطيور الفضولية.",
      compareAt: null,
      rating: 4.8,
      reviews: 96,
    },
    variants: [
      { id: "var_brd_med", sku: "JC-BRD-KIT-MED", title: "Medium Birds", titleAr: "طيور متوسطة", prices: [{ amount: 2999, currency_code: "usd" }] },
      { id: "var_brd_lrg", sku: "JC-BRD-KIT-LRG", title: "Large Parrots", titleAr: "ببغاوات كبيرة", prices: [{ amount: 3999, currency_code: "usd" }] },
    ],
  },
  {
    id: "prod_jc_bunny",
    handle: "hoppyhaven-hay-chew-bundle",
    title: "HoppyHaven Hay & Chew Bundle",
    description:
      "Sun-cured organic timothy hay with a woven grass hideout tunnel and apple-wood dental chews for rabbits and guinea pigs.",
    thumbnail: "./brand/joycraft-hero.jpg",
    metadata: {
      category: "small-pets",
      tagEn: "Organic",
      tagAr: "عضوي",
      titleAr: "باقة التبن الطبيعي وألعاب المضغ للأرانب",
      descAr: "تبن تيموثي عضوي مجفف طبيعياً مع نفق اختباء منسوج وأعواد تفاح صحية لأسنان الأرانب.",
      compareAt: 25.0,
      rating: 4.8,
      reviews: 73,
    },
    variants: [
      { id: "var_smp_str", sku: "JC-SMP-HAY-STR", title: "Starter Box", titleAr: "صندوق البداية", prices: [{ amount: 1999, currency_code: "usd" }] },
      { id: "var_smp_mga", sku: "JC-SMP-HAY-MGA", title: "Mega Box", titleAr: "صندوق كبير", prices: [{ amount: 3499, currency_code: "usd" }] },
    ],
  },
  {
    id: "prod_jc_plush",
    handle: "splashduck-octoplush-buddy-duo",
    title: "SplashDuck & OctoPlush Buddy Duo",
    description:
      "Our signature JoyCraft mascot plush duo with double-stitched reinforced seams and gentle dual squeakers for joyful play.",
    thumbnail: "./brand/joycraft-logo.jpg",
    metadata: {
      category: "dogs",
      tagEn: "Mascot Edition",
      tagAr: "إصدار جوي كرافت",
      titleAr: "ثنائي دمى البطة والأخطبوط من جوي كرافت",
      descAr: "دمى شخصيات جوي كرافت الرسمية بخياطة مزدوجة متينة وصفارات لطيفة لأوقات لعب آمنة ومرحة.",
      compareAt: 28.0,
      rating: 5.0,
      reviews: 312,
    },
    variants: [
      { id: "var_pls_duo", sku: "JC-PLS-DUO-01", title: "Duo Pack (Duck + Octopus)", titleAr: "ثنائي (بطة + أخطبوط)", prices: [{ amount: 2299, currency_code: "usd" }] },
      { id: "var_pls_dck", sku: "JC-PLS-DCK-01", title: "Single Duckling", titleAr: "بطة واحدة", prices: [{ amount: 1399, currency_code: "usd" }] },
    ],
  },
  {
    id: "prod_jc_care",
    handle: "velvetpaws-organic-grooming-set",
    title: "VelvetPaws Organic Grooming Set",
    description:
      "Complete botanical care trio: bamboo bristle brush, soothing chamomile coat mist, and beeswax paw-shield balm.",
    thumbnail: "./brand/joycraft-cover.jpg",
    metadata: {
      category: "care-grooming",
      tagEn: "Vet Approved",
      tagAr: "معتمد بيطرياً",
      titleAr: "مجموعة العناية العضوية بالمخالب والفراء",
      descAr: "ثلاثي العناية النباتي: فرشاة خيزران ناعمة، رذاذ بابونج مهدئ للفراء، وبلسم شمع العسل لحماية المخالب.",
      compareAt: 42.0,
      rating: 4.9,
      reviews: 129,
    },
    variants: [
      { id: "var_car_uns", sku: "JC-CAR-GRM-UNS", title: "Unscented Sensitive", titleAr: "بدون عطر للبشرة الحساسة", prices: [{ amount: 3499, currency_code: "usd" }] },
      { id: "var_car_chm", sku: "JC-CAR-GRM-CHM", title: "Chamomile Fresh", titleAr: "برائحة البابونج المنعشة", prices: [{ amount: 3699, currency_code: "usd" }] },
    ],
  },
];

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, x-publishable-api-key, x-joycraft-pin",
};

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
    },
  });
}

async function getStoredOrDefault(env, key, fallback) {
  if (!env.JOYCRAFT_DB) return fallback;
  const val = await env.JOYCRAFT_DB.get(key, "json");
  if (val === null || val === undefined) return fallback;
  if (Array.isArray(fallback) && (!Array.isArray(val) || val.length === 0)) return fallback;
  return val;
}

function getExpectedPin(env) {
  return env.ADMIN_PIN || "JC-2026";
}

function isAuthorized(request, env) {
  const pin = request.headers.get("x-joycraft-pin") || "";
  return pin === getExpectedPin(env);
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    // Health check
    if (path === "/health") {
      return jsonResponse({
        status: "ok",
        service: "joycraft-store-edge",
        schema: "medusa-v2-compatible",
        admin_panel: "/admin.html",
        kv_bound: Boolean(env.JOYCRAFT_DB),
        timestamp: new Date().toISOString(),
      });
    }

    // Serve uploaded product images stored in KV
    if (path.startsWith("/media/") && request.method === "GET") {
      const id = path.slice("/media/".length);
      if (!env.JOYCRAFT_DB || !id) {
        return new Response("Not found", { status: 404 });
      }
      const record = await env.JOYCRAFT_DB.get(`img:${id}`, "json");
      if (!record || !record.data) {
        return new Response("Image not found", { status: 404 });
      }
      const bytes = base64ToBytes(record.data);
      return new Response(bytes, {
        status: 200,
        headers: {
          "Content-Type": record.mime || "image/jpeg",
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    }

    // Public Storefront Bootstrap (Products + Categories + Settings)
    if (path === "/store/bootstrap" && request.method === "GET") {
      const [products, categories, settings] = await Promise.all([
        getStoredOrDefault(env, "catalog:products", DEFAULT_PRODUCTS),
        getStoredOrDefault(env, "catalog:categories", DEFAULT_CATEGORIES),
        getStoredOrDefault(env, "store:settings", DEFAULT_SETTINGS),
      ]);
      return jsonResponse({ products, categories, settings });
    }

    // Public Storefront Products (Medusa v2 compatible)
    if (path === "/store/products" && request.method === "GET") {
      const products = await getStoredOrDefault(env, "catalog:products", DEFAULT_PRODUCTS);
      return jsonResponse({
        products,
        count: products.length,
        offset: 0,
        limit: products.length,
      });
    }

    // Public Storefront Categories
    if (path === "/store/categories" && request.method === "GET") {
      const categories = await getStoredOrDefault(env, "catalog:categories", DEFAULT_CATEGORIES);
      return jsonResponse({ categories, count: categories.length });
    }

    // Public Order Submission
    if (path === "/store/orders" && request.method === "POST") {
      try {
        const payload = await request.json();
        const items = Array.isArray(payload.items) ? payload.items : [];
        if (!items.length) return jsonResponse({ error: "Cart is empty" }, 400);

        const total = items.reduce(
          (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1),
          0
        );
        const orderId = `JC-${Math.floor(100000 + Math.random() * 900000)}`;
        const orderRecord = {
          id: orderId,
          status: "pending",
          currency_code: "usd",
          total: Number(total.toFixed(2)),
          items,
          customer: payload.customer || null,
          created_at: new Date().toISOString(),
        };

        if (env.JOYCRAFT_DB) {
          const existing = (await env.JOYCRAFT_DB.get("orders:list", "json")) || [];
          existing.unshift(orderRecord);
          await env.JOYCRAFT_DB.put("orders:list", JSON.stringify(existing.slice(0, 500)));
        }
        return jsonResponse({ order: orderRecord }, 201);
      } catch {
        return jsonResponse({ error: "Invalid order payload" }, 400);
      }
    }

    // Public Newsletter Signup
    if (path === "/store/newsletter" && request.method === "POST") {
      try {
        const payload = await request.json();
        const email = String(payload.email || "").trim().toLowerCase();
        if (!email || !email.includes("@")) {
          return jsonResponse({ error: "Valid email is required" }, 400);
        }
        if (env.JOYCRAFT_DB) {
          const list = (await env.JOYCRAFT_DB.get("newsletter:list", "json")) || [];
          if (!list.some((x) => x.email === email)) {
            list.unshift({ email, code: "JOY15", created_at: new Date().toISOString() });
            await env.JOYCRAFT_DB.put("newsletter:list", JSON.stringify(list.slice(0, 2000)));
          }
        }
        return jsonResponse({ subscribed: true, code: "JOY15" }, 201);
      } catch {
        return jsonResponse({ error: "Invalid request" }, 400);
      }
    }

    // ---------------- ADMIN API (Protected by PIN) ----------------
    if (path === "/admin/login" && request.method === "POST") {
      try {
        const body = await request.json();
        if (String(body.pin || "") === getExpectedPin(env)) {
          return jsonResponse({ ok: true });
        }
        return jsonResponse({ ok: false, error: "Invalid PIN" }, 401);
      } catch {
        return jsonResponse({ ok: false, error: "Invalid request" }, 400);
      }
    }

    if (path.startsWith("/admin/")) {
      if (!isAuthorized(request, env)) {
        return jsonResponse({ error: "Unauthorized" }, 401);
      }

      if (path === "/admin/data" && request.method === "GET") {
        const [products, categories, settings, orders, newsletter] = await Promise.all([
          getStoredOrDefault(env, "catalog:products", DEFAULT_PRODUCTS),
          getStoredOrDefault(env, "catalog:categories", DEFAULT_CATEGORIES),
          getStoredOrDefault(env, "store:settings", DEFAULT_SETTINGS),
          env.JOYCRAFT_DB ? env.JOYCRAFT_DB.get("orders:list", "json") : [],
          env.JOYCRAFT_DB ? env.JOYCRAFT_DB.get("newsletter:list", "json") : [],
        ]);
        return jsonResponse({
          products,
          categories,
          settings,
          orders: Array.isArray(orders) ? orders : [],
          newsletter: Array.isArray(newsletter) ? newsletter : [],
        });
      }

      if (path === "/admin/products" && request.method === "POST") {
        try {
          const body = await request.json();
          if (Array.isArray(body.products)) {
            await env.JOYCRAFT_DB.put("catalog:products", JSON.stringify(body.products));
            return jsonResponse({ ok: true, count: body.products.length });
          }
          const prod = body.product;
          if (!prod || !prod.id || !prod.title) {
            return jsonResponse({ error: "Product id and title are required" }, 400);
          }
          const products = await getStoredOrDefault(env, "catalog:products", DEFAULT_PRODUCTS);
          const idx = products.findIndex((p) => p.id === prod.id);
          if (idx >= 0) {
            products[idx] = prod;
          } else {
            products.unshift(prod);
          }
          await env.JOYCRAFT_DB.put("catalog:products", JSON.stringify(products));
          return jsonResponse({ ok: true, product: prod, count: products.length });
        } catch {
          return jsonResponse({ error: "Failed to save product" }, 400);
        }
      }

      if (path.startsWith("/admin/products/") && request.method === "DELETE") {
        const id = decodeURIComponent(path.slice("/admin/products/".length));
        const products = await getStoredOrDefault(env, "catalog:products", DEFAULT_PRODUCTS);
        const next = products.filter((p) => p.id !== id);
        await env.JOYCRAFT_DB.put("catalog:products", JSON.stringify(next));
        return jsonResponse({ ok: true, count: next.length });
      }

      if (path === "/admin/categories" && request.method === "POST") {
        try {
          const body = await request.json();
          const categories = Array.isArray(body.categories) ? body.categories : [];
          if (!categories.length) {
            return jsonResponse({ error: "At least one category is required" }, 400);
          }
          await env.JOYCRAFT_DB.put("catalog:categories", JSON.stringify(categories));
          return jsonResponse({ ok: true, categories });
        } catch {
          return jsonResponse({ error: "Failed to save categories" }, 400);
        }
      }

      if (path === "/admin/settings" && request.method === "POST") {
        try {
          const body = await request.json();
          const current = await getStoredOrDefault(env, "store:settings", DEFAULT_SETTINGS);
          const merged = { ...current, ...(body.settings || body) };
          await env.JOYCRAFT_DB.put("store:settings", JSON.stringify(merged));
          return jsonResponse({ ok: true, settings: merged });
        } catch {
          return jsonResponse({ error: "Failed to save settings" }, 400);
        }
      }

      if (path === "/admin/orders" && request.method === "GET") {
        const orders = env.JOYCRAFT_DB
          ? (await env.JOYCRAFT_DB.get("orders:list", "json")) || []
          : [];
        return jsonResponse({ orders, count: orders.length });
      }

      if (path.startsWith("/admin/orders/") && path.endsWith("/status") && request.method === "POST") {
        try {
          const id = path.slice("/admin/orders/".length, -"/status".length);
          const body = await request.json();
          const orders = (await env.JOYCRAFT_DB.get("orders:list", "json")) || [];
          const found = orders.find((o) => o.id === id);
          if (!found) return jsonResponse({ error: "Order not found" }, 404);
          found.status = String(body.status || "pending");
          await env.JOYCRAFT_DB.put("orders:list", JSON.stringify(orders));
          return jsonResponse({ ok: true, order: found });
        } catch {
          return jsonResponse({ error: "Failed to update order status" }, 400);
        }
      }

      if (path === "/admin/upload" && request.method === "POST") {
        try {
          const body = await request.json();
          const dataUrl = String(body.dataUrl || "");
          const match = dataUrl.match(/^data:(image\/(?:jpeg|jpg|png|webp|gif));base64,(.+)$/);
          if (!match) {
            return jsonResponse({ error: "Invalid image format. Use JPG, PNG, or WebP." }, 400);
          }
          const mime = match[1] === "image/jpg" ? "image/jpeg" : match[1];
          const b64 = match[2];
          if (b64.length > 2_800_000) {
            return jsonResponse({ error: "Image too large (max ~2MB after compression)." }, 413);
          }
          const id = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
          await env.JOYCRAFT_DB.put(`img:${id}`, JSON.stringify({ mime, data: b64 }));
          return jsonResponse({ ok: true, url: `/media/${id}` }, 201);
        } catch {
          return jsonResponse({ error: "Image upload failed" }, 400);
        }
      }

      return jsonResponse({ error: "Admin endpoint not found" }, 404);
    }

    // Friendly alias: /admin redirects to /admin.html
    if (path === "/admin" || path === "/admin/") {
      return Response.redirect(`${url.origin}/admin.html`, 302);
    }

    // Fallback to Cloudflare Workers Static Assets CDN
    return env.ASSETS.fetch(request);
  },
};
