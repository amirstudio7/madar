/* MADAR — interface behaviour.
   Language toggle, mobile menu, reveals, masterplan, sun study,
   payment calculator, registration form. */

import { UNITS, SITE_PLAN, PAYMENT_PLANS, unitById } from "./data.js";
import { buildPlots, masterplanSVG, blockSVG, sunStudySVG, BAND_LABEL, fmtM } from "./draw.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const isAR = () => document.documentElement.lang === "ar";
const LAT = "٠١٢٣٤٥٦٧٨٩";
const T = (ar, en) => (isAR() ? String(ar).replace(/[٠-٩]/g, (c) => String(LAT.indexOf(c))) : en);
const nf = (n) => new Intl.NumberFormat("en-US").format(n);

/* ---------------- language ---------------- */
const LANG_KEY = "madar.lang";
function applyLang(lang) {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  $$(".langbtn").forEach((b) => {
    b.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
    const lbl = b.querySelector(".langbtn__label");
    if (lbl) lbl.textContent = lang === "ar" ? "EN" : "ع";
  });
  document.dispatchEvent(new CustomEvent("madar:lang", { detail: lang }));
}
function initLang() {
  let stored = null;
  try { stored = localStorage.getItem(LANG_KEY); } catch (e) {}
  const url = new URLSearchParams(location.search).get("lang");
  const start = url || stored || "ar";
  applyLang(start === "en" ? "en" : "ar");
  $$(".langbtn").forEach((b) =>
    b.addEventListener("click", () => {
      const next = isAR() ? "en" : "ar";
      try { localStorage.setItem(LANG_KEY, next); } catch (e) {}
      applyLang(next);
    })
  );
}

/* ---------------- mobile nav ---------------- */
function initNav() {
  const btn = $(".menubtn");
  const panel = $(".mnav");
  if (!btn || !panel) return;
  const close = () => { panel.classList.remove("on"); btn.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; };
  btn.addEventListener("click", () => {
    const open = panel.classList.toggle("on");
    btn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });
  $$(".mnav a, .mnav .langbtn, .mnav .mnav__close").forEach((a) => a.addEventListener("click", close));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

/* ---------------- reveal + progress ---------------- */
function initReveal() {
  document.documentElement.classList.add("js");
  const items = $$(".reveal");
  if (!items.length) return;
  if (!("IntersectionObserver" in window)) { items.forEach((i) => i.classList.add("is-in")); return; }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  items.forEach((i) => io.observe(i));
  const bar = $(".scrollprog i");
  if (bar) {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = h > 0 ? ((scrollY / h) * 100).toFixed(2) + "%" : "0";
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
}

/* ---------------- masterplan ---------------- */
function initMasterplan() {
  const host = $("#mp");
  if (!host) return;
  const plots = buildPlots(SITE_PLAN, UNITS);
  const canvas = $("#mp-canvas");
  const tip = $("#mp-tip");
  const panel = $("#mp-panel-body");
  const countEl = $("#mp-count");
  canvas.innerHTML = masterplanSVG(SITE_PLAN, plots);
  const svg = canvas.querySelector("svg");

  const state = { type: "all", band: "all", status: "all", zoom: 1, selected: null, panX: 0, panY: 0 };

  /* narrow screens: one plan per block, stacked, no sideways scrolling */
  const mob = document.createElement("div");
  mob.className = "mp__mobile";
  mob.id = "mp-mobile";
  const blockIds = [...new Set(plots.map((p) => p.block))];
  mob.innerHTML = blockIds.map((b) => {
    const bp = plots.filter((p) => p.block === b);
    const avail = bp.filter((p) => p.status === "available").length;
    return `<figure class="mp-blockcard">
      <figcaption><b>${T("مجموعة", "Block")} ${b}</b><span>${bp.length} ${T("قطعة", "plots")} · ${avail} ${T("متاحة", "available")}</span></figcaption>
      ${blockSVG(SITE_PLAN, bp, { block: b, width: 340 })}
    </figure>`;
  }).join("");
  canvas.parentElement.parentElement.appendChild(mob);
  const PAD = 26;

  function matches(p) {
    if (state.type !== "all" && p.type !== state.type) return false;
    if (state.band !== "all" && p.band !== state.band) return false;
    if (state.status !== "all" && p.status !== state.status) return false;
    return true;
  }

  function paint() {
    let n = 0;
    $$(".plot", svg).forEach((g) => {
      const p = plots.find((x) => x.id === g.dataset.id);
      const ok = matches(p);
      if (ok) n++;
    });
    $$(".plot", host).forEach((g) => {
      const p = plots.find((x) => x.id === g.dataset.id);
      const ok = matches(p);
      g.classList.toggle("is-dim", !ok);
      g.setAttribute("aria-disabled", ok ? "false" : "true");
      g.style.opacity = ok ? "1" : ".17";
      g.style.pointerEvents = ok ? "auto" : "none";
    });
    if (countEl) countEl.textContent = nf(n);
    $$(".chip[data-group]").forEach((c) => {
      const grp = c.dataset.group;
      const val = c.dataset.value;
      c.setAttribute("aria-pressed", String(state[grp] === val));
      const badge = c.querySelector(".n");
      if (badge) {
        const c2 = { ...state, [grp]: val };
        const sub = plots.filter((p) => (c2.type === "all" || p.type === c2.type) && (c2.band === "all" || p.band === c2.band) && (c2.status === "all" || p.status === c2.status)).length;
        badge.textContent = nf(sub);
      }
    });
    $$(".plot", host).forEach((x) => x.classList.toggle("is-sel", x.dataset.id === state.selected));
  }

  function priceBand(p) { return BAND_LABEL[p.band]; }

  function showPanel(p) {
    state.selected = p.id;
    paint();
    if (!panel) return;
    const u = unitById(p.type);
    const statusTag = p.status === "available" ? T("متاحة", "Available") : p.status === "reserved" ? T("محجوزة", "Reserved") : T("مباعة", "Sold");
    const cls = p.status === "available" ? "tag--avail" : p.status === "reserved" ? "tag--reserved" : "tag--sold";
    panel.innerHTML = `
      <div class="row" style="justify-content:space-between">
        <div>
          <div class="eyebrow" style="margin-bottom:6px">${T("قطعة", "Plot")} ${p.id}</div>
          <h3 style="margin:0">${isAR() ? u.name.ar : u.name.en}</h3>
        </div>
        <span class="tag ${cls}">${statusTag}</span>
      </div>
      <dl class="kv">
        <dt>${T("النوع", "Type")}</dt><dd>${u.code}</dd>
        <dt>${T("مساحة الأرض", "Plot area")}</dt><dd>${nf(p.plot)} m²</dd>
        <dt>${T("مساحة البناء", "Built area")}</dt><dd>${nf(p.bua)} m²</dd>
        <dt>${T("غرف النوم", "Bedrooms")}</dt><dd>${nf(p.beds)}</dd>
        <dt>${T("نطاق السعر", "Price band")}</dt><dd>${isAR() ? priceBand(p).ar : priceBand(p).en}</dd>
        <dt>${T("السعر", "Price")}</dt><dd>${nf(p.price)} ${T("ر.س", "SAR")}</dd>
      </dl>
      <div class="stack-sm">
        <a class="btn btn--sm" href="unit-${u.id}.html">${T("تفاصيل الوحدة", "View the unit")}</a>
        <a class="linkarrow" href="register.html?plot=${p.id}">${T("سجّل اهتمامك بهذه القطعة", "Register interest in this plot")}</a>
      </div>`;
  }

  function showTip(p, g) {
    if (!tip) return;
    const r = g.getBoundingClientRect();
    const c = canvas.getBoundingClientRect();
    tip.innerHTML = `<b>${p.id} · ${isAR() ? unitById(p.type).name.ar : unitById(p.type).name.en}</b>${nf(p.plot)} m² · ${p.beds} ${T("غرف", "BR")} · ${isAR() ? BAND_LABEL[p.band].ar : BAND_LABEL[p.band].en}`;
    tip.style.left = r.left - c.left + r.width / 2 + "px";
    tip.style.top = r.top - c.top + "px";
    tip.classList.add("on");
  }
  function hideTip() { if (tip) tip.classList.remove("on"); }

  host.addEventListener("pointerover", (e) => {
    const g = e.target.closest(".plot");
    if (!g || g.classList.contains("is-dim")) return;
    const p = plots.find((x) => x.id === g.dataset.id);
    showTip(p, g);
  });
  host.addEventListener("pointerout", (e) => { if (e.target.closest(".plot")) hideTip(); });
  host.addEventListener("click", (e) => {
    const g = e.target.closest(".plot");
    if (!g) return;
    const p = plots.find((x) => x.id === g.dataset.id);
    showPanel(p);
  });
  host.addEventListener("keydown", (e) => {
    const g = e.target.closest(".plot");
    if (!g) return;
    const p = plots.find((x) => x.id === g.dataset.id);
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showPanel(p); return; }
    const dirs = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const d = dirs[e.key];
    if (!d) return;
    e.preventDefault();
    const from = { x: p.x + p.w / 2, y: p.y + p.h / 2 };
    let best = null, bestScore = Infinity;
    plots.forEach((q) => {
      if (q === p) return;
      const dx = q.x + q.w / 2 - from.x, dy = q.y + q.h / 2 - from.y;
      const proj = dx * d[0] + dy * d[1];
      if (proj <= 0) return;
      const perp = Math.abs(dx * d[1] - dy * d[0]);
      const score = proj + perp * 2.2;
      if (score < bestScore) { bestScore = score; best = q; }
    });
    if (best) {
      const next = $(`.plot[data-id="${best.id}"]`, host);
      if (next) { next.focus(); showTip(best, next); }
    }
  });

  $$(".chip[data-group]").forEach((c) =>
    c.addEventListener("click", () => {
      state[c.dataset.group] = c.dataset.value;
      paint();
    })
  );

  /* zoom + pan */
  function setView() {
    const baseW = SITE_PLAN.w + PAD * 2, baseH = SITE_PLAN.h + PAD * 2;
    const w = baseW / state.zoom, h = baseH / state.zoom;
    const cx = -PAD + baseW / 2 + state.panX, cy = -PAD + baseH / 2 + state.panY;
    svg.setAttribute("viewBox", `${cx - w / 2} ${cy - h / 2} ${w} ${h}`);
  }
  $$("[data-zoom]").forEach((b) =>
    b.addEventListener("click", () => {
      const z = Number(b.dataset.zoom);
      state.zoom = z === 0 ? 1 : Math.min(3, Math.max(1, state.zoom * (z > 0 ? 1.35 : 1 / 1.35)));
      state.panX = state.zoom === 1 ? 0 : state.panX;
      state.panY = state.zoom === 1 ? 0 : state.panY;
      setView();
    })
  );
  let drag = null;
  svg.addEventListener("pointerdown", (e) => {
    if (state.zoom <= 1) return;
    if (e.target.closest(".plot")) return;
    drag = { x: e.clientX, y: e.clientY, px: state.panX, py: state.panY };
    svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const k = (SITE_PLAN.w + PAD * 2) / state.zoom / svg.getBoundingClientRect().width;
    state.panX = drag.px - (e.clientX - drag.x) * k * (isAR() ? -1 : 1);
    state.panY = drag.py - (e.clientY - drag.y) * k;
    setView();
  });
  svg.addEventListener("pointerup", () => { drag = null; });

  /* list view */
  const listHost = $("#mp-list");
  if (listHost) {
    listHost.innerHTML = `<table class="ptable"><thead><tr>
      <th>${T("القطعة", "Plot")}</th><th>${T("النوع", "Type")}</th><th>${T("الأرض", "Plot")}</th><th>${T("الغرف", "Beds")}</th><th>${T("الحالة", "Status")}</th><th class="num">${T("السعر", "Price")}</th>
    </tr></thead><tbody>${plots
      .map((p) => `<tr data-id="${p.id}" tabindex="0"><td class="mono">${p.id}</td><td>${unitById(p.type).code}</td><td class="num">${p.plot}</td><td class="num">${p.beds}</td><td>${p.status === "available" ? T("متاحة", "Available") : p.status === "reserved" ? T("محجوزة", "Reserved") : T("مباعة", "Sold")}</td><td class="num">${fmtM(p.price)}</td></tr>`)
      .join("")}</tbody></table>`;
    listHost.addEventListener("click", (e) => {
      const tr = e.target.closest("tr[data-id]");
      if (!tr) return;
      const p = plots.find((x) => x.id === tr.dataset.id);
      showPanel(p);
      const g = $(`.plot[data-id="${p.id}"]`, svg);
      if (g) { g.focus(); }
    });
    listHost.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      const tr = e.target.closest("tr[data-id]");
      if (tr) { showPanel(plots.find((x) => x.id === tr.dataset.id)); }
    });
  }

  paint();
  document.addEventListener("madar:lang", () => {
    paint();
    if (state.selected) showPanel(plots.find((x) => x.id === state.selected));
  });

  /* default panel */
  if (panel && !state.selected) {
    panel.innerHTML = `<div class="stack-sm">
      <div class="eyebrow">${T("الخطة العامة", "Masterplan")}</div>
      <p class="small" style="margin:0">${T("اختر قطعة من المخطط أو من القائمة لعرض نوع الوحدة ومساحتها ونطاق سعرها.", "Choose a plot on the plan, or from the list, to see its unit type, area and price band.")}</p>
      <dl class="kv"><dt>${T("عدد القطع", "Plots")}</dt><dd>${nf(plots.length)}</dd>
      <dt>${T("متاحة", "Available")}</dt><dd>${nf(plots.filter((p) => p.status === "available").length)}</dd>
      <dt>${T("محجوزة", "Reserved")}</dt><dd>${nf(plots.filter((p) => p.status === "reserved").length)}</dd>
      <dt>${T("مباعة", "Sold")}</dt><dd>${nf(plots.filter((p) => p.status === "sold").length)}</dd></dl>
    </div>`;
  }
}

/* ---------------- sun study ---------------- */
function initSun() {
  const host = $("#sun");
  if (!host) return;
  const range = $("#sun-range");
  const out = $("#sun-out");
  const draw = (h) => {
    host.innerHTML = sunStudySVG(h);
    if (out) out.textContent = `${String(Math.floor(h)).padStart(2, "0")}:${h % 1 ? "30" : "00"}`;
  };
  draw(Number(range?.value || 15));
  range?.addEventListener("input", () => draw(Number(range.value)));
}

/* ---------------- payment calculator ---------------- */
function initCalc() {
  const form = $("#calc");
  if (!form) return;
  const priceEl = $("#c-price"), downEl = $("#c-down"), termEl = $("#c-term"), planEl = $("#c-plan");
  const out = {
    monthly: $("#o-monthly"), balloon: $("#o-balloon"), down: $("#o-down"), financed: $("#o-financed"),
    months: $("#o-months"), arith: $("#o-arith"), sched: $("#o-sched"), planNote: $("#o-plan-note"),
  };
  const money = (n) => nf(Math.round(n));

  function plan() { return PAYMENT_PLANS.find((p) => p.id === (planEl?.value || "plan-a")) || PAYMENT_PLANS[0]; }

  function render() {
    const price = Math.max(500000, Math.min(12000000, Number(priceEl.value) || 0));
    const downPct = Math.max(0, Math.min(60, Number(downEl.value) || 0));
    const years = Math.max(1, Math.min(12, Number(termEl.value) || 1));
    const p = plan();
    const downAmt = price * (downPct / 100);
    const months = years * 12;
    const financed = price - downAmt;
    const monthly = financed / months;
    const balloonPct = p.handover;
    const balloon = price * (balloonPct / 100);
    const monthlyDuring = (price * (p.during / 100)) / months;

    if (out.monthly) out.monthly.innerHTML = `${money(monthlyDuring)} <small>${T("ر.س / شهرياً أثناء البناء", "SAR / month during construction")}</small>`;
    if (out.balloon) out.balloon.textContent = `${money(balloon)} ${T("ر.س عند التسليم", "SAR at handover")}`;
    if (out.down) out.down.textContent = `${money(downAmt)} ${T("ر.س", "SAR")} (${downPct}%)`;
    if (out.financed) out.financed.textContent = `${money(financed)} ${T("ر.س", "SAR")}`;
    if (out.months) out.months.textContent = `${months} ${T("شهراً", "months")}`;
    if (out.planNote) out.planNote.textContent = isAR() ? p.text.ar : p.text.en;

    if (out.arith) {
      out.arith.innerHTML = [
        [T("سعر الوحدة", "Unit price"), money(price)],
        [T("الدفعة الأولى", "Down payment") + ` (${downPct}%)`, money(downAmt)],
      ].map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join("") +
        `<div><span>${T("المتبقي", "Balance")}</span><b>${money(financed)}</b></div>` +
        `<div><span>${T("÷ عدد الأشهر", "÷ months")} (${months})</span><b>${money(financed / months)}</b></div>` +
        `<div><span>${T("= القسط الشهري", "= monthly instalment")}</span><b>${money(monthly)}</b></div>` +
        `<div style="opacity:.75"><span>${T("منها أثناء البناء", "of which during construction")} (${p.during}%)</span><b>${money(monthlyDuring)}</b></div>` +
        `<div style="opacity:.75"><span>${T("عند التسليم", "at handover")} (${p.handover}%)</span><b>${money(balloon)}</b></div>`;
    }

    if (out.sched) {
      const rows = [];
      let cum = 0;
      for (let y = 1; y <= years; y++) {
        const per = monthly * 12;
        cum += per;
        rows.push(`<tr><td>${T("سنة", "Year")} ${y}</td><td class="num">${money(per)}</td><td class="num">${money(cum)}</td></tr>`);
      }
      rows.push(`<tr><td>${T("عند التسليم", "At handover")}</td><td class="num">${money(balloon)}</td><td class="num">${money(price - downAmt)}</td></tr>`);
      out.sched.innerHTML = `<table><thead><tr><th>${T("الفترة", "Period")}</th><th class="num">${T("المدفوع", "Paid")}</th><th class="num">${T("التراكمي", "Cumulative")}</th></tr></thead><tbody>${rows.join("")}</tbody></table>`;
    }
  }

  form.addEventListener("input", render);
  form.addEventListener("submit", (e) => e.preventDefault());
  document.addEventListener("madar:lang", render);
  render();
}

/* ---------------- registration form ---------------- */
function initRegister() {
  const form = $("#reg");
  if (!form) return;
  const ok = $("#reg-ok");
  const summary = $("#reg-summary");
  const errs = {};
  const setErr = (name, msg) => {
    const field = form.querySelector(`[name="${name}"]`)?.closest(".field");
    const slot = form.querySelector(`[data-err="${name}"]`);
    if (slot) slot.textContent = msg || "";
    if (field) field.classList.toggle("invalid", !!msg);
    errs[name] = msg;
  };

  const qs = new URLSearchParams(location.search);
  const plot = qs.get("plot");
  if (plot) {
    const note = $("#reg-plot");
    if (note) note.textContent = plot;
    const hidden = form.querySelector('[name="plot"]');
    if (hidden) hidden.value = plot;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = (n) => (form.querySelector(`[name="${n}"]`)?.value || "").trim();
    let firstBad = null;
    if (v("name").length < 2) { setErr("name", T("الاسم مطلوب", "Please enter your name")); firstBad ||= "name"; } else setErr("name", "");
    const phone = v("phone").replace(/[\s-]/g, "");
    if (!/^(?:\+9665|05)\d{8}$/.test(phone)) { setErr("phone", T("أدخل رقم جوال سعودي، مثل 0550184470", "Enter a Saudi mobile number, e.g. 0550184470")); firstBad ||= "phone"; } else setErr("phone", "");
    if (v("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) { setErr("email", T("البريد غير صحيح", "That email doesn't look right")); firstBad ||= "email"; } else setErr("email", "");
    if (!v("type")) { setErr("type", T("اختر نوع الوحدة", "Choose a unit type")); firstBad ||= "type"; } else setErr("type", "");
    if (!form.querySelector('[name="consent"]').checked) { setErr("consent", T("نحتاج موافقتك للتواصل", "We need your consent to contact you")); firstBad ||= "consent"; } else setErr("consent", "");

    if (firstBad) {
      const el = form.querySelector(`[name="${firstBad}"]`);
      el?.focus();
      return;
    }
    const ref = "MDR-" + new Date().getFullYear() + "-" + String(Math.floor(Math.random() * 9000) + 1000);
    const rows = [
      [T("الاسم", "Name"), v("name")],
      [T("الجوال", "Mobile"), phone],
      [T("الوحدة", "Unit"), form.querySelector('[name="type"]').selectedOptions[0]?.textContent || ""],
      [T("القطعة", "Plot"), v("plot") || T("غير محددة", "Not specified")],
      [T("المرجع", "Reference"), ref],
    ];
    if (summary) {
      summary.innerHTML = rows.map(([k, val]) => `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line-soft);padding:6px 0"><span class="small">${k}</span><b style="font-weight:500">${val}</b></div>`).join("");
    }
    form.hidden = true;
    ok?.classList.add("on");
    ok?.scrollIntoView({ behavior: "smooth", block: "center" });
    ok?.focus?.();
  });
  form.addEventListener("input", (e) => {
    const n = e.target.name;
    if (n && errs[n]) setErr(n, "");
  });
}

/* ---------------- plan tabs ---------------- */
function initPlanTabs() {
  $$("[data-plan-tabs]").forEach((group) => {
    const buttons = $$("[role=tab]", group);
    buttons.forEach((b) =>
      b.addEventListener("click", () => {
        buttons.forEach((x) => x.setAttribute("aria-selected", String(x === b)));
        $$("[data-floor]", group.parentElement).forEach((p) => {
          p.hidden = p.dataset.floor !== b.dataset.tab;
        });
      })
    );
  });
}

/* ---------------- boot ---------------- */
initLang();
initNav();
initReveal();
initMasterplan();
initSun();
initCalc();
initRegister();
initPlanTabs();
