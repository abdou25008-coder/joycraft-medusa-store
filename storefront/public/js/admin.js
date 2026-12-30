/* JoyCraft Store Comprehensive Admin Panel Logic */

(() => {
  const ICON_CHOICES = [
    { id: "grid", label: "الكل" },
    { id: "bone", label: "عظم / كلاب" },
    { id: "cat", label: "قطط" },
    { id: "feather", label: "طيور" },
    { id: "leaf", label: "نبات / أرانب" },
    { id: "spark", label: "عناية" },
  ];

  const ORDER_STATUSES = [
    { id: "pending", label: "قيد الانتظار" },
    { id: "processing", label: "قيد التجهيز" },
    { id: "shipped", label: "تم الشحن" },
    { id: "completed", label: "مكتمل" },
  ];

  const API_BASE = window.location.hostname.endsWith(".pages.dev")
    ? "https://joycraft-store.abdou25008.workers.dev"
    : "";

  const state = {
    pin: sessionStorage.getItem("jc_admin_pin") || "",
    products: [],
    categories: [],
    orders: [],
    newsletter: [],
    settings: {},
    payments: {},
    suppliers: {},
    activeCategoryPick: "dogs",
  };

  const $ = (s) => document.querySelector(s);

  function resolveMediaUrl(u) {
    if (!u) return "./brand/joycraft-logo.jpg";
    if (u.startsWith("/media/") && API_BASE) return `${API_BASE}${u}`;
    return u;
  }

  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function api(path, options = {}) {
    const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
    if (state.pin) headers["x-joycraft-pin"] = state.pin;
    const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  }

  const formatMoney = (v) => `$${Number(v || 0).toFixed(2)}`;
  const getUnitPrice = (p) => {
    const amt = p.variants?.[0]?.prices?.[0]?.amount;
    return amt != null ? amt / 100 : Number(p.price || 0);
  };

  async function loadAll() {
    const data = await api("/admin/data");
    state.products = data.products || [];
    state.categories = data.categories || [];
    state.orders = data.orders || [];
    state.newsletter = data.newsletter || [];
    state.settings = data.settings || {};
    state.payments = data.payments || {};
    state.suppliers = data.suppliers || {};

    $("#kpiProducts").textContent = String(state.products.length);
    $("#kpiCategories").textContent = String(state.categories.length);
    $("#kpiOrders").textContent = String(state.orders.length);
    $("#kpiSubscribers").textContent = String(state.newsletter.length);

    renderProducts();
    renderCategories();
    renderOrders();
    renderSubscribers();
    renderSettings();
    renderPayments();
    renderSuppliers();
  }

  function renderProducts() {
    const list = $("#adminProductsList");
    if (!state.products.length) {
      list.innerHTML = `<div class="empty-state" style="grid-column:1/-1">لا توجد منتجات بعد.</div>`;
      return;
    }
    list.innerHTML = "";
    state.products.forEach((p) => {
      const meta = p.metadata || {};
      const titleAr = meta.titleAr || p.title;
      const cat = state.categories.find((c) => c.id === meta.category);
      const catName = cat ? cat.labelAr : meta.category || "عام";
      const imgCount = Array.isArray(p.images) ? p.images.length : 1;
      const card = document.createElement("article");
      card.className = "admin-prod-card";
      card.innerHTML = `
        <img src="${resolveMediaUrl(p.thumbnail)}" alt="${titleAr}" class="admin-prod-thumb" />
        <div>
          <h3 class="admin-prod-name">${titleAr}</h3>
          <p class="admin-prod-meta">${p.title} &middot; ${catName} &middot; ${formatMoney(getUnitPrice(p))} &middot; ${imgCount} صور</p>
          <div class="admin-prod-actions">
            <button type="button" class="btn btn-primary btn-sm edit-prod-btn">تعديل المعرض والفيديو</button>
            <button type="button" class="btn btn-danger btn-sm del-prod-btn">حذف</button>
          </div>
        </div>
      `;
      card.querySelector(".edit-prod-btn").addEventListener("click", () => openProductModal(p));
      card.querySelector(".del-prod-btn").addEventListener("click", async () => {
        if (!window.confirm(`هل أنت متأكد من حذف "${titleAr}"؟`)) return;
        try {
          await api(`/admin/products/${encodeURIComponent(p.id)}`, { method: "DELETE" });
          showToast("تم حذف المنتج وتحديث المتجر الحي");
          await loadAll();
        } catch (err) {
          showToast(err.message);
        }
      });
      list.appendChild(card);
    });
  }

  function renderCategoryPills() {
    const wrap = $("#editCategoryPills");
    wrap.innerHTML = "";
    state.categories
      .filter((c) => c.id !== "all")
      .forEach((c) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-pill";
        btn.setAttribute("aria-pressed", String(state.activeCategoryPick === c.id));
        btn.textContent = `${c.labelAr} (${c.labelEn})`;
        btn.addEventListener("click", () => {
          state.activeCategoryPick = c.id;
          renderCategoryPills();
        });
        wrap.appendChild(btn);
      });
  }

  function openProductModal(prod = null) {
    const meta = prod?.metadata || {};
    const firstVar = prod?.variants?.[0] || {};
    const gallery = Array.isArray(prod?.images) && prod.images.length
      ? prod.images
      : prod?.thumbnail
      ? [prod.thumbnail]
      : ["./brand/joycraft-logo.jpg"];

    $("#prodModalTitle").textContent = prod ? "تعديل المنتج والمعرض والفيديو" : "إضافة منتج جديد";
    $("#editProdId").value = prod?.id || "";
    $("#editGalleryUrls").value = gallery.join("\n");
    $("#editImagePreview").src = resolveMediaUrl(gallery[0]);
    $("#editVideoUrl").value = meta.videoUrl || "";
    $("#editTitleAr").value = meta.titleAr || "";
    $("#editTitleEn").value = prod?.title || "";
    $("#editDescAr").value = meta.descAr || "";
    $("#editDescEn").value = prod?.description || "";
    $("#editHighlightsAr").value = (meta.highlightsAr || []).join("\n");
    $("#editHighlightsEn").value = (meta.highlightsEn || []).join("\n");
    $("#editSpecs").value = Object.entries(meta.specs || {})
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");
    $("#editPrice").value = prod ? getUnitPrice(prod).toFixed(2) : "";
    $("#editCompareAt").value = meta.compareAt != null ? Number(meta.compareAt).toFixed(2) : "";
    $("#editTagAr").value = meta.tagAr || "";
    $("#editTagEn").value = meta.tagEn || "";
    $("#editStock").value = meta.stock ?? 50;
    $("#editSupplierUrl").value = meta.supplierUrl || "";
    $("#editSku").value = firstVar.sku || "";
    $("#editVariantTitle").value = firstVar.title || "Standard";
    $("#uploadStatus").textContent = "يمكنك رفع عدة صور دفعة واحدة وتُحفظ تلقائياً";

    const fallbackCat = state.categories.find((c) => c.id !== "all")?.id || "dogs";
    state.activeCategoryPick = meta.category || fallbackCat;
    renderCategoryPills();

    $("#adminBackdrop").hidden = false;
    $("#productEditModal").hidden = false;
  }

  function closeProductModal() {
    $("#adminBackdrop").hidden = true;
    $("#productEditModal").hidden = true;
  }

  function compressImageToDataUrl(file, maxSize = 900, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = () => reject(new Error("تعذر قراءة الصورة"));
        img.src = reader.result;
      };
      reader.onerror = () => reject(new Error("تعذر فتح الملف"));
      reader.readAsDataURL(file);
    });
  }

  function setToggle(id, enabled) {
    const el = $(id);
    if (!el) return;
    el.setAttribute("aria-pressed", String(Boolean(enabled)));
    el.textContent = enabled ? "مفعّل" : "معطّل";
  }

  function wireToggle(id) {
    const el = $(id);
    if (!el) return;
    el.addEventListener("click", () => {
      const next = el.getAttribute("aria-pressed") !== "true";
      setToggle(id, next);
    });
  }

  function renderPayments() {
    const p = state.payments || {};
    setToggle("#togglePayCod", p.cod?.enabled ?? true);
    $("#codInstAr").value = p.cod?.instructionsAr || "ادفع نقداً أو بالبطاقة عند استلام طلبك.";

    setToggle("#togglePayStripe", p.stripe?.enabled ?? false);
    $("#stripePub").value = p.stripe?.publishableKey || "";
    $("#stripeSec").value = p.stripe?.secretKey || "";

    setToggle("#togglePayPaypal", p.paypal?.enabled ?? false);
    $("#paypalEmail").value = p.paypal?.email || "";
    $("#paypalMe").value = p.paypal?.paypalMeUrl || "";

    setToggle("#togglePayBank", p.bank?.enabled ?? false);
    $("#bankName").value = p.bank?.bankName || "";
    $("#bankHolder").value = p.bank?.accountHolder || "";
    $("#bankIban").value = p.bank?.iban || "";
    $("#bankSwift").value = p.bank?.swift || "";

    setToggle("#togglePayWallet", p.wallet?.enabled ?? false);
    $("#walletProvider").value = p.wallet?.providerName || "InstaPay / Vodafone Cash";
    $("#walletNumber").value = p.wallet?.walletNumber || "";
    $("#walletInstAr").value = p.wallet?.instructionsAr || "";
  }

  function renderSuppliers() {
    const s = state.suppliers || {};
    $("#supMarkup").value = s.markupMultiplier ?? 2.5;
    $("#supWebhookSecret").value = s.webhook?.secretToken || "JC-SYNC-2026";
    $("#aliAppKey").value = s.aliexpress?.appKey || "";
    $("#aliAppSecret").value = s.aliexpress?.appSecret || "";
    $("#aliAccessToken").value = s.aliexpress?.accessToken || "";
    $("#cjEmail").value = s.cjdropshipping?.email || "";
    $("#cjApiKey").value = s.cjdropshipping?.apiKey || "";

    const logsWrap = $("#supplierLogsList");
    const logs = Array.isArray(s.logs) ? s.logs : [];
    logsWrap.innerHTML = logs.length
      ? logs
          .map(
            (l) => `
          <div class="order-card" style="padding:0.75rem 1rem">
            <div class="order-head">
              <strong>${l.source}</strong>
              <span class="status-pill">إضافة: ${l.added || 0} | تحديث: ${l.updated || 0}</span>
            </div>
            <span style="font-size:0.75rem;color:var(--text-muted)">${new Date(l.at).toLocaleString("ar-EG")}</span>
          </div>`
          )
          .join("")
      : `<div class="empty-state">لا توجد عمليات استيراد مسجلة بعد.</div>`;
  }

  function renderCategories() {
    const list = $("#adminCategoriesList");
    list.innerHTML = "";
    state.categories.forEach((cat, idx) => {
      const row = document.createElement("div");
      row.className = "cat-row";
      row.innerHTML = `
        <div class="field">
          <label>المعرّف (إنجليزي)</label>
          <input type="text" data-field="id" value="${cat.id}" ${cat.id === "all" ? "disabled" : ""} />
        </div>
        <div class="field">
          <label>اسم القسم (عربي)</label>
          <input type="text" data-field="labelAr" value="${cat.labelAr}" />
        </div>
        <div class="field">
          <label>اسم القسم (إنجليزي)</label>
          <input type="text" data-field="labelEn" value="${cat.labelEn}" />
        </div>
        <div>
          <button type="button" class="btn btn-danger btn-sm del-cat-btn" ${cat.id === "all" ? "disabled" : ""}>حذف</button>
        </div>
        <div class="field" style="grid-column:1/-1">
          <label>الأيقونة</label>
          <div class="pill-group icon-pick-group"></div>
        </div>
      `;
      row.querySelectorAll("input[data-field]").forEach((inp) => {
        inp.addEventListener("input", () => {
          state.categories[idx][inp.dataset.field] = inp.value;
        });
      });
      const iconGroup = row.querySelector(".icon-pick-group");
      ICON_CHOICES.forEach((ic) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "choice-pill";
        b.setAttribute("aria-pressed", String((cat.icon || "grid") === ic.id));
        b.textContent = ic.label;
        b.addEventListener("click", () => {
          state.categories[idx].icon = ic.id;
          renderCategories();
        });
        iconGroup.appendChild(b);
      });
      row.querySelector(".del-cat-btn").addEventListener("click", () => {
        state.categories.splice(idx, 1);
        renderCategories();
      });
      list.appendChild(row);
    });
  }

  function formatShippingLabel(o) {
    const c = o.customer || {};
    const addr = c.addressLine1 || c.address || "";
    const items = (o.items || []).map((it) => `${it.titleEn || it.titleAr} x${it.qty} (${it.sku || "-"})`).join(" | ");
    return [
      `Order: ${o.id} | Total: $${Number(o.total || 0).toFixed(2)} | Payment: ${o.payment_method || "cod"}`,
      `Name: ${c.name || "-"}`,
      `Phone: ${c.phone || "-"}`,
      `Email: ${c.email || "-"}`,
      `Address: ${addr}${c.addressLine2 ? ", " + c.addressLine2 : ""}`,
      `City/State/ZIP: ${c.city || "-"}, ${c.state || "-"} ${c.postalCode || "-"}`,
      `Country: ${c.country || "-"}`,
      c.notes ? `Courier Notes: ${c.notes}` : null,
      `Items: ${items}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function renderOrders() {
    const list = $("#adminOrdersList");
    if (!state.orders.length) {
      list.innerHTML = `<div class="empty-state">لا توجد طلبات واردة حتى الآن.</div>`;
      return;
    }
    list.innerHTML = "";
    state.orders.forEach((o) => {
      const card = document.createElement("div");
      card.className = "order-card";
      const itemsText = (o.items || [])
        .map((it) => `${it.titleAr || it.titleEn} x${it.qty} (${formatMoney(it.price)})`)
        .join(" | ");
      const c = o.customer || {};
      const hasCustomer = Boolean(c.name || c.phone || c.email || c.addressLine1 || c.address);
      const dateStr = o.created_at ? new Date(o.created_at).toLocaleString("ar-EG") : "";
      const addrHtml = hasCustomer
        ? `<div style="background:var(--surface-card);border:1px solid var(--border-subtle);border-radius:0.75rem;padding:0.75rem;font-size:0.82rem;display:grid;gap:0.25rem">
            <div style="font-weight:800;color:var(--jc-navy-900);margin-bottom:0.2rem">بيانات الشحن والعميل (جاهزة لشركة الشحن)</div>
            <div><strong>الاسم:</strong> ${c.name || "-"}</div>
            <div><strong>الهاتف / واتساب:</strong> <span dir="ltr">${c.phone || "-"}</span></div>
            <div><strong>البريد:</strong> <span dir="ltr">${c.email || "-"}</span></div>
            <div><strong>الدولة / الولاية / المدينة:</strong> ${c.country || "-"} | ${c.state || "-"} | ${c.city || "-"}</div>
            <div><strong>الرمز البريدي:</strong> <span dir="ltr">${c.postalCode || "-"}</span></div>
            <div><strong>العنوان التفصيلي:</strong> ${c.addressLine1 || c.address || "-"}${c.addressLine2 ? " — " + c.addressLine2 : ""}</div>
            ${c.notes ? `<div><strong>ملاحظات للمندوب:</strong> ${c.notes}</div>` : ""}
            <div style="margin-top:0.35rem"><button type="button" class="btn btn-secondary btn-sm copy-label-btn">نسخ بوليصة الشحن</button></div>
          </div>`
        : `<div style="background:var(--surface-subtle);border:1px solid var(--border-subtle);border-radius:0.65rem;padding:0.6rem 0.85rem;font-size:0.78rem;color:var(--text-muted)">طلب تجريبي سابق (تم قبل تفعيل نموذج بيانات الشحن الإلزامي). جميع الطلبات الجديدة تتطلب الآن كامل بيانات الشحن.</div>`;

      card.innerHTML = `
        <div class="order-head">
          <div>
            <strong>${o.id}</strong>
            <span class="status-pill" style="margin-inline-start:0.4rem">${o.payment_method || "cod"}</span>
            <span style="color:var(--text-muted);font-size:0.76rem;margin-inline-start:0.4rem">${dateStr}</span>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem">
            <span class="status-pill ${o.status === "completed" ? "completed" : ""}">${o.status}</span>
            <strong>${formatMoney(o.total)}</strong>
          </div>
        </div>
        ${addrHtml}
        <div style="font-size:0.84rem;color:var(--text-secondary)"><strong>المنتجات:</strong> ${itemsText}</div>
        <div class="pill-group status-group"></div>
      `;

      const copyBtn = card.querySelector(".copy-label-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(formatShippingLabel(o));
            showToast(`تم نسخ بوليصة الشحن للطلب ${o.id}`);
          } catch {
            showToast("تعذر النسخ التلقائي");
          }
        });
      }

      const sg = card.querySelector(".status-group");
      ORDER_STATUSES.forEach((st) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "choice-pill";
        b.setAttribute("aria-pressed", String(o.status === st.id));
        b.textContent = st.label;
        b.addEventListener("click", async () => {
          try {
            await api(`/admin/orders/${encodeURIComponent(o.id)}/status`, {
              method: "POST",
              body: JSON.stringify({ status: st.id }),
            });
            showToast(`تم تحديث حالة الطلب ${o.id}`);
            await loadAll();
          } catch (err) {
            showToast(err.message);
          }
        });
        sg.appendChild(b);
      });
      list.appendChild(card);
    });
  }

  function renderSubscribers() {
    const list = $("#adminSubscribersList");
    list.innerHTML = state.newsletter.length
      ? state.newsletter
          .map(
            (s) => `
          <div class="order-card" style="padding:0.85rem 1rem">
            <div class="order-head">
              <strong>${s.email}</strong>
              <span class="status-pill">${s.code || "JOY15"}</span>
            </div>
          </div>`
          )
          .join("")
      : `<div class="empty-state">لا يوجد مشتركون بعد.</div>`;
  }

  function renderSettings() {
    $("#setStoreName").value = state.settings.storeName || "JoyCraft Pet Store";
    $("#setAnnounceAr").value = state.settings.announcementAr || "";
    $("#setAnnounceEn").value = state.settings.announcementEn || "";
    $("#setFreeShip").value = state.settings.freeShippingThreshold ?? 50;
    $("#setEmail").value = state.settings.supportEmail || "support@joycraft.shop";
  }

  function showApp() {
    $("#loginView").hidden = true;
    $("#adminApp").hidden = false;
  }

  function showLogin(msg = "") {
    $("#adminApp").hidden = true;
    $("#loginView").hidden = false;
    const err = $("#loginError");
    if (msg) {
      err.textContent = msg;
      err.hidden = false;
    } else err.hidden = true;
  }

  function initEvents() {
    const tabBtns = document.querySelectorAll(".tab-btn");
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        tabBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        document.querySelectorAll('[id^="panel-"]').forEach((p) => {
          p.hidden = p.id !== `panel-${target}`;
        });
      });
    });

    ["#togglePayCod", "#togglePayStripe", "#togglePayPaypal", "#togglePayBank", "#togglePayWallet"].forEach(wireToggle);

    $("#loginForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const pin = $("#pinInput").value.trim();
      try {
        await api("/admin/login", { method: "POST", body: JSON.stringify({ pin }) });
        state.pin = pin;
        sessionStorage.setItem("jc_admin_pin", pin);
        showApp();
        await loadAll();
      } catch {
        showLogin("رمز الدخول غير صحيح. الرمز الافتراضي هو JC-2026.");
      }
    });

    $("#logoutBtn").addEventListener("click", () => {
      state.pin = "";
      sessionStorage.removeItem("jc_admin_pin");
      showLogin();
    });

    $("#addProductBtn").addEventListener("click", () => openProductModal(null));
    $("#closeProdModalBtn").addEventListener("click", closeProductModal);
    $("#cancelProdModalBtn").addEventListener("click", closeProductModal);
    $("#adminBackdrop").addEventListener("click", closeProductModal);

    $("#editGalleryUrls").addEventListener("input", () => {
      const first = $("#editGalleryUrls").value.split("\n").map((x) => x.trim()).filter(Boolean)[0];
      if (first) $("#editImagePreview").src = resolveMediaUrl(first);
    });

    $("#editImageFile").addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      $("#uploadStatus").textContent = `جارٍ رفع ${files.length} صورة إلى Cloudflare KV...`;
      const existing = $("#editGalleryUrls").value.split("\n").map((x) => x.trim()).filter(Boolean);
      for (const file of files) {
        try {
          const dataUrl = await compressImageToDataUrl(file);
          const res = await api("/admin/upload", { method: "POST", body: JSON.stringify({ dataUrl }) });
          existing.push(res.url);
        } catch (err) {
          showToast(err.message);
        }
      }
      $("#editGalleryUrls").value = existing.join("\n");
      if (existing[0]) $("#editImagePreview").src = resolveMediaUrl(existing[0]);
      $("#uploadStatus").textContent = `تم رفع الصور بنجاح! عدد صور المعرض الآن: ${existing.length}`;
      showToast("تمت إضافة الصور إلى معرض المنتج");
      e.target.value = "";
    });

    $("#productEditForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const existingId = $("#editProdId").value.trim();
      const id = existingId || `prod_jc_${Date.now()}`;
      const existingProd = state.products.find((p) => p.id === id);
      const priceNum = Number($("#editPrice").value || 0);
      const compareVal = $("#editCompareAt").value.trim();
      const titleEn = $("#editTitleEn").value.trim();
      const titleAr = $("#editTitleAr").value.trim();
      const gallery = $("#editGalleryUrls")
        .value.split("\n")
        .map((x) => x.trim())
        .filter(Boolean);
      const finalImages = gallery.length ? gallery : ["./brand/joycraft-logo.jpg"];

      const specs = {};
      $("#editSpecs")
        .value.split("\n")
        .map((x) => x.trim())
        .filter(Boolean)
        .forEach((line) => {
          const idx = line.indexOf(":");
          if (idx > 0) specs[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
        });

      const sku = $("#editSku").value.trim() || `JC-${Date.now().toString().slice(-6)}`;
      const varTitle = $("#editVariantTitle").value.trim() || "Standard";
      const updatedVariants = existingProd?.variants?.length
        ? existingProd.variants.map((v, i) =>
            i === 0
              ? { ...v, sku, title: varTitle, prices: [{ amount: Math.round(priceNum * 100), currency_code: "usd" }] }
              : v
          )
        : [
            {
              id: `var_${Date.now()}`,
              sku,
              title: varTitle,
              titleAr: varTitle,
              prices: [{ amount: Math.round(priceNum * 100), currency_code: "usd" }],
            },
          ];

      const product = {
        id,
        handle:
          existingProd?.handle ||
          titleEn.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") ||
          id,
        title: titleEn,
        description: $("#editDescEn").value.trim(),
        thumbnail: finalImages[0],
        images: finalImages,
        metadata: {
          ...(existingProd?.metadata || {}),
          category: state.activeCategoryPick,
          titleAr,
          descAr: $("#editDescAr").value.trim(),
          tagAr: $("#editTagAr").value.trim(),
          tagEn: $("#editTagEn").value.trim(),
          compareAt: compareVal ? Number(compareVal) : null,
          stock: Number($("#editStock").value || 50),
          videoUrl: $("#editVideoUrl").value.trim(),
          supplierUrl: $("#editSupplierUrl").value.trim(),
          highlightsAr: $("#editHighlightsAr").value.split("\n").map((x) => x.trim()).filter(Boolean),
          highlightsEn: $("#editHighlightsEn").value.split("\n").map((x) => x.trim()).filter(Boolean),
          specs,
          rating: existingProd?.metadata?.rating || 5.0,
          reviews: existingProd?.metadata?.reviews || 12,
        },
        variants: updatedVariants,
      };

      try {
        await api("/admin/products", { method: "POST", body: JSON.stringify({ product }) });
        closeProductModal();
        showToast("تم حفظ المنتج والمعرض ونشره فوراً!");
        await loadAll();
      } catch (err) {
        showToast(err.message);
      }
    });

    $("#supplierImportForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const url = $("#impUrl").value.trim();
      const costPrice = Number($("#impCost").value || 12);
      $("#impStatus").textContent = "جارٍ الاستيراد وحساب سعر البيع...";
      try {
        const res = await api("/admin/suppliers/import", {
          method: "POST",
          body: JSON.stringify({ url, costPrice }),
        });
        $("#impUrl").value = "";
        $("#impStatus").textContent = res.fetchedMeta
          ? "تم سحب البيانات وإضافة المنتج إلى المتجر بنجاح!"
          : "تم إنشاء مسودة المنتج من رابط المورد بنجاح — يمكنك تعديل صورها ووصفها الآن.";
        showToast("تم استيراد المنتج بنجاح");
        await loadAll();
      } catch (err) {
        $("#impStatus").textContent = err.message;
        showToast(err.message);
      }
    });

    $("#suppliersConfigForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const suppliers = {
        markupMultiplier: Number($("#supMarkup").value || 2.5),
        autoSync: true,
        aliexpress: {
          ...(state.suppliers.aliexpress || {}),
          enabled: Boolean($("#aliAppKey").value.trim()),
          appKey: $("#aliAppKey").value.trim(),
          appSecret: $("#aliAppSecret").value.trim(),
          accessToken: $("#aliAccessToken").value.trim(),
        },
        cjdropshipping: {
          ...(state.suppliers.cjdropshipping || {}),
          enabled: Boolean($("#cjApiKey").value.trim()),
          email: $("#cjEmail").value.trim(),
          apiKey: $("#cjApiKey").value.trim(),
        },
        webhook: {
          ...(state.suppliers.webhook || {}),
          enabled: true,
          secretToken: $("#supWebhookSecret").value.trim() || "JC-SYNC-2026",
        },
      };
      try {
        await api("/admin/suppliers", { method: "POST", body: JSON.stringify({ suppliers }) });
        showToast("تم حفظ إعدادات الموردين و AliExpress بنجاح!");
        await loadAll();
      } catch (err) {
        showToast(err.message);
      }
    });

    $("#paymentsForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const payments = {
        cod: {
          enabled: $("#togglePayCod").getAttribute("aria-pressed") === "true",
          labelAr: "الدفع عند الاستلام",
          labelEn: "Cash on Delivery",
          instructionsAr: $("#codInstAr").value.trim(),
          instructionsEn: "Pay in cash or card when your order arrives.",
        },
        stripe: {
          enabled: $("#togglePayStripe").getAttribute("aria-pressed") === "true",
          mode: $("#stripePub").value.startsWith("pk_live") ? "live" : "test",
          publishableKey: $("#stripePub").value.trim(),
          secretKey: $("#stripeSec").value.trim(),
          labelAr: "بطاقة ائتمان / Apple Pay (Stripe)",
          labelEn: "Card / Apple Pay (Stripe)",
        },
        paypal: {
          enabled: $("#togglePayPaypal").getAttribute("aria-pressed") === "true",
          email: $("#paypalEmail").value.trim(),
          paypalMeUrl: $("#paypalMe").value.trim(),
          labelAr: "باي بال (PayPal)",
          labelEn: "PayPal Checkout",
        },
        bank: {
          enabled: $("#togglePayBank").getAttribute("aria-pressed") === "true",
          bankName: $("#bankName").value.trim(),
          accountHolder: $("#bankHolder").value.trim(),
          iban: $("#bankIban").value.trim(),
          swift: $("#bankSwift").value.trim(),
          labelAr: "تحويل بنكي / IBAN",
          labelEn: "Bank Transfer / IBAN",
        },
        wallet: {
          enabled: $("#togglePayWallet").getAttribute("aria-pressed") === "true",
          providerName: $("#walletProvider").value.trim(),
          walletNumber: $("#walletNumber").value.trim(),
          instructionsAr: $("#walletInstAr").value.trim(),
          instructionsEn: "Transfer the total and share your receipt reference.",
          labelAr: "محفظة إلكترونية محلية",
          labelEn: "Local Mobile Wallet",
        },
      };
      try {
        await api("/admin/payments", { method: "POST", body: JSON.stringify({ payments }) });
        showToast("تم حفظ وسائل الدفع وتفعيلها على المتجر فوراً!");
        await loadAll();
      } catch (err) {
        showToast(err.message);
      }
    });

    $("#addCategoryBtn").addEventListener("click", () => {
      state.categories.push({
        id: `cat-${Date.now().toString().slice(-4)}`,
        labelAr: "قسم جديد",
        labelEn: "New Category",
        icon: "spark",
      });
      renderCategories();
    });

    $("#saveCategoriesBtn").addEventListener("click", async () => {
      try {
        await api("/admin/categories", {
          method: "POST",
          body: JSON.stringify({ categories: state.categories }),
        });
        showToast("تم حفظ الأقسام ونشرها على المتجر فوراً!");
        await loadAll();
      } catch (err) {
        showToast(err.message);
      }
    });

    $("#refreshOrdersBtn").addEventListener("click", async () => {
      await loadAll();
      showToast("تم تحديث الطلبات");
    });

    $("#exportOrdersCsvBtn").addEventListener("click", () => {
      if (!state.orders.length) {
        showToast("لا توجد طلبات للتصدير");
        return;
      }
      const cols = ["OrderID", "Date", "Status", "Payment", "TotalUSD", "Name", "Phone", "Email", "Country", "State", "City", "PostalCode", "AddressLine1", "AddressLine2", "Notes", "Items"];
      const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
      const rows = state.orders.map((o) => {
        const c = o.customer || {};
        const items = (o.items || []).map((it) => `${it.sku || ""} ${it.titleEn || it.titleAr} x${it.qty}`).join("; ");
        return [o.id, o.created_at, o.status, o.payment_method, o.total, c.name, c.phone, c.email, c.country, c.state, c.city, c.postalCode, c.addressLine1 || c.address, c.addressLine2, c.notes, items].map(esc).join(",");
      });
      const csv = "\uFEFF" + [cols.join(","), ...rows].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `joycraft-orders-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("تم تصدير ملف الطلبات CSV بنجاح");
    });

    $("#settingsForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const settings = {
        storeName: $("#setStoreName").value.trim(),
        announcementAr: $("#setAnnounceAr").value.trim(),
        announcementEn: $("#setAnnounceEn").value.trim(),
        freeShippingThreshold: Number($("#setFreeShip").value || 50),
        supportEmail: $("#setEmail").value.trim(),
      };
      try {
        await api("/admin/settings", { method: "POST", body: JSON.stringify({ settings }) });
        showToast("تم حفظ إعدادات المتجر وتطبيقها فوراً!");
        await loadAll();
      } catch (err) {
        showToast(err.message);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", async () => {
    initEvents();
    if (state.pin) {
      try {
        await loadAll();
        showApp();
      } catch {
        state.pin = "";
        sessionStorage.removeItem("jc_admin_pin");
        showLogin();
      }
    } else showLogin();
  });
})();
