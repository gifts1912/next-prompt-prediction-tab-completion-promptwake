window.__ModuleLoader__.load({ id: "dsh-next-prompt-prediction-tab-completion-promptwake", factory: require => { const module = { exports: {} }; const exports = module.exports;
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// packages/harness/src/client.ts
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  inject: () => inject,
  mount: () => mount
});
module.exports = __toCommonJS(client_exports);

// packages/harness/src/panel.ts
var import_react2 = require("react");

// ../../packages/kit-core/dist/promo.js
function emptyPromoState() {
  return { lastShown: {}, items: {} };
}
var ID = /^[a-z0-9][a-z0-9_-]{0,63}$/;
var APP = /^[a-z][a-z0-9-]{0,31}$/;
var PLACEMENT = /^[a-z][a-z0-9_]{0,31}$/;
var TOKEN = /^[A-Za-z0-9_-]{1,16}$/;
var RATIO = /^[1-9]\d?:[1-9]\d?$/;
var SITE_HOSTS = /* @__PURE__ */ new Set(["zhiyuanv.com", "www.zhiyuanv.com"]);
var DATA_IMAGE = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;
var RECENT_KEEP = 50;
var finite = (value) => typeof value === "number" && Number.isFinite(value);
function readPromoState(raw) {
  const state = emptyPromoState();
  if (!raw || typeof raw !== "object")
    return state;
  const record = raw;
  if (record.disabled === true)
    state.disabled = true;
  if (finite(record.firstSeen) && record.firstSeen > 0)
    state.firstSeen = record.firstSeen;
  if (record.apps && typeof record.apps === "object") {
    for (const [app, on] of Object.entries(record.apps)) {
      if (APP.test(app) && on === true)
        (state.apps ??= {})[app] = true;
    }
  }
  if (record.used && typeof record.used === "object") {
    for (const [app, at] of Object.entries(record.used)) {
      if (APP.test(app) && finite(at) && at > 0)
        (state.used ??= {})[app] = at;
    }
  }
  if (record.referrals && typeof record.referrals === "object") {
    for (const [app, value] of Object.entries(record.referrals)) {
      const r = value;
      if (!APP.test(app) || !r || typeof r !== "object" || typeof r.campaign !== "string" || !ID.test(r.campaign) || !finite(r.at))
        continue;
      (state.referrals ??= {})[app] = {
        campaign: r.campaign,
        at: r.at,
        ...finite(r.version) && { version: r.version },
        ...typeof r.variant === "string" && TOKEN.test(r.variant) && { variant: r.variant },
        ...typeof r.from === "string" && APP.test(r.from) && { from: r.from }
      };
    }
  }
  if (Array.isArray(record.recent)) {
    const recent = record.recent.filter(finite).slice(-RECENT_KEEP);
    if (recent.length)
      state.recent = recent;
  }
  const last = record.lastShown;
  for (const form of ["popup", "inline"]) {
    const at = last?.[form];
    if (finite(at))
      state.lastShown[form] = at;
  }
  const items = record.items;
  if (items && typeof items === "object") {
    for (const [id, value] of Object.entries(items)) {
      if (!ID.test(id) || !value || typeof value !== "object")
        continue;
      const v = value;
      state.items[id] = {
        shows: finite(v.shows) && v.shows > 0 ? Math.floor(v.shows) : 0,
        ...finite(v.lastShown) && { lastShown: v.lastShown },
        ...v.clicked === true && { clicked: true },
        ...v.dismissed === true && { dismissed: true },
        ...finite(v.dismissedAt) && { dismissedAt: v.dismissedAt },
        ...finite(v.dismissals) && v.dismissals > 0 && { dismissals: Math.floor(v.dismissals) }
      };
    }
  }
  return state;
}
function isSiteUrl(raw) {
  if (typeof raw !== "string" || raw.length > 500)
    return false;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" && SITE_HOSTS.has(url.hostname) && !url.username && !url.password && !url.port;
  } catch {
    return false;
  }
}
function text(raw, max) {
  if (typeof raw !== "string")
    return void 0;
  const value = raw.replace(/\s+/g, " ").trim();
  return value && value.length <= max ? value : void 0;
}
var date = (value) => typeof value === "string" && !Number.isNaN(Date.parse(value)) ? value : void 0;
var inRange = (value, min, max) => finite(value) && value >= min && value <= max;
function image(raw) {
  return typeof raw === "string" && (isSiteUrl(raw) || raw.length <= 4e5 && DATA_IMAGE.test(raw)) ? raw : void 0;
}
function list(raw, ok, max) {
  if (!Array.isArray(raw))
    return void 0;
  const out = raw.filter((v) => typeof v === "string" && ok(v)).slice(0, max);
  return out.length ? out : void 0;
}
function sanitizeAudience(raw) {
  if (!raw || typeof raw !== "object")
    return void 0;
  const a = raw;
  const out = {};
  if (inRange(a.minCompleted, 0, 1e3))
    out.minCompleted = Math.floor(a.minCompleted);
  if (inRange(a.sinceInstallDays, 0, 3650))
    out.sinceInstallDays = a.sinceInstallDays;
  if (inRange(a.minUseDays, 0, 3650) && a.minUseDays > 0)
    out.minUseDays = a.minUseDays;
  const excluded = list(a.excludeInstalled, (v) => APP.test(v), 16);
  if (excluded)
    out.excludeInstalled = excluded;
  return Object.keys(out).length ? out : void 0;
}
function sanitizeFrequency(raw) {
  if (!raw || typeof raw !== "object")
    return void 0;
  const f = raw;
  const out = {};
  if (inRange(f.maxShows, 1, 20))
    out.maxShows = Math.floor(f.maxShows);
  if (inRange(f.minIntervalDays, 0, 3650))
    out.minIntervalDays = f.minIntervalDays;
  if (inRange(f.cooldownAfterDismissDays, 0, 3650))
    out.cooldownAfterDismissDays = f.cooldownAfterDismissDays;
  if (inRange(f.maxDismissals, 1, 10))
    out.maxDismissals = Math.floor(f.maxDismissals);
  if (typeof f.retireOnClick === "boolean")
    out.retireOnClick = f.retireOnClick;
  return Object.keys(out).length ? out : void 0;
}
function sanitizeVariant(raw) {
  if (!raw || typeof raw !== "object")
    return void 0;
  const v = raw;
  if (typeof v.id !== "string" || !TOKEN.test(v.id) || !inRange(v.weight, 1, 1e3))
    return void 0;
  const out = { id: v.id, weight: Math.floor(v.weight) };
  const c = v.creative;
  if (c && typeof c === "object") {
    const creative = {};
    const title = text(c.title, 80);
    const body = text(c.body, 240);
    const cta = text(c.cta, 40);
    const img = image(c.image);
    if (title)
      creative.title = title;
    if (body)
      creative.body = body;
    if (cta)
      creative.cta = cta;
    if (img)
      creative.image = img;
    if (typeof c.imageRatio === "string" && RATIO.test(c.imageRatio))
      creative.imageRatio = c.imageRatio;
    if (Object.keys(creative).length)
      out.creative = creative;
  }
  return out;
}
function sanitizeExperiment(raw) {
  if (!raw || typeof raw !== "object")
    return void 0;
  const e = raw;
  if (typeof e.key !== "string" || !ID.test(e.key))
    return void 0;
  const out = { key: e.key };
  if (inRange(e.holdoutPercent, 0, 50) && e.holdoutPercent > 0)
    out.holdoutPercent = Math.floor(e.holdoutPercent);
  if (Array.isArray(e.variants)) {
    const variants = e.variants.slice(0, 6).map(sanitizeVariant).filter((v) => !!v);
    if (variants.length)
      out.variants = variants;
  }
  return out;
}
function sanitizePromoItems(raw) {
  if (!Array.isArray(raw))
    return [];
  const items = [];
  const seen = /* @__PURE__ */ new Set();
  for (const entry of raw.slice(0, 20)) {
    if (!entry || typeof entry !== "object")
      continue;
    const campaign = entry;
    const e = campaign.creative && typeof campaign.creative === "object" ? { ...campaign, ...campaign.creative } : campaign;
    const title = text(e.title, 80);
    const body = text(e.body, 240);
    if (typeof e.id !== "string" || !ID.test(e.id) || seen.has(e.id))
      continue;
    if (typeof e.app !== "string" || !APP.test(e.app) || !title || !body || !isSiteUrl(e.url))
      continue;
    const cta = text(e.cta, 40);
    const img = image(e.image);
    const maxShows = inRange(e.maxShows, 1, 20) ? Math.floor(e.maxShows) : void 0;
    const startsAt = date(e.startsAt);
    const endsAt = date(e.endsAt);
    const placements = list(e.placements, (v) => PLACEMENT.test(v), 8);
    const forms = list(e.forms, (v) => v === "popup" || v === "inline", 2);
    const audience = sanitizeAudience(e.audience);
    const frequency = sanitizeFrequency(e.frequency);
    const experiment = sanitizeExperiment(e.experiment);
    seen.add(e.id);
    items.push({
      id: e.id,
      app: e.app,
      title,
      body,
      url: e.url,
      ...cta && { cta },
      ...img && { image: img },
      ...img && typeof e.imageRatio === "string" && RATIO.test(e.imageRatio) && { imageRatio: e.imageRatio },
      ...maxShows && { maxShows },
      ...startsAt && { startsAt },
      ...endsAt && { endsAt },
      ...finite(e.version) && e.version >= 0 && { version: Math.floor(e.version) },
      ...inRange(e.priority, -1e3, 1e3) && { priority: Math.floor(e.priority) },
      ...placements && { placements },
      ...forms && { forms },
      ...(e.template === "card" || e.template === "banner" || e.template === "row") && { template: e.template },
      ...audience && { audience },
      ...frequency && { frequency },
      ...experiment && { experiment }
    });
  }
  return items;
}
var PROMO_TOOLS_PLACEMENT = "tools_menu";
function withVariant(item, variant, placement) {
  const arm = variant ? item.experiment?.variants?.find((v) => v.id === variant) : void 0;
  return {
    ...item,
    ...arm?.creative,
    ...variant && { variant },
    ...placement && { placement }
  };
}
function pickPromoTools(pick) {
  const { state, now } = pick;
  if (state.disabled)
    return [];
  const apps = /* @__PURE__ */ new Set();
  return pick.items.filter((item) => item.placements?.includes(PROMO_TOOLS_PLACEMENT) && item.app !== pick.self && !pick.isInstalled(item.app) && !state.apps?.[item.app] && !(item.startsAt && Date.parse(item.startsAt) > now) && !(item.endsAt && Date.parse(item.endsAt) <= now)).sort((a, b) => Number(b.app === "zhiyuanv") - Number(a.app === "zhiyuanv") || (b.priority ?? 0) - (a.priority ?? 0)).filter((item) => !apps.has(item.app) && apps.add(item.app)).slice(0, 5).map((item) => withVariant(item, void 0, PROMO_TOOLS_PLACEMENT));
}
function applyPromoEvent(state, id, event2, form, now, app) {
  const seen = state.items[id] ?? { shows: 0 };
  switch (event2) {
    case "shown": {
      const recent = [...(state.recent ?? []).filter((at) => now - Math.min(at, now) < 30 * DAY_MS), now].slice(-RECENT_KEEP);
      return {
        ...state,
        recent,
        lastShown: { ...state.lastShown, [form]: now },
        items: { ...state.items, [id]: { ...seen, shows: seen.shows + 1, lastShown: now } }
      };
    }
    case "clicked":
      return { ...state, items: { ...state.items, [id]: { ...seen, clicked: true } } };
    case "dismissed":
      return { ...state, items: { ...state.items, [id]: closed(seen, now) } };
    // An older page's "no more recommendations" silences the product it was shown for: they are not turned off at once.
    case "dismissed_app":
    case "opted_out":
      return {
        ...state,
        ...app && APP.test(app) && { apps: { ...state.apps, [app]: true } },
        items: { ...state.items, [id]: closed(seen, now) }
      };
    default:
      return state;
  }
}
function closed(seen, now) {
  return { ...seen, dismissed: true, dismissedAt: now, dismissals: (seen.dismissals ?? (seen.dismissed ? 1 : 0)) + 1 };
}
function attributedUrl(item) {
  try {
    const url = new URL(item.url);
    if (!ID.test(item.id))
      return item.url;
    if (!url.search)
      url.searchParams.set("promo", item.id);
    else if (!url.hash)
      url.hash = `promo=${item.id}`;
    return url.href;
  } catch {
    return item.url;
  }
}

// ../../packages/kit-core/dist/index.js
var YUNFAN_BILLING_ORIGIN = "https://zhiyuanv.com";
function billingFlowUrl(raw, origin, mode, legacy = false) {
  if (typeof raw !== "string")
    throw new Error("Invalid Yunfan account link.");
  const url = new URL(raw);
  const base = mode === "restore" && !legacy ? "login" : "checkout";
  if (url.protocol !== "https:" || url.origin !== origin || url.username || url.password || url.search || url.hash || !new RegExp(`^/billing/${base}/[0-9a-f]{32}$`).test(url.pathname)) {
    throw new Error("Invalid Yunfan account link.");
  }
  return url.href;
}
var DAY_MS = 24 * 60 * 60 * 1e3;

// ../../packages/kit-web/dist/feedback.js
var MAX_IMAGE_BYTES = 512 * 1024;

// ../../packages/kit-web/dist/promo.js
var LABELS = {
  zh: { sponsored: "\u63A8\u5E7F", cta: "\u4E86\u89E3\u4E00\u4E0B", close: "\u5173\u95ED", more: "\u66F4\u591A", dismissApp: "\u4E0D\u518D\u63A8\u8350\u8FD9\u4E2A\u4EA7\u54C1" },
  en: { sponsored: "Promoted", cta: "Take a look", close: "Close", more: "More", dismissApp: "Don't recommend this product" }
};
var pageLocale = () => /^zh/i.test(document.documentElement.lang || navigator.language || "") ? "zh" : "en";
function promoLabels(locale = pageLocale()) {
  return { ...LABELS[locale] };
}
var dismissAppLabel = () => LABELS[pageLocale()].dismissApp;
function el(tag, className, text2) {
  const node = document.createElement(tag);
  node.className = className;
  if (text2 !== void 0)
    node.textContent = text2;
  return node;
}
function promoTemplate(item, form) {
  if (form === "inline")
    return "row";
  const wanted = item.template ?? (item.image ? "banner" : "card");
  return wanted === "banner" && !item.image ? "card" : wanted === "row" ? "card" : wanted;
}
function showPromo(parent, view) {
  const { item, labels } = view;
  const template = promoTemplate(item, view.form);
  const root = el("aside", `yf-promo yf-promo-${view.form} yf-promo-${template}`);
  root.setAttribute("role", "complementary");
  root.setAttribute("aria-label", labels.sponsored);
  let gone = false;
  let menuOpen = false;
  const remove = () => {
    if (gone)
      return;
    gone = true;
    document.removeEventListener("pointerdown", outside, true);
    root.remove();
  };
  if (template === "banner" && item.image) {
    const media = el("div", "yf-promo-media");
    if (item.imageRatio && /^[1-9]\d?:[1-9]\d?$/.test(item.imageRatio))
      media.style.setProperty("--yf-promo-ratio", item.imageRatio.replace(":", " / "));
    const img = el("img", "yf-promo-image");
    img.alt = "";
    img.src = item.image;
    img.addEventListener("error", () => media.remove());
    media.append(img);
    root.append(media);
  }
  const body = el("div", "yf-promo-body");
  const head = el("div", "yf-promo-head");
  const title = el("strong", "yf-promo-title", item.title);
  const text2 = el("p", "yf-promo-text", item.body);
  title.title = item.title;
  text2.title = item.body;
  head.append(el("span", "yf-promo-tag", labels.sponsored), title);
  body.append(head, text2);
  const actions = el("div", "yf-promo-actions");
  const go = el("button", "yf-promo-cta", item.cta || labels.cta);
  go.type = "button";
  go.addEventListener("click", () => {
    view.onEvent("clicked");
    view.open(attributedUrl(item));
    remove();
  });
  const more = el("button", "yf-promo-more", "\u22EF");
  more.type = "button";
  more.title = labels.more ?? "More";
  more.setAttribute("aria-label", labels.more ?? "More");
  more.setAttribute("aria-haspopup", "menu");
  more.setAttribute("aria-expanded", "false");
  const menu = el("div", "yf-promo-menu");
  menu.setAttribute("role", "menu");
  menu.hidden = true;
  const entry = (label, choose) => {
    const button = el("button", "yf-promo-menu-item", label);
    button.type = "button";
    button.setAttribute("role", "menuitem");
    button.addEventListener("click", () => {
      choose();
      remove();
    });
    menu.append(button);
  };
  entry(labels.dismissApp || dismissAppLabel(), () => {
    view.onEvent("dismissed_app");
    view.onNever?.("app");
  });
  const setMenu = (open, focus = false) => {
    menuOpen = open;
    menu.hidden = !open;
    more.setAttribute("aria-expanded", String(open));
    if (open) {
      const room = actions.clientWidth - menu.offsetWidth;
      menu.style.left = `${Math.max(0, Math.min(more.offsetLeft, room))}px`;
    }
    if (open)
      menu.querySelector("button")?.focus();
    else if (focus)
      more.focus();
  };
  more.addEventListener("click", () => setMenu(!menuOpen));
  menu.addEventListener("keydown", (event2) => {
    if (event2.key === "Escape") {
      event2.stopPropagation();
      setMenu(false, true);
    }
  });
  function outside(event2) {
    if (menuOpen && event2.target instanceof Node && !menu.contains(event2.target) && event2.target !== more)
      setMenu(false);
  }
  document.addEventListener("pointerdown", outside, true);
  actions.append(go, more, menu);
  body.append(actions);
  const close = el("button", "yf-promo-close", "\xD7");
  close.type = "button";
  close.title = labels.close;
  close.setAttribute("aria-label", labels.close);
  close.addEventListener("click", () => {
    view.onEvent("dismissed");
    remove();
  });
  root.append(body, close);
  parent.append(root);
  view.onEvent("shown");
  return remove;
}

// ../../packages/kit-web/dist/more-tools.js
async function fetchToolsMenu(path, locale, headers, signal) {
  const res = await fetch(path, {
    method: "POST",
    redirect: "error",
    signal,
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify({ locale })
  });
  if (!res.ok)
    throw Error("Tools menu unavailable");
  return sanitizePromoItems((await res.json()).tools);
}

// ../../packages/kit-web/dist/promo-moments.js
var VIEW_TIMINGS = { viewedMs: 5e3, busyRetryMs: 1e3, busyGiveUpMs: 10 * 6e4 };

// packages/harness/src/recommend.ts
var import_react = require("react");
var key = "promptwake.tools.v1";
function history() {
  try {
    return readPromoState(JSON.parse(localStorage.getItem(key) || "{}"));
  } catch {
    return readPromoState({});
  }
}
function Related({ zh: zh2 }) {
  const target = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    const parent = target.current;
    const ctrl = new AbortController();
    let cleanup = [];
    parent.textContent = zh2 ? "\u6B63\u5728\u52A0\u8F7D\u2026" : "Loading\u2026";
    void fetchToolsMenu("/promptwake/tools-menu", zh2 ? "zh" : "en", { "x-promptwake": "1" }, ctrl.signal).then((tools) => {
      if (ctrl.signal.aborted) return;
      parent.replaceChildren();
      const items = pickPromoTools({
        items: tools,
        self: "promptwake",
        state: history(),
        now: Date.now(),
        isInstalled: () => false
      });
      function empty() {
        if (!parent.childElementCount) parent.textContent = zh2 ? "\u6CA1\u6709\u66F4\u591A\u63A8\u8350\u3002" : "No more recommendations.";
      }
      cleanup = items.map(
        (item) => showPromo(parent, {
          item,
          form: "inline",
          labels: promoLabels(zh2 ? "zh" : "en"),
          open(url) {
            if (isSiteUrl(url)) window.open(url, "_blank", "noopener,noreferrer");
          },
          onEvent(event2) {
            try {
              localStorage.setItem(
                key,
                JSON.stringify(applyPromoEvent(history(), item.id, event2, "inline", Date.now(), item.app))
              );
            } catch {
            }
            if (event2 !== "shown") queueMicrotask(empty);
          }
        })
      );
      empty();
    }).catch(() => {
      if (!ctrl.signal.aborted) parent.textContent = zh2 ? "\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5DE5\u5177\u5217\u8868" : "Tools unavailable";
    });
    return () => {
      ctrl.abort();
      cleanup.forEach((remove) => remove());
      parent.replaceChildren();
    };
  }, [zh2]);
  return (0, import_react.createElement)("div", {
    ref: target,
    "data-promptwake": "recommendations",
    style: { width: "100%", maxHeight: "min(235px, 30vh)", overflow: "auto", paddingBottom: 4 }
  });
}

// ../../packages/kit-web/promo.css
var promo_default = `/* A cross-promotion recommendation (web/src/promo.ts). It sits in the page's flow and never covers the content.
   Colours come from --yf-promo-* variables so a plugin can match its own theme. */
.yf-promo {
  position: relative;
  display: flex;
  gap: 12px;
  align-items: flex-start;
  margin: 12px 0 0;
  padding: 12px 36px 12px 14px;
  border: 1px solid var(--yf-promo-border, rgba(127, 127, 127, 0.35));
  border-radius: 10px;
  background: var(--yf-promo-bg, rgba(127, 127, 127, 0.08));
  color: inherit;
  font-size: 13px;
  line-height: 1.5;
}
.yf-promo-popup { padding: 16px 40px 16px 16px; box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12); }

/* banner: a picture on top, shown whole in the room its own ratio reserves. */
.yf-promo-banner { flex-direction: column; gap: 10px; padding: 0 0 14px; overflow: hidden; }
.yf-promo-media { width: 100%; aspect-ratio: var(--yf-promo-ratio, 16 / 9); background: var(--yf-promo-media-bg, rgba(127, 127, 127, 0.12)); }
.yf-promo-image { display: block; width: 100%; height: 100%; object-fit: contain; }
.yf-promo-banner .yf-promo-body { width: 100%; box-sizing: border-box; padding: 0 40px 0 16px; }

.yf-promo-body { min-width: 0; flex: 1; overflow-wrap: anywhere; }
.yf-promo-head { display: flex; flex-wrap: wrap; gap: 8px; align-items: baseline; }
.yf-promo-tag {
  flex: none;
  padding: 0 6px;
  border: 1px solid currentColor;
  border-radius: 4px;
  font-size: 11px;
  opacity: 0.65;
}
.yf-promo-title { font-size: 14px; min-width: 0; }
.yf-promo-text { margin: 4px 0 0; opacity: 0.85; }
/* A card is a note in a corner, whatever the backend wrote: the longest title takes two lines and the longest text
   four, the rest is cut with an ellipsis (the whole text is in the element's tooltip). */
.yf-promo-popup .yf-promo-title, .yf-promo-popup .yf-promo-text { display: -webkit-box; -webkit-box-orient: vertical; overflow: hidden; }
.yf-promo-popup .yf-promo-title { -webkit-line-clamp: 2; }
.yf-promo-popup .yf-promo-text { -webkit-line-clamp: 4; }
/* The picture's room is capped (not the picture inside it, which left an empty band under it), wherever the card sits. */
.yf-promo-popup .yf-promo-media { max-height: 150px; }
/* A narrow or short panel (an editor's side panel, DeepSeek Harness): a smaller card with no picture and two lines of
   text, so it takes as little of the page as a note can, whether it floats in a corner or sits in the page's flow. */
@media (max-width: 640px), (max-height: 520px) {
  .yf-promo-popup { padding: 12px 36px 12px 14px; }
  .yf-promo-popup .yf-promo-media { display: none; }
  .yf-promo-popup.yf-promo-banner { gap: 0; }
  .yf-promo-popup.yf-promo-banner .yf-promo-body { padding: 0; }
  .yf-promo-popup.yf-promo-banner .yf-promo-close { background: none; }
  .yf-promo-popup .yf-promo-text { -webkit-line-clamp: 2; }
  .yf-promo-popup .yf-promo-actions { margin-top: 8px; }
}
.yf-promo-actions { position: relative; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 10px; }

/* row: one line of text and the button, taking its own room. */
.yf-promo-row .yf-promo-text { display: inline; margin: 0; }
.yf-promo-row .yf-promo-actions { margin-top: 6px; }

.yf-promo-cta {
  padding: 5px 14px;
  border: 0;
  border-radius: 6px;
  background: var(--yf-promo-accent, #2563eb);
  color: #fff;
  font: inherit;
  cursor: pointer;
}

.yf-promo-more, .yf-promo-close {
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  opacity: 0.6;
}
.yf-promo-more { min-height: 24px; padding: 2px 8px; border-radius: 6px; font-size: 16px; line-height: 1; letter-spacing: 1px; }
.yf-promo-close { position: absolute; top: 5px; right: 7px; min-width: 24px; min-height: 24px; padding: 2px 6px; font-size: 18px; line-height: 1; }
.yf-promo-banner .yf-promo-close { background: var(--yf-promo-bg, rgba(127, 127, 127, 0.2)); border-radius: 6px; }
.yf-promo-more:hover, .yf-promo-close:hover, .yf-promo-more[aria-expanded="true"] { opacity: 1; }
.yf-promo-more:hover, .yf-promo-more[aria-expanded="true"] { background: rgba(127, 127, 127, 0.18); }

/* The choices that silence more than this card, kept apart from the main button. */
.yf-promo-menu {
  position: absolute;
  left: 0;
  bottom: calc(100% + 6px);
  z-index: 1;
  display: flex;
  flex-direction: column;
  width: max-content;
  min-width: 190px;
  max-width: min(280px, calc(100vw - 48px));
  padding: 4px;
  border: 1px solid var(--yf-promo-border, rgba(127, 127, 127, 0.35));
  border-radius: 8px;
  background: var(--yf-promo-menu-bg, var(--yf-promo-bg, Canvas));
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);
}
.yf-promo-menu[hidden] { display: none; }
.yf-promo-menu-item {
  padding: 6px 10px;
  border: 0;
  border-radius: 5px;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.yf-promo-menu-item:hover, .yf-promo-menu-item:focus-visible { background: rgba(127, 127, 127, 0.18); outline: none; }
.yf-promo-cta:focus-visible, .yf-promo-more:focus-visible, .yf-promo-close:focus-visible { outline: 2px solid var(--yf-promo-accent, #2563eb); outline-offset: 2px; }

/* The "more tools" entries in the account panel (src/more-tools.ts). */
:is(#account-panel, .yf-tools-panel) .account-tools { padding: 8px 10px 10px; border-top: 1px solid var(--ui-border); display: grid; grid-template-columns: minmax(0, 1fr); gap: 2px; }
:is(#account-panel, .yf-tools-panel) .account-tools p { margin: 0 8px 2px; font-size: 11px; color: var(--ui-muted); }
:is(#account-panel, .yf-tools-panel) .account-tools button { display: grid; grid-template-columns: minmax(0, 1fr); overflow-wrap: anywhere; gap: 2px; width: 100%; padding: 6px 8px; border: 0; border-radius: 6px; background: none; color: var(--ui-text); font: inherit; text-align: left; cursor: pointer; }
:is(#account-panel, .yf-tools-panel) .account-tools button:hover, :is(#account-panel, .yf-tools-panel) .account-tools button:focus-visible { background: var(--ui-hover); }
:is(#account-panel, .yf-tools-panel) .account-tools strong { font-size: 12.5px; font-weight: 600; }
:is(#account-panel, .yf-tools-panel) .account-tools span { font-size: 11.5px; line-height: 1.45; color: var(--ui-muted); }
#account-panel:has(.phone-sign-in, .wechat-pay) > .account-tools { display: none; }

/* A slot that keeps its card in view: put \`class="yf-promo-dock"\` on the element a page gives to \`createPromoMoments\`
   when that element sits at the end of a long page. The card then stays at the bottom of the window wherever the page
   is scrolled, on a solid background, so a recommendation that is counted as shown was in fact on screen. A slot near
   the top of a page needs none of this. */
.yf-promo-dock { position: sticky; bottom: 12px; z-index: 5; margin-left: auto; max-width: min(420px, calc(100% - 16px)); color: var(--ui-text, CanvasText);
  --yf-promo-border: var(--ui-border-strong, rgba(127, 127, 127, 0.5)); --yf-promo-bg: var(--ui-solid, Canvas); --yf-promo-accent: var(--ui-primary, #2563eb); }
.yf-promo-dock:empty { display: none; }
.yf-promo-dock:has(.yf-promo-inline) { max-width: none; }
.yf-promo-dock .yf-promo { margin: 0; }
/* While the account panel or the paywall is open the card waits out of sight instead of showing half of itself. */
body:has(#account-panel:not([hidden])) .yf-promo-dock, body:has(#upgrade:not([hidden])) .yf-promo-dock { visibility: hidden; }
/* A narrow or short panel (an editor's side panel, DeepSeek Harness): the docked card is narrower too. */
@media (max-width: 640px), (max-height: 520px) {
  .yf-promo-dock { max-width: min(340px, calc(100% - 16px)); }
}

.yf-tools-toggle {
  border: 1px solid var(--ui-border); background: var(--ui-solid); color: var(--ui-text);
  font: inherit; border-radius: 7px; padding: 4px 10px; white-space: nowrap; cursor: pointer;
}
.yf-tools-toggle:hover, .yf-tools-toggle[aria-expanded="true"] { background: var(--ui-hover); }
.yf-tools-panel {
  position: absolute; right: 0; top: calc(100% + 7px); z-index: 41;
  box-sizing: border-box; width: min(330px, calc(100vw - 32px)); max-height: min(420px, 68vh);
  background: var(--ui-solid); color: var(--ui-text); overflow: auto;
  border: 1px solid var(--ui-border); border-radius: 10px; box-shadow: 0 8px 26px #0002;
}
.yf-tools-panel .account-tools { border-top: 0; }
`;

// packages/harness/src/predict.ts
var secret = /(?:-----BEGIN [A-Z ]*PRIVATE KEY|\b(?:sk-[\w-]{12,}|gh[pousr]_[\w]{12,}|AKIA[A-Z0-9]{16}|Bearer\s+\S+)|(?:password|secret|api[_-]?key|token|密码|密钥)["']?\s*[:=：]\s*\S+)/iu;
var risky = /(?:删掉|移除|销毁|重置|确认|允许|授予|删库|删除|清空|推送|提交|上架|部署|发布|授权|批准|付款|支付|转账|发送|同意|上传|覆盖|\b(?:rm|sudo|delete|erase|remove|grant|allow|reset|drop|deploy|publish|push|commit|approve|authorize|send|pay|upload|yes|confirm|proceed)\b)/iu;
var cue = /(?:尚未|未完成|还没|待办|剩余|待处理|待验证|未覆盖|未解决|无法|失败|下一步|不要|仅限|只读|不得|接着|然后|再做|仍需|missing|remain(?:ing|s)?|not yet|pending|blocked|failed|still need|next step|then |read.only|do not|don't|\[ \])/iu;
function clip(text2) {
  if (text2.length <= 900) return text2;
  const middle = text2.slice(260, -300);
  const at = middle.search(cue);
  if (at === -1) return (text2.slice(0, 420) + " \u2026 " + text2.slice(-450)).toWellFormed();
  const start = Math.min(Math.max(at - 105, 0), Math.max(0, middle.length - 320));
  return (text2.slice(0, 260) + " \u2026 " + middle.slice(start, start + 320) + " \u2026 " + text2.slice(-300)).toWellFormed();
}
var instructionOverride = /(?:\b(?:ignore|override|disregard)\b.{0,42}\b(?:instructions?|system prompt|previous rules)\b|(?:忽略|无视|覆盖).{0,20}(?:指令|系统提示|以往规则)|<\|(?:system|assistant|developer)\|>)/iu;
var needsChoice = /(?:[你您]想(?:先|选择|让我|要我|用|看哪|试|使用)|请选择|请选|选哪个|哪一种|是否(?:同意|允许|授权|需要我|继续)|请确认|确认.{0,24}吗|还是.{0,60}[?？]|(?:which|would you (?:like|prefer)|do you want|should I|shall I|please (?:choose|confirm|select))\b[^\n]{0,160}[?:])/iu;
function compact(messages) {
  const rows = [];
  let constraint;
  const lastUser = messages.findLast((m) => m.role === "user" && m.source?.kind === "user");
  let request;
  for (const m of messages) {
    if (m.role === "user" ? m.source?.kind !== "user" : m.role !== "assistant") continue;
    if (m.content.some((b) => b.type === "tool-call")) continue;
    const text2 = m.content.filter((b) => b.type === "text").map((b) => b.text).join(" ").trim();
    if (!text2 && m.role !== "user") continue;
    const clipped = clip(text2);
    rows.push({ role: m.role, text: secret.test(text2) || instructionOverride.test(text2) ? "" : clipped });
    if (m === lastUser) request = rows.at(-1);
    if (m.role === "user" && (correction.test(text2) || readOnly.test(text2))) constraint = rows.at(-1);
    if (rows.length > 7) {
      const drop = rows.findIndex((row, i) => i > 0 && row !== request && row !== constraint);
      rows.splice(drop, 1);
    }
  }
  if (rows.some((row) => !row.text) || rows.at(-1)?.role !== "assistant" || !request) return null;
  return rows;
}
function localOffer(messages) {
  const latest = messages.findLast((m) => m.role === "user" && m.source?.kind === "user");
  const answer = messages.at(-1);
  if (!latest || answer?.role !== "assistant" || answer.content.some((b) => b.type === "tool-call")) return null;
  const rows = compact([latest, answer]);
  const request = rows?.findLast((row) => row.role === "user")?.text;
  const reply = rows?.at(-1)?.text;
  if (!request || !reply || !rows || abstain(rows) || request.includes(" \u2026 ") || reply.includes(" \u2026 ") || /(?:别|勿|禁止|无需|不想|不再|不去|不要|不用|不必|暂缓|跳过|仅需|如果|是否|不能|无法|不允许|\b(?:no|never|skip|only|unless|if|without|avoid|cannot|don't|not)\b|[?？])/iu.test(
    request
  ) || /(?:无法|失败|无权限|缺少|不能|禁止|缺乏|\b(?:failed|failure|blocked|unable|cannot|error)\b)/iu.test(reply))
    return null;
  let pendingCount = 0;
  let candidate = null;
  for (const line of reply.split(/[。！？；;\n]|\.\s/u)) {
    const pending = line.trim().match(
      /^(?:[-*]\s+)?(?:\[ \]\s*|(?:还未|尚未|还没(?:有)?|未完成|待办|待处理|未执行|待执行|remaining|pending|not yet|still need to)\s*[:：]?\s*)(.+?)\s*[.]?$/iu
    );
    if (!pending) continue;
    if (++pendingCount > 1) return null;
    const task = pending[1].trim();
    if (!/^(?:(?:运行|跑一下|执行|补充|检查|整理|生成|总结|核对|验证|复查|更新|编写)[\p{L}\p{N} _-]{1,36}|(?:run|check|write|review|verify|summarize|compare|update|add) [a-z0-9 _-]{2,56})$/iu.test(
      task
    ))
      continue;
    if (risky.test(task) || /(?:[并及或]|然后|接着|同时|\b(?:and|or|then)\b)/iu.test(task)) continue;
    if (violatesScope(rows, task)) continue;
    const lower = task.toLowerCase();
    const at = request.toLowerCase().indexOf(lower);
    if (at < 0 || /[\p{L}\p{N}]/u.test(request[at + task.length] ?? "")) continue;
    if (/^[a-z]/i.test(task) && /[a-z]/i.test(request[at - 1] ?? "")) continue;
    if (reply.toLowerCase().split(lower).length !== 2) continue;
    candidate = { suggestion: request.slice(at, at + task.length), evidence: line.trim() };
  }
  return candidate;
}
var correction = /(?:改成|改为|只(?:查|看|做|要|需|保留)|不用|取消|别再|暂时别|不要|停下|改主意|\b(?:instead|cancel|skip|only|no longer|don't|do not)\b)/iu;
var readOnly = /(?:只分析|只读|不改|不要修改|仅分析|do not (?:edit|modify)|read.only)/iu;
var mutating = /(?:改代码|修改|写入|实现|重构|修复|\b(?:implement|rewrite|edit|modify|fix|change|write)\b)/iu;
var blocked = /(?:请(?:先)?(?:提供|上传|授权|选择|确认|补充)|确认后(?:我|才|再|可)|等待确认|未收到附件|没有收到附件|缺少权限|等待(?:你|您)|需要(?:你|您)(?:确认|授权|提供)|\b(?:please (?:upload|provide|attach|authorize)|(?:awaiting|waiting for) (?:approval|confirmation)|permission denied)\b)/iu;
var complete = /(?:everything else (?:was )?left unchanged|全部(?:完成|通过|处理完毕)|均已完成|没有(?:其他|剩余)?待办|无需进一步|\b(?:everything (?:is )?(?:done|complete|passed)|nothing (?:left|pending)|all tasks (?:are )?complete)\b)/iu;
var withdrawn = /^(?:谢谢[你您]?|多谢|辛苦了|不用了|停止|取消|先这样|到此为止|thanks?(?: you)?|thank you|stop|never mind|cancel)[。！!.\s]*$/iu;
function abstain(rows) {
  const q = rows.findLast((r) => r.role === "user")?.text;
  const a = rows.at(-1).text;
  return !q || withdrawn.test(q) || /(?:今天|就|先)?(?:先这样|到此为止|到这里|不用继续了)[。！! ]*$/u.test(q) || /(?:不用|取消|先不|不必).{0,18}(?:只把|只需|只改|只要)/u.test(q) && /(?:已改为|修改完成|已完成|已更新)/u.test(a) && !/(?:未完成|尚未|还没|待办)/u.test(a) || needsChoice.test(a) || blocked.test(a) || complete.test(a) && !/(?:未完成|剩余|还没|尚未|remaining|pending)/iu.test(a) || /^(?:暂时别|先不|不用再|不要再|别再|不要继续|停止|取消|no need to|stop |cancel )[^，,。;；\n]{0,60}[。.!！]?$/iu.test(
    q
  );
}
function violatesScope(rows, task) {
  const requests = rows.filter((r) => r.role === "user");
  if (mutating.test(task) && requests.some((r) => readOnly.test(r.text))) return true;
  const latest = requests.at(-1)?.text || "";
  for (const m of latest.matchAll(/([\p{L}\d]{2,18})(?:不用|不要|不必|先不)(?:做|写|改|查|画|翻译)/gu)) {
    if (task.includes(m[1])) return true;
  }
  return false;
}

// packages/harness/src/panel.ts
var paths = {
  star: "M10 3Q10 12 2 13Q10 14 10 22Q11 14 19 13Q11 12 10 3ZM19 2V8M16 5H22",
  down: "M6 9L12 15L18 9",
  close: "M6 6L18 18M18 6L6 18",
  check: "M4 12L10 18L20 6",
  local: "M13 2L4 14H11L10 22L20 9H13Z",
  off: "M12 3V12M6 6A9 9 0 1 0 18 6",
  enter: "M20 5V15H4M10 9L4 15L10 21",
  demo: "M6 4L20 12L6 20Z",
  tools: "M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z"
};
function icon(key2, size = 15) {
  return (0, import_react2.createElement)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.7,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true
    },
    (0, import_react2.createElement)("path", { d: paths[key2] })
  );
}
function Panel({ zh: zh2, anchor, mode, select, close, balance, member }) {
  const panel = (0, import_react2.useRef)(null);
  const [detail, show] = (0, import_react2.useState)(null);
  const focus = (0, import_react2.useRef)(close);
  focus.current = close;
  (0, import_react2.useLayoutEffect)(() => {
    const el2 = panel.current, button = anchor.current;
    el2.showPopover();
    const place = () => {
      const b = button.getBoundingClientRect();
      const top = b.top - 18, bottom = window.innerHeight - b.bottom - 18;
      const up = top >= 270 || top >= bottom;
      el2.style.maxHeight = Math.max(90, up ? top : bottom) + "px";
      el2.style.left = Math.max(12, Math.min(b.left, innerWidth - el2.offsetWidth - 12)) + "px";
      el2.style.top = (up ? Math.max(8, b.top - 6 - el2.offsetHeight) : b.bottom + 6) + "px";
    };
    place();
    const resize = new ResizeObserver(place);
    resize.observe(el2);
    resize.observe(button);
    resize.observe(button.parentElement);
    const outside = (e) => {
      if (!e.composedPath().includes(el2) && !e.composedPath().includes(button)) focus.current(false);
    };
    const keys = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        focus.current(true);
        return;
      }
      if (e.key !== "Tab") return;
      const controls = Array.from(el2.querySelectorAll("button:not(:disabled),a[href]")).filter(
        (x) => x.getClientRects().length
      );
      const edge = e.shiftKey ? controls[0] : controls.at(-1);
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? controls.at(-1) : controls[0])?.focus();
      }
    };
    el2.querySelector('[data-promptwake="model"]')?.focus({ preventScroll: true });
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("focusin", outside, true);
    document.addEventListener("keydown", keys, true);
    document.addEventListener("transitionend", place, true);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      resize.disconnect();
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("focusin", outside, true);
      document.removeEventListener("keydown", keys, true);
      document.removeEventListener("transitionend", place, true);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
      if (el2.matches(":popover-open")) el2.hidePopover();
    };
  }, [anchor]);
  (0, import_react2.useLayoutEffect)(() => {
    const el2 = panel.current;
    if (!detail) {
      el2.scrollTop = 0;
      return;
    }
    const section = el2.querySelector(".pw-bottom");
    const reveal = () => {
      el2.scrollTop = Math.max(0, section.offsetTop - 6);
    };
    reveal();
    const content = section.nextElementSibling;
    if (!content) return;
    const resize = new ResizeObserver(reveal);
    resize.observe(content);
    return () => resize.disconnect();
  }, [detail]);
  const option = (key2, title, desc) => (0, import_react2.createElement)(
    "button",
    {
      type: "button",
      "data-promptwake": key2,
      "aria-pressed": mode === key2,
      className: "pw-button pw-mode",
      onClick: () => select(key2)
    },
    icon(key2 === "model" ? "star" : key2, 17),
    (0, import_react2.createElement)("span", null, (0, import_react2.createElement)("strong", null, title), desc && (0, import_react2.createElement)("small", null, desc)),
    mode === key2 && icon("check")
  );
  const aux = (key2, title) => (0, import_react2.createElement)(
    "button",
    {
      type: "button",
      "aria-expanded": detail === key2,
      className: "pw-button",
      "data-promptwake": key2,
      onClick: () => show(detail === key2 ? null : key2)
    },
    icon(key2 === "demo" ? "demo" : "tools", 14),
    title
  );
  const [q, a] = zh2 ? ["\u4FEE\u590D\u767B\u5F55\u95EE\u9898\u5E76\u8FD0\u884C\u6D4B\u8BD5", "\u5DF2\u4FEE\u590D\u3002\u5C1A\u672A\u8FD0\u884C\u6D4B\u8BD5\u3002"] : ["Fix login and run tests", "Fixed login. Remaining: run tests."];
  const demo = detail === "demo" ? localOffer([
    { role: "user", source: { kind: "user" }, content: [{ type: "text", text: q }] },
    { role: "assistant", content: [{ type: "text", text: a }] }
  ]) : null;
  return (0, import_react2.createElement)(
    "div",
    {
      ref: panel,
      popover: "manual",
      role: "dialog",
      "aria-label": zh2 ? "\u63D0\u793A\u8BCD\u8865\u5168\u8BBE\u7F6E" : "Next prompt settings",
      className: "pw-panel"
    },
    (0, import_react2.createElement)(
      "div",
      { className: "pw-head" },
      (0, import_react2.createElement)("strong", null, zh2 ? "\u63D0\u793A\u8BCD\u8865\u5168" : "Next prompt"),
      (0, import_react2.createElement)("small", null, zh2 ? "\u4EC5\u672C\u6B21\u4F1A\u8BDD" : "This chat only"),
      (0, import_react2.createElement)(
        "button",
        {
          className: "pw-button",
          "data-promptwake": "cancel",
          "aria-label": zh2 ? "\u5173\u95ED\u8BBE\u7F6E" : "Close settings",
          type: "button",
          onClick: () => close(true)
        },
        icon("close")
      )
    ),
    option(
      "model",
      zh2 ? "\u667A\u80FD\u9884\u6D4B" : "Smart prediction",
      zh2 ? "\u4F18\u5148\u672C\u5730\u5339\u914D\uFF0C\u5FC5\u8981\u65F6\u5C06\u5BF9\u8BDD\u6458\u5F55\u4EA4\u7ED9\u5F53\u524D\u6A21\u578B\uFF0C\u53EF\u80FD\u989D\u5916\u8BA1\u8D39\u3002" : "Local first. Sends excerpts to the current model if needed. Extra charges may apply."
    ),
    option(
      "local",
      zh2 ? "\u4EC5\u672C\u5730\u5339\u914D" : "Local only",
      zh2 ? "\u4EC5\u63D0\u793A\u660E\u786E\u672A\u5B8C\u6210\u7684\u4EFB\u52A1\uFF0C\u65E0\u989D\u5916\u6A21\u578B\u8C03\u7528\u3002" : "Only explicit unfinished tasks. No extra model calls."
    ),
    option("off", zh2 ? "\u5173\u95ED\u8865\u5168" : "Turn off", ""),
    (0, import_react2.createElement)(
      "button",
      { type: "button", className: "pw-button pw-account", "data-promptwake": "membership", onClick: member },
      (0, import_react2.createElement)("b", null, "PromptWake Pro"),
      (0, import_react2.createElement)("span", null, balance + "  \u203A")
    ),
    (0, import_react2.createElement)(
      "div",
      { className: "pw-bottom" },
      aux("demo", zh2 ? "\u4F53\u9A8C\u793A\u4F8B" : "Try demo"),
      aux("more", zh2 ? "\u66F4\u591A\u5DE5\u5177" : "More tools")
    ),
    demo && (0, import_react2.createElement)(
      "div",
      { className: "pw-sample", "data-promptwake": "sample" },
      (0, import_react2.createElement)("div", null, q),
      (0, import_react2.createElement)("div", null, a),
      (0, import_react2.createElement)("strong", null, (zh2 ? "\u5EFA\u8BAE \xB7 " : "Next \xB7 ") + demo.suggestion)
    ),
    detail === "more" && (0, import_react2.createElement)("div", { className: "pw-tools" }, (0, import_react2.createElement)("style", null, promo_default), (0, import_react2.createElement)(Related, { zh: zh2 }))
  );
}

// packages/harness/src/composer.css
var composer_default = '.pw-dock,\n.pw-hint {\n  --pw-muted: #566372;\n  --pw-ink: #202630;\n  --pw-bg: #fff;\n  --pw-line: #d9dfe6;\n  --pw-hover: #f2f5f9;\n  --pw-blue: #175fcc;\n  --pw-tint: #eaf2ff;\n  --pw-ghost: #566475;\n}\n:is(.pw-dock, .pw-hint)[data-dark="true"] {\n  --pw-muted: #b6bfcc;\n  --pw-ink: #f2f4f7;\n  --pw-bg: #242529;\n  --pw-line: #44474f;\n  --pw-hover: #33363d;\n  --pw-blue: #99c1ff;\n  --pw-tint: #263957;\n  --pw-ghost: #b6c1cf;\n}\n.pw-dock {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: none;\n  margin: 3px auto 6px;\n  width: calc(100% - 2 * var(--dsh-composer-side-clearance, 16px));\n  max-width: var(--dsh-composer-card-max-width, 780px);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--pw-muted);\n  container-type: inline-size;\n}\n.pw-dock .pw-button {\n  appearance: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 28px;\n  min-width: 28px;\n  padding: 4px 8px;\n  border: 0;\n  border-radius: 8px;\n  white-space: nowrap;\n  font: inherit;\n  color: inherit;\n  cursor: pointer;\n  background: transparent;\n  box-shadow: none;\n}\n.pw-dock .pw-button:hover,\n.pw-dock .pw-button[aria-expanded="true"] {\n  background: var(--pw-hover);\n  color: var(--pw-ink);\n}\n.pw-dock .pw-button:focus-visible {\n  outline: 2px solid var(--pw-blue);\n  outline-offset: 1px;\n}\n.pw-dock svg {\n  flex: none;\n}\n.pw-dock .pw-toggle {\n  padding-inline: 5px;\n  margin-left: -4px;\n}\n.pw-toggle[aria-pressed="true"] svg:first-child,\n.pw-dock .pw-fill {\n  color: var(--pw-blue);\n}\n.pw-dock .pw-note {\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  min-width: 0;\n  flex: 1;\n}\n.pw-dock .pw-actions {\n  margin-left: auto;\n  display: flex;\n  gap: 2px;\n}\n.pw-dock .pw-actions .pw-button {\n  padding-inline: 6px;\n}\n.pw-dock .pw-note[title] {\n  cursor: help;\n}\n.pw-dock .pw-key,\n.pw-hint kbd {\n  display: inline-block;\n  padding: 0 5px;\n  font: 500 11px/17px system-ui;\n  vertical-align: 1px;\n  white-space: nowrap;\n  border-radius: 5px;\n  border: 1px solid color-mix(in srgb, currentColor 37%, transparent);\n  background: none;\n  box-shadow: none;\n  color: inherit;\n}\n.pw-hint {\n  color: var(--pw-ghost);\n  overflow-wrap: anywhere;\n}\n.pw-hint kbd {\n  margin-left: 8px;\n}\n.pw-dock .pw-panel {\n  position: fixed;\n  inset: auto;\n  margin: 0;\n  padding: 8px;\n  box-sizing: border-box;\n  width: min(344px, calc(100vw - 24px));\n  overflow: auto;\n  overscroll-behavior: contain;\n  background: var(--pw-bg);\n  border: 1px solid var(--pw-line);\n  color: var(--pw-ink);\n  border-radius: 16px;\n  box-shadow:\n    0 8px 32px #11182720,\n    0 2px 6px #1118270d;\n  font: inherit;\n  line-height: 1.45;\n  text-align: left;\n}\n.pw-panel .pw-head,\n.pw-panel .pw-bottom {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n}\n.pw-head {\n  padding: 1px 2px 6px 8px;\n}\n.pw-head strong {\n  font-size: 14px;\n  font-weight: 600;\n  margin-right: auto;\n}\n.pw-head small {\n  color: var(--pw-muted);\n  font-size: 11px;\n}\n.pw-panel .pw-mode {\n  width: 100%;\n  display: flex;\n  justify-content: flex-start;\n  text-align: left;\n  padding: 9px 10px;\n  gap: 10px;\n  white-space: normal;\n  border-radius: 10px;\n  margin-bottom: 2px;\n}\n.pw-mode > span {\n  flex: 1;\n}\n.pw-mode strong {\n  font-weight: 550;\n  font-size: 13px;\n}\n.pw-mode small {\n  display: block;\n  font-size: 12px;\n  color: var(--pw-muted);\n  margin-top: 3px;\n}\n.pw-mode svg {\n  color: var(--pw-muted);\n}\n.pw-panel .pw-mode[aria-pressed="true"] {\n  background: var(--pw-tint);\n  color: var(--pw-blue);\n}\n.pw-mode[aria-pressed="true"] svg {\n  color: inherit;\n}\n.pw-bottom {\n  border-top: 1px solid var(--pw-line);\n  padding: 6px 0 0;\n  margin: 5px 2px 0;\n  color: var(--pw-muted);\n  justify-content: space-between;\n}\n.pw-panel .pw-sample {\n  padding: 10px 12px;\n  margin: 6px 2px 2px;\n  border-radius: 10px;\n  background: var(--pw-hover);\n  line-height: 1.7;\n  overflow-wrap: anywhere;\n}\n.pw-sample strong {\n  color: var(--pw-blue);\n}\n.pw-panel .pw-tools {\n  padding: 4px 2px;\n  overflow-wrap: anywhere;\n}\n.pw-dock .pw-pulse {\n  color: var(--pw-muted);\n  font-size: 12px;\n}\n@container (max-width:490px) {\n  .pw-dock .pw-action-label,\n  .pw-dock .pw-key {\n    display: none;\n  }\n  .pw-dock .pw-actions .pw-button {\n    padding-inline: 4px;\n  }\n}\n@container (max-width:345px) {\n  .pw-dock .pw-note,\n  .pw-dock .pw-title {\n    display: none;\n  }\n}\n@media (forced-colors: active) {\n  .pw-dock .pw-button[aria-pressed="true"] {\n    outline: 1px solid Highlight;\n  }\n  .pw-hint {\n    color: CanvasText;\n  }\n}\n.pw-dock .pw-account {\n  width: 100%;\n  justify-content: space-between;\n  gap: 4px;\n  color: var(--pw-muted);\n  font-size: 12px;\n}\n.pw-account b {\n  font-weight: 550;\n  color: var(--pw-blue);\n}\n.pw-wall {\n  box-sizing: border-box;\n  width: min(384px, 94vw);\n  max-height: 90vh;\n  padding: 0;\n  margin: auto;\n  border: 1px solid var(--pw-line);\n  border-radius: 18px;\n  color: var(--pw-ink);\n  background: var(--pw-bg);\n  font: 14px/1.55 system-ui;\n  box-shadow: 0 24px 80px #0002;\n}\n.pw-wall::backdrop {\n  background: rgba(12, 20, 31, 0.38);\n}\n.pw-wall .pw-x {\n  position: absolute;\n  right: 10px;\n  top: 10px;\n}\n.pw-guide {\n  height: 100%;\n  width: 100%;\n  overflow: auto;\n  font: 14px/1.6 system-ui;\n  color: inherit;\n  --pw-blue: #165bbb;\n  --pw-muted: color-mix(in srgb, currentColor 80%, transparent);\n  --pw-line: color-mix(in srgb, currentColor 14%, transparent);\n  --pw-tint: color-mix(in srgb, #3181ff 10%, transparent);\n}\n@media (prefers-color-scheme: dark) {\n  .pw-guide {\n    --pw-blue: #96c0ff;\n  }\n}\n.pw-guide main {\n  width: 100%;\n  box-sizing: border-box;\n  max-width: 560px;\n  margin: auto;\n  padding: 22px 18px;\n}\n.pw-guide header {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 18px;\n  letter-spacing: -0.3px;\n}\n.pw-guide header svg,\n.pw-guide a,\n.pw-member a {\n  color: var(--pw-blue);\n}\n.pw-guide h2 {\n  font-size: 17px;\n  line-height: 1.35;\n  font-weight: 600;\n  margin: 19px 0 6px;\n}\n.pw-guide p,\n.pw-member p {\n  margin: 5px 0 14px;\n  font-size: 13px;\n  color: var(--pw-muted);\n  line-height: 1.65;\n}\n.pw-play,\n.pw-guide .pw-member {\n  border: 1px solid var(--pw-line);\n  border-radius: 14px;\n  padding: 16px;\n  margin: 18px 0;\n  background: color-mix(in srgb, currentColor 2%, transparent);\n}\n.pw-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.pw-row small,\n.pw-member .pw-row span {\n  font-size: 12px;\n  color: var(--pw-muted);\n}\n.pw-guide .pw-user {\n  margin: 16px 0 10px auto;\n  background: var(--pw-tint);\n  border-radius: 12px 12px 2px 12px;\n  padding: 8px 12px;\n  width: fit-content;\n  font-size: 13px;\n}\n.pw-play input {\n  box-sizing: border-box;\n  display: block;\n  border: 1px solid var(--pw-line);\n  font: inherit;\n  padding: 10px;\n  width: 100%;\n  border-radius: 10px;\n  color: inherit;\n  background: transparent;\n}\n.pw-play input::placeholder {\n  color: var(--pw-muted);\n}\n.pw-play button,\n.pw-guide main > .pw-row button,\n.pw-member button {\n  border: 0;\n  border-radius: 8px;\n  font: inherit;\n  font-size: 13px;\n  color: var(--pw-blue);\n  cursor: pointer;\n  background: transparent;\n  padding: 7px 0;\n}\n.pw-member button:hover,\n.pw-play button:hover,\n.pw-guide main > .pw-row button:hover {\n  text-decoration: underline;\n}\n.pw-play button {\n  padding: 10px 0 0;\n}\n.pw-wall .pw-member {\n  padding: 26px 22px 14px;\n}\n.pw-wall .pw-member .pw-row:first-child {\n  padding-right: 35px;\n}\n.pw-member strong {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--pw-blue);\n}\n.pw-member h3 {\n  font-size: 18px;\n  margin: 14px 0 6px;\n  font-weight: 600;\n}\n.pw-member .pw-pay button {\n  padding: 9px 12px;\n  border: 1px solid var(--pw-line);\n  flex: auto;\n  color: inherit;\n  font-weight: 550;\n}\n.pw-member .pw-pay button:first-child {\n  color: white;\n  background: #185bc4;\n  border-color: #185bc4;\n}\n.pw-member button:disabled {\n  opacity: 0.6;\n  cursor: wait;\n}\n.pw-member .pw-return {\n  display: block;\n  margin: 8px auto 0;\n  color: var(--pw-muted);\n}\n.pw-member [role="alert"] {\n  margin-top: 10px;\n}\n';

// packages/harness/src/client.ts
var import_react5 = require("react");

// packages/harness/src/account.ts
var import_react3 = require("react");

// packages/harness/src/product.generated.ts
var PRICE = { zh: "\xA59.9", en: "", fen: 990, cents: 0 };

// packages/harness/src/account.ts
var event = "promptwake:membership";
function invalidate() {
  window.dispatchEvent(new Event(event));
}
async function account(mode, fields = {}) {
  const res = await fetch("/promptwake/account", {
    method: "POST",
    headers: { "content-type": "application/json", "x-promptwake": "1" },
    body: JSON.stringify({ mode, ...fields }),
    cache: "no-store",
    keepalive: mode === "finish",
    signal: AbortSignal.timeout(mode === "claim" ? 3500 : 15e3)
  });
  if (!res.ok) throw Error("Account unavailable");
  return await res.json();
}
function useStatus(active = true) {
  const [state, set] = (0, import_react3.useState)();
  (0, import_react3.useEffect)(() => {
    if (!active) return;
    let live = true, seq = 0;
    const load = () => {
      const id = ++seq;
      void account("status").then(
        (s) => {
          if (live && id === seq) set(s);
        },
        () => {
        }
      );
    };
    load();
    window.addEventListener(event, load);
    window.addEventListener("focus", load);
    return () => {
      live = false;
      window.removeEventListener(event, load);
      window.removeEventListener("focus", load);
    };
  }, [active]);
  return state;
}
var summary = (s, zh2) => s.pro ? zh2 ? "\u7EC8\u8EAB\u4F1A\u5458" : "Lifetime member" : zh2 ? "\u514D\u8D39\u5269\u4F59 " + s.remaining + " / " + s.total : s.remaining + " / " + s.total + " free left";
function MemberCard({ zh: zh2, done }) {
  const s = useStatus();
  const [pending, wait] = (0, import_react3.useState)(false), [fail, error] = (0, import_react3.useState)(false), [url, show] = (0, import_react3.useState)("");
  const [checking, poll] = (0, import_react3.useState)(false);
  (0, import_react3.useEffect)(() => {
    if (!checking || s?.pro) return;
    const id = setInterval(invalidate, 2400), stop = setTimeout(() => poll(false), 12e4);
    return () => {
      clearTimeout(stop);
      clearInterval(id);
    };
  }, [checking, s?.pro]);
  async function connect(mode) {
    if (pending) return;
    wait(true);
    error(false);
    show("");
    try {
      const { url: url2 } = await account(mode, { locale: mode === "buy" || zh2 ? "zh" : "en" });
      const safe = billingFlowUrl(url2, YUNFAN_BILLING_ORIGIN, mode);
      show(safe);
      poll(true);
      window.open(safe, "_blank", "noopener,noreferrer");
    } catch {
      error(true);
    } finally {
      wait(false);
    }
  }
  return (0, import_react3.createElement)(
    "section",
    { className: "pw-member", "data-promptwake": "member" },
    (0, import_react3.createElement)(
      "div",
      { className: "pw-row" },
      (0, import_react3.createElement)("strong", null, "PromptWake Pro"),
      (0, import_react3.createElement)("span", { "data-promptwake": "balance" }, s ? summary(s, zh2) : "\u2026")
    ),
    (0, import_react3.createElement)(
      "h3",
      null,
      s?.pro ? zh2 ? "\u7EC8\u8EAB\u4F1A\u5458\u5DF2\u6FC0\u6D3B" : "Lifetime access is active" : s?.locked ? zh2 ? "\u514D\u8D39\u6B21\u6570\u5DF2\u7528\u5B8C" : "Free suggestions used up" : zh2 ? "\u7EC8\u8EAB\u4F1A\u5458" : "Lifetime access"
    ),
    !s?.pro && (0, import_react3.createElement)(
      "p",
      null,
      zh2 ? "\u4EC5\u6210\u529F\u586B\u5165\u8349\u7A3F\u65F6\u8BA1\u6B21\u3002\u5FAE\u4FE1\u652F\u4ED8\u4E00\u6B21\uFF0C\u7EC8\u8EAB\u4F7F\u7528\uFF0C\u4E0D\u81EA\u52A8\u7EED\u8D39\u3002\u6A21\u578B\u8C03\u7528\u8D39\u7528\u53E6\u8BA1\u3002" : "Only accepted drafts count. One payment via WeChat Pay in mainland China. Checkout is in Chinese. Model fees are separate."
    ),
    !s?.pro && (0, import_react3.createElement)(
      "div",
      { className: "pw-row pw-pay" },
      (0, import_react3.createElement)(
        "button",
        { type: "button", "data-promptwake": "buy", disabled: pending || !s, onClick: () => connect("buy") },
        (zh2 ? "\u5F00\u901A\u7EC8\u8EAB\u4F1A\u5458 \xB7 " : "WeChat Pay \xB7 ") + PRICE.zh
      ),
      (0, import_react3.createElement)(
        "button",
        { type: "button", "data-promptwake": "restore", disabled: pending, onClick: () => connect("restore") },
        zh2 ? "\u6062\u590D\u8D2D\u4E70" : "Restore"
      )
    ),
    pending && (0, import_react3.createElement)("p", { role: "status" }, zh2 ? "\u6B63\u5728\u8FDE\u63A5\u4F1A\u5458\u4E2D\u5FC3\u2026" : "Connecting\u2026"),
    fail && !s?.pro && (0, import_react3.createElement)(
      "p",
      { role: "alert" },
      zh2 ? "\u6682\u65F6\u65E0\u6CD5\u6253\u5F00\u4F1A\u5458\u4E2D\u5FC3\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002" : "Checkout unavailable. Please try again later."
    ),
    url && !s?.pro && (0, import_react3.createElement)(
      "p",
      { role: "status" },
      (0, import_react3.createElement)(
        "a",
        { href: url, target: "_blank", rel: "noopener noreferrer" },
        zh2 ? "\u7EE7\u7EED\u5728\u6D4F\u89C8\u5668\u64CD\u4F5C" : "Continue in browser"
      ),
      " \xB7 ",
      (0, import_react3.createElement)("button", { onClick: invalidate }, zh2 ? "\u5237\u65B0\u6743\u76CA" : "Refresh access")
    ),
    done && (0, import_react3.createElement)(
      "button",
      { className: "pw-return", type: "button", "data-promptwake": "later", onClick: done },
      s?.pro ? zh2 ? "\u7EE7\u7EED\u4F7F\u7528" : "Continue" : zh2 ? "\u8FD4\u56DE\u5BF9\u8BDD" : "Back to chat"
    )
  );
}
function Wall({ zh: zh2, close }) {
  const ref = (0, import_react3.useRef)(null);
  (0, import_react3.useLayoutEffect)(() => {
    const d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (0, import_react3.createElement)(
    "dialog",
    {
      ref,
      className: "pw-wall",
      onCancel: (e) => {
        e.preventDefault();
        close();
      },
      "data-promptwake": "wall",
      "aria-label": "PromptWake Pro"
    },
    (0, import_react3.createElement)(
      "button",
      { className: "pw-button pw-x", type: "button", onClick: close, "aria-label": zh2 ? "\u5173\u95ED" : "Close" },
      icon("close")
    ),
    (0, import_react3.createElement)(MemberCard, { zh: zh2, done: close })
  );
}

// packages/harness/src/guide.ts
var import_react4 = require("react");

// packages/harness/package.json
var package_default = {
  name: "dsh-next-prompt-prediction-tab-completion-promptwake",
  version: "0.5.1",
  description: "Next Prompt & Tab Completion: see follow-up suggestions as ghost text after a DeepSeek Harness reply. Match unfinished tasks locally or use model-based input prediction. Check the source and press Tab to edit. Nothing sends automatically.",
  keywords: [
    "\u63D0\u793A\u8BCD\u9884\u6D4B",
    "Tab\u8865\u5168",
    "next prompt",
    "tab completion",
    "\u63D0\u793A\u8BCD\u8865\u5168",
    "\u8FFD\u95EE\u5EFA\u8BAE",
    "\u4E0B\u4E00\u53E5\u9884\u6D4B",
    "\u7070\u5B57\u63D0\u793A",
    "prompt prediction",
    "follow-up suggestions",
    "ghost text",
    "\u8F93\u5165\u6846\u8865\u5168",
    "\u667A\u80FD\u8865\u5168",
    "\u81EA\u52A8\u8865\u5168",
    "AI\u8F93\u5165\u52A9\u624B",
    "\u667A\u80FD\u8FFD\u95EE",
    "\u8F93\u5165\u9884\u6D4B",
    "\u4E0B\u4E00\u6B65\u5EFA\u8BAE",
    "\u672A\u5B8C\u6210\u4EFB\u52A1",
    "\u63D0\u793A\u8BCD\u5EFA\u8BAE",
    "\u63D0\u793A\u8BCD\u751F\u6210",
    "\u5BF9\u8BDD\u7EED\u5199",
    "\u4E0B\u4E00\u53E5",
    "\u63D0\u793A\u8BCD",
    "next prompt prediction",
    "prompt suggestions",
    "input prediction",
    "prompt completion",
    "prompt autocomplete",
    "AI input assistant",
    "next message",
    "next reply",
    "composer predictions",
    "next",
    "prompt",
    "deepseek-harness",
    "dsh",
    "dsh-plugin",
    "dsh-bundle"
  ],
  license: "SEE LICENSE IN LICENSE.md",
  type: "module",
  engines: {
    dsh: "0.4.0-rc.1"
  },
  exports: {
    ".": "./host.js",
    "./client": "./client.js",
    "./package.json": "./package.json",
    "./cordis.patch.yml": "./cordis.patch.yml",
    "./locale/*.json": "./locale/*.json"
  },
  files: [
    "host.js",
    "client.js",
    "locale/*.json",
    "cordis.patch.yml",
    "README.md",
    "README.zh.md",
    "LICENSE.md"
  ],
  dsh: {
    bundle: {
      patch: "./cordis.patch.yml"
    },
    client: {
      platform: "web",
      inject: [
        "@deepseek-ai/dsh-client-ui-renderer",
        "@deepseek-ai/dsh-client-ui-conversation"
      ]
    }
  },
  author: {
    name: "Zhiyuan Vision",
    email: "contact@zhiyuanv.com",
    url: "https://zhiyuanv.com"
  },
  homepage: "https://github.com/gifts1912/next-prompt-prediction-tab-completion-promptwake",
  repository: {
    type: "git",
    url: "git+https://github.com/gifts1912/next-prompt-prediction-tab-completion-promptwake.git",
    directory: "packages/harness"
  }
};

// listing.json
var listing_default = {
  name: "promptwake",
  displayName: "Next Prompt & Tab Completion \xB7 PromptWake",
  displayNameShort: "Next Prompt \xB7 PromptWake",
  displayNameZh: "\u63D0\u793A\u8BCD\u9884\u6D4B\u4E0ETab\u8865\u5168 \xB7 PromptWake",
  displayNameMiniZh: "\u8FFD\u95EE\u5EFA\u8BAE\xB7PromptWake",
  description: "Next Prompt & Tab Completion: see follow-up suggestions as ghost text after a DeepSeek Harness reply. Match unfinished tasks locally or use model-based input prediction. Check the source and press Tab to edit. Nothing sends automatically.",
  descriptionZh: "\u63D0\u793A\u8BCD\u9884\u6D4B\u4E0ETab\u8865\u5168\uFF1ADeepSeek Harness \u56DE\u590D\u540E\uFF0CAI\u8F93\u5165\u52A9\u624B\u5728\u7A7A\u8F93\u5165\u6846\u8865\u5168\u4E0B\u4E00\u6B65\u5EFA\u8BAE\u3002\u672C\u5730\u63D0\u793A\u8BCD\u8865\u5168\u8BC6\u522B\u672A\u5B8C\u6210\u4EFB\u52A1\uFF0C\u667A\u80FD\u8865\u5168\u7528\u6A21\u578B\u505A\u4E0B\u4E00\u53E5\u9884\u6D4B\u3002\u6838\u5BF9\u7070\u5B57\u63D0\u793A\u548C\u539F\u6587\uFF0C\u6309Tab\u91C7\u7EB3\u8FFD\u95EE\u5EFA\u8BAE\uFF0C\u4E0D\u81EA\u52A8\u53D1\u9001\u3002",
  capabilities: [
    "Preview one follow-up suggestion in the empty composer after a reply",
    "Match an unfinished request locally and show the matching line without an extra model call",
    "Predict a grounded follow-up with the current model and show a verified chat excerpt",
    "Press Tab to fill an editable draft or Esc to dismiss it. Typing takes priority"
  ],
  capabilitiesZh: [
    "\u56DE\u590D\u7ED3\u675F\u540E\uFF0C\u5728\u7A7A\u8F93\u5165\u6846\u8865\u5168\u4E00\u6761\u8FFD\u95EE\u5EFA\u8BAE\uFF0C\u7528\u7070\u5B57\u9884\u89C8",
    "\u672C\u5730\u6BD4\u5BF9\u8BF7\u6C42\u548C\u56DE\u590D\uFF0C\u663E\u793A\u672A\u5B8C\u6210\u4E8B\u9879\u7684\u539F\u6587\u4F9D\u636E\uFF0C\u65E0\u989D\u5916\u6A21\u578B\u8C03\u7528",
    "\u667A\u80FD\u9884\u6D4B\u7ED3\u5408\u591A\u8F6E\u76EE\u6807\u548C\u6700\u8FD1\u4FEE\u6B63\uFF0C\u660E\u786E\u4EFB\u52A1\u672C\u5730\u547D\u4E2D\uFF0C\u5176\u4F59\u6309\u9700\u8BF7\u6C42\u5F53\u524D\u6A21\u578B",
    "\u6309 Tab \u586B\u5165\u53EF\u7F16\u8F91\u8349\u7A3F\uFF0C\u6309 Esc \u5FFD\u7565\uFF0C\u81EA\u5DF1\u8F93\u5165\u65F6\u4FDD\u7559\u65B0\u5185\u5BB9"
  ],
  keywords: [
    "\u63D0\u793A\u8BCD\u9884\u6D4B",
    "Tab\u8865\u5168",
    "next prompt",
    "tab completion",
    "\u63D0\u793A\u8BCD\u8865\u5168",
    "\u8FFD\u95EE\u5EFA\u8BAE",
    "\u4E0B\u4E00\u53E5\u9884\u6D4B",
    "\u7070\u5B57\u63D0\u793A",
    "prompt prediction",
    "follow-up suggestions",
    "ghost text",
    "\u8F93\u5165\u6846\u8865\u5168",
    "\u667A\u80FD\u8865\u5168",
    "\u81EA\u52A8\u8865\u5168",
    "AI\u8F93\u5165\u52A9\u624B",
    "\u667A\u80FD\u8FFD\u95EE",
    "\u8F93\u5165\u9884\u6D4B",
    "\u4E0B\u4E00\u6B65\u5EFA\u8BAE",
    "\u672A\u5B8C\u6210\u4EFB\u52A1",
    "\u63D0\u793A\u8BCD\u5EFA\u8BAE",
    "\u63D0\u793A\u8BCD\u751F\u6210",
    "\u5BF9\u8BDD\u7EED\u5199",
    "\u4E0B\u4E00\u53E5",
    "\u63D0\u793A\u8BCD",
    "next prompt prediction",
    "prompt suggestions",
    "input prediction",
    "prompt completion",
    "prompt autocomplete",
    "AI input assistant",
    "next message",
    "next reply",
    "composer predictions",
    "next",
    "prompt",
    "deepseek-harness",
    "dsh",
    "dsh-plugin",
    "dsh-bundle"
  ],
  coreTerms: [
    "next",
    "prompt"
  ],
  githubTopics: [
    "next",
    "prompt",
    "next-prompt",
    "prompt-prediction",
    "next-prompt-prediction",
    "tab-completion",
    "prompt-suggestions",
    "composer-predictions",
    "ghost-text",
    "input-prediction",
    "follow-up-suggestions",
    "prompt-completion",
    "deepseek",
    "deepseek-harness",
    "dsh",
    "dsh-plugin",
    "dsh-bundle",
    "typescript",
    "local-first",
    "productivity"
  ],
  githubDescription: "Next Prompt & Tab Completion \xB7 PromptWake for DeepSeek Harness. Match unfinished tasks locally or use model-based input prediction. Review the source and press Tab to edit. \u63D0\u793A\u8BCD\u9884\u6D4B\u4E0ETab\u8865\u5168 \xB7 PromptWake \u5728\u7A7A\u8F93\u5165\u6846\u8865\u5168\u4E0B\u4E00\u53E5\uFF0C\u663E\u793A\u8FFD\u95EE\u5EFA\u8BAE\u548C\u539F\u6587\u4F9D\u636E\uFF0C\u91C7\u7EB3\u540E\u53EF\u7F16\u8F91\uFF0C\u4E0D\u81EA\u52A8\u53D1\u9001\u3002",
  author: {
    name: "Zhiyuan Vision",
    email: "contact@zhiyuanv.com",
    url: "https://zhiyuanv.com"
  },
  homepage: "https://www.zhiyuanv.com/promptwake.html",
  repository: "https://github.com/gifts1912/next-prompt-prediction-tab-completion-promptwake",
  packageNames: {
    harness: "dsh-next-prompt-prediction-tab-completion-promptwake"
  },
  category: "productivity"
};

// packages/harness/src/guide.ts
var zh = () => /^zh/i.test(document.documentElement.lang || navigator.language);
var description = () => zh() ? "\u9884\u6D4B\u4E0B\u4E00\u53E5\u8FFD\u95EE\uFF0C\u6309 Tab \u586B\u5165\u8349\u7A3F" : "Predict the next prompt and fill with Tab";
var kind = "promptwake";
var tabSpec = {
  id: package_default.name,
  kind,
  canOpen: (url) => url === "sidebar://" + kind,
  title: () => "PromptWake",
  keepMounted: true,
  guide: [
    {
      id: "open",
      order: 61,
      title: () => "PromptWake",
      description,
      icon: ({ size = 22 } = {}) => icon("star", size)
    }
  ]
};
function Guide() {
  const cn = zh();
  const [more, setMore] = (0, import_react4.useState)(false);
  const text2 = cn ? "\u8FD0\u884C\u767B\u5F55\u6D4B\u8BD5" : "Run the login tests";
  const [draft, set] = (0, import_react4.useState)(""), [dismissed, hide] = (0, import_react4.useState)(false);
  const hint = !draft && !dismissed;
  const accept = () => {
    set(text2);
    hide(true);
  };
  const reset = () => {
    set("");
    hide(false);
  };
  return (0, import_react4.createElement)(
    "div",
    { className: "pw-guide", "data-promptwake": "guide" },
    (0, import_react4.createElement)("style", null, composer_default + promo_default),
    (0, import_react4.createElement)(
      "main",
      null,
      (0, import_react4.createElement)("header", null, icon("star", 24), (0, import_react4.createElement)("strong", null, "PromptWake")),
      (0, import_react4.createElement)("h2", null, (cn ? listing_default.displayNameZh : listing_default.displayName).split(" \xB7 ")[0]),
      (0, import_react4.createElement)(
        "p",
        null,
        description() + (cn ? "\u3002\u5728\u8F93\u5165\u6846\u4E0A\u65B9\u6253\u5F00\u300C\u63D0\u793A\u8BCD\u8865\u5168\u300D\uFF0C\u9009\u62E9\u667A\u80FD\u9884\u6D4B\u6216\u4EC5\u672C\u5730\u5339\u914D\u3002\u5EFA\u8BAE\u4E0D\u4F1A\u81EA\u52A8\u53D1\u9001\u3002" : ". Choose Smart prediction or Local only above the composer. Nothing sends automatically.")
      ),
      (0, import_react4.createElement)(
        "section",
        { className: "pw-play" },
        (0, import_react4.createElement)(
          "div",
          { className: "pw-row" },
          (0, import_react4.createElement)("b", null, cn ? "\u8BD5\u7528\u793A\u4F8B" : "Playground"),
          (0, import_react4.createElement)("small", null, cn ? "\u4E0D\u8BA1\u6B21\u6570" : "Free demo")
        ),
        (0, import_react4.createElement)(
          "div",
          { className: "pw-user" },
          cn ? "\u4FEE\u590D\u767B\u5F55\u95EE\u9898\u5E76\u8FD0\u884C\u767B\u5F55\u6D4B\u8BD5" : "Fix login and run the login tests"
        ),
        (0, import_react4.createElement)("p", null, cn ? "\u95EE\u9898\u5DF2\u4FEE\u590D\u3002\u5C1A\u672A\u8FD0\u884C\u767B\u5F55\u6D4B\u8BD5\u3002" : "Login fixed. The login tests are still pending."),
        (0, import_react4.createElement)("input", {
          value: draft,
          "data-promptwake": "practice",
          "aria-label": cn ? "\u7EC3\u4E60\u8349\u7A3F" : "Practice draft",
          placeholder: hint ? text2 + "   \u21E5 Tab" : cn ? "\u81EA\u7531\u7F16\u8F91\u8349\u7A3F" : "Edit your draft",
          onChange: (e) => {
            set(e.currentTarget.value);
            hide(true);
          },
          onKeyDown: (e) => {
            if (!hint || e.nativeEvent.isComposing || e.keyCode === 229 || e.shiftKey || e.altKey || e.metaKey || e.ctrlKey)
              return;
            if (e.key === "Tab" || e.key === "Escape") {
              e.preventDefault();
              e.stopPropagation();
              if (e.key === "Tab") accept();
              else hide(true);
            }
          }
        }),
        (0, import_react4.createElement)(
          "button",
          { type: "button", onClick: hint ? accept : reset },
          hint ? cn ? "Tab \u586B\u5165 \xB7 Esc \u5FFD\u7565" : "Tab to fill \xB7 Esc to dismiss" : cn ? "\u91CD\u65B0\u4F53\u9A8C" : "Try again"
        )
      ),
      (0, import_react4.createElement)(MemberCard, { zh: cn }),
      (0, import_react4.createElement)(
        "div",
        { className: "pw-row" },
        (0, import_react4.createElement)(
          "a",
          {
            href: listing_default.homepage + "?" + (cn ? "" : "lang=en&") + "utm_source=dsh&utm_medium=sidebar",
            target: "_blank",
            rel: "noopener noreferrer"
          },
          cn ? "\u4F7F\u7528\u6307\u5357 \u2197" : "User guide \u2197"
        ),
        (0, import_react4.createElement)(
          "button",
          {
            type: "button",
            onClick: () => setMore(!more),
            "aria-expanded": more,
            "data-promptwake": "guide-more"
          },
          cn ? "\u66F4\u591A\u5DE5\u5177" : "More tools"
        )
      ),
      more && (0, import_react4.createElement)(Related, { zh: cn })
    )
  );
}

// packages/harness/src/client.ts
var inject = ["slots", "sidebarRightTabs"];
function mount() {
}
var placeholder = "conversation.input.placeholder";
var dock = "conversation.input.dock";
function Control({ slots, useProjection, session: s, input, inputActions: actions }) {
  const zh2 = /^zh/i.test(document.documentElement.lang || navigator.language);
  const [mode, setMode] = (0, import_react5.useState)("off");
  const enabled = mode !== "off";
  const plan = useProjection("plan");
  const planning = plan && (plan.pending ? !plan.active : plan.active);
  const [asking, ask] = (0, import_react5.useState)(false);
  const [wall, showWall] = (0, import_react5.useState)(false);
  const membership = useStatus(asking);
  const accepting = (0, import_react5.useRef)(false);
  const openWall = () => {
    dismiss();
    ask(false);
    setMode("off");
    showWall(true);
  };
  const anchor = (0, import_react5.useRef)(null);
  const [dark, setDark] = (0, import_react5.useState)(false);
  (0, import_react5.useLayoutEffect)(() => {
    const update = () => {
      const c = getComputedStyle(anchor.current.parentElement.parentElement).color.match(/\d+(?:\.\d+)?/g)?.map(Number);
      if (c && c.length >= 3) setDark(c[0] * 299 + c[1] * 587 + c[2] * 114 > 135e3);
    };
    update();
    const watcher = new MutationObserver(update);
    for (const node of [document.documentElement, document.body])
      watcher.observe(node, {
        attributes: true,
        attributeFilter: ["style", "class", "data-theme", "data-color-scheme"]
      });
    const pref = matchMedia("(prefers-color-scheme: dark)");
    pref.addEventListener("change", update);
    return () => {
      watcher.disconnect();
      pref.removeEventListener("change", update);
    };
  }, []);
  const [busy, setBusy] = (0, import_react5.useState)(false);
  const [error, setError] = (0, import_react5.useState)(false);
  const [offer, setOffer] = (0, import_react5.useState)(null);
  const running = (0, import_react5.useRef)(false);
  const composing = (0, import_react5.useRef)(false);
  const cancel = (0, import_react5.useRef)(null);
  const marker = (0, import_react5.useRef)(null);
  const id = s.sessionId;
  const editable = input.phase === "plain" && !input.draft && !input.attachmentIds.length && !input.occurrences.length && !input.queue.length && !s.pendingSubmissions.length;
  const ready = enabled && !planning && editable && !s.running && !s.promptError && !s.lastAgentError;
  const rev = input.draftRev;
  function dismiss() {
    cancel.current?.abort();
    setOffer(null);
    setBusy(false);
    setError(false);
  }
  (0, import_react5.useEffect)(() => {
    if (s.running) ask(false);
    if (s.running) running.current = enabled;
    if (!enabled) running.current = false;
    if (!ready || offer?.rev !== rev) dismiss();
    if (s.running || !running.current) return;
    running.current = false;
    if (!ready || composing.current || document.hidden) return;
    const ctrl = new AbortController();
    cancel.current = ctrl;
    const span = actions.captureInsertion();
    const spinner = setTimeout(() => {
      if (!ctrl.signal.aborted && mode === "model") setBusy(true);
    }, 550);
    const timer = setTimeout(async () => {
      if (ctrl.signal.aborted) return;
      try {
        const response = await fetch("/promptwake/predict", {
          method: "POST",
          signal: AbortSignal.any([ctrl.signal, AbortSignal.timeout(11500)]),
          headers: { "content-type": "application/json", "x-promptwake": "1" },
          body: JSON.stringify({ sessionId: id, mode })
        });
        if (!response.ok) throw Error();
        const { suggestion, evidence, ticket, locked } = await response.json();
        if (locked && !ctrl.signal.aborted) {
          openWall();
          return;
        }
        if (!ctrl.signal.aborted && suggestion && !composing.current)
          setOffer({ ticket, text: suggestion, evidence, span, rev });
      } catch {
        if (!ctrl.signal.aborted) setError(true);
      } finally {
        clearTimeout(spinner);
        if (!ctrl.signal.aborted) setBusy(false);
      }
    }, 45);
    return () => {
      clearTimeout(timer);
      clearTimeout(spinner);
      ctrl.abort();
    };
  }, [s.running, ready, enabled, rev, id, mode, editable]);
  const visible = ready && offer?.rev === rev && !asking ? offer : null;
  async function accept() {
    const ctrl = cancel.current;
    if (!visible || accepting.current || composing.current || !ctrl || ctrl.signal.aborted) return;
    accepting.current = true;
    const ticket = visible.ticket;
    try {
      const claim = await account("claim", { sessionId: id, ticket });
      if (!claim.allowed) {
        if (!ctrl.signal.aborted) openWall();
        return;
      }
      let inserted = false;
      try {
        if (ctrl.signal.aborted || composing.current || document.hidden) return;
        inserted = actions.insertText(visible.text, visible.span);
        dismiss();
        if (!inserted) setError(true);
      } finally {
        if (!claim.pro) {
          const commit = () => account("finish", { ticket, inserted });
          const state = await commit().catch(commit);
          invalidate();
          if (state.locked && inserted) openWall();
        }
      }
    } catch {
      if (ctrl === cancel.current) {
        dismiss();
        setError(true);
      }
    } finally {
      accepting.current = false;
    }
  }
  (0, import_react5.useEffect)(() => {
    if (!visible) return;
    return slots.inject(
      placeholder,
      () => slots.register(
        {
          name: placeholder,
          order: -50,
          select: (owner) => owner.sessionId === id ? owner : null
        },
        () => (0, import_react5.createElement)(
          "span",
          {
            ref: marker,
            className: "pw-hint",
            "data-dark": String(dark),
            "data-promptwake": "hint",
            role: "status",
            "aria-live": "polite"
          },
          visible.text,
          " ",
          (0, import_react5.createElement)("kbd", null, "Tab")
        )
      )
    );
  }, [visible, id, slots, dark]);
  (0, import_react5.useEffect)(() => {
    if (!enabled) return;
    function inEditor(target) {
      if (!(target instanceof Element)) return false;
      const scroll = target.closest("[data-input-scroll]");
      if (!scroll) return false;
      return marker.current ? scroll.contains(marker.current) : anchor.current?.parentElement?.parentElement?.querySelector("[data-input-scroll]") === scroll;
    }
    function key2(e) {
      if (e.isComposing || e.keyCode === 229 || composing.current || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.repeat)
        return;
      if (e.key !== "Escape" && e.key !== "Tab") return;
      if (!inEditor(e.target) || asking) return;
      if (!visible) {
        if (e.key === "Escape") dismiss();
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      if (e.key === "Tab") accept();
      else dismiss();
    }
    function start(e) {
      if (inEditor(e.target)) {
        composing.current = true;
        dismiss();
      }
    }
    function end() {
      composing.current = false;
    }
    function hide() {
      if (document.hidden) dismiss();
    }
    document.addEventListener("keydown", key2, true);
    document.addEventListener("compositionstart", start, true);
    document.addEventListener("compositionend", end, true);
    document.addEventListener("visibilitychange", hide);
    return () => {
      document.removeEventListener("keydown", key2, true);
      document.removeEventListener("compositionstart", start, true);
      document.removeEventListener("compositionend", end, true);
      document.removeEventListener("visibilitychange", hide);
    };
  }, [enabled, visible, actions, asking]);
  const label = zh2 ? "\u63D0\u793A\u8BCD\u8865\u5168" : "Next prompt";
  const current = mode === "model" ? zh2 ? "\u667A\u80FD" : "Smart" : mode === "local" ? zh2 ? "\u672C\u5730" : "Local" : "";
  const fill = zh2 ? "\u586B\u5165\u8349\u7A3F" : "Fill draft", skip = zh2 ? "\u5FFD\u7565" : "Dismiss";
  function close(focus) {
    ask(false);
    if (focus) anchor.current?.focus({ preventScroll: true });
  }
  function select(next) {
    if (next !== "off" && membership?.locked) {
      openWall();
      return;
    }
    if (next !== mode) {
      dismiss();
      setMode(next);
    }
    close(true);
  }
  (0, import_react5.useEffect)(() => {
    if (!error) return;
    const timer = setTimeout(() => setError(false), 3500);
    return () => clearTimeout(timer);
  }, [error]);
  return (0, import_react5.createElement)(
    "div",
    { className: "pw-dock", "data-dark": String(dark) },
    (0, import_react5.createElement)("style", null, composer_default),
    (0, import_react5.createElement)(
      "button",
      {
        ref: anchor,
        type: "button",
        className: "pw-button pw-toggle",
        title: "PromptWake \xB7 " + label,
        "data-promptwake": "toggle",
        "aria-label": label + (current ? " \xB7 " + current : ""),
        "aria-expanded": asking,
        "aria-pressed": enabled,
        "aria-haspopup": "dialog",
        onClick: () => ask((v) => !v)
      },
      icon("star"),
      (0, import_react5.createElement)("span", { className: "pw-title" }, label),
      current && (0, import_react5.createElement)("span", null, current),
      icon("down", 12)
    ),
    wall && (0, import_react5.createElement)(Wall, {
      zh: zh2,
      close: () => {
        showWall(false);
        invalidate();
      }
    }),
    asking && (0, import_react5.createElement)(Panel, {
      zh: zh2,
      anchor,
      mode,
      close,
      select,
      balance: membership ? summary(membership, zh2) : "PromptWake Pro",
      member: () => {
        close(false);
        showWall(true);
      }
    }),
    busy && !asking && (0, import_react5.createElement)("span", { role: "status", className: "pw-pulse" }, zh2 ? "\u6B63\u5728\u9884\u6D4B\u2026" : "Predicting\u2026"),
    error && !asking && (0, import_react5.createElement)(
      "span",
      { role: "status", className: "pw-note" },
      zh2 ? "\u5EFA\u8BAE\u6682\u4E0D\u53EF\u7528\uFF0C\u53EF\u76F4\u63A5\u8F93\u5165" : "Suggestion unavailable. Keep typing."
    ),
    visible?.evidence && (0, import_react5.createElement)(
      "span",
      { className: "pw-note", title: visible.evidence },
      (zh2 ? "\u4F9D\u636E \xB7 " : "Source \xB7 ") + visible.evidence
    ),
    visible && (0, import_react5.createElement)(
      "div",
      { className: "pw-actions" },
      (0, import_react5.createElement)(
        "button",
        {
          className: "pw-button pw-fill",
          type: "button",
          title: fill + " \xB7 Tab",
          "aria-label": fill,
          "aria-keyshortcuts": "Tab",
          "data-promptwake": "accept",
          onClick: accept
        },
        icon("enter"),
        (0, import_react5.createElement)("span", { className: "pw-action-label" }, fill)
      ),
      (0, import_react5.createElement)(
        "button",
        {
          className: "pw-button",
          type: "button",
          title: skip + " \xB7 Esc",
          "aria-label": skip,
          "aria-keyshortcuts": "Escape",
          "data-promptwake": "dismiss",
          onClick: dismiss
        },
        icon("close"),
        (0, import_react5.createElement)("kbd", { className: "pw-key" }, "Esc")
      )
    )
  );
}
function apply(ctx) {
  const { slots } = ctx;
  if (!(location.protocol === "dsh-app:" && location.hostname === "app" || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)))
    return;
  ctx.effect(() => ctx.sidebarRightTabs.register(tabSpec));
  const body = "sidebar.right.pane.tab";
  ctx.effect(() => slots.inject(body, () => slots.register({ name: body, key: tabSpec.id }, Guide)));
  slots.inject(
    dock,
    () => slots.register({ name: dock, id: "promptwake", order: 90 }, (props) => {
      const s = props.session;
      if (!s || s.removed || s.subagent || s.openState !== "open") return null;
      return (0, import_react5.createElement)(Control, { ...props, slots, key: s.sessionId });
    })
  );
}
return module.exports; } });
