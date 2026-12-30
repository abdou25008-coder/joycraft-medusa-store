/**
 * JoyCraft Pet Store — Cloudflare Workers Edge API (Medusa v2 Schema Compatible)
 * Full Commerce Backend: Rich PDP (Gallery, Video, Specs, Reviews),
 * Multi-Provider Payments, Supplier/AliExpress Sync Hub, KV Media Uploads.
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
  announcementEn: "Free US Shipping on orders over $50 | 30-Day Joy Guarantee",
  announcementAr: "شحن مجاني للطلبات فوق 50 دولار | ضمان سعادة 30 يوماً",
  freeShippingThreshold: 50,
  supportEmail: "support@joycraft.shop",
  supportPhone: "",
  locationText: "Austin, Texas",
  currency: "USD",
};

const DEFAULT_PAYMENTS = {
  cod: {
    enabled: true,
    labelAr: "الدفع عند الاستلام",
    labelEn: "Cash on Delivery",
    fee: 0,
    instructionsAr: "ادفع نقداً أو بالبطاقة عند استلام طلبك.",
    instructionsEn: "Pay in cash or card when your order arrives.",
  },
  stripe: {
    enabled: false,
    mode: "test",
    publishableKey: "",
    secretKey: "",
    labelAr: "بطاقة ائتمان / Apple Pay (Stripe)",
    labelEn: "Card / Apple Pay (Stripe)",
  },
  paypal: {
    enabled: false,
    email: "",
    clientId: "",
    paypalMeUrl: "",
    labelAr: "باي بال (PayPal)",
    labelEn: "PayPal Checkout",
  },
  bank: {
    enabled: false,
    bankName: "",
    accountHolder: "",
    iban: "",
    swift: "",
    labelAr: "تحويل بنكي / IBAN",
    labelEn: "Bank Transfer / IBAN",
  },
  wallet: {
    enabled: false,
    providerName: "InstaPay / Vodafone Cash / STC Pay",
    walletNumber: "",
    instructionsAr: "حوّل المبلغ وأرفق رقم العملية مع فريق الدعم.",
    instructionsEn: "Transfer the total and share the receipt reference.",
    labelAr: "محفظة إلكترونية محلية",
    labelEn: "Local Mobile Wallet",
  },
};

const DEFAULT_SUPPLIERS = {
  markupMultiplier: 2.5,
  autoSync: true,
  aliexpress: {
    enabled: false,
    appKey: "",
    appSecret: "",
    accessToken: "",
    storeNote: "AliExpress Dropshipping Official API",
    lastSync: null,
  },
  cjdropshipping: {
    enabled: false,
    email: "",
    apiKey: "",
    storeNote: "CJ Dropshipping Global Warehouses",
    lastSync: null,
  },
  webhook: {
    enabled: true,
    secretToken: "JC-SYNC-2026",
    storeNote: "For DSers, AutoDS, Zendrop, Spocket & Make/n8n",
    lastSync: null,
  },
  logs: [],
};

const DEFAULT_PRODUCTS = [
  {
    id: "prod_jc_puzzle",
    handle: "golden-joy-puzzle-toy",
    title: "Golden Joy Interactive Puzzle Toy",
    description:
      "Keep clever dogs mentally stimulated for up to 45 minutes per session. Built from heavy-duty, food-safe BPA-free polymer with smooth sliding chambers, a weighted anti-slip base, and dishwasher-safe trays engineered to slow down fast eaters and ease separation anxiety.",
    thumbnail: "./products/puzzle-toy.jpg",
    images: ["./products/puzzle-toy.jpg", "./brand/joycraft-hero.jpg", "./brand/joycraft-logo.jpg"],
    metadata: {
      category: "dogs",
      tagEn: "Best Seller",
      tagAr: "الأكثر مبيعاً",
      titleAr: "لعبة الذكاء التفاعلية للكلاب جولدن جوي",
      descAr:
        "تحافظ على نشاط ذهن كلبك لمدة تصل إلى 45 دقيقة في الجلسة الواحدة. مصنوعة من بوليمر آمن للطعام وخالٍ من BPA بقاعدة مانعة للانزلاق ومجاري منزلقة سلسة لتبطئة تناول الطعام وتخفيف التوتر.",
      compareAt: 32.0,
      rating: 4.9,
      reviews: 184,
      stock: 140,
      videoUrl: "",
      highlightsEn: [
        "100% food-safe, BPA-free, phthalate-free ABS construction",
        "Non-slip silicone rubber base grips hardwood and tile floors",
        "12 hidden treat compartments to slow fast eating by up to 5x",
        "Top-rack dishwasher safe for effortless weekly cleaning",
      ],
      highlightsAr: [
        "خامة آمنة للطعام 100% وخالية تماماً من BPA والمواد الضارة",
        "قاعدة سيليكون مانعة للانزلاق تثبت على جميع أنواع الأرضيات",
        "12 حجرة مخفية للمكافآت لتبطيء الأكل السريع حتى 5 أضعاف",
        "قابلة للغسيل في غسالة الأطباق بكل سهولة",
      ],
      specs: {
        Material: "Food-Safe ABS + Silicone",
        Dimensions: "10.2 x 10.2 x 1.6 in",
        Weight: "1.1 lb (500 g)",
        "Pet Size": "Small, Medium & Large Dogs",
        "Age Stage": "Puppy 3mo+ to Senior",
        Safety: "ASTM F963 & BPA-Free Certified",
      },
      supplierUrl: "",
      supplierName: "JoyCraft Direct",
      costPrice: 9.5,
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
      "Designed for deep, restorative feline sleep. Featuring supportive orthopedic memory-foam bolsters wrapped in ultra-soft faux-rabbit cloud plush, breathable cotton base lining, and a hidden zipper cover that comes off in 5 seconds for machine washing.",
    thumbnail: "./products/cat-lounger.jpg",
    images: ["./products/cat-lounger.jpg", "./brand/joycraft-cover.jpg", "./brand/joycraft-hero.jpg"],
    metadata: {
      category: "cats",
      tagEn: "Top Rated",
      tagAr: "الأعلى تقييماً",
      titleAr: "سرير كلاود بير الطبي للقطط",
      descAr:
        "مصمم لنوم عميق ومريح للقطط. مزوّد بحواف ميموري فوم طبية داعمة مغلفة بفراء سحابي فائق النعومة وغطاء بسحّاب مخفي يُزال في 5 ثوانٍ للغسيل في الغسالة.",
      compareAt: 62.0,
      rating: 4.9,
      reviews: 241,
      stock: 86,
      videoUrl: "",
      highlightsEn: [
        "Orthopedic CertiPUR-grade bolster foam relieves joint pressure",
        "Removable zippered navy-piped plush cover, machine washable",
        "Anti-skid waterproof bottom protects floors and keeps bed anchored",
        "Calming raised rim gives cats the cozy nest feeling they crave",
      ],
      highlightsAr: [
        "حواف ميموري فوم طبية تخفف الضغط عن المفاصل",
        "غطاء خارجي بسحّاب مخفي قابل للإزالة والغسيل في الغسالة",
        "قاعدة مضادة للانزلاق والماء لحماية الأرضيات وثبات السرير",
        "حافة مرتفعة مريحة تمنح القطط شعوراً بالأمان والدفء",
      ],
      specs: {
        Material: "Cloud Plush + Orthopedic Foam",
        Dimensions: "20 in (Std) / 26 in (Large)",
        Weight: "2.4 lb (1.1 kg)",
        Care: "Machine Wash Cold, Tumble Low",
        "Pet Type": "Cats & Toy Dog Breeds",
      },
      supplierUrl: "",
      supplierName: "JoyCraft Direct",
      costPrice: 18.0,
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
      "Turn daily cage time into an enriching jungle adventure. Hand-assembled natural hardwood perch paired with woven seagrass foraging cups, stainless-steel mounting clips, and chewable wood blocks colored strictly with food-grade vegetable dyes.",
    thumbnail: "./products/bird-foraging-kit.jpg",
    images: ["./products/bird-foraging-kit.jpg", "./brand/joycraft-logo.jpg", "./brand/joycraft-hero.jpg"],
    metadata: {
      category: "birds",
      tagEn: "New Arrival",
      tagAr: "وصل حديثاً",
      titleAr: "مجموعة ألعاب ومجثم الببغاء التفاعلية",
      descAr:
        "حوّل وقت القفص اليومي إلى مغامرة استكشاف ممتعة. مجثم خشبي طبيعي مع أكواب منسوجة ومشابك ستانلس ستيل ومكعبات مضغ مصبوغة بأصباغ نباتية آمنة تماماً.",
      compareAt: 38.0,
      rating: 4.8,
      reviews: 96,
      stock: 64,
      videoUrl: "",
      highlightsEn: [
        "100% natural kiln-dried hardwood with varied gripping texture",
        "Food-grade vegetable dyes safe for daily beak chewing",
        "Rust-proof 304 stainless steel quick-link hardware included",
        "Encourages healthy foraging behavior and reduces feather plucking",
      ],
      highlightsAr: [
        "خشب طبيعي مجفف 100% بملمس متنوع لصحة أرجل الطائر",
        "أصباغ نباتية غذائية آمنة تماماً للمضغ اليومي",
        "مشابك تثبيت من الستانلس ستيل 304 المقاوم للصدأ",
        "تحفّز سلوك الاستكشاف الطبيعي وتقلل الملل ونتف الريش",
      ],
      specs: {
        Material: "Hardwood, Seagrass, 304 Steel",
        "Bird Size": "Conures, Cockatiels & Macaws",
        Pieces: "5-Piece Complete Kit",
        Safety: "Lead-Free & Zinc-Free Hardware",
      },
      supplierUrl: "",
      supplierName: "JoyCraft Direct",
      costPrice: 11.2,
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
      "Sun-cured organic timothy hay paired with a breathable woven seagrass hideout tunnel and untreated apple-wood dental sticks to support digestion and healthy tooth wear for rabbits, guinea pigs, and chinchillas.",
    thumbnail: "./brand/joycraft-hero.jpg",
    images: ["./brand/joycraft-hero.jpg", "./brand/joycraft-cover.jpg"],
    metadata: {
      category: "small-pets",
      tagEn: "Organic",
      tagAr: "عضوي",
      titleAr: "باقة التبن الطبيعي وألعاب المضغ للأرانب",
      descAr:
        "تبن تيموثي عضوي مجفف تحت الشمس مع نفق اختباء منسوج وأعواد خشب التفاح الطبيعية لدعم الهضم وسلامة الأسنان للأرانب والخنازير الغينية.",
      compareAt: 25.0,
      rating: 4.8,
      reviews: 73,
      stock: 115,
      videoUrl: "",
      highlightsEn: [
        "100% pesticide-free first-cut organic timothy hay",
        "Hand-woven edible seagrass hideout tunnel",
        "Untreated apple-wood sticks support natural dental wear",
      ],
      highlightsAr: [
        "تبن تيموثي عضوي خالٍ من المبيدات 100%",
        "نفق اختباء منسوج يدوياً وآمن للأكل",
        "أعواد خشب تفاح طبيعية غير معالجة لصحة الأسنان",
      ],
      specs: {
        Contents: "Timothy Hay + Tunnel + 12 Chew Sticks",
        "Pet Type": "Rabbits, Guinea Pigs, Chinchillas",
        Origin: "Organic Family Farms",
      },
      supplierUrl: "",
      supplierName: "JoyCraft Direct",
      costPrice: 7.4,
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
      "Inspired directly by JoyCraft's beloved mascot duo. Crafted with double-stitched reinforced seams, ultra-soft non-shedding fleece, and gentle dual squeakers designed for joyful fetch and bedtime cuddles.",
    thumbnail: "./brand/joycraft-logo.jpg",
    images: ["./brand/joycraft-logo.jpg", "./brand/joycraft-hero.jpg"],
    metadata: {
      category: "dogs",
      tagEn: "Mascot Edition",
      tagAr: "إصدار جوي كرافت",
      titleAr: "ثنائي دمى البطة والأخطبوط من جوي كرافت",
      descAr:
        "دمى شخصيات جوي كرافت الرسمية بخياطة مزدوجة معززة وقماش فليس ناعم وصفارات لطيفة لأوقات اللعب والاحتضان.",
      compareAt: 28.0,
      rating: 5.0,
      reviews: 312,
      stock: 220,
      videoUrl: "",
      highlightsEn: [
        "Double-layered mesh lining with reinforced cross-stitching",
        "Soft embroidered eyes (no choking hazard plastic beads)",
        "Machine washable gentle cycle, air dry",
      ],
      highlightsAr: [
        "بطانة شبكية مزدوجة مع خياطة متقاطعة متينة",
        "عيون مطرزة آمنة بالكامل بدون خرز بلاستيكي",
        "قابلة للغسيل في الغسالة على دورة لطيفة",
      ],
      specs: {
        Material: "Ultra-Soft Fleece + Reinforced Mesh",
        Included: "Yellow Duckling + Coral Octopus",
        "Safety Feature": "Embroidered Eyes, No Small Parts",
      },
      supplierUrl: "",
      supplierName: "JoyCraft Direct",
      costPrice: 6.8,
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
      "Complete botanical grooming trio curated with veterinary care standards: sustainable bamboo bristle brush, alcohol-free chamomile soothing mist, and organic beeswax + shea butter paw balm.",
    thumbnail: "./brand/joycraft-cover.jpg",
    images: ["./brand/joycraft-cover.jpg", "./brand/joycraft-logo.jpg"],
    metadata: {
      category: "care-grooming",
      tagEn: "Vet Approved",
      tagAr: "معتمد بيطرياً",
      titleAr: "مجموعة العناية العضوية بالمخالب والفراء",
      descAr:
        "ثلاثي العناية النباتي الكامل: فرشاة خيزران ناعمة، رذاذ بابونج مهدئ خالٍ من الكحول، وبلسم شمع العسل وزبدة الشيا لحماية المخالب.",
      compareAt: 42.0,
      rating: 4.9,
      reviews: 129,
      stock: 95,
      videoUrl: "",
      highlightsEn: [
        "Lick-safe organic shea butter, beeswax, and jojoba oil",
        "Alcohol-free & paraben-free soothing chamomile coat spray",
        "Eco-friendly ergonomic bamboo brush glides through tangles",
      ],
      highlightsAr: [
        "زبدة شيا وشمع عسل وزيت جوجوبا عضوي وآمن تماماً",
        "رذاذ بابونج مهدئ خالٍ من الكحول والبارابين",
        "فرشاة خيزران مريحة لفك التشابكات بلطف",
      ],
      specs: {
        Contents: "Bamboo Brush + 8oz Mist + 2oz Balm",
        "Pet Type": "Dogs & Cats (Sensitive Skin Safe)",
        Formula: "99% Plant-Derived, Sulfates Free",
      },
      supplierUrl: "",
      supplierName: "JoyCraft Direct",
      costPrice: 12.5,
    },
    variants: [
      { id: "var_car_uns", sku: "JC-CAR-GRM-UNS", title: "Unscented Sensitive", titleAr: "بدون عطر للبشرة الحساسة", prices: [{ amount: 3499, currency_code: "usd" }] },
      { id: "var_car_chm", sku: "JC-CAR-GRM-CHM", title: "Chamomile Fresh", titleAr: "برائحة البابونج المنعشة", prices: [{ amount: 3699, currency_code: "usd" }] },
    ],
  },
];

const DEFAULT_REVIEWS = [
  {
    id: "rev_1",
    productHandle: "golden-joy-puzzle-toy",
    author: "Sarah M.",
    rating: 5,
    comment: "My golden retriever finishes breakfast in 20 minutes instead of 45 seconds now. Super sturdy and easy to wash!",
    created_at: "2026-12-10T10:00:00Z",
  },
  {
    id: "rev_2",
    productHandle: "cloudpurr-orthopedic-cat-lounger",
    author: "Daniel R.",
    rating: 5,
    comment: "Both of our Persian cats refused to leave this bed on day one. The plush fabric feels genuinely luxurious.",
    created_at: "2026-12-14T14:20:00Z",
  },
  {
    id: "rev_3",
    productHandle: "rainbow-macaw-foraging-kit",
    author: "Amira K.",
    rating: 5,
    comment: "Safe natural colors and rock-solid stainless clips. Our parrot immediately loved chewing the seagrass cups.",
    created_at: "2026-12-19T16:45:00Z",
  },
];

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, x-publishable-api-key, x-joycraft-pin, x-sync-secret",
};

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...CORS_HEADERS },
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
  return (request.headers.get("x-joycraft-pin") || "") === getExpectedPin(env);
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function sanitizePublicPayments(payments) {
  // Never expose secret API keys to public storefront browsers!
  return {
    cod: payments.cod || DEFAULT_PAYMENTS.cod,
    stripe: {
      enabled: Boolean(payments.stripe?.enabled),
      mode: payments.stripe?.mode || "test",
      publishableKey: payments.stripe?.publishableKey || "",
      labelAr: payments.stripe?.labelAr || DEFAULT_PAYMENTS.stripe.labelAr,
      labelEn: payments.stripe?.labelEn || DEFAULT_PAYMENTS.stripe.labelEn,
    },
    paypal: {
      enabled: Boolean(payments.paypal?.enabled),
      paypalMeUrl: payments.paypal?.paypalMeUrl || "",
      email: payments.paypal?.email || "",
      labelAr: payments.paypal?.labelAr || DEFAULT_PAYMENTS.paypal.labelAr,
      labelEn: payments.paypal?.labelEn || DEFAULT_PAYMENTS.paypal.labelEn,
    },
    bank: {
      enabled: Boolean(payments.bank?.enabled),
      bankName: payments.bank?.bankName || "",
      accountHolder: payments.bank?.accountHolder || "",
      iban: payments.bank?.iban || "",
      swift: payments.bank?.swift || "",
      labelAr: payments.bank?.labelAr || DEFAULT_PAYMENTS.bank.labelAr,
      labelEn: payments.bank?.labelEn || DEFAULT_PAYMENTS.bank.labelEn,
    },
    wallet: {
      enabled: Boolean(payments.wallet?.enabled),
      providerName: payments.wallet?.providerName || "",
      walletNumber: payments.wallet?.walletNumber || "",
      instructionsAr: payments.wallet?.instructionsAr || "",
      instructionsEn: payments.wallet?.instructionsEn || "",
      labelAr: payments.wallet?.labelAr || DEFAULT_PAYMENTS.wallet.labelAr,
      labelEn: payments.wallet?.labelEn || DEFAULT_PAYMENTS.wallet.labelEn,
    },
  };
}

function extractMeta(html, prop) {
  const re = new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]+content=["']([^"']+)["']`, "i");
  const m = html.match(re);
  if (m) return m[1];
  const re2 = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${prop}["']`, "i");
  const m2 = html.match(re2);
  return m2 ? m2[1] : "";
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
        service: "joycraft-store-edge-v2",
        schema: "medusa-v2-compatible",
        features: ["rich-pdp", "gallery", "video", "reviews", "payments", "suppliers-sync"],
        kv_bound: Boolean(env.JOYCRAFT_DB),
        timestamp: new Date().toISOString(),
      });
    }

    // Uploaded images served from KV
    if (path.startsWith("/media/") && request.method === "GET") {
      const id = path.slice("/media/".length);
      if (!env.JOYCRAFT_DB || !id) return new Response("Not found", { status: 404 });
      const record = await env.JOYCRAFT_DB.get(`img:${id}`, "json");
      if (!record?.data) return new Response("Image not found", { status: 404 });
      return new Response(base64ToBytes(record.data), {
        status: 200,
        headers: {
          "Content-Type": record.mime || "image/jpeg",
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    }

    // Public Bootstrap (Products + Categories + Settings + Public Payments + Reviews)
    if (path === "/store/bootstrap" && request.method === "GET") {
      const [products, categories, settings, payments, reviews] = await Promise.all([
        getStoredOrDefault(env, "catalog:products", DEFAULT_PRODUCTS),
        getStoredOrDefault(env, "catalog:categories", DEFAULT_CATEGORIES),
        getStoredOrDefault(env, "store:settings", DEFAULT_SETTINGS),
        getStoredOrDefault(env, "store:payments", DEFAULT_PAYMENTS),
        getStoredOrDefault(env, "store:reviews", DEFAULT_REVIEWS),
      ]);
      return jsonResponse({
        products,
        categories,
        settings,
        payments: sanitizePublicPayments(payments),
        reviews,
      });
    }

    if (path === "/store/products" && request.method === "GET") {
      const products = await getStoredOrDefault(env, "catalog:products", DEFAULT_PRODUCTS);
      return jsonResponse({ products, count: products.length, offset: 0, limit: products.length });
    }

    if (path === "/store/categories" && request.method === "GET") {
      const categories = await getStoredOrDefault(env, "catalog:categories", DEFAULT_CATEGORIES);
      return jsonResponse({ categories, count: categories.length });
    }

    // Customer Reviews API
    if (path === "/store/reviews" && request.method === "POST") {
      try {
        const body = await request.json();
        const productHandle = String(body.productHandle || "").trim();
        const author = String(body.author || "Verified Buyer").trim().slice(0, 60);
        const comment = String(body.comment || "").trim().slice(0, 600);
        const rating = Math.min(5, Math.max(1, Number(body.rating || 5)));
        if (!productHandle || !comment) {
          return jsonResponse({ error: "Product and comment are required" }, 400);
        }
        const review = {
          id: `rev_${Date.now()}`,
          productHandle,
          author,
          rating,
          comment,
          created_at: new Date().toISOString(),
        };
        if (env.JOYCRAFT_DB) {
          const list = await getStoredOrDefault(env, "store:reviews", DEFAULT_REVIEWS);
          list.unshift(review);
          await env.JOYCRAFT_DB.put("store:reviews", JSON.stringify(list.slice(0, 1000)));
        }
        return jsonResponse({ ok: true, review }, 201);
      } catch {
        return jsonResponse({ error: "Invalid review" }, 400);
      }
    }

    // Public Orders Submission (Strict Carrier-Grade Shipping Validation)
    if (path === "/store/orders" && request.method === "POST") {
      try {
        const payload = await request.json();
        const items = Array.isArray(payload.items) ? payload.items : [];
        if (!items.length) return jsonResponse({ error: "Cart is empty" }, 400);

        const c = payload.customer || {};
        const customer = {
          name: String(c.name || "").trim(),
          email: String(c.email || "").trim(),
          phone: String(c.phone || "").trim(),
          country: String(c.country || "").trim(),
          state: String(c.state || "").trim(),
          city: String(c.city || "").trim(),
          postalCode: String(c.postalCode || "").trim(),
          addressLine1: String(c.addressLine1 || c.address || "").trim(),
          addressLine2: String(c.addressLine2 || "").trim(),
          notes: String(c.notes || "").trim(),
        };

        const missing = [];
        if (customer.name.length < 3) missing.push("name");
        if (!customer.email.includes("@")) missing.push("email");
        if (customer.phone.replace(/\D/g, "").length < 7) missing.push("phone");
        if (!customer.country) missing.push("country");
        if (!customer.state) missing.push("state");
        if (!customer.city) missing.push("city");
        if (!customer.postalCode) missing.push("postalCode");
        if (customer.addressLine1.length < 4) missing.push("addressLine1");

        if (missing.length) {
          return jsonResponse(
            {
              error: `Incomplete shipping details: ${missing.join(", ")}`,
              missing,
            },
            400
          );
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
          payment_method: String(payload.payment_method || "cod"),
          customer,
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

    // Supplier Auto-Sync Webhook (for AliExpress/DSers/AutoDS/CJ/n8n/Make)
    if (path === "/webhooks/supplier-sync" && request.method === "POST") {
      try {
        const suppliers = await getStoredOrDefault(env, "suppliers:config", DEFAULT_SUPPLIERS);
        const secret = request.headers.get("x-sync-secret") || "";
        if (secret !== (suppliers.webhook?.secretToken || "JC-SYNC-2026")) {
          return jsonResponse({ error: "Invalid webhook secret" }, 401);
        }
        const body = await request.json();
        const incoming = Array.isArray(body.products) ? body.products : body.product ? [body.product] : [];
        if (!incoming.length) return jsonResponse({ error: "No products provided" }, 400);

        const mult = Number(suppliers.markupMultiplier || 2.5);
        const products = await getStoredOrDefault(env, "catalog:products", DEFAULT_PRODUCTS);
        let added = 0;
        let updated = 0;

        for (const raw of incoming) {
          const id = raw.id || `prod_sup_${Date.now()}_${Math.floor(Math.random() * 999)}`;
          const cost = Number(raw.costPrice || raw.price || 10);
          const retail = raw.retailPrice ? Number(raw.retailPrice) : Number((cost * mult).toFixed(2));
          const titleEn = String(raw.title || raw.titleEn || "Imported Pet Product");
          const handle = raw.handle || titleEn.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || id;
          const imgs = Array.isArray(raw.images) && raw.images.length ? raw.images : [raw.image || "./brand/joycraft-logo.jpg"];

          const mapped = {
            id,
            handle,
            title: titleEn,
            description: String(raw.description || ""),
            thumbnail: imgs[0],
            images: imgs,
            metadata: {
              category: raw.category || "dogs",
              titleAr: raw.titleAr || titleEn,
              descAr: raw.descAr || raw.description || "",
              tagEn: raw.tagEn || "Imported",
              tagAr: raw.tagAr || "مستورد",
              compareAt: Number((retail * 1.25).toFixed(2)),
              rating: Number(raw.rating || 4.8),
              reviews: Number(raw.reviews || 12),
              stock: Number(raw.stock || 50),
              videoUrl: raw.videoUrl || "",
              highlightsEn: Array.isArray(raw.highlightsEn) ? raw.highlightsEn : [],
              highlightsAr: Array.isArray(raw.highlightsAr) ? raw.highlightsAr : [],
              specs: raw.specs || {},
              supplierName: raw.supplierName || "Auto-Sync Webhook",
              supplierUrl: raw.supplierUrl || "",
              costPrice: cost,
            },
            variants: [
              {
                id: `var_${id}`,
                sku: raw.sku || `SUP-${Date.now().toString().slice(-6)}`,
                title: "Standard",
                titleAr: "قياسي",
                prices: [{ amount: Math.round(retail * 100), currency_code: "usd" }],
              },
            ],
          };

          const idx = products.findIndex((p) => p.id === id || (raw.supplierUrl && p.metadata?.supplierUrl === raw.supplierUrl));
          if (idx >= 0) {
            products[idx] = mapped;
            updated++;
          } else {
            products.unshift(mapped);
            added++;
          }
        }

        if (env.JOYCRAFT_DB) {
          await env.JOYCRAFT_DB.put("catalog:products", JSON.stringify(products));
          suppliers.webhook.lastSync = new Date().toISOString();
          suppliers.logs = [
            { at: new Date().toISOString(), source: "Webhook Sync", added, updated },
            ...(suppliers.logs || []),
          ].slice(0, 30);
          await env.JOYCRAFT_DB.put("suppliers:config", JSON.stringify(suppliers));
        }

        return jsonResponse({ ok: true, added, updated, total: products.length });
      } catch {
        return jsonResponse({ error: "Webhook sync failed" }, 400);
      }
    }

    // ---------------- ADMIN API ----------------
    if (path === "/admin/login" && request.method === "POST") {
      try {
        const body = await request.json();
        return String(body.pin || "") === getExpectedPin(env)
          ? jsonResponse({ ok: true })
          : jsonResponse({ ok: false, error: "Invalid PIN" }, 401);
      } catch {
        return jsonResponse({ ok: false, error: "Invalid request" }, 400);
      }
    }

    if (path.startsWith("/admin/")) {
      if (!isAuthorized(request, env)) {
        return jsonResponse({ error: "Unauthorized" }, 401);
      }

      if (path === "/admin/data" && request.method === "GET") {
        const [products, categories, settings, payments, suppliers, orders, newsletter, reviews] =
          await Promise.all([
            getStoredOrDefault(env, "catalog:products", DEFAULT_PRODUCTS),
            getStoredOrDefault(env, "catalog:categories", DEFAULT_CATEGORIES),
            getStoredOrDefault(env, "store:settings", DEFAULT_SETTINGS),
            getStoredOrDefault(env, "store:payments", DEFAULT_PAYMENTS),
            getStoredOrDefault(env, "suppliers:config", DEFAULT_SUPPLIERS),
            env.JOYCRAFT_DB ? env.JOYCRAFT_DB.get("orders:list", "json") : [],
            env.JOYCRAFT_DB ? env.JOYCRAFT_DB.get("newsletter:list", "json") : [],
            getStoredOrDefault(env, "store:reviews", DEFAULT_REVIEWS),
          ]);
        return jsonResponse({
          products,
          categories,
          settings,
          payments,
          suppliers,
          orders: Array.isArray(orders) ? orders : [],
          newsletter: Array.isArray(newsletter) ? newsletter : [],
          reviews: Array.isArray(reviews) ? reviews : [],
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
          if (!prod?.id || !prod?.title) {
            return jsonResponse({ error: "Product id and title are required" }, 400);
          }
          const products = await getStoredOrDefault(env, "catalog:products", DEFAULT_PRODUCTS);
          const idx = products.findIndex((p) => p.id === prod.id);
          if (idx >= 0) products[idx] = prod;
          else products.unshift(prod);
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
        const body = await request.json();
        const categories = Array.isArray(body.categories) ? body.categories : [];
        if (!categories.length) return jsonResponse({ error: "At least one category required" }, 400);
        await env.JOYCRAFT_DB.put("catalog:categories", JSON.stringify(categories));
        return jsonResponse({ ok: true, categories });
      }

      if (path === "/admin/settings" && request.method === "POST") {
        const body = await request.json();
        const current = await getStoredOrDefault(env, "store:settings", DEFAULT_SETTINGS);
        const merged = { ...current, ...(body.settings || body) };
        await env.JOYCRAFT_DB.put("store:settings", JSON.stringify(merged));
        return jsonResponse({ ok: true, settings: merged });
      }

      if (path === "/admin/payments" && request.method === "POST") {
        const body = await request.json();
        const current = await getStoredOrDefault(env, "store:payments", DEFAULT_PAYMENTS);
        const next = { ...current, ...(body.payments || body) };
        await env.JOYCRAFT_DB.put("store:payments", JSON.stringify(next));
        return jsonResponse({ ok: true, payments: next });
      }

      if (path === "/admin/suppliers" && request.method === "POST") {
        const body = await request.json();
        const current = await getStoredOrDefault(env, "suppliers:config", DEFAULT_SUPPLIERS);
        const next = {
          ...current,
          ...(body.suppliers || body),
          logs: current.logs || [],
        };
        await env.JOYCRAFT_DB.put("suppliers:config", JSON.stringify(next));
        return jsonResponse({ ok: true, suppliers: next });
      }

      // 1-Click Supplier Product Import by URL (AliExpress / CJ / Amazon / Any Store URL)
      if (path === "/admin/suppliers/import" && request.method === "POST") {
        try {
          const body = await request.json();
          const sourceUrl = String(body.url || "").trim();
          const costPrice = Number(body.costPrice || 12);
          const suppliers = await getStoredOrDefault(env, "suppliers:config", DEFAULT_SUPPLIERS);
          const mult = Number(body.markupMultiplier || suppliers.markupMultiplier || 2.5);
          const retail = Number((costPrice * mult).toFixed(2));
          if (!sourceUrl.startsWith("http")) {
            return jsonResponse({ error: "يرجى إدخال رابط منتج صحيح يبدأ بـ https://" }, 400);
          }

          let title = "";
          let desc = "";
          let image = "";
          let supplierName = "Supplier Store";
          const lowerUrl = sourceUrl.toLowerCase();
          if (lowerUrl.includes("aliexpress")) supplierName = "AliExpress";
          else if (lowerUrl.includes("cjdropshipping")) supplierName = "CJ Dropshipping";
          else if (lowerUrl.includes("amazon")) supplierName = "Amazon";
          else if (lowerUrl.includes("zendrop")) supplierName = "Zendrop";

          try {
            const fetched = await fetch(sourceUrl, {
              headers: {
                "User-Agent":
                  "Mozilla/5.0 (compatible; JoyCraftImporter/1.0; +https://joycraft-store.pages.dev)",
              },
            });
            if (fetched.ok) {
              const html = await fetched.text();
              title = extractMeta(html, "og:title") || "";
              desc = extractMeta(html, "og:description") || "";
              image = extractMeta(html, "og:image") || "";
              if (!title) {
                const tm = html.match(/<title[^>]*>([^<]+)<\/title>/i);
                if (tm) title = tm[1].trim();
              }
            }
          } catch {
            // Some marketplaces block edge scrapers; fallback to editable draft
          }

          const id = `prod_imp_${Date.now()}`;
          const cleanTitle = (title || `Imported ${supplierName} Pet Product`).slice(0, 120);
          const draft = {
            id,
            handle: `${supplierName.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`,
            title: cleanTitle,
            description:
              (desc || `Imported from ${supplierName}. Edit description, gallery photos, and Arabic details before publishing.`).slice(0, 500),
            thumbnail: image || "./brand/joycraft-logo.jpg",
            images: image ? [image] : ["./brand/joycraft-logo.jpg"],
            metadata: {
              category: body.category || "dogs",
              titleAr: cleanTitle,
              descAr: desc || `منتج مستورد من ${supplierName} — يمكنك تعديل الوصف والصور والسعر من لوحة التحكم.`,
              tagEn: "New Drop",
              tagAr: "جديد",
              compareAt: Number((retail * 1.25).toFixed(2)),
              rating: 4.8,
              reviews: 15,
              stock: 50,
              videoUrl: "",
              highlightsEn: [],
              highlightsAr: [],
              specs: { Supplier: supplierName },
              supplierName,
              supplierUrl: sourceUrl,
              costPrice,
            },
            variants: [
              {
                id: `var_${id}`,
                sku: `JC-SUP-${Date.now().toString().slice(-6)}`,
                title: "Standard",
                titleAr: "قياسي",
                prices: [{ amount: Math.round(retail * 100), currency_code: "usd" }],
              },
            ],
          };

          const products = await getStoredOrDefault(env, "catalog:products", DEFAULT_PRODUCTS);
          products.unshift(draft);
          await env.JOYCRAFT_DB.put("catalog:products", JSON.stringify(products));

          suppliers.logs = [
            { at: new Date().toISOString(), source: `${supplierName} URL Import`, added: 1, updated: 0 },
            ...(suppliers.logs || []),
          ].slice(0, 30);
          await env.JOYCRAFT_DB.put("suppliers:config", JSON.stringify(suppliers));

          return jsonResponse({ ok: true, product: draft, fetchedMeta: Boolean(title || image) }, 201);
        } catch {
          return jsonResponse({ error: "تعذر استيراد الرابط حالياً" }, 400);
        }
      }

      if (path === "/admin/orders" && request.method === "GET") {
        const orders = env.JOYCRAFT_DB
          ? (await env.JOYCRAFT_DB.get("orders:list", "json")) || []
          : [];
        return jsonResponse({ orders, count: orders.length });
      }

      if (path.startsWith("/admin/orders/") && path.endsWith("/status") && request.method === "POST") {
        const id = path.slice("/admin/orders/".length, -"/status".length);
        const body = await request.json();
        const orders = (await env.JOYCRAFT_DB.get("orders:list", "json")) || [];
        const found = orders.find((o) => o.id === id);
        if (!found) return jsonResponse({ error: "Order not found" }, 404);
        found.status = String(body.status || "pending");
        await env.JOYCRAFT_DB.put("orders:list", JSON.stringify(orders));
        return jsonResponse({ ok: true, order: found });
      }

      if (path === "/admin/upload" && request.method === "POST") {
        try {
          const body = await request.json();
          const dataUrl = String(body.dataUrl || "");
          const match = dataUrl.match(/^data:(image\/(?:jpeg|jpg|png|webp|gif));base64,(.+)$/);
          if (!match) return jsonResponse({ error: "Use JPG, PNG, or WebP." }, 400);
          const mime = match[1] === "image/jpg" ? "image/jpeg" : match[1];
          const b64 = match[2];
          if (b64.length > 2_800_000) return jsonResponse({ error: "Image too large (max ~2MB)." }, 413);
          const id = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
          await env.JOYCRAFT_DB.put(`img:${id}`, JSON.stringify({ mime, data: b64 }));
          return jsonResponse({ ok: true, url: `/media/${id}` }, 201);
        } catch {
          return jsonResponse({ error: "Upload failed" }, 400);
        }
      }

      return jsonResponse({ error: "Admin endpoint not found" }, 404);
    }

    if (path === "/admin" || path === "/admin/") {
      return Response.redirect(`${url.origin}/admin.html`, 302);
    }

    return env.ASSETS.fetch(request);
  },
};
