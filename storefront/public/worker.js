/**
 * JoyCraft Pet Store — Cloudflare Workers Edge API (Medusa v2 Schema Compatible)
 * Serves static storefront assets from Cloudflare Edge CDN + live KV-backed API endpoints.
 */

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
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (path === "/health") {
      return jsonResponse({
        status: "ok",
        service: "joycraft-store-edge",
        schema: "medusa-v2-compatible",
        kv_bound: Boolean(env.JOYCRAFT_DB),
        timestamp: new Date().toISOString(),
      });
    }

    if (path === "/store/products" && request.method === "GET") {
      let products = DEFAULT_PRODUCTS;
      if (env.JOYCRAFT_DB) {
        const stored = await env.JOYCRAFT_DB.get("catalog:products", "json");
        if (Array.isArray(stored) && stored.length > 0) {
          products = stored;
        }
      }
      return jsonResponse({
        products,
        count: products.length,
        offset: 0,
        limit: products.length,
      });
    }

    if (path === "/store/orders" && request.method === "POST") {
      try {
        const payload = await request.json();
        const items = Array.isArray(payload.items) ? payload.items : [];
        if (!items.length) {
          return jsonResponse({ error: "Cart is empty" }, 400);
        }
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

    if (path === "/admin/orders" && request.method === "GET") {
      const pin = request.headers.get("x-joycraft-pin");
      if (pin !== (env.ADMIN_PIN || "JC-2026")) {
        return jsonResponse({ error: "Unauthorized" }, 401);
      }
      const orders = env.JOYCRAFT_DB
        ? (await env.JOYCRAFT_DB.get("orders:list", "json")) || []
        : [];
      return jsonResponse({ orders, count: orders.length });
    }

    // Fallback to Cloudflare Workers Static Assets CDN
    return env.ASSETS.fetch(request);
  },
};
