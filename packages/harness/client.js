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
function applyPromoEvent(state, id, event, form, now, app) {
  const seen = state.items[id] ?? { shows: 0 };
  switch (event) {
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
    const button2 = el("button", "yf-promo-menu-item", label);
    button2.type = "button";
    button2.setAttribute("role", "menuitem");
    button2.addEventListener("click", () => {
      choose();
      remove();
    });
    menu.append(button2);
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
  menu.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      setMenu(false, true);
    }
  });
  function outside(event) {
    if (menuOpen && event.target instanceof Node && !menu.contains(event.target) && event.target !== more)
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
function Related({ zh }) {
  const target = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => {
    const parent = target.current;
    const ctrl = new AbortController();
    let cleanup = [];
    parent.textContent = zh ? "\u6B63\u5728\u52A0\u8F7D\u2026" : "Loading\u2026";
    void fetchToolsMenu("/promptwake/tools-menu", zh ? "zh" : "en", { "x-promptwake": "1" }, ctrl.signal).then((tools) => {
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
        if (!parent.childElementCount) parent.textContent = zh ? "\u6CA1\u6709\u66F4\u591A\u63A8\u8350\u3002" : "No more recommendations.";
      }
      cleanup = items.map(
        (item) => showPromo(parent, {
          item,
          form: "inline",
          labels: promoLabels(zh ? "zh" : "en"),
          open(url) {
            if (isSiteUrl(url)) window.open(url, "_blank", "noopener,noreferrer");
          },
          onEvent(event) {
            try {
              localStorage.setItem(
                key,
                JSON.stringify(applyPromoEvent(history(), item.id, event, "inline", Date.now(), item.app))
              );
            } catch {
            }
            if (event !== "shown") queueMicrotask(empty);
          }
        })
      );
      empty();
    }).catch(() => {
      if (!ctrl.signal.aborted) parent.textContent = zh ? "\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5DE5\u5177\u5217\u8868" : "Tools unavailable";
    });
    return () => {
      ctrl.abort();
      cleanup.forEach((remove) => remove());
      parent.replaceChildren();
    };
  }, [zh]);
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
function compact(messages) {
  const rows = [];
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
    if (rows.length > 7) rows.splice(rows[1] === request ? 2 : 1, 1);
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
  if (!request || !reply || request.includes(" \u2026 ") || reply.includes(" \u2026 ") || /(?:别|勿|禁止|无需|不想|不再|不去|不要|不用|不必|暂缓|跳过|仅需|如果|是否|不能|无法|不允许|\b(?:no|never|skip|only|unless|if|without|avoid|cannot|don't|not)\b|[?？])/iu.test(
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
    const lower = task.toLowerCase();
    const at = request.toLowerCase().indexOf(lower);
    if (at < 0 || /[\p{L}\p{N}]/u.test(request[at + task.length] ?? "")) continue;
    if (/^[a-z]/i.test(task) && /[a-z]/i.test(request[at - 1] ?? "")) continue;
    if (reply.toLowerCase().split(lower).length !== 2) continue;
    candidate = { suggestion: request.slice(at, at + task.length), evidence: line.trim() };
  }
  return candidate;
}

// packages/harness/src/client.ts
var import_react2 = require("react");
var inject = ["slots"];
function mount() {
}
var placeholder = "conversation.input.placeholder";
var dock = "conversation.input.dock";
var button = {
  background: "color-mix(in srgb,currentColor 4%, transparent)",
  border: "1px solid color-mix(in srgb,currentColor 17%, transparent)",
  borderRadius: 14,
  padding: "3px 9px",
  color: "inherit",
  fontSize: 12,
  lineHeight: "18px",
  cursor: "pointer",
  fontFamily: "inherit"
};
function Control({ slots, useProjection, session: s, input, inputActions: actions }) {
  const zh = /^zh/i.test(document.documentElement.lang || navigator.language);
  const [mode, setMode] = (0, import_react2.useState)("off");
  const enabled = mode !== "off";
  const plan = useProjection("plan");
  const planning = plan && (plan.pending ? !plan.active : plan.active);
  const [asking, ask] = (0, import_react2.useState)(false);
  const [more, setMore] = (0, import_react2.useState)(false);
  const [demo, setDemo] = (0, import_react2.useState)(false);
  const example = zh ? ["\u4FEE\u590D\u767B\u5F55\u95EE\u9898\u5E76\u8FD0\u884C\u6D4B\u8BD5", "\u5DF2\u4FEE\u590D\u3002\u5C1A\u672A\u8FD0\u884C\u6D4B\u8BD5\u3002"] : ["Fix login and run tests", "Fixed login. Remaining: run tests."];
  const sample = demo ? localOffer([
    { role: "user", source: { kind: "user" }, content: [{ type: "text", text: example[0] }] },
    { role: "assistant", content: [{ type: "text", text: example[1] }] }
  ]) : null;
  const [busy, setBusy] = (0, import_react2.useState)(false);
  const [error, setError] = (0, import_react2.useState)(false);
  const [offer, setOffer] = (0, import_react2.useState)(null);
  const running = (0, import_react2.useRef)(false);
  const composing = (0, import_react2.useRef)(false);
  const cancel = (0, import_react2.useRef)(null);
  const marker = (0, import_react2.useRef)(null);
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
  (0, import_react2.useEffect)(() => {
    if (s.running || !editable) {
      ask(false);
      setMore(false);
      setDemo(false);
    }
    if (s.running) running.current = enabled;
    if (!enabled) running.current = false;
    if (!ready || offer?.rev !== rev) dismiss();
    if (s.running || !running.current) return;
    running.current = false;
    if (!ready || composing.current || document.hidden) return;
    const ctrl = new AbortController();
    cancel.current = ctrl;
    const span = actions.captureInsertion();
    const timer = setTimeout(async () => {
      if (ctrl.signal.aborted) return;
      setBusy(true);
      try {
        const response = await fetch("/promptwake/predict", {
          method: "POST",
          signal: AbortSignal.any([ctrl.signal, AbortSignal.timeout(12e3)]),
          headers: { "content-type": "application/json", "x-promptwake": "1" },
          body: JSON.stringify({ sessionId: id, mode })
        });
        if (!response.ok) throw Error();
        const { suggestion, evidence } = await response.json();
        if (!ctrl.signal.aborted && suggestion && !composing.current)
          setOffer({ text: suggestion, evidence, span, rev });
      } catch {
        if (!ctrl.signal.aborted) setError(true);
      } finally {
        if (!ctrl.signal.aborted) setBusy(false);
      }
    }, 300);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [s.running, ready, enabled, rev, id, mode, editable]);
  const visible = ready && offer?.rev === rev ? offer : null;
  function accept() {
    if (visible && !composing.current) {
      const inserted = actions.insertText(visible.text, visible.span);
      dismiss();
      if (!inserted) setError(true);
    }
  }
  (0, import_react2.useEffect)(() => {
    if (!visible) return;
    return slots.inject(
      placeholder,
      () => slots.register(
        {
          name: placeholder,
          order: -50,
          select: (owner) => owner.sessionId === id ? owner : null
        },
        () => (0, import_react2.createElement)("span", { ref: marker, "data-promptwake": "hint" }, visible.text, "  ", (0, import_react2.createElement)("kbd", null, "Tab"))
      )
    );
  }, [visible, id, slots]);
  (0, import_react2.useEffect)(() => {
    if (!enabled) return;
    function inEditor(target) {
      if (!(target instanceof Element)) return false;
      const scroll = target.closest("[data-input-scroll]");
      return !!scroll && !!marker.current && scroll.contains(marker.current);
    }
    function key2(e) {
      if (e.isComposing || e.keyCode === 229 || composing.current || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.repeat)
        return;
      if (e.key !== "Escape" && e.key !== "Tab") return;
      if (!visible || !inEditor(e.target)) return;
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
  }, [enabled, visible, actions]);
  const label = zh ? "\u63D0\u793A\u8BCD\u8865\u5168" : "Next prompt";
  const reason = zh ? "\u672C\u6B21\u672A\u80FD\u751F\u6210\u6216\u586B\u5165\u5EFA\u8BAE" : "Could not suggest or fill this time";
  const info = zh ? "\u6A21\u578B\u9884\u6D4B\u4F1A\u628A\u5BF9\u8BDD\u6458\u5F55\u4EA4\u7ED9\u5F53\u524D\u6A21\u578B\uFF0C\u53EF\u80FD\u989D\u5916\u8BA1\u8D39\u3002\u672C\u5730\u5339\u914D\u4EC5\u8BC6\u522B\u660E\u786E\u5F85\u529E\u3002\u4EC5\u672C\u6B21\u4F1A\u8BDD\u751F\u6548\u3002" : "Model sends excerpts to your provider and may cost extra. Local matches explicit pending requests. This chat only.";
  const action = (text2, onClick, key2) => (0, import_react2.createElement)("button", { type: "button", style: button, onClick, "data-promptwake": key2 }, text2);
  return (0, import_react2.createElement)(
    "div",
    {
      style: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 7,
        fontSize: 12,
        margin: "3px auto 8px",
        width: "calc(100% - 2 * var(--dsh-composer-side-clearance,16px))",
        maxWidth: "var(--dsh-composer-card-max-width,780px)",
        flexShrink: 0,
        lineHeight: "18px"
      }
    },
    (0, import_react2.createElement)(
      "button",
      {
        type: "button",
        title: "PromptWake \xB7 " + info,
        style: { ...button, opacity: enabled ? 1 : 0.7 },
        "data-promptwake": "toggle",
        "aria-pressed": enabled,
        onClick: () => {
          if (enabled) {
            dismiss();
            setMode("off");
          } else {
            ask(!asking);
            setMore(false);
            setDemo(false);
          }
        }
      },
      "\u2727 " + label + (enabled ? mode === "local" ? zh ? " \xB7 \u672C\u5730" : " \xB7 Local" : zh ? " \xB7 \u6A21\u578B" : " \xB7 Model" : "")
    ),
    asking && (0, import_react2.createElement)("span", { style: { flex: "1 1 230px" } }, "PromptWake \xB7 " + info),
    asking && action(
      zh ? "\u4F53\u9A8C\u793A\u4F8B" : "Try demo",
      () => {
        setDemo(!demo);
        setMore(false);
      },
      "demo"
    ),
    asking && action(
      zh ? "\u66F4\u591A\u5DE5\u5177" : "More tools",
      () => {
        setMore(!more);
        setDemo(false);
      },
      "more"
    ),
    asking && action(
      zh ? "\u6A21\u578B\u9884\u6D4B \xB7 \u63A8\u8350" : "Model \xB7 Recommended",
      () => {
        setMode("model");
        ask(false);
      },
      "model"
    ),
    asking && action(
      zh ? "\u672C\u5730\u5339\u914D" : "Local",
      () => {
        setMode("local");
        ask(false);
      },
      "local"
    ),
    asking && action(zh ? "\u53D6\u6D88" : "Cancel", () => ask(false), "cancel"),
    asking && sample && (0, import_react2.createElement)(
      "div",
      {
        style: {
          width: "100%",
          padding: "8px 12px",
          background: "color-mix(in srgb, currentColor 5%, transparent)",
          borderRadius: 10
        }
      },
      (0, import_react2.createElement)("div", null, (zh ? "\u8BF7\u6C42 \xB7 " : "Request \xB7 ") + example[0]),
      (0, import_react2.createElement)("div", null, (zh ? "\u56DE\u590D \xB7 " : "Reply \xB7 ") + example[1]),
      (0, import_react2.createElement)(
        "strong",
        { "data-promptwake": "sample" },
        (zh ? "\u672C\u5730\u5EFA\u8BAE \xB7 " : "Local suggestion \xB7 ") + sample.suggestion
      ),
      (0, import_react2.createElement)(
        "span",
        { style: { marginLeft: 12 } },
        zh ? "\u793A\u4F8B\u4E0D\u4FEE\u6539\u8349\u7A3F\uFF0C\u4E5F\u4E0D\u8C03\u7528\u6A21\u578B\u3002" : "Demo only. No draft edits or model calls."
      )
    ),
    asking && more && (0, import_react2.createElement)("style", null, promo_default),
    asking && more && (0, import_react2.createElement)(Related, { zh }),
    busy && (0, import_react2.createElement)("span", { role: "status" }, zh ? "\u6B63\u5728\u9884\u6D4B\u2026" : "Predicting\u2026"),
    error && (0, import_react2.createElement)("span", { role: "status" }, reason),
    visible?.evidence && (0, import_react2.createElement)(
      "span",
      {
        style: { flex: "1 1 120px", overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" },
        title: visible.evidence
      },
      (zh ? "\u4F9D\u636E \xB7 " : "Source \xB7 ") + visible.evidence
    ),
    visible && action(zh ? "\u586B\u5165\u8349\u7A3F \u21B9" : "Fill draft \u21B9", accept, "accept"),
    visible && action(zh ? "\u5FFD\u7565 Esc" : "Dismiss Esc", dismiss, "dismiss")
  );
}
function apply({ slots }) {
  if (!(location.protocol === "dsh-app:" && location.hostname === "app" || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)))
    return;
  slots.inject(
    dock,
    () => slots.register({ name: dock, id: "promptwake", order: 90 }, (props) => {
      const s = props.session;
      if (!s || s.removed || s.subagent || s.openState !== "open") return null;
      return (0, import_react2.createElement)(Control, { ...props, slots, key: s.sessionId });
    })
  );
}
return module.exports; } });
