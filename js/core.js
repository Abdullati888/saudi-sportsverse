/* =====================================================================
   SAUDI SPORTSVERSE — حائل | المنطق الأساسي
   الحالة، الحفظ، الاتصال بالمجتمع، المشي، العضوية، الحجوزات
   ===================================================================== */

// ---------- أيقونات ----------
const ico = p => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  home: ico('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
  pin: ico('<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>'),
  trophy: ico('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'),
  cal: ico('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  grid: ico('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
  bag: ico('<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'),
  user: ico('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  users: ico('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>'),
  ai: ico('<path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>'),
  chat: ico('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),
  cog: ico('<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>'),
  chart: ico('<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>'),
  arrow: ico('<path d="M19 12H5M11 18l-6-6 6-6"/>'),
  clock: ico('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  bolt: ico('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
  check: ico('<path d="M20 6 9 17l-5-5"/>'),
  x: ico('<path d="M18 6 6 18M6 6l12 12"/>'),
  share: ico('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'),
  out: ico('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'),
  walk: ico('<circle cx="13" cy="4" r="2"/><path d="m9 21 2.5-6.5L14 17v4M7.5 12l2-4.5 4 1.5 2 3 2.5 1"/><path d="m11.5 14.5-1-4"/>'),
  crown: ico('<path d="m3 8 4 4 5-7 5 7 4-4-2 11H5z"/>'),
  mega: ico('<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1zM17 8a5 5 0 0 1 0 8M20 5a9 9 0 0 1 0 14"/>'),
  search: ico('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  send: ico('<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>'),
  play: ico('<path d="M7 4v16l13-8z"/>'),
  stop: ico('<rect x="6" y="6" width="12" height="12" rx="2"/>'),
  whistle: ico('<path d="M3 12a6 6 0 1 0 12 0V9H9a6 6 0 0 0-6 3zM15 9h6v3l-6 1M9 6V3"/>'),
  star: ico('<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/>'),
  eye: ico('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  eyeoff: ico('<path d="M3 3l18 18M10.6 5.1A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/>'),
  plus: ico('<path d="M12 5v14M5 12h14"/>'),
  card: ico('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>'),
  target: ico('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>')
};
const WA_ICON = '<svg class="i" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.2.6 4.4 1.7 6.3L3.2 29l7.3-1.9c1.8 1 3.9 1.5 5.9 1.5 7 0 12.7-5.7 12.7-12.6C29.1 8.6 23 3 16 3zm0 23.1c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4.3 1.1 1.2-4.2-.3-.4a10.4 10.4 0 0 1-1.6-5.5C5.3 9.9 10.1 5.2 16 5.2s10.7 4.7 10.7 10.4S21.9 26.1 16 26.1zm5.9-7.8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.7 1.2 3.2 1.4 3.4 2.4 3.6 5.8 5c2.1.9 3 1 4 .8.7-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5-.3-.2-.6-.4z"/></svg>';

// ---------- الحالة (تُحفظ في متصفح المستخدم) ----------
let U = null;                     // المستخدم: {name, role, team, int, hidden, open, bio, member, memberReq, coach}
let P = 'home', PID = 'aja', CID = '';
let SUB = [], MSG = [], BK = [], WALK = [], MYSUBS = [], EXTRA_PARKS = [];
let S = { com: CONFIG.commission, mode: CONFIG.feeMode };
let ID = null;                    // هوية المستخدم في المجتمع {uid, key}
let ADMK = '';                    // مفتاح الإدارة
let LOC = { chat: [], subs: [] }; // نسخة محلية للمجتمع عند عدم توفر الخادم
let OB = { name: '', role: 'player', team: 'aja', int: [] };
// فلاتر وحالة الواجهة
let CF = 'all', EVF = 'up', EVS = -1, SVS = -1, COS = -1, TS = -1, TOPEN = false, OPN = '', BUSY = false, LIVE = null;
let CMT = 'chat', ROOM = 'general', PQ = '', PS = -1, POPEN = false, PTYPE = 'ad', EDIT = false;
const CH_BASE = CH.length, SV_BASE = SV.length;

// ---------- أدوات ----------
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const fmt = n => Math.round(n).toLocaleString('en-US');
const money = v => (Math.round(v * 100) / 100).toLocaleString('en-US') + ' ' + CONFIG.currency;
const place = id => PLACES.find(x => x.id === id) || PLACES[0];
const team = id => TEAMS.find(x => x.id === id) || TEAMS[0];
const plan = id => PLANS.find(x => x.id === id) || PLANS[0];
const parks = () => [...PARKS.slice(0, -1), ...EXTRA_PARKS, PARKS[PARKS.length - 1]];
const park = id => parks().find(x => x.id === id) || PARKS[PARKS.length - 1];
const sub = (k, id) => SUB.find(s => s.k === k && String(s.id) === String(id));
const lvl = p => Math.min(99, Math.floor(p / 100) + 1);
const lvlName = l => LN[Math.min(l - 1, LN.length - 1)];
const daily = () => CH[new Date().getDate() % CH.length];
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const wa = (t, num) => 'https://wa.me/' + (num || CONFIG.whatsapp) + '?text=' + encodeURIComponent(t);
function openWa(t, num) {
  const url = wa(t, num); let w = null;
  try { w = window.open(url, '_blank', 'noopener'); } catch (e) {}
  if (w) return;
  // عند منع النوافذ المنبثقة: نافذة داخلية فيها رابط واتساب
  document.querySelectorAll('.wadlg').forEach(x => x.remove());
  const d = document.createElement('div'); d.className = 'wadlg';
  d.innerHTML = `<div class="card"><h3>${WA_ICON} أكمل عبر واتساب</h3><p class="mut">رسالتك جاهزة، اضغط الزر لفتح واتساب وإرسالها.</p><a class="btn wa lg" href="${url}" target="_blank" rel="noopener">فتح واتساب</a><button class="btn ghost" onclick="this.closest('.wadlg').remove()">إغلاق</button></div>`;
  d.onclick = e => { if (e.target === d) d.remove(); }; d.querySelector('a').addEventListener('click', () => setTimeout(() => d.remove(), 300));
  document.body.appendChild(d);
}
const dn = p => (!p || p.hidden || !p.name) ? 'مشارك مخفي' : p.name;
const ago = ts => { const m = Math.round((Date.now() - ts) / 6e4); return m < 1 ? 'الآن' : m < 60 ? 'قبل ' + m + ' د' : m < 1440 ? 'قبل ' + Math.round(m / 60) + ' س' : 'قبل ' + Math.round(m / 1440) + ' ي'; };
const rand = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => b.toString(16).padStart(2, '0')).join('');
function weekKey(d = new Date()) { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return t.getUTCFullYear() + '-W' + String(Math.ceil(((t - y) / 864e5 + 1) / 7)).padStart(2, '0'); }

// ---------- النقاط ----------
const mult = () => plan(U?.member).mult;
const subPts = () => SUB.filter(s => s.st === 'معتمدة').reduce((a, s) => a + s.p, 0);
const walkPts = () => WALK.reduce((a, w) => a + w.p, 0);
const mine = () => subPts() + walkPts();
const myLvl = () => lvl(mine());
const stepsOn = d => WALK.filter(w => w.date === d).reduce((a, w) => a + w.steps, 0);
const todaySteps = () => stepsOn(today());
const weekSteps = () => { const k = weekKey(); return WALK.filter(w => weekKey(new Date(w.date + 'T12:00')) === k).reduce((a, w) => a + w.steps, 0); };
const earnedTeam = tid => (U && U.team === tid ? mine() : 0);
const memberId = () => 'HSV-' + (ID?.uid || '000000').slice(-6).toUpperCase();

// ---------- الحفظ المحلي ----------
const KEY = 'ssv-hail-v3';
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify({ U, SUB, MSG: MSG.slice(-20), BK, WALK, S, ID, ADMK, LOC, MYSUBS, EXTRA_PARKS,
      X: CH.slice(CH_BASE), V2: SV.slice(SV_BASE), E: EV.map(e => [e.id, e.reg, e.open, e.date]) }));
  } catch (e) {}
}
function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (d) {
      U = d.U; SUB = d.SUB || []; MSG = d.MSG || []; BK = d.BK || []; WALK = d.WALK || []; if (d.S) S = d.S;
      ID = d.ID; ADMK = d.ADMK || ''; LOC = d.LOC || LOC; MYSUBS = d.MYSUBS || []; EXTRA_PARKS = d.EXTRA_PARKS || [];
      CH.push(...(d.X || [])); SV.push(...(d.V2 || []));
      (d.E || []).forEach(([id, r, o, dt]) => { const e = EV.find(x => x.id === id); if (e) { e.reg = r; e.open = o; e.date = dt; } });
    }
  } catch (e) {}
  if (!ID) ID = { uid: 'u' + rand(8), key: rand(24) };
}

// =====================================================================
//  المجتمع: الشات العام، اللاعبون، المدربون، الإعلانات والفعاليات
//  يتصل بدالة Netlify (community). إذا ما توفرت يشتغل محليًا كنسخة تجريبية.
// =====================================================================
const COMM = { on: false, admin: false, chat: [], profiles: [], subs: [], at: 0 };
async function sync() {
  try {
    const h = { 'x-uid': ID.uid, 'x-key': ID.key }; if (ADMK) h['x-admin-key'] = ADMK;
    const r = await fetch(CONFIG.communityEndpoint, { headers: h, cache: 'no-store' });
    if (!r.ok) throw new Error(r.status);
    const d = await r.json(); if (!d.ok) throw new Error('bad');
    Object.assign(COMM, { on: true, admin: !!d.admin, chat: d.chat || [], profiles: d.profiles || [], subs: d.subs || [], at: Date.now() });
  } catch (e) { COMM.on = false; COMM.admin = false; }
}
async function cpost(body) {
  if (!COMM.on) return localPost(body);
  try {
    const r = await fetch(CONFIG.communityEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid: ID.uid, key: ID.key, ...body }) });
    const d = await r.json().catch(() => ({}));
    return r.ok ? { ok: true, ...d } : { ok: false, error: d.error || r.status };
  } catch (e) { return { ok: false, error: 'network' }; }
}
// محاكاة محلية لنفس عمليات الخادم
function localPost(b) {
  const nid = () => Date.now().toString(36) + rand(3);
  if (b.a === 'profile') return { ok: true };
  if (b.a === 'msg') { LOC.chat.push({ id: nid(), ts: Date.now(), uid: ID.uid, room: b.room, text: b.text }); LOC.chat = LOC.chat.slice(-200); save(); return { ok: true }; }
  if (b.a === 'submit') { LOC.subs.push({ id: nid(), ts: Date.now(), uid: ID.uid, by: U.name, type: b.type, status: 'pending', featured: false, data: b.data }); save(); return { ok: true }; }
  if (b.a === 'admin') {
    if (b.op === 'add') { LOC.subs.push({ id: nid(), ts: Date.now(), uid: 'admin', by: 'الإدارة', type: b.type, status: 'approved', featured: !!b.featured, data: b.data }); }
    else if (b.op === 'delmsg') LOC.chat = LOC.chat.filter(m => m.id !== b.id);
    else { const x = LOC.subs.find(v => v.id === b.id); if (x) { if (b.op === 'approve') x.status = 'approved'; if (b.op === 'reject') x.status = 'rejected'; if (b.op === 'feature') x.featured = !x.featured; if (b.op === 'delete') LOC.subs.splice(LOC.subs.indexOf(x), 1); } }
    save(); return { ok: true };
  }
  return { ok: false };
}
function myProfile() {
  return { uid: ID.uid, name: U.name, hidden: !!U.hidden, role: U.role, team: U.team, sports: U.int, level: myLvl(), points: mine(), steps: weekSteps(), week: weekKey(),
    open: !!U.open, bio: U.bio || '', member: U.member || 'basic', coach: U.role === 'coach' ? U.coach : undefined, rating: U.role === 'coach' ? 5 : undefined, me: true };
}
let pushT = 0;
function pushProfile() { clearTimeout(pushT); pushT = setTimeout(() => { if (U && COMM.on) cpost({ a: 'profile', p: myProfile() }); }, 800); }

// كل الأشخاص: تجريبي + من الخادم + أنا
function people() {
  const demo = CONFIG.showDemo ? [...DEMO_COACHES, ...DEMO_PLAYERS] : [];
  const wk = weekKey();
  const remote = COMM.profiles.filter(p => p.uid !== ID.uid).map(p => ({ ...p, steps: p.week === wk ? p.steps : 0 }));
  return [...demo, ...remote, ...(U ? [myProfile()] : [])];
}
const person = uid => people().find(p => p.uid === uid);
const coaches = () => people().filter(p => p.role === 'coach');
const players = () => people().filter(p => p.role !== 'coach');
function chatMsgs() {
  const now = Date.now();
  const demo = CONFIG.showDemo ? DEMO_CHAT.map(m => ({ ...m, ts: now - m.ago * 6e4 })) : [];
  const list = COMM.on ? COMM.chat : LOC.chat;
  return [...demo, ...list].sort((a, b) => a.ts - b.ts);
}
function allSubs() { return COMM.on ? COMM.subs : LOC.subs; }
function approvedAds() { return allSubs().filter(x => x.type === 'ad' && x.status === 'approved').sort((a, b) => (b.featured - a.featured) || (b.ts - a.ts)); }
function allEvents() {
  const ext = allSubs().filter(x => x.type === 'event' && x.status === 'approved' && x.data.date).map(x => ({
    id: 'x' + x.id, s: x.data.sport, pl: '', loc: x.data.loc || 'حائل', t: x.data.t, date: x.data.date, time: x.data.time || '—', aud: 'الجميع', cond: x.data.cond || 'لا شروط',
    cap: x.data.cap || 100, reg: 0, open: true, how: 'التسجيل عبر المنظّم', org: x.data.org || x.by, phone: x.data.phone, desc: x.data.desc, ext: true, featured: x.featured }));
  return [...EV, ...ext];
}

// ---------- تسجيل المستخدم ----------
function tg(s) { const i = OB.int.indexOf(s); i < 0 ? OB.int.push(s) : OB.int.splice(i, 1); render(); }
function start() {
  OB.name = OB.name.trim();
  if (!OB.name) { toast('أدخل اسمك للمتابعة'); $('nm').focus(); return; }
  U = { name: OB.name, role: OB.role, team: OB.team, int: OB.int, hidden: false, open: OB.role === 'player', bio: '', member: 'basic', memberReq: null,
        coach: OB.role === 'coach' ? { exp: 1, price: 150, cert: '', phone: '' } : null };
  P = OB.role === 'coach' ? 'me' : 'home'; EDIT = OB.role === 'coach'; render(); pushProfile();
  if (OB.role === 'coach') toast('أكمل بيانات حسابك كمدرب 👇');
}
function saveProfile() {
  const name = $('pf-name').value.trim(); if (!name) { toast('الاسم مطلوب'); return; }
  U.name = name; U.bio = $('pf-bio').value.trim().slice(0, 280); U.team = $('pf-team').value; U.role = $('pf-role').value;
  U.int = SP.filter((s, i) => $('pf-s' + i)?.checked);
  if (U.role === 'coach') U.coach = { exp: +$('pf-exp').value || 0, price: +$('pf-price').value || 0, cert: $('pf-cert').value.trim(), phone: $('pf-phone').value.replace(/\D/g, '') };
  EDIT = false; render(); pushProfile(); toast('تم حفظ ملفك ✓');
}
function setFlag(k, v) { U[k] = v; render(); pushProfile(); toast(k === 'hidden' ? (v ? 'اسمك مخفي الآن في المنافسات والشات 🙈' : 'اسمك ظاهر الآن ✓') : (v ? 'تم: أنت متاح للانضمام للفرق ✅' : 'تم: غير متاح حاليًا')); }
let OUT = 0;
function logout() { if (Date.now() - OUT > 4000) { OUT = Date.now(); toast('اضغط "خروج" مرة ثانية للتأكيد — سيتم حذف بياناتك من هذا المتصفح'); return; } try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); }

// ---------- التحديات والفعاليات ----------
function joinCh(id) { if (sub('c', id)) return; const x = CH.find(c => c.id === id); SUB.push({ k: 'c', id, t: x.t, team: U.team, p: Math.round(x.p * (x.id === daily().id ? 2 : 1) * mult()), st: 'منضم' }); render(); }
function sendRes(id) { const v = $('r' + id).value.trim(), s = sub('c', id); if (!v) { $('r' + id).focus(); return; } s.res = v; s.st = 'قيد المراجعة'; render(); toast('تم الإرسال للمراجعة ✓'); }
function reg(id) {
  const e = allEvents().find(x => String(x.id) === String(id)); if (!e || sub('e', id) || !e.open || e.reg >= e.cap) return;
  e.reg++; SUB.push({ k: 'e', id: e.id, t: e.t, team: U.team, p: Math.round(30 * mult()), st: 'محجوز' });
  if (e.ext) openWa('📅 تسجيل في فعالية: ' + e.t + '\nالتاريخ: ' + e.date + ' ' + e.time + '\nالاسم: ' + U.name, e.phone || undefined);
  render(); toast('تم التسجيل ✓'); pushProfile();
}
function appr(i) { SUB[i].st = 'معتمدة'; render(); boom(SUB[i].p); pushProfile(); }
function addCh() { const t = $('at').value.trim(); if (!t) { toast('أدخل اسم التحدي'); return; } CH.push({ id: Math.max(...CH.map(c => c.id)) + 1, s: SP[+$('as').value], pl: $('ap2').value, t, d: 'تحدٍ جديد أضافته الإدارة.', p: +$('ap').value || 50, rule: 'أدخل نتيجتك' }); render(); toast('تمت إضافة التحدي ✓'); }

// ---------- المشي واحتساب الخطوات ----------
function addWalk(parkId, steps, min, live, date = today()) {
  steps = Math.round(steps); if (!(steps > 0)) return 0;
  const before = Math.min(CONFIG.maxStepPointsPerDay, Math.floor(stepsOn(date) / CONFIG.stepsPerPoint));
  const after = Math.min(CONFIG.maxStepPointsPerDay, Math.floor((stepsOn(date) + steps) / CONFIG.stepsPerPoint));
  const p = Math.round((after - before) * mult());
  WALK.push({ id: Date.now(), date, park: parkId, steps, min: Math.round(min || 0), p, live: !!live });
  pushProfile(); return p;
}
function logSteps() {
  const steps = +$('ws').value, min = +$('wm').value || 0, pk = $('wp').value, d = $('wd').value || today();
  if (!(steps > 0) || steps > 60000) { toast('أدخل عدد خطوات صحيح (حتى 60,000)'); $('ws').focus(); return; }
  if (d > today()) { toast('لا يمكن تسجيل تاريخ مستقبلي'); return; }
  const p = addWalk(pk, steps, min, false, d); render(); p > 0 ? boom(p) : toast('تم تسجيل ' + fmt(steps) + ' خطوة ✓');
}
async function startWalk(pk) {
  if (LIVE) return;
  if (typeof DeviceMotionEvent === 'undefined') { toast('جهازك لا يدعم العداد المباشر، سجّل خطواتك يدويًا'); return; }
  if (typeof DeviceMotionEvent.requestPermission === 'function') {
    try { if (await DeviceMotionEvent.requestPermission() !== 'granted') { toast('اسمح بالوصول لحساسات الحركة لتشغيل العداد'); return; } } catch (e) { toast('تعذر تشغيل الحساسات'); return; }
  }
  LIVE = { park: pk, steps: 0, start: Date.now(), last: 0, up: false, got: false };
  LIVE.h = e => {
    const a = e.accelerationIncludingGravity; if (!a || a.x == null) return; LIVE.got = true;
    const m = Math.hypot(a.x, a.y, a.z), t = Date.now();
    if (!LIVE.up && m > 11.6 && t - LIVE.last > 300) { LIVE.up = true; LIVE.steps++; LIVE.last = t; liveTick(); } else if (m < 10.2) LIVE.up = false;
  };
  addEventListener('devicemotion', LIVE.h); LIVE.tm = setInterval(liveTick, 1000);
  P = 'walk'; render(); scrollTo(0, 0);
  setTimeout(() => { if (LIVE && !LIVE.got) toast('ما وصلت بيانات حركة — العداد المباشر يعمل على الجوال فقط'); }, 3500);
}
function liveTick() {
  if (!LIVE) return; const s = Math.floor((Date.now() - LIVE.start) / 1000);
  if ($('lv')) $('lv').textContent = fmt(LIVE.steps);
  if ($('lt')) $('lt').textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
}
function stopWalk(cancel) {
  if (!LIVE) return; removeEventListener('devicemotion', LIVE.h); clearInterval(LIVE.tm);
  const L = LIVE; LIVE = null; let p = 0;
  if (!cancel && L.steps > 0) p = addWalk(L.park, L.steps, (Date.now() - L.start) / 6e4, true);
  render(); if (!cancel && L.steps > 0) (p > 0 ? boom(p) : toast('تم حفظ ' + fmt(L.steps) + ' خطوة ✓'));
}
function addPark() { const n = $('pk-n').value.trim(); if (!n) { toast('أدخل اسم الحديقة'); return; } EXTRA_PARKS.push({ id: 'p' + Date.now(), n, d: $('pk-d').value.trim() || 'حائل' }); render(); toast('تمت إضافة الحديقة ✓'); }

// ---------- العضوية ----------
function subscribe(id) {
  const pl = plan(id); if (id === 'basic') { U.member = 'basic'; U.memberReq = null; render(); pushProfile(); toast('تم التحويل للعضوية الأساسية'); return; }
  U.memberReq = { plan: id, ts: Date.now() };
  openWa('💳 طلب اشتراك في العضوية ' + pl.n + ' (' + pl.price + ' ' + CONFIG.currency + ' / شهر)\nالاسم: ' + U.name + '\nرقم العضوية: ' + memberId());
  render(); toast('تم إرسال طلب الاشتراك ✓');
}
function activateMember() { if (!U.memberReq) return; U.member = U.memberReq.plan; U.memberReq = null; render(); pushProfile(); boom(0); toast('🎉 تم تفعيل العضوية ' + plan(U.member).n); }

// ---------- الحجوزات والعمولات (الخدمات + جلسات المدربين + الإعلانات) ----------
function price(item, q) {
  const base = item.p * q, disc = Math.round(base * plan(U?.member).disc) / 100, net = base - disc;
  const rate = item.r != null && item.r !== '' ? +item.r : +S.com, com = Math.round(net * rate) / 100;
  return S.mode === 'provider' ? { base, disc, net, rate, com, total: net, pay: net - com } : { base, disc, net, rate, com, total: net + com, pay: net };
}
function bookItem(key) {
  if (key.startsWith('s:')) { const x = SV.find(s => s.id === +key.slice(2)); return x && { key, e: SPI[x.s] || '🏅', t: x.t, pr: x.pr, p: x.p, u: x.u, r: x.r, loc: place(x.pl).n }; }
  if (key.startsWith('c:')) { const c = person(key.slice(2)); return c && { key, e: SPI[c.sports?.[0]] || '🎽', t: 'جلسة تدريب ' + (c.sports?.[0] || ''), pr: c.name, p: c.coach?.price || 0, u: 'جلسة', phone: c.coach?.phone, loc: 'حائل' }; }
  if (key.startsWith('a:')) { const a = allSubs().find(s => s.id === key.slice(2)); return a && { key, e: SPI[a.data.sport] || '📣', t: a.data.t, pr: a.data.org || a.by, p: a.data.price, u: a.data.unit || 'خدمة', phone: a.data.phone, loc: a.data.loc || 'حائل' }; }
}
function book(key) {
  const x = bookItem(key); if (!x) return;
  const q = Math.max(1, Math.min(20, +$('sq').value || 1)), date = $('sd').value || today(), pr = price(x, q);
  if (date < today()) { toast('اختر تاريخًا قادمًا'); return; }
  BK.push({ id: Date.now(), key, e: x.e, t: x.t, prov: x.pr, name: U.name, date, q, rate: pr.rate, disc: pr.disc, total: pr.total, com: pr.com, pay: pr.pay, st: 'بانتظار التأكيد' });
  openWa('🛎️ طلب حجز\nالخدمة: ' + x.t + '\nمقدم الخدمة: ' + x.pr + '\nالموقع: ' + x.loc + '\nالتاريخ: ' + date + '\nالعدد: ' + q + '\nالإجمالي: ' + money(pr.total) + '\nالاسم: ' + U.name + '\nرقم العضوية: ' + memberId(), x.phone || undefined);
  OPN = ''; render(); toast('تم تسجيل طلب الحجز ✓');
}
function bkSt(id, st) { const b = BK.find(x => x.id === id); b.st = st; render(); if (st === 'مكتمل') toast('💰 عمولة +' + money(b.com)); }
function saveCom() { const v = +$('scom').value; if (isNaN(v) || v < 0 || v > 50) { toast('النسبة بين 0 و 50'); return; } S = { com: v, mode: $('smode').value }; render(); toast('تم الحفظ ✓'); }
function addSv() {
  const t = $('vt').value.trim(), p = +$('vpr').value; if (!t || !(p > 0)) { toast('أدخل اسم الخدمة وسعرها'); return; }
  SV.push({ id: Math.max(...SV.map(s => s.id)) + 1, pl: $('vl').value, s: SP[+$('vc').value], t, pr: $('vp').value.trim() || 'مقدم خدمة', p, u: $('vu').value.trim() || 'جلسة', r: $('vr').value === '' ? null : +$('vr').value });
  render(); toast('تمت إضافة الخدمة ✓');
}

// ---------- الإعلانات واقتراح الفعاليات ----------
async function submitPost() {
  const v = id => ($(id)?.value || '').trim(), t = v('f-t');
  if (!t) { toast('أدخل العنوان'); $('f-t').focus(); return; }
  const data = { t, sport: SP[+v('f-s')], desc: v('f-desc'), loc: v('f-loc'), org: v('f-org') || U.name, phone: v('f-phone').replace(/\D/g, '') };
  if (PTYPE === 'ad') Object.assign(data, { price: +v('f-price') || 0, unit: v('f-unit') || 'جلسة', wantFeatured: !!$('f-feat')?.checked });
  else { if (!v('f-date')) { toast('أدخل تاريخ الفعالية'); return; } Object.assign(data, { date: v('f-date'), time: v('f-time'), cap: +v('f-cap') || 50, cond: v('f-cond') }); }
  if (COMM.on) await cpost({ a: 'profile', p: myProfile() });
  const r = await cpost({ a: 'submit', type: PTYPE, data });
  if (!r.ok) { toast(r.error === 'too_many_pending' ? 'عندك طلبات كثيرة بانتظار المراجعة' : 'تعذر الإرسال، حاول مرة أخرى'); return; }
  MYSUBS.push({ ts: Date.now(), type: PTYPE, t, featured: !!data.wantFeatured });
  if (data.wantFeatured) openWa('⭐ طلب إعلان مميز (' + CONFIG.featuredAdFee + ' ' + CONFIG.currency + ' / أسبوع)\nالإعلان: ' + t + '\nالمعلن: ' + data.org);
  await sync(); P = PTYPE === 'ad' ? 'svc' : 'ev'; render(); scrollTo(0, 0); toast('تم الإرسال ✓ سيظهر بعد اعتماد الإدارة');
}
async function adminOp(op, id, extra = {}) {
  const r = await cpost({ a: 'admin', adminKey: ADMK, op, id, ...extra });
  if (!r.ok) { toast(r.error === 'forbidden' ? 'مفتاح الإدارة غير صحيح' : r.error === 'admin_not_configured' ? 'أضف ADMIN_KEY في إعدادات Netlify' : 'تعذر التنفيذ'); return; }
  await sync(); render(); toast('تم ✓');
}
async function adminAddEvent() {
  const v = id => ($(id)?.value || '').trim(), t = v('ae-t'); if (!t || !v('ae-date')) { toast('أدخل اسم الفعالية وتاريخها'); return; }
  await adminOp('add', '', { type: 'event', featured: !!$('ae-feat').checked, data: { t, sport: SP[+v('ae-s')], loc: v('ae-loc') || 'حائل', date: v('ae-date'), time: v('ae-time'), cap: +v('ae-cap') || 100, cond: v('ae-cond') || 'لا شروط', org: v('ae-org') || 'الإدارة', phone: v('ae-phone').replace(/\D/g, '') } });
}
async function saveAdminKey() { ADMK = $('admk').value.trim(); save(); await sync(); render(); toast(COMM.on ? (COMM.admin ? 'تم الاتصال كمسؤول ✓' : 'المفتاح غير صحيح') : 'وضع محلي: الإدارة تعمل على هذا المتصفح'); }

// ---------- الشات العام ----------
async function sendChat() {
  const inp = $('cmsg'), text = (inp?.value || '').trim(); if (!text) return;
  inp.value = ''; inp.disabled = true;
  if (COMM.on) await cpost({ a: 'profile', p: myProfile() });
  const r = await cpost({ a: 'msg', room: ROOM, text });
  if (!r.ok) { toast(r.error === 'slow_down' ? 'انتظر ثواني قبل الرسالة التالية' : 'تعذر الإرسال'); inp.value = text; }
  await sync(); inp.disabled = false; drawChat(); inp.focus();
}
function mention(uid) { const p = person(uid); P = 'com'; CMT = 'chat'; ROOM = p?.role === 'coach' ? 'coaches' : 'teams'; render(); const i = $('cmsg'); if (i) { i.value = '@' + dn(p) + ' '; i.focus(); } }
let POLL = 0;
function poll(on) { clearInterval(POLL); if (on) POLL = setInterval(async () => { if (P !== 'com' || document.hidden) return; await sync(); if (CMT === 'chat') drawChat(); }, 8000); }

// ---------- المساعد الذكي ----------
function aiContext() {
  return {
    today: today(), region: CONFIG.region,
    user: { name: U.name, role: U.role, team: team(U.team).n, interests: U.int, points: mine(), level: myLvl(), membership: plan(U.member).n, steps_today: todaySteps(), steps_week: weekSteps() },
    places: PLACES.map(x => ({ name: x.n, sports: x.s })),
    parks: parks().map(x => x.n),
    challenges: CH.map(x => ({ title: x.t, sport: x.s, points: x.p, joined: !!sub('c', x.id) })),
    events: allEvents().filter(e => e.date >= today()).map(e => ({ title: e.t, sport: e.s, place: e.pl ? place(e.pl).n : e.loc, date: e.date, time: e.time, open: e.open && e.reg < e.cap })),
    services: SV.map(x => ({ title: x.t, sport: x.s, provider: x.pr, price: price(x, 1).total + ' ' + CONFIG.currency + ' / ' + x.u })),
    coaches: coaches().map(c => ({ name: c.name, sports: c.sports, years: c.coach?.exp, price: c.coach?.price })),
    memberships: PLANS.map(p => ({ name: p.n, price: p.price, perks: p.perks }))
  };
}
async function ask(question) {
  const message = (question || $('q')?.value || '').trim();
  if (!message || BUSY) return;
  MSG = [...MSG, { me: 1, t: message }].slice(-20); BUSY = true; render();
  let reply;
  try {
    const r = await fetch(CONFIG.aiEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: MSG.slice(-12).map(m => ({ role: m.me ? 'user' : 'assistant', content: m.t })), context: aiContext() }) });
    const d = await r.json(); if (!r.ok || !d.reply) throw new Error(d.error || r.status); reply = d.reply;
  } catch (e) { reply = localAns(message); }
  BUSY = false; MSG = [...MSG, { t: reply }].slice(-20);
  if (P === 'ai') { render(); $('q')?.focus(); $('chat')?.lastElementChild?.scrollIntoView({ block: 'nearest' }); } else save();
}
function localAns(q) {
  let r;
  if (/فعال/.test(q)) { const e = allEvents().filter(x => x.date >= today() && x.open && x.reg < x.cap); r = e.length ? 'فعاليات متاحة في حائل:\n' + e.map(x => '• ' + (SPI[x.s] || '') + ' ' + x.t + ' — ' + x.date).join('\n') : 'لا توجد فعاليات مفتوحة حاليًا.'; }
  else if (/مشي|خطو|حديق/.test(q)) r = 'اليوم مشيت ' + fmt(todaySteps()) + ' خطوة من هدف ' + fmt(CONFIG.stepGoal) + '.\nحدائق حائل للمشي:\n' + parks().map(p => '• ' + p.n).join('\n');
  else if (/مدرب/.test(q)) r = 'مدربون متاحون:\n' + coaches().map(c => '• ' + c.name + ' — ' + (c.sports || []).join('، ') + ' — ' + money(c.coach?.price || 0) + ' / جلسة').join('\n');
  else if (/عضوي|اشتراك/.test(q)) r = PLANS.map(p => '• ' + p.n + ': ' + (p.price ? p.price + ' ' + CONFIG.currency + ' / شهر' : 'مجانية') + ' — ' + p.perks.slice(1, 3).join('، ')).join('\n');
  else if (/تحد/.test(q)) { const h = CH.filter(x => !sub('c', x.id)); r = h.length ? 'تحديات مناسبة لك:\n' + h.slice(0, 6).map(x => '• ' + x.t + ' (' + x.p + ' نقطة)').join('\n') : 'شاركت في كل التحديات! 👏'; }
  else if (/خدم|حجز|ملعب/.test(q)) r = 'خدمات متاحة في حائل:\n' + SV.map(x => '• ' + x.t + ' — ' + money(price(x, 1).total) + ' / ' + x.u).join('\n');
  else if (/خطة|تمارين|تمرين/.test(q)) r = 'خطة أسبوعية بسيطة:\n• السبت: مشي سريع 40 دقيقة\n• الأحد: تمارين قوة\n• الاثنين: سباحة أو راحة نشطة\n• الثلاثاء: هايكنج أو دراجات\n• الأربعاء: تمارين قوة\n• الخميس: مشي 10 آلاف خطوة\n• الجمعة: راحة';
  else r = 'أقدر أساعدك في: الفعاليات، المشي والخطوات، المدربين، الخدمات، العضوية، أو اقتراح رياضة جديدة في حائل.';
  return r + '\n\n(وضع غير متصل: فعّل الذكاء الاصطناعي من Netlify للحصول على إجابات أذكى)';
}

// ---------- واتساب ----------
function sendContact() {
  const n = $('cn').value.trim(), m = $('cm').value.trim(); if (!m) { $('cm').focus(); toast('اكتب رسالتك'); return; }
  openWa('📩 ' + $('ct').value + '\nالاسم: ' + (n || '-') + '\nرقم العضوية: ' + memberId() + '\n\n' + m); toast('تم فتح واتساب ✓');
}
function scout(uid) { const p = person(uid); openWa('🎯 طلب استقطاب لاعب\nاللاعب: ' + dn(p) + ' (' + uid + ')\nالمستوى: ' + p.level + ' • النقاط: ' + p.points + '\nالرياضات: ' + (p.sports || []).join('، ') + '\nالطالب: ' + U.name); toast('تم إرسال طلب الاستقطاب ✓'); }

// ---------- إشعارات ----------
function toast(t) { document.querySelectorAll('.toast').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2400); }
function boom(p) { if (p) toast('🎉 +' + p + ' نقطة'); for (let i = 0; i < 24; i++) { const e = document.createElement('i'); e.className = 'cf'; e.textContent = ['🎉', '⭐', '🏅', '✨'][i % 4]; e.style.cssText = 'left:' + Math.random() * 100 + 'vw;animation-delay:' + Math.random() * .6 + 's'; document.body.appendChild(e); setTimeout(() => e.remove(), 2800); } }
function share() { const t = 'أنا ' + U.name + ' في SAUDI SPORTSVERSE حائل 🏅 ' + mine() + ' نقطة — المستوى ' + myLvl() + ' • ' + fmt(weekSteps()) + ' خطوة هالأسبوع'; navigator.share ? navigator.share({ text: t }).catch(() => {}) : navigator.clipboard.writeText(t).then(() => toast('تم النسخ ✓')).catch(() => {}); }
