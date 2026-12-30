/* JoyCraft x Medusa.js v2 Storefront — Rich PDP + Live Payments + Multi-Language */

(() => {
  const SVG_ICONS = {
    grid: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    bone: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/></svg>`,
    cat: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z"/><path d="M8 14v.5"/><path d="M16 14v.5"/><path d="M11.25 16.25h1.5L12 17l-.75-.75Z"/></svg>`,
    feather: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/></svg>`,
    leaf: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    spark: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  };

  const I18N = {
    en: {
      announcement: "Free US Shipping on orders over $50 | 30-Day Joy Guarantee",
      navShop: "Shop",
      navStory: "Our Story",
      navPromise: "Quality Promise",
      navJoin: "JoyClub",
      cart: "Cart",
      langLabel: "AR",
      heroEyebrow: "JoyCraft Official Pet Store",
      heroTitle: "Playful Gear & Care Crafted for Every Happy Pet",
      heroLead:
        "From enrichment puzzles for clever dogs to orthopedic cloud loungers for curious cats, birds, and bunnies, built on Medusa.js v2 open commerce.",
      heroCtaPrimary: "Shop Bestsellers",
      heroCtaSecondary: "Our Brand Story",
      metric1: "100%",
      metric1Label: "Pet-safe materials",
      metric2: "4.9/5",
      metric2Label: "Pet parent rating",
      metric3: "48h",
      metric3Label: "Fast US dispatch",
      featuredTag: "Flagship Pick",
      featuredTitle: "Golden Joy Puzzle",
      featuredSub: "Level 1 & Level 2",
      catKicker: "Browse by Companion",
      catTitle: "Shop Every Paw, Feather & Whisker",
      catDesc: "Pick your pet family to jump straight to vet-approved toys, beds, and daily care essentials.",
      prodKicker: "Medusa v2 Live Catalog",
      prodTitle: "Curated JoyCraft Favorites",
      searchPlaceholder: "Search toys, loungers, birds, care kits...",
      sortFeatured: "Sort: Featured",
      sortLow: "Price: Low to High",
      sortHigh: "Price: High to Low",
      sortRating: "Top Rated",
      statusLocal: "Catalog Ready: JoyCraft Mirror",
      statusLive: "Connected Live to JoyCraft Edge Commerce",
      showing: "Showing",
      productsWord: "products",
      addToCart: "Add to Cart",
      addedToast: "Added to your JoyCraft bag",
      emptySearch: "No matching products found. Try clearing your search or selecting All Pets.",
      storyKicker: "Crafting Joy, One Story at a Time",
      storyTitle: "Born from JoyCraft Stories, Built for Real Homes",
      storyBody:
        "Every JoyCraft product begins with one simple question: does this spark curiosity, comfort, and deeper trust between you and your pet?",
      storyBullet1: "Non-toxic, BPA-free, vegetable-dyed enrichment materials.",
      storyBullet2: "Designed around real animal behavior for dogs, cats, birds, and small pets.",
      storyBullet3: "Open headless commerce architecture powered by Medusa.js v2.",
      trust1Title: "Fast Tracked Delivery",
      trust1Body: "Orders dispatch within 48 hours with free shipping above $50.",
      trust2Title: "Vet-Approved Safety",
      trust2Body: "Every material is selected for safe chewing, digging, and resting.",
      trust3Title: "30-Day Joy Guarantee",
      trust3Body: "If your pet is not thrilled, exchange or return hassle-free.",
      trust4Title: "Secure Headless Checkout",
      trust4Body: "Supports Cards, PayPal, Bank Transfer, Wallets & Cash on Delivery.",
      newsTitle: "Join the JoyCraft Club",
      newsBody: "Get 15% off your first order plus weekly enrichment guides and early drops.",
      newsPlaceholder: "Enter your email address",
      newsBtn: "Claim 15% Off",
      newsThanks: "Welcome to JoyCraft Club! Your 15% code is JOY15.",
      drawerTitle: "Your JoyCraft Bag",
      emptyCart: "Your bag is empty. Add a toy or lounger to start crafting joy.",
      shippingAway: "away from Free US Shipping!",
      shippingUnlocked: "You unlocked Free US Shipping!",
      subtotal: "Subtotal",
      checkoutBtn: "Proceed to Checkout",
      placeOrderBtn: "Confirm & Place Order",
      paymentMethod: "Payment Method",
      checkoutDone: "Order confirmed! Our team has received your order. Reference:",
      remove: "Remove",
      chooseVariant: "Choose Option",
      specsTitle: "Specifications",
      reviewsTitle: "Customer Reviews",
      submitReview: "Post Review",
      relatedTitle: "Pets Also Love",
      pdpGuarantee: "Fast tracked shipping | 30-Day Joy Guarantee | Pet-safe materials",
      footerTag: "Playful, vet-conscious pet essentials inspired by JoyCraft storytelling.",
    },
    ar: {
      announcement: "شحن مجاني للطلبات فوق 50 دولار | ضمان سعادة 30 يوماً",
      navShop: "المتجر",
      navStory: "قصتنا",
      navPromise: "ضمان الجودة",
      navJoin: "نادي جوي",
      cart: "السلة",
      langLabel: "EN",
      heroEyebrow: "متجر جوي كرافت الرسمي للحيوانات الأليفة",
      heroTitle: "منتجات ذكية ومريحة صُممت لسعادة كل حيوان أليف",
      heroLead:
        "من ألعاب الذكاء التفاعلية للكلاب إلى الأسرة الطبية للقطط ومستلزمات الطيور والأرانب، بهوية جوي كرافت ومنظومة Medusa.js v2.",
      heroCtaPrimary: "تسوّق الأكثر مبيعاً",
      heroCtaSecondary: "تعرّف على قصتنا",
      metric1: "100%",
      metric1Label: "خامات آمنة تماماً",
      metric2: "4.9/5",
      metric2Label: "تقييم مربي الحيوانات",
      metric3: "48 ساعة",
      metric3Label: "تجهيز سريع للطلبات",
      featuredTag: "اختيارنا المميز",
      featuredTitle: "لعبة الذكاء جولدن جوي",
      featuredSub: "المستوى الأول والثاني",
      catKicker: "تصفّح حسب حيوانك الأليف",
      catTitle: "كل ما يحتاجه صديقك الصغير في مكان واحد",
      catDesc: "اختر الفئة لتصل فوراً إلى الألعاب والأسرة ومنتجات العناية المعتمدة بيطرياً.",
      prodKicker: "كتالوج Medusa v2 الحي",
      prodTitle: "مختارات جوي كرافت المفضلة",
      searchPlaceholder: "ابحث عن ألعاب، أسرة، طيور، عناية...",
      sortFeatured: "الترتيب: المميز",
      sortLow: "السعر: من الأقل للأعلى",
      sortHigh: "السعر: من الأعلى للأقل",
      sortRating: "الأعلى تقييماً",
      statusLocal: "الكتالوج جاهز محلياً",
      statusLive: "متصل مباشرة بسيرفر متجر جوي كرافت الحي",
      showing: "عرض",
      productsWord: "منتجات",
      addToCart: "أضف للسلة",
      addedToast: "تمت الإضافة إلى سلة جوي كرافت",
      emptySearch: "لا توجد منتجات مطابقة لبحثك. جرّب مسح البحث أو اختيار الكل.",
      storyKicker: "نصنع البهجة، قصة بعد قصة",
      storyTitle: "وُلدت من قصص جوي كرافت لبيوت حقيقية دافئة",
      storyBody:
        "كل منتج من جوي كرافت يبدأ بسؤال واحد: هل يضيف هذا المنتج بهجة وراحة وثقة أكبر بينك وبين حيوانك الأليف؟",
      storyBullet1: "خامات غير سامة وخالية من BPA وأصباغ نباتية آمنة.",
      storyBullet2: "مصممة وفق سلوك الحيوانات الحقيقي للكلاب والقطط والطيور والأرانب.",
      storyBullet3: "بنية تجارة إلكترونية مرنة ومفتوحة المصدر عبر Medusa.js v2.",
      trust1Title: "شحن سريع ومُتتبّع",
      trust1Body: "تجهيز الطلبات خلال 48 ساعة وشحن مجاني فوق 50 دولار.",
      trust2Title: "أمان معتمد بيطرياً",
      trust2Body: "كل خامة مختارة بعناية للمضغ الآمن والراحة اليومية.",
      trust3Title: "ضمان سعادة 30 يوماً",
      trust3Body: "استبدال أو إرجاع سهل إذا لم يعجب المنتج حيوانك الأليف.",
      trust4Title: "وسائل دفع متعددة وآمنة",
      trust4Body: "بطاقات، باي بال، تحويل بنكي، محافظ محلية، ودفع عند الاستلام.",
      newsTitle: "انضم إلى نادي جوي كرافت",
      newsBody: "احصل على خصم 15% على طلبك الأول وأدلة عناية أسبوعية حصرية.",
      newsPlaceholder: "أدخل بريدك الإلكتروني",
      newsBtn: "احصل على الخصم",
      newsThanks: "أهلاً بك في نادي جوي كرافت! كود الخصم الخاص بك هو JOY15.",
      drawerTitle: "سلة جوي كرافت",
      emptyCart: "سلتك فارغة حالياً. أضف لعبة أو سريراً لتبدأ رحلة البهجة.",
      shippingAway: "متبقية للحصول على الشحن المجاني!",
      shippingUnlocked: "مبروك! حصلت على الشحن المجاني!",
      subtotal: "الإجمالي الفرعي",
      checkoutBtn: "متابعة لإتمام الطلب",
      placeOrderBtn: "تأكيد وإرسال الطلب",
      paymentMethod: "طريقة الدفع",
      checkoutDone: "تم استلام طلبك بنجاح! رقم الطلب المرجعي:",
      remove: "حذف",
      chooseVariant: "اختر الخيار المناسب",
      specsTitle: "المواصفات الفنية",
      reviewsTitle: "آراء العملاء",
      submitReview: "إرسال التقييم",
      relatedTitle: "منتجات مشابهة قد تعجبك",
      pdpGuarantee: "شحن سريع ومُتتبع | ضمان سعادة 30 يوماً | خامات آمنة 100%",
      footerTag: "منتجات حيوانات أليفة مبهجة وموثوقة مستوحاة من عالم جوي كرافت.",
    },
  };

  const state = {
    lang: localStorage.getItem("jc_lang") || "en",
    category: "all",
    search: "",
    sort: "featured",
    products: [...window.JOYCRAFT_PRODUCTS],
    reviews: [],
    payments: {
      cod: { enabled: true, labelAr: "الدفع عند الاستلام", labelEn: "Cash on Delivery" },
    },
    selectedPayment: "cod",
    checkoutOpen: false,
    liveConnected: false,
    cart: JSON.parse(localStorage.getItem("jc_cart") || "[]"),
    activeProduct: null,
    activeVariantId: null,
    activeMediaIdx: 0,
  };

  const $ = (sel) => document.querySelector(sel);
  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  const fmtMoney = (val) => `$${Number(val).toFixed(2)}`;
  const apiBase = () => (window.JOYCRAFT_CONFIG.MEDUSA_BACKEND_URL || "").replace(/\/$/, "");

  function resolveImg(u) {
    if (!u) return "./brand/joycraft-logo.jpg";
    if (u.startsWith("/media/") && apiBase()) return `${apiBase()}${u}`;
    return u;
  }

  function toYoutubeEmbed(url) {
    if (!url) return "";
    const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/);
    return m ? `https://www.youtube.com/embed/${m[1]}` : "";
  }

  function saveCart() {
    localStorage.setItem("jc_cart", JSON.stringify(state.cart));
  }

  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2500);
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    const sortLabels = {
      featured: t("sortFeatured"),
      "price-asc": t("sortLow"),
      "price-desc": t("sortHigh"),
      rating: t("sortRating"),
    };
    $("#sortTriggerLabel").textContent = sortLabels[state.sort];
    document.querySelectorAll(".sort-option").forEach((opt) => {
      opt.querySelector("span").textContent = sortLabels[opt.getAttribute("data-value")];
    });

    $("#apiStatusBadge").textContent = state.liveConnected ? t("statusLive") : t("statusLocal");
    $("#checkoutBtn").textContent = state.checkoutOpen ? t("placeOrderBtn") : t("checkoutBtn");
    renderCategories();
    renderProducts();
    renderCart();
    renderPaymentMethods();
  }

  function renderCategories() {
    const container = $("#categoryGrid");
    container.innerHTML = "";
    window.JOYCRAFT_CATEGORIES.forEach((cat) => {
      const count =
        cat.id === "all"
          ? state.products.length
          : state.products.filter((p) => p.category === cat.id).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "category-card";
      btn.setAttribute("aria-pressed", String(state.category === cat.id));
      btn.innerHTML = `
        <span class="category-icon" aria-hidden="true">${SVG_ICONS[cat.icon] || SVG_ICONS.grid}</span>
        <span>
          <span class="category-title" style="display:block">${state.lang === "ar" ? cat.labelAr : cat.labelEn}</span>
          <span class="category-count">${count} ${t("productsWord")}</span>
        </span>
      `;
      btn.addEventListener("click", () => {
        state.category = cat.id;
        renderCategories();
        renderProducts();
      });
      container.appendChild(btn);
    });
  }

  function getFilteredProducts() {
    let list = [...state.products];
    if (state.category !== "all") list = list.filter((p) => p.category === state.category);
    if (state.search.trim()) {
      const q = state.search.trim().toLowerCase();
      list = list.filter((p) =>
        `${p.titleEn} ${p.titleAr} ${p.descEn} ${p.descAr} ${p.category}`.toLowerCase().includes(q)
      );
    }
    if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }

  function renderProducts() {
    const grid = $("#productGrid");
    const list = getFilteredProducts();
    $("#resultCount").textContent = `${t("showing")} ${list.length} ${t("productsWord")}`;
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">${t("emptySearch")}</div>`;
      return;
    }
    grid.innerHTML = "";
    list.forEach((p) => {
      const title = state.lang === "ar" ? p.titleAr : p.titleEn;
      const desc = state.lang === "ar" ? p.descAr : p.descEn;
      const tag = state.lang === "ar" ? p.tagAr : p.tagEn;
      const catObj = window.JOYCRAFT_CATEGORIES.find((c) => c.id === p.category);
      const catLabel = catObj ? (state.lang === "ar" ? catObj.labelAr : catObj.labelEn) : p.category;
      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `
        <div class="product-media" role="button" tabindex="0" aria-label="${title}">
          <img src="${resolveImg(p.image)}" alt="${title}" loading="lazy" />
          ${tag ? `<span class="product-tag">${tag}</span>` : ""}
        </div>
        <div class="product-body">
          <div class="product-category-label">${catLabel} &middot; ${p.rating.toFixed(1)} (${p.reviews})</div>
          <h3 class="product-title">${title}</h3>
          <p class="product-desc">${desc}</p>
          <div class="product-footer">
            <div>
              ${p.compareAt ? `<span class="product-price-old">${fmtMoney(p.compareAt)}</span>` : ""}
              <span class="product-price">${fmtMoney(p.price)}</span>
            </div>
            <button type="button" class="btn btn-primary add-btn">${t("addToCart")}</button>
          </div>
        </div>
      `;
      const openModal = () => openProductModal(p);
      card.querySelector(".product-media").addEventListener("click", openModal);
      card.querySelector(".product-media").addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal();
        }
      });
      card.querySelector(".product-title").addEventListener("click", openModal);
      card.querySelector(".add-btn").addEventListener("click", () => addToCart(p, p.variants[0]));
      grid.appendChild(card);
    });
  }

  function addToCart(product, variant) {
    const existing = state.cart.find((item) => item.variantId === variant.id);
    if (existing) existing.qty += 1;
    else {
      state.cart.push({
        productId: product.id,
        variantId: variant.id,
        sku: variant.sku,
        image: resolveImg(product.image),
        titleEn: product.titleEn,
        titleAr: product.titleAr,
        variantEn: variant.labelEn,
        variantAr: variant.labelAr,
        price: variant.price,
        qty: 1,
      });
    }
    saveCart();
    renderCart();
    showToast(t("addedToast"));
  }

  function renderPaymentMethods() {
    const list = $("#paymentMethodsList");
    const box = $("#paymentInstructionsBox");
    if (!list) return;

    const entries = Object.entries(state.payments || {}).filter(([, cfg]) => cfg && cfg.enabled);
    if (!entries.length) {
      entries.push(["cod", { enabled: true, labelAr: "الدفع عند الاستلام", labelEn: "Cash on Delivery" }]);
    }
    if (!entries.some(([key]) => key === state.selectedPayment)) {
      state.selectedPayment = entries[0][0];
    }

    list.innerHTML = "";
    entries.forEach(([key, cfg]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pay-option-btn";
      btn.setAttribute("aria-pressed", String(state.selectedPayment === key));
      const label = state.lang === "ar" ? cfg.labelAr || key : cfg.labelEn || key;
      btn.innerHTML = `<span>${label}</span><span>${state.selectedPayment === key ? "OK" : ""}</span>`;
      btn.addEventListener("click", () => {
        state.selectedPayment = key;
        renderPaymentMethods();
      });
      list.appendChild(btn);
    });

    const active = state.payments[state.selectedPayment] || {};
    let info = "";
    if (state.selectedPayment === "bank" && (active.bankName || active.iban)) {
      info = `${active.bankName || ""} | ${active.accountHolder || ""} | IBAN: ${active.iban || ""}`;
    } else if (state.selectedPayment === "wallet" && active.walletNumber) {
      info = `${active.providerName || ""}: ${active.walletNumber} ${
        state.lang === "ar" ? active.instructionsAr || "" : active.instructionsEn || ""
      }`;
    } else if (state.selectedPayment === "paypal" && (active.paypalMeUrl || active.email)) {
      info = `PayPal: ${active.paypalMeUrl || active.email}`;
    } else if (state.selectedPayment === "stripe") {
      info = state.lang === "ar" ? "سيتم تأكيد الدفع بالبطاقة بأمان عند المراجعة." : "Card checkout ready via Stripe.";
    } else if (state.selectedPayment === "cod") {
      info = state.lang === "ar" ? active.instructionsAr || "ادفع عند الاستلام." : active.instructionsEn || "Pay upon delivery.";
    }

    if (info) {
      box.textContent = info;
      box.hidden = false;
    } else {
      box.hidden = true;
    }
  }

  function renderCart() {
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    $("#headerCartCount").textContent = String(count);

    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const threshold = window.JOYCRAFT_CONFIG.FREE_SHIPPING_THRESHOLD || 50;
    const remaining = Math.max(0, threshold - subtotal);
    const pct = Math.min(100, Math.round((subtotal / threshold) * 100));

    $("#shippingText").textContent =
      remaining === 0 ? t("shippingUnlocked") : `${fmtMoney(remaining)} ${t("shippingAway")}`;
    $("#shippingFill").style.width = `${pct}%`;

    const body = $("#cartItemsContainer");
    const checkoutBtn = $("#checkoutBtn");
    if (!state.cart.length) {
      body.innerHTML = `<div class="empty-state">${t("emptyCart")}</div>`;
      $("#cartSubtotal").textContent = fmtMoney(0);
      checkoutBtn.disabled = true;
      state.checkoutOpen = false;
      $("#checkoutFormWrap").hidden = true;
      checkoutBtn.textContent = t("checkoutBtn");
      return;
    }

    checkoutBtn.disabled = false;
    body.innerHTML = "";
    state.cart.forEach((item) => {
      const title = state.lang === "ar" ? item.titleAr : item.titleEn;
      const variantLabel = state.lang === "ar" ? item.variantAr : item.variantEn;
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <img src="${resolveImg(item.image)}" alt="${title}" />
        <div>
          <p class="cart-item-title">${title}</p>
          <p class="cart-item-variant">${variantLabel} &middot; ${fmtMoney(item.price)}</p>
          <div class="cart-item-actions">
            <div class="qty-control">
              <button type="button" class="qty-btn" aria-label="Decrease quantity">-</button>
              <span class="qty-val">${item.qty}</span>
              <button type="button" class="qty-btn" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-btn">${t("remove")}</button>
          </div>
        </div>
      `;
      const [decBtn, incBtn] = row.querySelectorAll(".qty-btn");
      decBtn.addEventListener("click", () => {
        item.qty -= 1;
        if (item.qty <= 0) state.cart = state.cart.filter((i) => i.variantId !== item.variantId);
        saveCart();
        renderCart();
      });
      incBtn.addEventListener("click", () => {
        item.qty += 1;
        saveCart();
        renderCart();
      });
      row.querySelector(".remove-btn").addEventListener("click", () => {
        state.cart = state.cart.filter((i) => i.variantId !== item.variantId);
        saveCart();
        renderCart();
      });
      body.appendChild(row);
    });
    $("#cartSubtotal").textContent = fmtMoney(subtotal);
  }

  function openCart() {
    $("#checkoutSuccessBox").hidden = true;
    $("#cartDrawer").classList.add("open");
    $("#overlayBackdrop").classList.add("open");
    renderPaymentMethods();
  }

  function closeOverlays() {
    $("#cartDrawer").classList.remove("open");
    $("#productModal").classList.remove("open");
    $("#overlayBackdrop").classList.remove("open");
  }

  function openProductModal(product) {
    state.activeProduct = product;
    state.activeVariantId = product.variants[0]?.id;
    state.activeMediaIdx = 0;
    renderModalContent();
    $("#productModal").classList.add("open");
    $("#overlayBackdrop").classList.add("open");
  }

  function renderPdpMedia(p) {
    const media = [];
    const imgs = Array.isArray(p.images) && p.images.length ? p.images : [p.image];
    imgs.forEach((src) => media.push({ type: "image", src: resolveImg(src) }));
    if (p.videoUrl) media.push({ type: "video", src: p.videoUrl });

    const frame = $("#pdpMainFrame");
    const active = media[state.activeMediaIdx] || media[0];
    if (active.type === "video") {
      const yt = toYoutubeEmbed(active.src);
      if (yt) {
        frame.innerHTML = `<iframe src="${yt}" title="${p.titleEn}" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      } else {
        frame.innerHTML = `<video src="${active.src}" controls playsinline></video>`;
      }
    } else {
      frame.innerHTML = `<img id="modalImg" src="${active.src}" alt="${state.lang === "ar" ? p.titleAr : p.titleEn}" />`;
    }

    const thumbs = $("#pdpThumbs");
    thumbs.innerHTML = "";
    media.forEach((m, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pdp-thumb-btn";
      b.setAttribute("aria-pressed", String(idx === state.activeMediaIdx));
      b.innerHTML = m.type === "video" ? "VIDEO" : `<img src="${m.src}" alt="" />`;
      b.addEventListener("click", () => {
        state.activeMediaIdx = idx;
        renderPdpMedia(p);
      });
      thumbs.appendChild(b);
    });
  }

  function renderModalContent() {
    const p = state.activeProduct;
    if (!p) return;
    const activeVariant = p.variants.find((v) => v.id === state.activeVariantId) || p.variants[0];
    renderPdpMedia(p);

    $("#modalTitle").textContent = state.lang === "ar" ? p.titleAr : p.titleEn;
    $("#modalDesc").textContent = state.lang === "ar" ? p.descAr : p.descEn;
    $("#modalPrice").textContent = fmtMoney(activeVariant.price);
    $("#modalCompareAt").textContent = p.compareAt ? fmtMoney(p.compareAt) : "";
    $("#modalSku").textContent = activeVariant.sku;
    $("#pdpRatingRow").textContent = `${p.rating.toFixed(1)} / 5.0 (${p.reviews} ${state.lang === "ar" ? "تقييم" : "reviews"})`;
    $("#pdpStockBadge").textContent =
      (p.stock ?? 50) > 0
        ? state.lang === "ar"
          ? `متوفر في المخزون (${p.stock ?? 50})`
          : `In Stock (${p.stock ?? 50} ready to ship)`
        : state.lang === "ar"
        ? "غير متوفر حالياً"
        : "Out of stock";

    const highlights = state.lang === "ar" ? p.highlightsAr || p.highlightsEn || [] : p.highlightsEn || [];
    $("#pdpHighlights").innerHTML = highlights
      .map((h) => `<li>${SVG_ICONS.check}<span>${h}</span></li>`)
      .join("");

    const specs = p.specs || {};
    const specEntries = Object.entries(specs);
    $("#pdpSpecsTable").innerHTML = specEntries.length
      ? specEntries.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("")
      : `<tr><th>SKU</th><td>${activeVariant.sku}</td></tr>`;

    const variantWrap = $("#modalVariants");
    variantWrap.innerHTML = "";
    p.variants.forEach((v) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "variant-pill";
      btn.setAttribute("aria-pressed", String(v.id === activeVariant.id));
      btn.textContent = state.lang === "ar" ? v.labelAr : v.labelEn;
      btn.addEventListener("click", () => {
        state.activeVariantId = v.id;
        renderModalContent();
      });
      variantWrap.appendChild(btn);
    });

    // Reviews
    const revList = state.reviews.filter((r) => r.productHandle === p.handle);
    $("#pdpReviewsList").innerHTML = revList.length
      ? revList
          .slice(0, 5)
          .map(
            (r) => `
          <div class="review-card">
            <div class="review-head"><strong>${r.author}</strong><span>${r.rating}/5</span></div>
            <div style="font-size:0.85rem;color:var(--text-secondary)">${r.comment}</div>
          </div>`
          )
          .join("")
      : `<div style="font-size:0.85rem;color:var(--text-muted)">${
          state.lang === "ar" ? "كن أول من يقيّم هذا المنتج!" : "Be the first pet parent to review this product."
        }</div>`;

    // Related products
    const rel = state.products.filter((x) => x.id !== p.id).slice(0, 3);
    const relGrid = $("#pdpRelatedGrid");
    relGrid.innerHTML = "";
    rel.forEach((rp) => {
      const rc = document.createElement("button");
      rc.type = "button";
      rc.className = "pdp-related-card";
      rc.innerHTML = `
        <img src="${resolveImg(rp.image)}" alt="${state.lang === "ar" ? rp.titleAr : rp.titleEn}" />
        <strong style="font-size:0.78rem">${state.lang === "ar" ? rp.titleAr : rp.titleEn}</strong>
        <span style="font-size:0.78rem;color:var(--jc-navy-900);font-weight:800">${fmtMoney(rp.price)}</span>
      `;
      rc.addEventListener("click", () => openProductModal(rp));
      relGrid.appendChild(rc);
    });
  }

  async function hydrateFromMedusa() {
    const base = apiBase();
    const key = window.JOYCRAFT_CONFIG.MEDUSA_PUBLISHABLE_KEY || "";
    if (!base) return;
    try {
      let res = await fetch(`${base}/store/bootstrap`, {
        headers: key ? { "x-publishable-api-key": key } : {},
      });
      if (!res.ok) res = await fetch(`${base}/store/products`);
      if (!res.ok) return;
      const data = await res.json();

      if (Array.isArray(data.categories) && data.categories.length) {
        window.JOYCRAFT_CATEGORIES = data.categories;
      }
      if (data.settings) {
        if (data.settings.announcementEn) I18N.en.announcement = data.settings.announcementEn;
        if (data.settings.announcementAr) I18N.ar.announcement = data.settings.announcementAr;
        if (data.settings.freeShippingThreshold != null) {
          window.JOYCRAFT_CONFIG.FREE_SHIPPING_THRESHOLD = Number(data.settings.freeShippingThreshold);
        }
      }
      if (data.payments) state.payments = data.payments;
      if (Array.isArray(data.reviews)) state.reviews = data.reviews;

      if (Array.isArray(data.products) && data.products.length) {
        state.products = data.products.map((mp) => {
          const local = window.JOYCRAFT_PRODUCTS.find((lp) => lp.handle === mp.handle);
          const meta = mp.metadata || {};
          const firstPrice =
            mp.variants?.[0]?.calculated_price?.calculated_amount ??
            mp.variants?.[0]?.prices?.[0]?.amount;
          const unitPrice = firstPrice != null ? firstPrice / 100 : local?.price || 24.99;
          const images = Array.isArray(mp.images) && mp.images.length ? mp.images : [mp.thumbnail || local?.image || "./brand/joycraft-logo.jpg"];
          return {
            id: mp.id,
            handle: mp.handle,
            category: meta.category || local?.category || "dogs",
            tagEn: meta.tagEn || local?.tagEn || "Live",
            tagAr: meta.tagAr || local?.tagAr || "متاح",
            titleEn: mp.title || local?.titleEn || "JoyCraft Product",
            titleAr: meta.titleAr || local?.titleAr || mp.title,
            descEn: mp.description || local?.descEn || "",
            descAr: meta.descAr || local?.descAr || mp.description || "",
            image: images[0],
            images,
            videoUrl: meta.videoUrl || "",
            highlightsEn: Array.isArray(meta.highlightsEn) ? meta.highlightsEn : [],
            highlightsAr: Array.isArray(meta.highlightsAr) ? meta.highlightsAr : [],
            specs: meta.specs || {},
            stock: meta.stock ?? 50,
            price: unitPrice,
            compareAt: meta.compareAt ?? local?.compareAt ?? null,
            rating: meta.rating || local?.rating || 4.9,
            reviews: meta.reviews || local?.reviews || 64,
            variants:
              mp.variants?.map((v) => ({
                id: v.id,
                sku: v.sku || v.id,
                labelEn: v.title,
                labelAr: v.titleAr || v.title,
                price:
                  v.calculated_price?.calculated_amount != null
                    ? v.calculated_price.calculated_amount / 100
                    : v.prices?.[0]?.amount != null
                    ? v.prices[0].amount / 100
                    : unitPrice,
              })) || local?.variants || [],
          };
        });
      }
      state.liveConnected = true;
      applyTranslations();
    } catch {
      // Fallback cleanly to mirror
    }
  }

  function initCustomSortDropdown() {
    const trigger = $("#sortTrigger");
    const menu = $("#sortMenu");
    const close = () => {
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
    };
    trigger.addEventListener("click", () => {
      const open = menu.hidden;
      menu.hidden = !open;
      trigger.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll(".sort-option").forEach((opt) => {
      opt.addEventListener("click", () => {
        state.sort = opt.getAttribute("data-value");
        menu.querySelectorAll(".sort-option").forEach((o) =>
          o.setAttribute("aria-selected", String(o === opt))
        );
        close();
        applyTranslations();
      });
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#sortDropdown")) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        close();
        closeOverlays();
      }
    });
  }

  function initEvents() {
    $("#langToggleBtn").addEventListener("click", () => {
      state.lang = state.lang === "en" ? "ar" : "en";
      localStorage.setItem("jc_lang", state.lang);
      applyTranslations();
    });
    $("#searchInput").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderProducts();
    });
    $("#cartOpenBtn").addEventListener("click", openCart);
    $("#cartCloseBtn").addEventListener("click", closeOverlays);
    $("#modalCloseBtn").addEventListener("click", closeOverlays);
    $("#overlayBackdrop").addEventListener("click", closeOverlays);

    $("#modalAddBtn").addEventListener("click", () => {
      const p = state.activeProduct;
      if (!p) return;
      const v = p.variants.find((x) => x.id === state.activeVariantId) || p.variants[0];
      addToCart(p, v);
      closeOverlays();
      openCart();
    });

    $("#pdpReviewForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const p = state.activeProduct;
      if (!p) return;
      const author = $("#revAuthor").value.trim();
      const comment = $("#revComment").value.trim();
      if (!author || !comment) return;
      const rev = { productHandle: p.handle, author, rating: 5, comment };
      if (apiBase() && state.liveConnected) {
        try {
          const r = await fetch(`${apiBase()}/store/reviews`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(rev),
          });
          if (r.ok) {
            const d = await r.json();
            state.reviews.unshift(d.review);
          }
        } catch {
          state.reviews.unshift({ ...rev, id: `local_${Date.now()}` });
        }
      } else {
        state.reviews.unshift({ ...rev, id: `local_${Date.now()}` });
      }
      $("#revAuthor").value = "";
      $("#revComment").value = "";
      renderModalContent();
      showToast(state.lang === "ar" ? "تم نشر تقييمك بنجاح!" : "Review posted!");
    });

    $("#checkoutBtn").addEventListener("click", async () => {
      if (!state.cart.length) return;
      const errBox = $("#checkoutErrorBox");
      if (!state.checkoutOpen) {
        state.checkoutOpen = true;
        $("#checkoutFormWrap").hidden = false;
        $("#checkoutBtn").textContent = t("placeOrderBtn");
        if (errBox) errBox.style.display = "none";
        renderPaymentMethods();
        return;
      }

      const customer = {
        name: $("#coName").value.trim(),
        email: $("#coEmail").value.trim(),
        phone: $("#coPhone").value.trim(),
        country: $("#coCountry").value.trim(),
        state: $("#coState").value.trim(),
        city: $("#coCity").value.trim(),
        postalCode: $("#coPostal").value.trim(),
        addressLine1: $("#coAddress1").value.trim(),
        addressLine2: $("#coAddress2").value.trim(),
        notes: $("#coNotes").value.trim(),
      };

      const isAr = state.lang === "ar";
      const missing = [];
      if (customer.name.length < 3) missing.push(isAr ? "الاسم الكامل" : "Full Name");
      if (!customer.email.includes("@")) missing.push(isAr ? "البريد الإلكتروني" : "Valid Email");
      if (customer.phone.replace(/\D/g, "").length < 7) missing.push(isAr ? "رقم الهاتف بمفتاح الدولة" : "Phone Number");
      if (!customer.country) missing.push(isAr ? "الدولة" : "Country");
      if (!customer.state) missing.push(isAr ? "الولاية / المحافظة" : "State / Province");
      if (!customer.city) missing.push(isAr ? "المدينة" : "City");
      if (!customer.postalCode) missing.push(isAr ? "الرمز البريدي" : "ZIP / Postal Code");
      if (customer.addressLine1.length < 4) missing.push(isAr ? "الشارع ورقم المبنى" : "Street Address");

      if (missing.length) {
        errBox.textContent = isAr
          ? `يرجى استكمال بيانات الشحن المطلوبة: ${missing.join("، ")}`
          : `Please complete required shipping fields: ${missing.join(", ")}`;
        errBox.style.display = "block";
        return;
      }
      errBox.style.display = "none";

      $("#checkoutBtn").disabled = true;
      let ref = "";
      if (apiBase() && state.liveConnected) {
        try {
          const res = await fetch(`${apiBase()}/store/orders`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              items: state.cart,
              payment_method: state.selectedPayment,
              customer,
            }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) {
            errBox.textContent = data.error || (isAr ? "تعذر تسجيل الطلب، تأكد من البيانات." : "Could not submit order.");
            errBox.style.display = "block";
            $("#checkoutBtn").disabled = false;
            return;
          }
          ref = data.order?.id || "";
        } catch {
          errBox.textContent = isAr ? "تعذر الاتصال بالسيرفر، حاول مرة أخرى." : "Network error, please retry.";
          errBox.style.display = "block";
          $("#checkoutBtn").disabled = false;
          return;
        }
      } else {
        ref = `JC-${Math.floor(100000 + Math.random() * 900000)}`;
      }

      $("#checkoutSuccessBox").textContent = `${t("checkoutDone")} ${ref}`;
      $("#checkoutSuccessBox").hidden = false;
      state.cart = [];
      state.checkoutOpen = false;
      saveCart();
      renderCart();
    });

    $("#newsletterForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = $("#newsletterEmail");
      const email = input.value.trim();
      if (!email) return;
      if (apiBase() && state.liveConnected) {
        try {
          await fetch(`${apiBase()}/store/newsletter`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
          });
        } catch {
          // non-blocking
        }
      }
      $("#newsletterMsg").textContent = t("newsThanks");
      $("#newsletterMsg").hidden = false;
      input.value = "";
    });

    initCustomSortDropdown();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initEvents();
    applyTranslations();
    hydrateFromMedusa();
  });
})();
