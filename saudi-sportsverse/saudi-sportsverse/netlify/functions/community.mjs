// مجتمع المنصة — دالة Netlify مشتركة بين كل الزوار
// تخزن: الشات العام، ملفات اللاعبين والمدربين، لوحة الخطوات، الإعلانات والفعاليات المقترحة
// التخزين: Netlify Blobs (مجاني ومدمج، لا يحتاج إعداد)
// الإدارة: أضف متغير البيئة ADMIN_KEY في Netlify، واستخدمه في لوحة الإدارة لاعتماد الإعلانات والفعاليات
import { getStore } from "@netlify/blobs";
import { createHash, timingSafeEqual } from "node:crypto";

const MAX_CHAT = 300, MAX_SUBS = 400, MAX_PROFILES = 5000;
const ROOMS = ["general", "teams", "coaches"];
const SPORTS = ["الرماية", "الفروسية", "تسلق الجبال", "الهايكنج", "المشي", "السباحة", "الرالي", "كرة القدم"];
const TEAMS = ["aja", "salma", "nafud", "airif"];

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
const str = (v, max) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "");
const num = (v, min, max) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min; };
const hash = (s) => createHash("sha256").update(String(s)).digest("hex");
const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const safeEq = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && timingSafeEqual(x, y); };
const isAdmin = (k) => !!process.env.ADMIN_KEY && !!k && safeEq(k, process.env.ADMIN_KEY);

const store = () => getStore({ name: "community", consistency: "strong" });
const load = async (s, key, def) => (await s.get(key, { type: "json" })) ?? def;

function cleanSub(type, d) {
  const base = { t: str(d.t, 80), sport: SPORTS.includes(d.sport) ? d.sport : SPORTS[0], loc: str(d.loc, 80), org: str(d.org, 60), phone: str(d.phone, 15).replace(/\D/g, "") };
  return type === "event"
    ? { ...base, date: /^\d{4}-\d{2}-\d{2}$/.test(d.date) ? d.date : "", time: /^\d{2}:\d{2}$/.test(d.time) ? d.time : "", cap: num(d.cap, 1, 100000), cond: str(d.cond, 80), desc: str(d.desc, 400) }
    : { ...base, desc: str(d.desc, 400), price: num(d.price, 0, 100000), unit: str(d.unit, 20), wantFeatured: !!d.wantFeatured };
}

// ما يظهر للعامة من ملف المستخدم
function publicProfile(p) {
  return {
    uid: p.uid, name: p.hidden ? null : p.name, hidden: !!p.hidden, role: p.role, team: p.team, sports: p.sports, level: p.level,
    points: p.points, steps: p.steps, week: p.week, open: p.open, bio: p.bio, member: p.member, updated: p.updated,
    coach: p.role === "coach" ? p.coach : undefined
  };
}
function cleanProfile(uid, k, p, old) {
  const role = p.role === "coach" ? "coach" : "player";
  return {
    uid, k, role,
    name: str(p.name, 40) || "مستخدم",
    hidden: !!p.hidden,
    team: TEAMS.includes(p.team) ? p.team : "aja",
    sports: (Array.isArray(p.sports) ? p.sports : []).filter((s) => SPORTS.includes(s)).slice(0, 8),
    level: num(p.level, 1, 99),
    points: num(p.points, 0, 1e6),
    steps: num(p.steps, 0, 2e6),
    week: str(p.week, 10),
    open: !!p.open,
    bio: str(p.bio, 280),
    member: ["basic", "silver", "gold"].includes(p.member) ? p.member : "basic",
    coach: role === "coach" ? { exp: num(p.coach?.exp, 0, 60), price: num(p.coach?.price, 0, 10000), cert: str(p.coach?.cert, 80), phone: str(p.coach?.phone, 15).replace(/\D/g, "") } : undefined,
    created: old?.created || Date.now(), updated: Date.now()
  };
}

export default async (req) => {
  const s = store();
  const adminHeader = req.headers.get("x-admin-key");

  if (req.method === "GET") {
    const [chat, profiles, subs] = await Promise.all([load(s, "chat", []), load(s, "profiles", {}), load(s, "subs", [])]);
    const admin = isAdmin(adminHeader);
    // المستخدم يشوف طلباته المعلقة إذا أثبت هويته
    const hu = req.headers.get("x-uid"), hk = req.headers.get("x-key");
    const meUid = hu && hk && profiles[hu] && profiles[hu].k === hash(hk) ? hu : null;
    return json({
      ok: true, admin,
      chat: chat.slice(-150).map((m) => { const p = profiles[m.uid]; return { ...m, name: p?.hidden ? null : (p?.name || m.name), level: p?.level, role: p?.role }; }),
      profiles: Object.values(profiles).map(publicProfile),
      subs: subs.filter((x) => admin || x.status === "approved" || x.uid === meUid).map((x) => (admin ? x : { ...x, uid: undefined, mine: x.uid === meUid || undefined }))
    });
  }
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  let b;
  try { b = await req.json(); } catch { return json({ error: "bad_json" }, 400); }
  const uid = str(b.uid, 40), key = str(b.key, 80);

  // ---------- عمليات الإدارة ----------
  if (b.a === "admin") {
    if (!process.env.ADMIN_KEY) return json({ error: "admin_not_configured" }, 503);
    if (!isAdmin(b.adminKey)) return json({ error: "forbidden" }, 403);
    if (b.op === "delmsg") {
      const chat = await load(s, "chat", []);
      await s.setJSON("chat", chat.filter((m) => m.id !== b.id));
      return json({ ok: true });
    }
    if (b.op === "add") { // إضافة مباشرة من الإدارة (معتمدة فورًا)
      const subs = await load(s, "subs", []);
      subs.push({ id: id(), ts: Date.now(), uid: "admin", by: "الإدارة", type: b.type === "ad" ? "ad" : "event", status: "approved", featured: !!b.featured, data: cleanSub(b.type === "ad" ? "ad" : "event", b.data || {}) });
      await s.setJSON("subs", subs.slice(-MAX_SUBS));
      return json({ ok: true });
    }
    const subs = await load(s, "subs", []), x = subs.find((v) => v.id === b.id);
    if (!x) return json({ error: "not_found" }, 404);
    if (b.op === "approve") x.status = "approved";
    else if (b.op === "reject") x.status = "rejected";
    else if (b.op === "feature") x.featured = !x.featured;
    else if (b.op === "delete") subs.splice(subs.indexOf(x), 1);
    else return json({ error: "bad_op" }, 400);
    await s.setJSON("subs", subs);
    return json({ ok: true });
  }

  if (!uid || key.length < 16) return json({ error: "no_identity" }, 400);
  const profiles = await load(s, "profiles", {});
  const me = profiles[uid];
  if (me && me.k !== hash(key)) return json({ error: "forbidden" }, 403);

  // ---------- تحديث الملف الشخصي ----------
  if (b.a === "profile") {
    if (!me && Object.keys(profiles).length >= MAX_PROFILES) return json({ error: "full" }, 507);
    profiles[uid] = cleanProfile(uid, hash(key), b.p || {}, me);
    await s.setJSON("profiles", profiles);
    return json({ ok: true, profile: publicProfile(profiles[uid]) });
  }
  if (!me) return json({ error: "no_profile" }, 400);

  // ---------- رسالة في الشات العام ----------
  if (b.a === "msg") {
    const text = str(b.text, 500), room = ROOMS.includes(b.room) ? b.room : "general";
    if (!text) return json({ error: "empty" }, 400);
    const chat = await load(s, "chat", []);
    const last = [...chat].reverse().find((m) => m.uid === uid);
    if (last && Date.now() - last.ts < 3000) return json({ error: "slow_down" }, 429);
    chat.push({ id: id(), ts: Date.now(), uid, name: me.name, room, text });
    await s.setJSON("chat", chat.slice(-MAX_CHAT));
    return json({ ok: true });
  }

  // ---------- اقتراح إعلان خدمة أو فعالية (ينتظر اعتماد الإدارة) ----------
  if (b.a === "submit") {
    const type = b.type === "event" ? "event" : "ad", data = cleanSub(type, b.data || {});
    if (!data.t) return json({ error: "missing_title" }, 400);
    const subs = await load(s, "subs", []);
    if (subs.filter((x) => x.uid === uid && x.status === "pending").length >= 5) return json({ error: "too_many_pending" }, 429);
    subs.push({ id: id(), ts: Date.now(), uid, by: me.name, type, status: "pending", featured: false, data });
    await s.setJSON("subs", subs.slice(-MAX_SUBS));
    return json({ ok: true });
  }

  return json({ error: "bad_action" }, 400);
};
