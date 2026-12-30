/**
 * JoyCraft x Medusa.js v2 Storefront Configuration & Product Catalog
 *
 * When a live Medusa v2 backend URL & Publishable Key are configured below
 * (or injected at deploy time via window.JOYCRAFT_CONFIG), the storefront
 * automatically hydrates products, pricing, and cart actions from Medusa's
 * /store API. If the backend is not yet connected, it seamlessly serves the
 * mirrored JoyCraft seed catalog so the storefront stays 100% functional.
 */

const _jcDefaultApi =
  window.location.hostname.endsWith(".pages.dev")
    ? "https://joycraft-store.abdou25008.workers.dev"
    : window.location.protocol === "http:" || window.location.protocol === "https:"
    ? window.location.origin
    : "";

window.JOYCRAFT_CONFIG = window.JOYCRAFT_CONFIG || {
  MEDUSA_BACKEND_URL: _jcDefaultApi,
  MEDUSA_PUBLISHABLE_KEY: "",
  FREE_SHIPPING_THRESHOLD: 50,
  CURRENCY: "USD",
};

window.JOYCRAFT_CATEGORIES = [
  { id: "all", labelEn: "All Pets", labelAr: "الكل", icon: "grid" },
  { id: "dogs", labelEn: "Dogs", labelAr: "الكلاب", icon: "bone" },
  { id: "cats", labelEn: "Cats", labelAr: "القطط", icon: "cat" },
  { id: "birds", labelEn: "Birds", labelAr: "الطيور", icon: "feather" },
  { id: "small-pets", labelEn: "Small Pets", labelAr: "حيوانات صغيرة", icon: "leaf" },
  { id: "care-grooming", labelEn: "Care & Groom", labelAr: "العناية", icon: "spark" },
];

window.JOYCRAFT_PRODUCTS = [
  {
    id: "prod_jc_puzzle",
    handle: "golden-joy-puzzle-toy",
    category: "dogs",
    tagEn: "Best Seller",
    tagAr: "الأكثر مبيعاً",
    titleEn: "Golden Joy Interactive Puzzle Toy",
    titleAr: "لعبة الذكاء التفاعلية للكلاب جولدن جوي",
    descEn:
      "Food-safe BPA-free sliding puzzle with non-slip base engineered to sharpen problem-solving and slow down fast eaters.",
    descAr:
      "لعبة ذكاء آمنة خالية من BPA بقاعدة مانعة للانزلاق لتنشيط ذهن الكلب وتبطيء تناول الطعام.",
    image: "./products/puzzle-toy.jpg",
    price: 24.99,
    compareAt: 32.0,
    rating: 4.9,
    reviews: 184,
    variants: [
      { id: "var_puz_l1", sku: "JC-DOG-PUZ-L1", labelEn: "Level 1 - Starter", labelAr: "المستوى 1 - مبتدئ", price: 24.99 },
      { id: "var_puz_l2", sku: "JC-DOG-PUZ-L2", labelEn: "Level 2 - Genius", labelAr: "المستوى 2 - متقدم", price: 29.99 },
    ],
  },
  {
    id: "prod_jc_lounger",
    handle: "cloudpurr-orthopedic-cat-lounger",
    category: "cats",
    tagEn: "Top Rated",
    tagAr: "الأعلى تقييماً",
    titleEn: "CloudPurr Orthopedic Cat Lounger",
    titleAr: "سرير كلاود بير الطبي للقطط",
    descEn:
      "Ultra-plush cloud-shaped bed with memory-foam bolsters, navy piping, and a machine-washable calming cover.",
    descAr:
      "سرير سحابي فائق النعومة بحواف ميموري فوم داعمة وغطاء قابل للغسيل في الغسالة لنوم هادئ ومريح.",
    image: "./products/cat-lounger.jpg",
    price: 49.99,
    compareAt: 62.0,
    rating: 4.9,
    reviews: 241,
    variants: [
      { id: "var_bed_std", sku: "JC-CAT-BED-STD", labelEn: "Standard (20 in)", labelAr: "قياسي (20 بوصة)", price: 49.99 },
      { id: "var_bed_lrg", sku: "JC-CAT-BED-LRG", labelEn: "Large (26 in)", labelAr: "كبير (26 بوصة)", price: 64.99 },
    ],
  },
  {
    id: "prod_jc_bird",
    handle: "rainbow-macaw-foraging-kit",
    category: "birds",
    tagEn: "New Arrival",
    tagAr: "وصل حديثاً",
    titleEn: "Rainbow Macaw Foraging & Perch Kit",
    titleAr: "مجموعة ألعاب ومجثم الببغاء التفاعلية",
    descEn:
      "Natural hardwood perch paired with vegetable-dyed chew blocks and woven seagrass foraging cups for curious birds.",
    descAr:
      "مجثم خشبي طبيعي مع مكعبات مضغ ملونة بأصباغ نباتية وأكواب استكشاف منسوجة للطيور الفضولية.",
    image: "./products/bird-foraging-kit.jpg",
    price: 29.99,
    compareAt: null,
    rating: 4.8,
    reviews: 96,
    variants: [
      { id: "var_brd_med", sku: "JC-BRD-KIT-MED", labelEn: "Medium Birds", labelAr: "طيور متوسطة", price: 29.99 },
      { id: "var_brd_lrg", sku: "JC-BRD-KIT-LRG", labelEn: "Large Parrots", labelAr: "ببغاوات كبيرة", price: 39.99 },
    ],
  },
  {
    id: "prod_jc_bunny",
    handle: "hoppyhaven-hay-chew-bundle",
    category: "small-pets",
    tagEn: "Organic",
    tagAr: "عضوي",
    titleEn: "HoppyHaven Hay & Chew Bundle",
    titleAr: "باقة التبن الطبيعي وألعاب المضغ للأرانب",
    descEn:
      "Sun-cured organic timothy hay with a woven grass hideout tunnel and apple-wood dental chews for rabbits and guinea pigs.",
    descAr:
      "تبن تيموثي عضوي مجفف طبيعياً مع نفق اختباء منسوج وأعواد تفاح صحية لأسنان الأرانب.",
    image: "./brand/joycraft-hero.jpg",
    price: 19.99,
    compareAt: 25.0,
    rating: 4.8,
    reviews: 73,
    variants: [
      { id: "var_smp_str", sku: "JC-SMP-HAY-STR", labelEn: "Starter Box", labelAr: "صندوق البداية", price: 19.99 },
      { id: "var_smp_mga", sku: "JC-SMP-HAY-MGA", labelEn: "Mega Box", labelAr: "صندوق كبير", price: 34.99 },
    ],
  },
  {
    id: "prod_jc_plush",
    handle: "splashduck-octoplush-buddy-duo",
    category: "dogs",
    tagEn: "Mascot Edition",
    tagAr: "إصدار جوي كرافت",
    titleEn: "SplashDuck & OctoPlush Buddy Duo",
    titleAr: "ثنائي دمى البطة والأخطبوط من جوي كرافت",
    descEn:
      "Our signature JoyCraft mascot plush duo with double-stitched reinforced seams and gentle dual squeakers for joyful play.",
    descAr:
      "دمى شخصيات جوي كرافت الرسمية بخياطة مزدوجة متينة وصفارات لطيفة لأوقات لعب آمنة ومرحة.",
    image: "./brand/joycraft-logo.jpg",
    price: 22.99,
    compareAt: 28.0,
    rating: 5.0,
    reviews: 312,
    variants: [
      { id: "var_pls_duo", sku: "JC-PLS-DUO-01", labelEn: "Duo Pack (Duck + Octopus)", labelAr: "ثنائي (بطة + أخطبوط)", price: 22.99 },
      { id: "var_pls_dck", sku: "JC-PLS-DCK-01", labelEn: "Single Duckling", labelAr: "بطة واحدة", price: 13.99 },
    ],
  },
  {
    id: "prod_jc_care",
    handle: "velvetpaws-organic-grooming-set",
    category: "care-grooming",
    tagEn: "Vet Approved",
    tagAr: "معتمد بيطرياً",
    titleEn: "VelvetPaws Organic Grooming Set",
    titleAr: "مجموعة العناية العضوية بالمخالب والفراء",
    descEn:
      "Complete botanical care trio: bamboo bristle brush, soothing chamomile coat mist, and beeswax paw-shield balm.",
    descAr:
      "ثلاثي العناية النباتي: فرشاة خيزران ناعمة، رذاذ بابونج مهدئ للفراء، وبلسم شمع العسل لحماية المخالب.",
    image: "./brand/joycraft-cover.jpg",
    price: 34.99,
    compareAt: 42.0,
    rating: 4.9,
    reviews: 129,
    variants: [
      { id: "var_car_uns", sku: "JC-CAR-GRM-UNS", labelEn: "Unscented Sensitive", labelAr: "بدون عطر للبشرة الحساسة", price: 34.99 },
      { id: "var_car_chm", sku: "JC-CAR-GRM-CHM", labelEn: "Chamomile Fresh", labelAr: "برائحة البابونج المنعشة", price: 36.99 },
    ],
  },
];
