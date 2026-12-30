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

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-core/dist/recommendation.js
var record = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
var integer = (x, lo, hi) => typeof x === "number" && Number.isInteger(x) && x >= lo && x <= hi;
var app = (x) => typeof x === "string" && /^[a-z][a-z0-9-]{0,31}$/.test(x);
function parseTrace(raw) {
  if (!record(raw) || !app(raw.source) || !integer(raw.revision, 1, 2147483647) || !integer(raw.pool, 1, 20) || typeof raw.probability !== "number" || !(raw.probability > 0 && raw.probability <= 1))
    return;
  const arm = raw.arm;
  if (arm !== "control" && arm !== "holdout" && arm !== "ranked" && arm !== "explore")
    return;
  return { source: raw.source, revision: raw.revision, pool: raw.pool, probability: raw.probability, arm };
}
function explainScore(item, mode, slot, recent, now, shows) {
  const weight = item.priority ?? 0;
  const adaptive = mode === "hybrid" || mode === "smart";
  const peers = adaptive ? item.related.filter((key2) => recent[key2] > 0 && recent[key2] <= now && now - recent[key2] < 30 * 864e5).length : 0;
  const interest = Math.min(24, peers * 8);
  const learned = adaptive ? item.bonus[slot] ?? 0 : 0;
  const fatigue = adaptive ? Math.min(30, shows * 12) : 0;
  const score = weight * (mode === "smart" ? 0.35 : 1) + interest + learned - fatigue;
  return { weight, interest, learned, fatigue, score };
}
function rankedScore(...args) {
  return explainScore(...args).score;
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-core/dist/promo.js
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
  const record2 = raw;
  if (record2.disabled === true)
    state.disabled = true;
  if (finite(record2.firstSeen) && record2.firstSeen > 0)
    state.firstSeen = record2.firstSeen;
  if (record2.apps && typeof record2.apps === "object") {
    for (const [app2, on] of Object.entries(record2.apps)) {
      if (APP.test(app2) && on === true)
        (state.apps ??= {})[app2] = true;
    }
  }
  if (record2.used && typeof record2.used === "object") {
    for (const [app2, at] of Object.entries(record2.used)) {
      if (APP.test(app2) && finite(at) && at > 0)
        (state.used ??= {})[app2] = at;
    }
  }
  if (record2.referrals && typeof record2.referrals === "object") {
    for (const [app2, value] of Object.entries(record2.referrals)) {
      const r = value;
      if (!APP.test(app2) || !r || typeof r !== "object" || typeof r.campaign !== "string" || !ID.test(r.campaign) || !finite(r.at))
        continue;
      (state.referrals ??= {})[app2] = {
        campaign: r.campaign,
        at: r.at,
        ...typeof r.requestId === "string" && /^[a-f0-9]{24}$/.test(r.requestId) && { requestId: r.requestId },
        ...parseTrace(r.decision) && { decision: parseTrace(r.decision) },
        ...typeof r.placement === "string" && PLACEMENT.test(r.placement) && { placement: r.placement },
        ...finite(r.version) && { version: r.version },
        ...typeof r.variant === "string" && TOKEN.test(r.variant) && { variant: r.variant },
        ...typeof r.from === "string" && APP.test(r.from) && { from: r.from }
      };
    }
  }
  if (Array.isArray(record2.recent)) {
    const recent = record2.recent.filter(finite).slice(-RECENT_KEEP);
    if (recent.length)
      state.recent = recent;
  }
  const last = record2.lastShown;
  for (const form of ["popup", "inline"]) {
    const at = last?.[form];
    if (finite(at))
      state.lastShown[form] = at;
  }
  const items = record2.items;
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
      ...typeof e.requestId === "string" && /^[a-f0-9]{24}$/.test(e.requestId) && { requestId: e.requestId },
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
function promoIcon(item) {
  return item.imageRatio === "1:1" && item.image && DATA_IMAGE.test(item.image) ? item.image : void 0;
}
var PROMO_TOOLS_PLACEMENT = "tools_menu";
function excludedInstallation(item, pick) {
  return item.audience?.excludeInstalled?.some((app2) => pick.state.used?.[app2] !== void 0 || pick.isInstalled(app2)) ?? false;
}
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
  const rank = pick.ranking;
  const tools = rank?.items.filter((i) => i.placements?.includes(PROMO_TOOLS_PLACEMENT)) ?? [];
  let entries = pick.items;
  if (rank && tools.length) {
    const list2 = tools.map((i) => ({ ...i, priority: rankedScore(i, rank.mode, PROMO_TOOLS_PLACEMENT, pick.recentApps ?? {}, pick.now, 0) })).sort((a, b) => b.priority - a.priority);
    entries = [...pick.items.filter((i) => i.app === "zhiyuanv"), ...rank.mode === "fixed" ? list2.slice(0, 1) : list2];
  }
  const eligibleTools = entries.filter((item) => item.placements?.includes(PROMO_TOOLS_PLACEMENT) && item.app !== pick.self && !pick.isInstalled(item.app) && !state.apps?.[item.app] && !excludedInstallation(item, pick) && !(item.startsAt && Date.parse(item.startsAt) > now) && !(item.endsAt && Date.parse(item.endsAt) <= now)).sort((a, b) => Number(b.app === "zhiyuanv") - Number(a.app === "zhiyuanv") || (b.priority ?? 0) - (a.priority ?? 0)).filter((item) => !apps.has(item.app) && apps.add(item.app));
  pick.onPool?.(eligibleTools.map((i) => i.id));
  return eligibleTools.slice(0, 5).map((item) => withVariant(item, void 0, PROMO_TOOLS_PLACEMENT));
}
function applyPromoEvent(state, id, event2, form, now, app2) {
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
        ...app2 && APP.test(app2) && { apps: { ...state.apps, [app2]: true } },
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
    const tag = item.requestId && /^[0-9a-f]{24}$/.test(item.requestId) && item.id.length <= 38 ? item.id + "-r" + item.requestId : item.id;
    if (!url.search)
      url.searchParams.set("promo", tag);
    else if (!url.hash)
      url.hash = `promo=${tag}`;
    return url.href;
  } catch {
    return item.url;
  }
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-core/dist/pii.js
var GAP = "\\s?(?:\u53F7\u7801|\u53F7|No\\.?|Number)?\\s*[:(\\[]?\\s*";
var label = (words, value) => new RegExp(`(?<=(?:${words})${GAP})${value}`, "gi");
var SEP = "[-\\s./\xB7_]{0,2}";
var PLACE = "(?:(?!\u8D1F\u8D23|\u4F4D\u4E8E|\u53C2\u4E0E|\u7BA1\u7406|\u7B79\u5907|\u8FD0\u8425|\u5B8C\u6210)[\\u4E00-\\u9FFF]){2,20}";
var ROOM = "(?:\\s?[\\u4E00-\\u9FFF]{2,8}(?=\\s?[\\dA-Za-z]{1,4}\\s?(?:\u5EA7|\u680B|\u5E62|\u53F7\u697C)))?(?:\\s?[\\dA-Za-z\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D\u5341-]{1,6}\\s?(?:\u53F7\u697C|\u697C|\u5C42|\u5355\u5143|\u5E62|\u680B|\u5EA7|\u5BA4|\u53F7)?){0,4}";
var RULES = [
  ["\u8EAB\u4EFD\u8BC1", /(?<![0-9A-Za-z])[1-9]\d{5}[ -]?(?:19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])[ -]?\d{3}[\dXx](?![0-9A-Za-z])/g],
  ["\u8EAB\u4EFD\u8BC1", label("\u8EAB\u4EFD\u8BC1\u4EF6?|\u516C\u6C11\u8EAB\u4EFD|\u8BC1\u4EF6|ID ?Card", "[1-9]\\d{14}(?:\\d{2}[\\dXx])?(?![0-9A-Za-z])")],
  ["\u62A4\u7167", label("\u62A4\u7167|\u901A\u884C\u8BC1|Passport", "[A-Z]{1,2}\\d{7,8}(?![0-9A-Za-z])")],
  ["\u8EAB\u4EFD\u8BC1", label("\u519B\u5B98\u8BC1|\u58EB\u5175\u8BC1|\u8B66\u5B98\u8BC1", "[\\u4E00-\\u9FFF]{0,3}\u5B57?\u7B2C?\\d{6,10}\u53F7?(?!\\d)")],
  ["\u8D26\u53F7", label("\u8D26\u53F7|\u5E10\u53F7|\u8D26\u6237|\u5E10\u6237|\u5361\u53F7|\u94F6\u884C\u5361|Account", "\\d(?:[ -]?\\d){9,24}(?!\\d)")],
  ["\u8D26\u53F7", /(?<![\d.])(?:62|4\d|5[1-5])\d{2}([ -])\d{4}\1\d{4}\1\d{4}(?:\1\d{1,3})?(?!\d)/g],
  ["\u90AE\u7BB1", /[A-Za-z0-9._%+-]+\s?(?:@|\(at\)|\[at\]) ?(?:\n ?)?[A-Za-z0-9-]+(?: ?(?:[.\u3002]|\(dot\)|\[dot\]) ?[A-Za-z0-9-]+)*(?:[.\u3002]| ?(?:\(dot\)|\[dot\]) ?)[A-Za-z]{2,}/gi],
  ["\u90AE\u7BB1", /[A-Za-z0-9._%+-]+ at [A-Za-z0-9-]+(?: dot [A-Za-z0-9-]+)* dot (?:com|net|org|edu|gov|cn|io|me|co|info|hk|tw|uk|de|jp|sg)(?![A-Za-z])/gi],
  ["\u90AE\u7BB1", label("\u90AE\u7BB1|\u90AE\u4EF6|E-?mail", "[A-Za-z0-9._%+-]+(?: [A-Za-z0-9._%+-]+)* ?@ ?[A-Za-z0-9-]+(?: ?\\. ?[A-Za-z0-9-]+)+")],
  ["\u624B\u673A", new RegExp(`(?<![\\d.])(?:\\(?\\+?(?:00)?86\\)?${SEP})?1[3-9]\\d(?:${SEP}\\d{4}${SEP}\\d{4}|${SEP}\\d{3}${SEP}\\d{5}|(?:[-\\s./_]\\d{2}){4})(?!\\d|\\.\\d)`, "g")],
  ["\u7535\u8BDD", /(?<![0-9A-Za-z]|[0-9A-Za-z][-_/]|\d,)\(?0\d{2,3}\)?[-\s]?\d{3,4}[-\s]?\d{4}(?:\s*(?:转|分机|ext\.?|-)\s*\d{1,6})?(?!\d)/gi],
  ["\u7535\u8BDD", /(?<![0-9A-Za-z])\([2-9]\d{2}\)[ -]?\d{3}[ -.]\d{4}(?!\d)/g],
  ["\u7535\u8BDD", /(?<![0-9A-Za-z+:.])\+\(?[1-9][\d\s().-]{6,16}\d(?!\d)/g],
  ["\u5FAE\u4FE1", label("\u5FAE\u4FE1|WeChat|VX", "(?=[A-Za-z0-9_-]*[0-9_])[A-Za-z][A-Za-z0-9_-]{5,19}(?![A-Za-z0-9_-])")],
  ["\u5FAE\u4FE1", /(?<=(?:微\s?信\s?号?|WeChat|VX|(?<![A-Za-z])wx)\s*[:(]\s*)[A-Za-z0-9_-]{5,20}(?![A-Za-z0-9_-])/gi],
  ["QQ", label("(?<![A-Za-z])QQ", "[1-9]\\d{4,11}(?!\\d)")],
  ["\u4F4F\u5740", /(?<=(?:家庭住址|现住址|现居住地|居住地址|通讯地址|联系地址|收件地址|住址|(?<![\u4E00-\u9FFF])地址|(?<![A-Za-z] ?)Address)\s*:\s*)(?!https?:|www\.|[^|;\n]*@)[^|;\n]{4,60}?(?=\s*(?:[|;\n]|\s{2,}|$|(?:电话|手机|邮箱|邮编|E-?mail|Phone|Tel)))/gi],
  ["\u4F4F\u5740", new RegExp(`${PLACE}(?:\u8DEF|\u8857|\u9053|\u5DF7|\u5F04|\u80E1\u540C|\u5C0F\u533A|\u82D1|\u82B1\u56ED|\u6751|\u5BB6\u56ED|\u516C\u5BD3|\u65B0\u6751)\\s?\\d{1,5}\\s?(?:\u53F7\u697C|\u53F7|\u5F04|\u5E62|\u680B)(?!\u95E8?\u5E97|\u4ED3|\u7EBF|\u673A|\u697C\u5C42|\u9879\u76EE)${ROOM}`, "g")],
  ["\u4F4F\u5740", /(?<![0-9A-Za-z])\d{1,5} (?:[NSEW]\.? )?[A-Z][A-Za-z]+(?: [A-Z][A-Za-z]+){0,2} (?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Lane|Ln|Drive|Dr|Court|Ct)\b\.?(?:,? (?:Apt|Suite|Unit|#)\.? ?\w{1,6})?(?:, [A-Z][A-Za-z ]{1,25}, [A-Z]{2} \d{5})?/g],
  ["\u4F4F\u5740", /(?<![A-Za-z])P\.? ?O\.? Box \d{1,6}/gi]
];

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-core/dist/ai-label.js
var TOOL = "(?:AIGC|AI|\u4EBA\u5DE5\u667A\u80FD|\u5927\u8BED\u8A00\u6A21\u578B|\u5927\u6A21\u578B|\u751F\u6210\u5F0F|\u667A\u80FD\u52A9\u624B|DeepSeek|Chat ?GPT|GPT|\u8C46\u5305|Kimi|\u901A\u4E49\u5343\u95EE|\u901A\u4E49|\u5343\u95EE|Qwen|\u6587\u5FC3\u4E00\u8A00|\u6587\u5C0F\u8A00|\u5143\u5B9D|\u6DF7\u5143|\u667A\u8C31\u6E05\u8A00|ChatGLM|Claude|Gemini|Copilot|\u8BAF\u98DE\u661F\u706B|\u661F\u706B|\u5373\u68A6|\u53EF\u7075|Midjourney|Stable ?Diffusion|Grok|MiniMax|\u6D77\u87BA)";
var MAKE = "(?:\u751F\u6210|\u5408\u6210|\u8F85\u52A9|\u534F\u52A9|\u521B\u4F5C|\u64B0\u5199|\u5199\u4F5C|\u5236\u4F5C|\u7ED8\u5236|\u6DA6\u8272|\u6539\u5199|\u7FFB\u8BD1|\u6821\u5BF9)";
var THING = "(?:\u6587|\u8BBA\u6587|\u6587\u7AE0|\u5185\u5BB9|\u7BC7|\u56FE|\u6BB5|\u62A5\u544A|\u7A3F\u4EF6|\u7A3F|\u4F5C\u54C1|\u89C6\u9891|\u97F3\u9891|\u56FE\u7247|\u56FE\u50CF|\u63D2\u56FE|\u914D\u56FE|\u5C01\u9762|\u6587\u5B57|\u6587\u6848|\u6458\u8981|\u8BD1\u6587)";
var SELF = `(?:[\u672C\u8BE5\u6B64]${THING}|(?:\u4EE5\u4E0A|\u4EE5\u4E0B|\u4E0A\u8FF0|\u4E0B\u8FF0|\u6587\u4E2D|\u90E8\u5206|\u5168\u90E8)${THING}|(?:\u5185\u5BB9|\u56FE\u7247|\u56FE\u50CF|\u89C6\u9891|\u97F3\u9891|\u914D\u56FE|\u63D2\u56FE|\u5C01\u9762|\u6587\u6848))`;
var NOT_NOUN = "(?!\u7684)";
var LABELS = [
  // 本文由 AI 辅助生成、部分内容由 DeepSeek 润色、该图片由人工智能合成
  `${SELF}(?:\u4E2D|\u91CC)?(?:\u5747|\u90FD|\u5168\u90E8|\u90E8\u5206|\u4E3B\u8981|\u7CFB|\u662F|\u4E3A)*(?:\u7531|\u7ECF)[^\u3002\uFF01\uFF1F\\n]{0,12}?${TOOL}[^\u3002\uFF01\uFF1F\\n]{0,10}?${MAKE}${NOT_NOUN}`,
  // 本论文使用 ChatGPT 进行了语言润色、本文借助豆包翻译
  `\u672C(?:\u6587|\u8BBA\u6587|\u62A5\u544A|\u7A3F)(?:\u5728[^\u3002\uFF01\uFF1F\\n]{0,12})?(?:\u4F7F\u7528|\u501F\u52A9|\u5229\u7528|\u91C7\u7528|\u901A\u8FC7)\u4E86?[^\u3002\uFF01\uFF1F\\n]{0,8}?${TOOL}[^\u3002\uFF01\uFF1F\\n]{0,14}?(?:\u8F85\u52A9|\u534F\u52A9|\u6DA6\u8272|\u6539\u5199|\u7FFB\u8BD1|\u6821\u5BF9|\u64B0\u5199|\u5199\u4F5C)${NOT_NOUN}`,
  // 作者在写作过程中使用了 DeepSeek；声明：撰写时借助了生成式人工智能
  `(?:\u4F5C\u8005|\u672C\u4EBA|\u7B14\u8005|\u6211\u4EEC|\u6211|\u672C\u6587|\u672C\u8BBA\u6587|\u58F0\u660E[\uFF1A:\uFF0C,]?)[^\u3002\uFF01\uFF1F\\n]{0,16}?(?:\u5199\u4F5C|\u64B0\u5199|\u884C\u6587|\u6210\u6587|\u5199\u7A3F|\u8BBA\u6587\u51C6\u5907)[^\u3002\uFF01\uFF1F\\n]{0,10}?(?:\u4F7F\u7528|\u501F\u52A9|\u5229\u7528|\u91C7\u7528)[^\u3002\uFF01\uFF1F\\n]{0,16}?${TOOL}`,
  // 句首或整句：由豆包 AI 生成
  `(?<=^|[\u3002\uFF01\uFF1F\uFF1B;\\n\uFF08(\u3010\\[])\\s*[\u7531\u7ECF][^\u3002\uFF01\uFF1F\uFF0C,\\n]{0,6}?${TOOL}[^\u3002\uFF01\uFF1F\uFF0C,\\n]{0,8}?${MAKE}(?=\\s*(?:$|[\u3002\uFF01\uFF1F\uFF1B;\uFF0C,\\n\uFF09)\u3011\\]]))`,
  // 括号里：（AI生成）【内容由 AI 生成】
  `[\uFF08(\u3010\\[]\\s*(?:[^\uFF08()\uFF09\u3010\u3011\\[\\]\\n]{0,8}[\u7531\u7ECF])?\\s*${TOOL}\\s*(?:\u5DE5\u5177|\u6A21\u578B)?(?:\u8F85\u52A9|\u534F\u52A9)?(?:\u751F\u6210|\u5408\u6210|\u521B\u4F5C|\u5236\u4F5C|\u7ED8\u5236|\u5199\u4F5C|\u6DA6\u8272|\u7FFB\u8BD1)(?:\u5408\u6210)?(?:\u5185\u5BB9|\u56FE\u7247|\u56FE\u50CF|\u4F5C\u54C1)?[^\uFF08()\uFF09\u3010\u3011\\[\\]\\n]{0,10}[\uFF09)\u3011\\]]`,
  // 整段只有标识：AI生成；人工智能生成合成内容，仅供参考
  `^[\\s*_>#]*${TOOL}\\s*(?:\u8F85\u52A9|\u534F\u52A9)?(?:\u751F\u6210|\u5408\u6210|\u521B\u4F5C|\u5236\u4F5C)(?:\u5408\u6210)?(?:\u5185\u5BB9|\u56FE\u7247|\u56FE\u50CF|\u89C6\u9891|\u97F3\u9891|\u4F5C\u54C1)?(?:[\uFF0C,\u3001\\s]*(?:\u4EC5\u4F9B\u53C2\u8003|\u8BF7\u6CE8\u610F\u7504\u522B|\u8BF7\u4ED4\u7EC6\u7504\u522B|\u6CE8\u610F\u7504\u522B|\u8BF7\u8C28\u614E\u53C2\u8003))?[\\s*_\u3002.\uFF01!]*$`,
  // 一段写完的声明：人工智能使用声明：……
  `^[\\s*_>#\u3010\\[]*[^\u3002\uFF01\uFF1F\uFF1A:\\n]{0,12}?${TOOL}[^\u3002\uFF01\uFF1F\uFF1A:\\n]{0,10}?(?:\u4F7F\u7528\u58F0\u660E|\u4F7F\u7528\u8BF4\u660E|\u4F7F\u7528\u60C5\u51B5\u8BF4\u660E|\u4F7F\u7528\u62AB\u9732|\u8F85\u52A9\u58F0\u660E|\u7684\u58F0\u660E|\u6807\u8BC6)[\u3011\\]*_\\s]*[\uFF1A:]`
].map((source) => new RegExp(source, "giu"));
var NAMES_AI = new RegExp(TOOL, "iu");

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-core/dist/paper.js
var CITATIONS = new RegExp(`${/\[\d[\d\s,，、–—~-]*\]|［\d[\d\s,，、–—~-]*］|〔\d[\d\s,，、–—~-]*〕/.source}`, "gu");

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-core/dist/index.js
var YUNFAN_BILLING_ORIGIN = "https://zhiyuanv.com";
function isLoopbackOrigin(origin) {
  return /^http:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?$/.test(origin);
}
function billingFlowUrl(raw, origin, mode, legacy = false) {
  if (typeof raw !== "string")
    throw new Error("Invalid Yunfan account link.");
  const url = new URL(raw);
  const base = mode === "restore" && !legacy ? "login" : "checkout";
  const local = isLoopbackOrigin(origin);
  if (url.protocol !== "https:" || !local && url.origin !== origin || url.username || url.password || url.search || url.hash || !new RegExp(`^/billing/${base}/[0-9a-f]{32}$`).test(url.pathname)) {
    throw new Error("Invalid Yunfan account link.");
  }
  return url.href;
}
var DAY_MS = 24 * 60 * 60 * 1e3;

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/menu-visibility.js
function observePromoView(node, shown, duration) {
  if (typeof window.IntersectionObserver !== "function")
    return () => {
    };
  let timer;
  let port;
  let since;
  let done = false, counted = false, total = 0, last = -1;
  const publish = (ms) => {
    const value = Math.min(6e5, Math.floor(ms));
    if (counted && duration && value > last) {
      last = value;
      duration(value);
    }
  };
  const pause = () => {
    if (since === void 0)
      return;
    total += performance.now() - since;
    since = void 0;
    publish(total);
  };
  const cancel = () => {
    clearTimeout(timer);
    port?.close();
    port = void 0;
    pause();
  };
  const commit = () => {
    if (!done && !counted && node.isConnected && !document.hidden && !node.closest("[hidden]")) {
      counted = true;
      shown();
      if (!duration)
        stop();
    }
  };
  const check = () => {
    if (!node.isConnected)
      return stop();
    if (done || document.hidden)
      return cancel();
    const r = node.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const sample = (visible) => {
      clearTimeout(timer);
      port?.close();
      port = void 0;
      if (done)
        return;
      if (!visible)
        pause();
      else
        since ??= performance.now();
      if (since !== void 0 && performance.now() - since >= 1e3)
        commit();
      if (counted && since !== void 0 && duration) {
        const elapsed = total + performance.now() - since;
        if (last < 0 || elapsed - last >= 1e4)
          publish(elapsed);
      }
      if (!done)
        timer = setTimeout(check, visible ? 200 : 400);
    };
    const style = window.getComputedStyle(node);
    if (style.visibility !== "visible" || style.opacity === "0" || !node.contains(document.elementFromPoint(x, y)))
      return sample(false);
    if (window.parent === window || typeof MessageChannel !== "function")
      return sample(true);
    const channel = new MessageChannel();
    port = channel.port1;
    port.onmessage = (e) => {
      if (port === channel.port1)
        sample(e.data === true);
    };
    window.parent.postMessage({ type: "yunfan:panel-visible", x: x / innerWidth, y: y / innerHeight }, "*", [channel.port2]);
    timer = setTimeout(() => sample(true), 150);
  };
  const observer = new window.IntersectionObserver((entries) => {
    for (const entry of entries) {
      cancel();
      if (!done && entry.isIntersecting && entry.intersectionRatio >= 0.5)
        check();
    }
  }, { threshold: [0, 0.5] });
  const refresh = () => {
    cancel();
    observer.disconnect();
    if (!done && !document.hidden)
      observer.observe(node);
  };
  const click = (event2) => {
    if (event2.isTrusted) {
      commit();
      if (duration)
        publish(total + (since === void 0 ? 0 : performance.now() - since));
    }
  };
  function stop() {
    if (done)
      return;
    done = true;
    cancel();
    observer.disconnect();
    window.removeEventListener("pagehide", cancel);
    node.removeEventListener("click", click, true);
    document.removeEventListener("visibilitychange", refresh);
  }
  window.addEventListener("pagehide", cancel);
  node.addEventListener("click", click, true);
  document.addEventListener("visibilitychange", refresh);
  refresh();
  return stop;
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/notehandoff.js
var ZHIYUAN_SITE_APP = "zhiyuanv";
var NOTE_HANDOFF_APP = "noterecall";
var ZHIYUAN_SITE_PARTS = [
  ["rect", { x: "16", y: "16", width: "480", height: "480", rx: "114", fill: "#172554" }],
  ["path", { fill: "#1e3a8a", "fill-opacity": "0.6", d: "M130 16H382A114 114 0 0 1 496 130V232Q256 304 16 252V130A114 114 0 0 1 130 16Z" }],
  ["path", { fill: "#fff", d: "M244 96C249 96 254 100 256 107C266 178 264 256 252 332C251 338 246 342 240 342L130 350C122 351 117 343 120 336C160 254 202 172 236 102C238 98 241 96 244 96Z" }],
  ["path", { fill: "#93c5fd", "fill-opacity": "0.38", d: "M244 96C249 96 254 100 256 107C266 178 264 256 252 332C251 338 246 342 240 342L210 344C228 262 239 178 244 96Z" }],
  ["path", { fill: "#22d3ee", d: "M284 156C288 154 293 155 297 158C350 198 386 260 394 328C395 336 389 342 381 342H274C267 342 262 336 264 329C278 274 284 216 280 164C280 160 281 157 284 156Z" }],
  ["path", { fill: "#38bdf8", d: "M110 388C176 368 294 378 404 358C409 357 413 363 409 367C374 406 308 422 226 418C172 415 134 404 109 395C104 393 105 389 110 388Z" }],
  ["path", { fill: "#fbbf24", d: "M366 94C368 112 374 118 392 120C374 122 368 128 366 146C364 128 358 122 340 120C358 118 364 112 366 94Z" }]
];
var NOTE_HANDOFF_PARTS = [
  ["#111c3d", "M512 100C706 100 794 100 859 165C924 230 924 318 924 512C924 706 924 794 859 859C794 924 706 924 512 924C318 924 230 924 165 859C100 794 100 706 100 512C100 318 100 230 165 165C230 100 318 100 512 100Z"],
  ["#fff", "M272 272C356 272 428 292 485 326Q493 331 493 340V746C493 755 483 760 476 755C420 721 350 704 272 704A44 44 0 0 1 228 660V316A44 44 0 0 1 272 272Z"],
  ["#38bdf8", "M539 326C596 292 668 272 752 272A44 44 0 0 1 796 316V426A40 40 0 0 1 756 466C678 466 608 483 551 517C542 522 531 516 531 506V340Q531 331 539 326Z"],
  ["#2563eb", "M539 556C596 522 668 502 752 502A44 44 0 0 1 796 546V660A44 44 0 0 1 752 704C674 704 604 721 548 755C541 760 531 755 531 746V570Q531 561 539 556Z"]
];
var line = (stroke, d) => ["path", { d, fill: "none", stroke, "stroke-width": "22", "stroke-linecap": "round" }];
var pill = (fill, y) => ["rect", { x: "344", y, width: "104", height: "64", rx: "32", fill }];
var INKMAP_PARTS = [
  ["rect", { x: "16", y: "16", width: "480", height: "480", fill: "#1d4ed8" }],
  line("#38bdf8", "M244 256C304 256 298 134 356 134"),
  line("#34d399", "M244 256H352"),
  line("#fbbf24", "M244 256C304 256 298 378 356 378"),
  ["rect", { x: "64", y: "182", width: "194", height: "148", rx: "30", fill: "#fff" }],
  ["path", { fill: "#1e3a8a", d: "M89 296V216H105L128.7 253L152 216H168V296H151V248L128.7 278L106 248V296ZM197 216H214V256H233L205.5 298L178 256H197Z" }],
  pill("#38bdf8", "102"),
  pill("#34d399", "224"),
  pill("#fbbf24", "346")
];
function drawIcon(className, viewBox, parts) {
  const make = (tag, attributes) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [name, value] of Object.entries(attributes))
      node.setAttribute(name, value);
    return node;
  };
  const svg = make("svg", { class: className, viewBox, width: "40", height: "40", "aria-hidden": "true" });
  svg.append(...parts.map(([tag, attributes]) => make(tag, attributes)));
  return svg;
}
function builtInIcon({ app: app2, title }) {
  if (app2 === ZHIYUAN_SITE_APP)
    return drawIcon("bundle-card-icon", "16 16 480 480", ZHIYUAN_SITE_PARTS);
  if (app2 === NOTE_HANDOFF_APP)
    return drawIcon("bundle-card-icon", "100 100 824 824", NOTE_HANDOFF_PARTS.map(([fill, d]) => ["path", { fill, d }]));
  if (app2 === "inkmap")
    return drawIcon("bundle-card-icon", "16 16 480 480", INKMAP_PARTS);
  const tile = document.createElement("span");
  tile.className = "bundle-card-icon bundle-card-letter";
  tile.setAttribute("aria-hidden", "true");
  tile.textContent = [...title.trim()][0]?.toUpperCase() ?? "";
  return tile;
}
function productIcon(product) {
  const src = promoIcon(product);
  if (!src)
    return builtInIcon(product);
  const img = document.createElement("img");
  img.className = "bundle-card-icon";
  img.alt = "";
  img.width = img.height = 40;
  img.addEventListener("error", () => img.replaceWith(builtInIcon(product)), { once: true });
  img.src = src;
  return img;
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/promo.js
var LABELS2 = {
  zh: { sponsored: "\u63A8\u5E7F", close: "\u5173\u95ED", more: "\u66F4\u591A", dismissApp: "\u4E0D\u518D\u63A8\u8350\u8FD9\u4E2A\u4EA7\u54C1" },
  en: { sponsored: "Promoted", close: "Close", more: "More", dismissApp: "Don't recommend this product" }
};
var pageLocale = () => /^zh/i.test(document.documentElement.lang || navigator.language || "") ? "zh" : "en";
function promoLabels(locale = pageLocale()) {
  return { ...LABELS2[locale] };
}
var dismissAppLabel = () => LABELS2[pageLocale()].dismissApp;
function el(tag, className, text2) {
  const node = document.createElement(tag);
  node.className = className;
  if (text2 !== void 0)
    node.textContent = text2;
  return node;
}
function showPromo(parent, view) {
  const { item, labels } = view;
  const root = el("aside", `yf-promo yf-promo-${view.form}`);
  root.setAttribute("role", "complementary");
  root.setAttribute("aria-label", labels.sponsored);
  const notify = (event2, visibleMs) => {
    if (!item.requestId)
      return view.onEvent(event2);
    view.onEvent(event2, { requestId: item.requestId, position: 1, visibleMs });
  };
  let gone = false;
  let menuOpen = false;
  let stopView = () => {
  };
  const remove = () => {
    stopView();
    if (gone)
      return;
    gone = true;
    document.removeEventListener("pointerdown", outside, true);
    root.remove();
  };
  const go = el("button", "yf-promo-open");
  go.type = "button";
  go.setAttribute("aria-label", item.title);
  go.title = `${item.title}
${item.body}`;
  go.addEventListener("click", () => {
    notify("clicked");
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
  const entry = (label2, choose) => {
    const button = el("button", "yf-promo-menu-item", label2);
    button.type = "button";
    button.setAttribute("role", "menuitem");
    button.addEventListener("click", () => {
      choose();
      remove();
    });
    menu.append(button);
  };
  entry(labels.dismissApp || dismissAppLabel(), () => {
    notify("dismissed_app");
    view.onNever?.("app");
  });
  const setMenu = (open, focus = false) => {
    menuOpen = open;
    menu.hidden = !open;
    more.setAttribute("aria-expanded", String(open));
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
  const close = el("button", "yf-promo-close", "\xD7");
  close.type = "button";
  close.title = labels.close;
  close.setAttribute("aria-label", labels.close);
  close.addEventListener("click", () => {
    notify("dismissed");
    remove();
  });
  const corner = el("div", "yf-promo-corner");
  corner.append(el("span", "yf-promo-tag", labels.sponsored), more, close, menu);
  const body = el("div", "yf-promo-body");
  body.append(corner, el("strong", "yf-promo-title", item.title), el("p", "yf-promo-text", item.body));
  if (parent.classList.contains("upgrade-promo"))
    body.append(el("span", "yf-promo-cta", (item.cta || item.title).replace(/\s*→$/, "") + " \u2192"));
  root.append(go, productIcon(item), body);
  parent.append(root);
  if (item.requestId && typeof window.IntersectionObserver === "function") {
    stopView = observePromoView(root, () => notify("shown"), (ms) => notify("visible", ms));
  } else if (item.placement === "tools_menu" || window.parent !== window && typeof window.IntersectionObserver === "function" && item.placement !== "paywall")
    stopView = observePromoView(root, () => notify("shown"));
  else
    notify("shown");
  return remove;
}

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/more-tools.js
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

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/feedback.js
var MAX_IMAGE_BYTES = 512 * 1024;

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/dist/promo-moments.js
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
          onEvent(event2, view) {
            if (event2 === "shown" || event2 === "clicked" || event2 === "visible") {
              void fetch("/promptwake/tools-menu", {
                method: "POST",
                redirect: "error",
                keepalive: true,
                headers: { "content-type": "application/json", "x-promptwake": "1" },
                body: JSON.stringify({ locale: zh2 ? "zh" : "en", campaign: item.id, event: event2, view: view && { ...view, position: items.indexOf(item) + 1 } })
              }).catch(() => {
              });
            }
            if (event2 === "visible") return;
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

// ../../../../../../../Workspace/yunfan-reco-1230/packages/kit-web/promo.css
var promo_default = '/* A cross-promotion recommendation (src/promo.ts), the same look as `.bundle-card` in account.css: icon, title and a line\n   under it, clicked as a whole. In the corner of the card are the tag that says it is a promotion, the menu and \xD7.\n   Colours come from the page\'s own (`--ui-*`), or from --yf-promo-* variables where a plugin sets them. */\n.yf-promo {\n  --promo-accent: var(--yf-promo-accent, var(--ui-primary, #2563eb));\n  --promo-solid: var(--ui-solid, Canvas);\n  position: relative;\n  display: grid;\n  grid-template-columns: 40px minmax(0, 1fr);\n  column-gap: 12px;\n  align-items: center;\n  margin: 12px 0 0;\n  padding: 14px 10px 14px 14px;\n  border: 1px solid color-mix(in srgb, var(--promo-accent) 32%, var(--ui-border, rgba(127, 127, 127, 0.35)));\n  border-radius: 12px;\n  background: linear-gradient(135deg, color-mix(in srgb, var(--promo-accent) 13%, var(--promo-solid)), color-mix(in srgb, var(--promo-accent) 4%, var(--promo-solid))) var(--promo-solid);\n  color: inherit;\n  font-size: 13px;\n  line-height: 1.5;\n  text-align: left;\n  transition: border-color 0.12s ease;\n}\n.yf-promo:has(.yf-promo-open:hover) { border-color: var(--promo-accent); }\n.yf-promo-popup { box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12); }\n\n/* The button that opens the product\'s page: over the whole card, with the corner above it. */\n.yf-promo-open { position: absolute; inset: 0; z-index: 1; margin: 0; padding: 0; border: 0; border-radius: inherit; background: none; cursor: pointer; }\n.yf-promo-body { min-width: 0; overflow-wrap: anywhere; }\n/* A card is a note, whatever the backend wrote: the longest title takes two lines and the longest text three, the rest is\n   cut with an ellipsis (the whole text is in the card\'s tooltip). */\n.yf-promo-title, .yf-promo-text { display: -webkit-box; -webkit-box-orient: vertical; overflow: hidden; }\n.yf-promo-title { font-size: 14px; font-weight: 700; line-height: 1.35; -webkit-line-clamp: 2; }\n.yf-promo-text { margin: 3px 0 0; padding-right: 4px; font-size: 12.5px; line-height: 1.45; opacity: 0.85; -webkit-line-clamp: 3; }\n@media (max-width: 640px), (max-height: 520px) {\n  .yf-promo { padding-top: 12px; padding-bottom: 12px; }\n}\n\n/* Floated, so the title keeps clear of it whatever the tag\'s length in this language. */\n.yf-promo-corner { position: relative; z-index: 2; float: right; display: flex; align-items: center; height: 24px; margin: -5px 0 -2px 8px; }\n.yf-promo-tag { margin-right: 4px; padding: 1px 6px; border-radius: 5px; font-size: 10.5px; line-height: 1.5; opacity: 0.75; background: rgba(127, 127, 127, 0.18); pointer-events: none; }\n.yf-promo-more, .yf-promo-close { width: 24px; height: 24px; padding: 0; border: 0; border-radius: 6px; background: none; color: inherit; font: inherit; line-height: 1; cursor: pointer; opacity: 0.6; }\n.yf-promo-more { font-size: 15px; }\n.yf-promo-close { font-size: 18px; }\n.yf-promo-more:hover, .yf-promo-close:hover, .yf-promo-more[aria-expanded="true"] { opacity: 1; background: rgba(127, 127, 127, 0.18); }\n\n/* The choice that silences more than this card. */\n.yf-promo-menu {\n  position: absolute;\n  right: 0;\n  top: calc(100% + 4px);\n  display: flex;\n  flex-direction: column;\n  width: max-content;\n  max-width: min(280px, calc(100vw - 48px));\n  padding: 4px;\n  border: 1px solid var(--yf-promo-border, rgba(127, 127, 127, 0.35));\n  border-radius: 8px;\n  background: var(--yf-promo-menu-bg, var(--promo-solid));\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);\n}\n.yf-promo-menu[hidden] { display: none; }\n.yf-promo-menu-item { padding: 6px 10px; border: 0; border-radius: 5px; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }\n.yf-promo-menu-item:hover, .yf-promo-menu-item:focus-visible { background: rgba(127, 127, 127, 0.18); outline: none; }\n.yf-promo :is(.yf-promo-open, .yf-promo-more, .yf-promo-close):focus-visible { outline: 2px solid var(--promo-accent); outline-offset: 1px; }\n\n/* The "more tools" entries in the account panel (src/more-tools.ts). */\n#account-panel .account-tools { padding: 8px 10px 10px; border-top: 1px solid var(--ui-border); display: grid; grid-template-columns: minmax(0, 1fr); gap: 2px; }\n#account-panel .account-tools p { margin: 0 8px 2px; font-size: 11px; color: var(--ui-muted); }\n#account-panel .bundle-card { box-sizing: border-box; width: 100%; margin: 4px 0; padding: 12px; font: inherit; text-align: left; cursor: pointer; }\n#account-panel:has(.phone-sign-in, .wechat-pay) > .account-tools { display: none; }\n\n/* A slot that keeps its card in view: put `class="yf-promo-dock"` on the element a page gives to `createPromoMoments`\n   when that element sits at the end of a long page. The card then stays at the bottom of the window wherever the page\n   is scrolled, on a solid background, so a recommendation that is counted as shown was in fact on screen. A slot near\n   the top of a page needs none of this. */\n.yf-promo-dock { position: sticky; bottom: 12px; z-index: 5; margin-left: auto; max-width: min(420px, calc(100% - 16px)); color: var(--ui-text, CanvasText);\n  --yf-promo-border: var(--ui-border-strong, rgba(127, 127, 127, 0.5)); --yf-promo-bg: var(--ui-solid, Canvas); --yf-promo-accent: var(--ui-primary, #2563eb); }\n.yf-promo-dock:empty { display: none; }\n.yf-promo-dock:has(.yf-promo-inline) { max-width: none; }\n.yf-promo-dock .yf-promo { margin: 0; }\n/* While the account panel or the paywall is open the card waits out of sight instead of showing half of itself. */\nbody:has(#account-panel:not([hidden])) .yf-promo-dock, body:has(#upgrade:not([hidden])) .yf-promo-dock { visibility: hidden; }\n/* A narrow or short panel (an editor\'s side panel, DeepSeek Harness): the docked card is narrower too. */\n@media (max-width: 640px), (max-height: 520px) {\n  .yf-promo-dock { max-width: min(340px, calc(100% - 16px)); }\n}\n\n/* The one a new user is meant to see (src/promo-welcome.ts): at the top in the middle, under the page\'s bar, a little\n   larger and with the accent as its edge. Its top is set by the script. */\n.yf-promo-welcome { position: fixed; z-index: 38; left: 50%; transform: translateX(-50%); width: min(480px, calc(100vw - 24px)); color: var(--ui-text, CanvasText);\n  --yf-promo-bg: var(--ui-solid, Canvas); --yf-promo-accent: var(--ui-primary, #2563eb); }\n.yf-promo-welcome .yf-promo.yf-promo { margin: 0; border-color: var(--yf-promo-accent); box-shadow: 0 10px 36px rgba(0, 0, 0, 0.2); }\n.yf-promo-welcome .yf-promo .yf-promo-title { font-size: 15.5px; }\n.yf-promo-welcome .yf-promo .yf-promo-text { font-size: 13.5px; }\nbody:has(#account-panel:not([hidden])) .yf-promo-welcome, body:has(#upgrade:not([hidden])) .yf-promo-welcome { visibility: hidden; }\n\n.yf-tools-toggle {\n  border: 1px solid var(--ui-border); background: var(--ui-solid); color: var(--ui-text);\n  font: inherit; border-radius: 7px; padding: 4px 10px; white-space: nowrap; cursor: pointer;\n}\n.yf-tools-toggle:hover, .yf-tools-toggle[aria-expanded="true"] { background: var(--ui-hover); }\n.yf-tools-panel {\n  position: absolute; right: 0; top: calc(100% + 7px); z-index: 41;\n  box-sizing: border-box; width: min(330px, calc(100vw - 32px)); max-height: min(420px, 68vh);\n  background: var(--ui-solid); color: var(--ui-text); overflow: auto;\n  border: 1px solid var(--ui-border); border-radius: 10px; box-shadow: 0 8px 26px #0002;\n}\n.yf-tools-panel .account-tools { border-top: 0; }\n\n#account-panel .account-promo-pref:not([hidden]) {\n  display: flex; align-items: center; justify-content: space-between; gap: 8px;\n  padding: 8px 16px; font-size: 12px; color: var(--ui-muted); border-top: 1px solid var(--ui-border);\n}\n#account-panel .account-promo-pref select {\n  max-width: 55%; padding: 4px 6px; font: inherit; color: inherit; background: transparent;\n  border-radius: 6px; border: 1px solid var(--ui-border);\n}\n#account-panel:has(.phone-sign-in, .wechat-pay) > .account-promo-pref:not([hidden]) { display: none; }\n\n/* The standalone menu sits outside the account panel and inherits the host\'s button styles. */\n.yf-tools-panel .account-tools { display: grid; gap: 6px; padding: 7px; }\n.yf-tools-panel .account-tools > button {\n  position: relative; display: grid; gap: 4px; width: 100%; padding: 11px 30px 11px 12px;\n  border: 1px solid var(--ui-border, #8884); border-radius: 8px; margin: 0;\n  text-align: left; white-space: normal; overflow-wrap: anywhere; cursor: pointer;\n  background: var(--ui-solid, Canvas); color: var(--ui-text, CanvasText); font: inherit;\n}\n.yf-tools-panel .account-tools > button:is(:hover,:focus-visible) { background: var(--ui-hover, #8882); }\n.yf-tools-panel .account-tools strong { font-size: 14px; font-weight: 650; line-height: 1.4; }\n.yf-tools-panel .account-tools span { font-size: 13px; font-weight: 400; line-height: 1.5; opacity: .82; }\n.yf-tools-panel .account-tools > button::after { content: "\u2197"; position: absolute; top: 8px; right: 11px; opacity: .75; }\n';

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
  for (const line2 of reply.split(/[。！？；;\n]|\.\s/u)) {
    const pending = line2.trim().match(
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
    candidate = { suggestion: request.slice(at, at + task.length), evidence: line2.trim() };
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
  version: "0.5.5",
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
    dsh: "0.4.0-rc.1 || 0.4.0-rc.2"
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
        const commit = () => account("finish", { ticket, inserted });
        if (claim.pro) {
          void commit().catch(() => {
          });
        } else {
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
  const label2 = zh2 ? "\u63D0\u793A\u8BCD\u8865\u5168" : "Next prompt";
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
        title: "PromptWake \xB7 " + label2,
        "data-promptwake": "toggle",
        "aria-label": label2 + (current ? " \xB7 " + current : ""),
        "aria-expanded": asking,
        "aria-pressed": enabled,
        "aria-haspopup": "dialog",
        onClick: () => ask((v) => !v)
      },
      icon("star"),
      (0, import_react5.createElement)("span", { className: "pw-title" }, label2),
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
