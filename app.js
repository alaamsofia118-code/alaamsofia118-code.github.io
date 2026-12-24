(() => {
  "use strict";

  const PAYMENT_NUMBER = "01226508762";
  const TELEGRAM_USER = "MD_2_0_0_9";
  const TELEGRAM_URL = `https://t.me/${TELEGRAM_USER}`;
  const STORAGE_KEY = "md_social_orders_v1";

  const PLATFORMS = {
    instagram: { name: "إنستجرام", color: "#E1306C", placeholder: "https://instagram.com/username أو @username" },
    tiktok: { name: "تيك توك", color: "#0F172A", placeholder: "https://tiktok.com/@username أو رابط الفيديو" },
    facebook: { name: "فيسبوك", color: "#1877F2", placeholder: "https://facebook.com/page أو رابط المنشور" },
    youtube: { name: "يوتيوب", color: "#EF4444", placeholder: "https://youtube.com/@channel أو رابط الفيديو" },
    telegram: { name: "تليجرام", color: "#0284C7", placeholder: "https://t.me/channel أو @username" },
    twitter: { name: "إكس (تويتر)", color: "#334155", placeholder: "https://x.com/username أو @username" }
  };

  // يمكنك تعديل الأسعار أو إضافة خدمات جديدة من هنا مباشرة
  const SERVICES = [
    {
      id: "ig-followers-refill",
      platform: "instagram",
      name: "متابعين إنستجرام (ضمان 30 يوم)",
      desc: "متابعين بجودة عالية وتنفيذ تدريجي آمن مع ضمان تعويض لمدة 30 يوماً.",
      ratePer1k: 55,
      min: 100,
      max: 50000,
      speed: "10–30 دقيقة للبدء",
      badge: { text: "الأكثر طلباً", cls: "badge-popular" }
    },
    {
      id: "ig-likes-fast",
      platform: "instagram",
      name: "لايكات إنستجرام سريعة",
      desc: "لايكات فورية للصور والريلز لرفع ظهور المنشور في الإكسبلور.",
      ratePer1k: 18,
      min: 100,
      max: 50000,
      speed: "خلال 5 دقائق",
      badge: { text: "سريع", cls: "badge-fast" }
    },
    {
      id: "ig-views-reels",
      platform: "instagram",
      name: "مشاهدات ريلز وفيديو إنستجرام",
      desc: "مشاهدات سريعة وبسعر اقتصادي لزيادة انتشار مقاطع الريلز.",
      ratePer1k: 8,
      min: 500,
      max: 200000,
      speed: "فوري",
      badge: { text: "اقتصادي", cls: "badge-refill" }
    },
    {
      id: "tt-followers-hq",
      platform: "tiktok",
      name: "متابعين تيك توك (جودة ممتازة)",
      desc: "مناسب لتفعيل البث المباشر وزيادة مصداقية الحساب مع ثبات عالٍ.",
      ratePer1k: 65,
      min: 100,
      max: 30000,
      speed: "15–40 دقيقة للبدء",
      badge: { text: "الأكثر طلباً", cls: "badge-popular" }
    },
    {
      id: "tt-views-fast",
      platform: "tiktok",
      name: "مشاهدات تيك توك (فورية)",
      desc: "رفع مشاهدات الفيديو بسرعة لزيادة فرص الظهور في صفحة الاقتراحات (For You).",
      ratePer1k: 5,
      min: 1000,
      max: 500000,
      speed: "فوري",
      badge: { text: "سريع", cls: "badge-fast" }
    },
    {
      id: "tt-likes",
      platform: "tiktok",
      name: "لايكات تيك توك مستقرة",
      desc: "لايكات سريعة على الفيديوهات مع نسبة ثبات مرتفعة.",
      ratePer1k: 20,
      min: 100,
      max: 50000,
      speed: "خلال 10 دقائق",
      badge: null
    },
    {
      id: "fb-page-followers",
      platform: "facebook",
      name: "متابعين صفحة فيسبوك (مع ضمان)",
      desc: "زيادة متابعين الصفحات والبروفايل العام لتقوية الحضور التجاري.",
      ratePer1k: 60,
      min: 100,
      max: 50000,
      speed: "20–60 دقيقة للبدء",
      badge: { text: "ضمان تعويض", cls: "badge-refill" }
    },
    {
      id: "fb-post-likes",
      platform: "facebook",
      name: "لايكات وتفاعل منشورات فيسبوك",
      desc: "زيادة التفاعل السريع على البوستات والصور العامة.",
      ratePer1k: 25,
      min: 100,
      max: 30000,
      speed: "خلال 15 دقيقة",
      badge: { text: "سريع", cls: "badge-fast" }
    },
    {
      id: "yt-views-refill",
      platform: "youtube",
      name: "مشاهدات يوتيوب (ضمان ثبات)",
      desc: "مشاهدات آمنة للفيديوهات الطويلة والشورتس مع احتفاظ جيد.",
      ratePer1k: 50,
      min: 500,
      max: 100000,
      speed: "1–3 ساعات للبدء",
      badge: { text: "ضمان تعويض", cls: "badge-refill" }
    },
    {
      id: "yt-subs-hq",
      platform: "youtube",
      name: "مشتركين يوتيوب (جودة عالية)",
      desc: "تنفيذ تدريجي طبيعي لتعزيز نمو القناة وثقة المشاهدين.",
      ratePer1k: 180,
      min: 100,
      max: 10000,
      speed: "1–6 ساعات للبدء",
      badge: { text: "الأكثر طلباً", cls: "badge-popular" }
    },
    {
      id: "tg-members",
      platform: "telegram",
      name: "أعضاء قنوات ومجموعات تليجرام",
      desc: "زيادة عدد أعضاء قناتك أو جروبك بسرعة وثبات ممتاز.",
      ratePer1k: 35,
      min: 100,
      max: 100000,
      speed: "خلال 15 دقيقة",
      badge: { text: "سريع", cls: "badge-fast" }
    },
    {
      id: "x-followers",
      platform: "twitter",
      name: "متابعين إكس (تويتر)",
      desc: "نمو تدريجي لحسابك على منصة إكس مع ضمان تعويض 30 يوماً.",
      ratePer1k: 85,
      min: 100,
      max: 20000,
      speed: "30 دقيقة للبدء",
      badge: { text: "ضمان تعويض", cls: "badge-refill" }
    }
  ];

  // الحالة العامة للتطبيق
  let activePlatform = "all";
  let searchQuery = "";
  let selectedServiceId = SERVICES[0].id;
  let currentOrderRef = generateOrderRef();
  let toastTimer = null;

  // عناصر DOM
  const servicesGrid = document.getElementById("servicesGrid");
  const platformTabs = document.getElementById("platformTabs");
  const serviceSearch = document.getElementById("serviceSearch");

  const orderPlatform = document.getElementById("orderPlatform");
  const orderService = document.getElementById("orderService");
  const orderLink = document.getElementById("orderLink");
  const orderQuantity = document.getElementById("orderQuantity");
  const orderQtyRange = document.getElementById("orderQtyRange");
  const qtyRangeHint = document.getElementById("qtyRangeHint");
  const qtyPresets = document.getElementById("qtyPresets");
  const senderPhone = document.getElementById("senderPhone");
  const orderNotes = document.getElementById("orderNotes");
  const formError = document.getElementById("formError");

  const summaryOrderRef = document.getElementById("summaryOrderRef");
  const sumService = document.getElementById("sumService");
  const sumRate = document.getElementById("sumRate");
  const sumQty = document.getElementById("sumQty");
  const sumSpeed = document.getElementById("sumSpeed");
  const sumTotal = document.getElementById("sumTotal");

  const sendTelegramBtn = document.getElementById("sendTelegramBtn");
  const copyOrderBtn = document.getElementById("copyOrderBtn");

  const openHistoryBtn = document.getElementById("openHistoryBtn");
  const closeHistoryBtn = document.getElementById("closeHistoryBtn");
  const clearHistoryBtn = document.getElementById("clearHistoryBtn");
  const historyDrawer = document.getElementById("historyDrawer");
  const historyList = document.getElementById("historyList");
  const historyCount = document.getElementById("historyCount");

  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const toastEl = document.getElementById("toast");

  function generateOrderRef() {
    const n = Math.floor(1000 + Math.random() * 9000);
    return `MD-${n}`;
  }

  function formatEGP(value) {
    const rounded = Math.round(value * 100) / 100;
    return `${rounded.toLocaleString("en-US", {
      minimumFractionDigits: rounded % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    })} ج.م`;
  }

  function formatNum(value) {
    return Number(value).toLocaleString("en-US");
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg || "تم النسخ بنجاح");
      return true;
    } catch {
      showToast("تعذر النسخ تلقائياً، انسخ يدوياً");
      return false;
    }
  }

  function getServiceById(id) {
    return SERVICES.find((s) => s.id === id) || SERVICES[0];
  }

  // أيقونة بسيطة لكل منصة (نقطة ملونة أنيقة بدون فوضى بصرية)
  function platformDot(platformKey) {
    const color = (PLATFORMS[platformKey] && PLATFORMS[platformKey].color) || "#64748B";
    return `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${color};flex-shrink:0;" aria-hidden="true"></span>`;
  }

  function renderServices() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = SERVICES.filter((s) => {
      const matchPlatform = activePlatform === "all" || s.platform === activePlatform;
      if (!matchPlatform) return false;
      if (!q) return true;
      const pName = PLATFORMS[s.platform]?.name || "";
      return (
        s.name.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q) ||
        pName.toLowerCase().includes(q)
      );
    });

    if (!filtered.length) {
      servicesGrid.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 12px;font-weight:700;">لا توجد خدمات مطابقة لبحثك حالياً.</p>
          <button type="button" class="btn btn-outline btn-sm" id="resetFilterBtn">إظهار جميع الخدمات</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetFilterBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          activePlatform = "all";
          searchQuery = "";
          serviceSearch.value = "";
          updateTabUI();
          renderServices();
        });
      }
      return;
    }

    servicesGrid.innerHTML = filtered
      .map((s) => {
        const pName = PLATFORMS[s.platform]?.name || "";
        const isSelected = s.id === selectedServiceId;
        const badgeHtml = s.badge
          ? `<span class="badge ${s.badge.cls}">${s.badge.text}</span>`
          : "";
        return `
          <article class="service-card ${isSelected ? "selected" : ""}" data-service-id="${s.id}">
            <div class="service-top">
              <span class="platform-chip">${platformDot(s.platform)}${pName}</span>
              ${badgeHtml}
            </div>
            <h3 class="service-name">${s.name}</h3>
            <p class="service-desc">${s.desc}</p>
            <div class="service-specs">
              <div>
                <span class="spec-label">الحد الأدنى / الأقصى</span>
                <span class="spec-val tabular">${formatNum(s.min)} – ${formatNum(s.max)}</span>
              </div>
              <div>
                <span class="spec-label">سرعة البدء</span>
                <span class="spec-val">${s.speed}</span>
              </div>
            </div>
            <div class="service-footer">
              <div class="price-block">
                <div class="price-amount tabular">${formatEGP(s.ratePer1k)}</div>
                <div class="price-unit">لكل 1,000</div>
              </div>
              <button type="button" class="btn ${isSelected ? "btn-emerald" : "btn-primary"} btn-sm choose-service-btn" data-select="${s.id}">
                ${isSelected ? "محددة — اطلب" : "اختيار الخدمة"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function updateTabUI() {
    platformTabs.querySelectorAll(".tab-btn").forEach((btn) => {
      const isActive = btn.dataset.platform === activePlatform;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
  }

  function populatePlatformSelect() {
    orderPlatform.innerHTML = Object.entries(PLATFORMS)
      .map(([key, val]) => `<option value="${key}">${val.name}</option>`)
      .join("");
  }

  function populateServiceSelect(platformKey, preferredId) {
    const list = SERVICES.filter((s) => s.platform === platformKey);
    orderService.innerHTML = list
      .map(
        (s) =>
          `<option value="${s.id}">${s.name} — ${formatEGP(s.ratePer1k)} / 1000</option>`
      )
      .join("");
    const target = list.find((s) => s.id === preferredId) || list[0];
    if (target) {
      orderService.value = target.id;
      selectedServiceId = target.id;
    }
  }

  function renderPresets(service) {
    const candidates = [service.min, 500, 1000, 2500, 5000, 10000].filter(
      (v, i, arr) => v >= service.min && v <= service.max && arr.indexOf(v) === i
    );
    qtyPresets.innerHTML = candidates
      .slice(0, 5)
      .map(
        (v) =>
          `<button type="button" class="preset-btn tabular" data-preset="${v}">${formatNum(v)}</button>`
      )
      .join("");
  }

  function syncServiceControls(service, keepQuantity = false) {
    orderPlatform.value = service.platform;
    populateServiceSelect(service.platform, service.id);
    orderQuantity.min = service.min;
    orderQuantity.max = service.max;
    orderQtyRange.min = service.min;
    orderQtyRange.max = Math.min(service.max, 15000);

    let qty = keepQuantity ? Number(orderQuantity.value) || service.min : Math.max(service.min, 1000);
    if (qty < service.min) qty = service.min;
    if (qty > service.max) qty = service.max;
    orderQuantity.value = qty;
    orderQtyRange.value = Math.min(qty, Number(orderQtyRange.max));
    qtyRangeHint.textContent = `الحد الأدنى ${formatNum(service.min)} — الأقصى ${formatNum(service.max)}`;

    renderPresets(service);
    updateSummary();
    renderServices();
  }

  function calculateTotal(service, qty) {
    return (qty / 1000) * service.ratePer1k;
  }

  function updateSummary() {
    const service = getServiceById(selectedServiceId);
    const qty = Math.max(0, Number(orderQuantity.value) || 0);
    const total = calculateTotal(service, qty);

    summaryOrderRef.textContent = `#${currentOrderRef}`;
    sumService.textContent = service.name;
    sumRate.textContent = formatEGP(service.ratePer1k);
    sumQty.textContent = qty ? formatNum(qty) : "—";
    sumSpeed.textContent = service.speed;
    sumTotal.textContent = formatEGP(total);
  }

  function validateOrder() {
    const service = getServiceById(selectedServiceId);
    const link = orderLink.value.trim();
    const qty = Number(orderQuantity.value);

    if (!link) {
      return { ok: false, error: "من فضلك أدخل رابط الحساب أو المنشور أولاً.", focus: orderLink };
    }
    if (!Number.isFinite(qty) || qty < service.min || qty > service.max) {
      return {
        ok: false,
        error: `الكمية يجب أن تكون بين ${formatNum(service.min)} و ${formatNum(service.max)}.`,
        focus: orderQuantity
      };
    }
    return { ok: true, service, link, qty, total: calculateTotal(service, qty) };
  }

  function buildOrderMessage(data, ref = currentOrderRef) {
    const lines = [
      "طلب جديد من موقع MD Social",
      `رقم الطلب: #${ref}`,
      `المنصة: ${PLATFORMS[data.service.platform].name}`,
      `الخدمة: ${data.service.name}`,
      `الكمية: ${formatNum(data.qty)}`,
      `الإجمالي: ${formatEGP(data.total)}`,
      `الرابط/اليوزر: ${data.link}`,
      `رقم التحويل: ${PAYMENT_NUMBER}`
    ];
    if (data.senderPhone) lines.push(`محوّل من رقم: ${data.senderPhone}`);
    if (data.notes) lines.push(`ملاحظات: ${data.notes}`);
    lines.push("مرفق صورة إيصال التحويل.");
    return lines.join("\n");
  }

  function showFormError(msg) {
    if (!msg) {
      formError.textContent = "";
      formError.classList.remove("show");
      return;
    }
    formError.textContent = msg;
    formError.classList.add("show");
  }

  // سجل الطلبات المحلي
  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveOrderToHistory(entry) {
    const list = loadHistory();
    list.unshift(entry);
    const trimmed = list.slice(0, 20);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    } catch {
      // تجاهل أخطاء مساحة التخزين
    }
    renderHistory();
  }

  function renderHistory() {
    const list = loadHistory();
    historyCount.textContent = String(list.length);

    if (!list.length) {
      historyList.innerHTML = `
        <div class="empty-state" style="padding:32px 16px;">
          <p style="margin:0;font-weight:700;">لا توجد طلبات مسجلة بعد.</p>
          <p style="margin:6px 0 0;font-size:0.86rem;color:var(--text-muted);">أي طلب تجهّزه وترسله عبر تليجرام سيظهر هنا للرجوع إليه بسهولة.</p>
        </div>
      `;
      return;
    }

    historyList.innerHTML = list
      .map(
        (item, idx) => `
          <div class="history-item">
            <div class="history-top">
              <span class="history-id ltr">#${item.ref}</span>
              <span class="history-date">${item.date}</span>
            </div>
            <div style="font-weight:800;">${item.serviceName}</div>
            <div style="color:var(--text-secondary);">
              الكمية: <strong class="tabular">${formatNum(item.qty)}</strong> — الإجمالي: <strong class="tabular">${formatEGP(item.total)}</strong>
            </div>
            <div class="ltr" style="font-size:0.8rem;color:var(--text-muted);word-break:break-all;">${item.link}</div>
            <div class="history-actions">
              <button type="button" class="btn btn-outline btn-sm" data-history-copy="${idx}">نسخ الرسالة</button>
              <a href="${TELEGRAM_URL}?text=${encodeURIComponent(item.message)}" target="_blank" rel="noopener noreferrer" class="btn btn-telegram btn-sm">إعادة الإرسال</a>
            </div>
          </div>
        `
      )
      .join("");
  }

  function prepareOrderAndAct(mode) {
    const check = validateOrder();
    if (!check.ok) {
      showFormError(check.error);
      check.focus?.focus();
      return;
    }
    showFormError("");

    const payload = {
      service: check.service,
      link: check.link,
      qty: check.qty,
      total: check.total,
      senderPhone: senderPhone.value.trim(),
      notes: orderNotes.value.trim()
    };

    const message = buildOrderMessage(payload, currentOrderRef);

    if (mode === "telegram") {
      saveOrderToHistory({
        ref: currentOrderRef,
        date: new Date().toLocaleDateString("ar-EG", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }),
        serviceName: check.service.name,
        qty: check.qty,
        total: check.total,
        link: check.link,
        message
      });
      const url = `${TELEGRAM_URL}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      copyText(message, "تم فتح تليجرام ونسخ رسالة الطلب أيضاً");
      currentOrderRef = generateOrderRef();
      updateSummary();
    } else {
      copyText(message, "تم نسخ تفاصيل الطلب — الصقها في تليجرام @MD_2_0_0_9");
    }
  }

  // ربط الأحداث
  platformTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    activePlatform = btn.dataset.platform;
    updateTabUI();
    renderServices();
  });

  serviceSearch.addEventListener("input", () => {
    searchQuery = serviceSearch.value;
    renderServices();
  });

  servicesGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-select]");
    if (!btn) return;
    const svc = getServiceById(btn.dataset.select);
    selectedServiceId = svc.id;
    syncServiceControls(svc, false);
    document.getElementById("order").scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => orderLink.focus({ preventScroll: true }), 450);
  });

  orderPlatform.addEventListener("change", () => {
    populateServiceSelect(orderPlatform.value);
    syncServiceControls(getServiceById(selectedServiceId), true);
  });

  orderService.addEventListener("change", () => {
    selectedServiceId = orderService.value;
    syncServiceControls(getServiceById(selectedServiceId), true);
  });

  orderQuantity.addEventListener("input", () => {
    const maxRange = Number(orderQtyRange.max);
    const val = Number(orderQuantity.value) || 0;
    orderQtyRange.value = Math.min(Math.max(val, Number(orderQtyRange.min)), maxRange);
    showFormError("");
    updateSummary();
  });

  orderQtyRange.addEventListener("input", () => {
    orderQuantity.value = orderQtyRange.value;
    showFormError("");
    updateSummary();
  });

  qtyPresets.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-preset]");
    if (!btn) return;
    const val = Number(btn.dataset.preset);
    orderQuantity.value = val;
    orderQtyRange.value = Math.min(val, Number(orderQtyRange.max));
    showFormError("");
    updateSummary();
  });

  orderLink.addEventListener("input", () => showFormError(""));

  sendTelegramBtn.addEventListener("click", () => prepareOrderAndAct("telegram"));
  copyOrderBtn.addEventListener("click", () => prepareOrderAndAct("copy"));

  // أزرار النسخ العامة
  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (!copyBtn) return;
    copyText(copyBtn.dataset.copy, copyBtn.dataset.copyLabel || "تم النسخ");
  });

  // الأسئلة الشائعة
  const faqList = document.getElementById("faqList");
  function syncFaqHeights() {
    faqList.querySelectorAll(".faq-item").forEach((item) => {
      const ans = item.querySelector(".faq-a");
      if (item.classList.contains("open")) {
        ans.style.maxHeight = `${ans.scrollHeight}px`;
      } else {
        ans.style.maxHeight = "0px";
      }
    });
  }
  faqList.addEventListener("click", (e) => {
    const q = e.target.closest(".faq-q");
    if (!q) return;
    const item = q.closest(".faq-item");
    const isOpen = item.classList.contains("open");
    faqList.querySelectorAll(".faq-item").forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
    });
    if (!isOpen) {
      item.classList.add("open");
      q.setAttribute("aria-expanded", "true");
    }
    syncFaqHeights();
  });
  window.addEventListener("resize", syncFaqHeights);

  // القائمة في الجوال
  function setMobileNav(open) {
    mobileNav.classList.toggle("open", open);
    mobileNav.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
  }
  menuToggle.addEventListener("click", () => setMobileNav(!mobileNav.classList.contains("open")));
  mobileNav.addEventListener("click", (e) => {
    if (e.target === mobileNav || e.target.closest(".mobile-link") || e.target.closest("a")) {
      setMobileNav(false);
    }
  });

  // نافذة سجل الطلبات
  function setDrawer(open) {
    historyDrawer.classList.toggle("open", open);
    historyDrawer.setAttribute("aria-hidden", String(!open));
  }
  openHistoryBtn.addEventListener("click", () => {
    renderHistory();
    setDrawer(true);
  });
  closeHistoryBtn.addEventListener("click", () => setDrawer(false));
  historyDrawer.addEventListener("click", (e) => {
    if (e.target === historyDrawer) setDrawer(false);
    const copyBtn = e.target.closest("[data-history-copy]");
    if (copyBtn) {
      const idx = Number(copyBtn.dataset.historyCopy);
      const list = loadHistory();
      if (list[idx]) copyText(list[idx].message, "تم نسخ رسالة الطلب");
    }
  });
  clearHistoryBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    renderHistory();
    showToast("تم مسح سجل الطلبات");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawer(false);
      setMobileNav(false);
    }
  });

  // التهيئة الأولية
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  populatePlatformSelect();
  syncServiceControls(SERVICES[0], false);
  renderHistory();
  syncFaqHeights();
})();
