/* =====================================================================
   SAUDI SPORTSVERSE — حائل | الواجهات والصفحات
   ===================================================================== */

const NAV = [['home', 'الرئيسية'], ['ev', 'الفعاليات'], ['walk', 'المشي'], ['svc', 'الخدمات'], ['coaches', 'المدربون'], ['com', 'المجتمع'], ['talent', 'المواهب'], ['member', 'العضوية'], ['more', 'المزيد']];
const BOTTOM = [['home', 'الرئيسية', I.home], ['ev', 'الفعاليات', I.cal], ['walk', 'المشي', I.walk], ['com', 'المجتمع', I.chat], ['more', 'المزيد', I.grid]];
const PARENT = { place: 'map', coach: 'coaches', post: 'svc', map: 'more', ch: 'more', league: 'more', ai: 'more', contact: 'more', admin: 'more', me: 'more' };

// ---------- عناصر مشتركة ----------
const secH = (t, pg, lbl = 'عرض الكل') => `<div class="sh"><h2>${t}</h2>${pg ? `<button class="lnk" onclick="go('${pg}')">${lbl} ${I.arrow}</button>` : ''}</div>`;
const empty = t => `<div class="empty">${t}</div>`;
const chipsBar = (cur, L, v) => '<div class="chips">' + L.map(([k, n]) => `<button class="chip ${cur === k ? 'on' : ''}" onclick="${v}=${typeof k === 'number' ? k : `'${k}'`};render()">${n}</button>`).join('') + '</div>';
const sportChips = (cur, v) => chipsBar(cur, [[-1, 'الكل'], ...SP.map((s, i) => [i, SPI[s] + ' ' + s])], v);
const sportOpts = sel => SP.map((s, i) => `<option value="${i}" ${sel === s ? 'selected' : ''}>${SPI[s]} ${s}</option>`).join('');
const lvlBadge = l => `<span class="lv" title="المستوى">${I.bolt}<b class="en">${l}</b> ${lvlName(l)}</span>`;
const memBadge = m => m && m !== 'basic' ? `<span class="mb ${m}">${I.crown} ${plan(m).n}</span>` : '';
const avatar = (p, cls = '') => `<span class="ava ${cls} ${p?.member || ''}">${p?.hidden || !p?.name ? '?' : esc(p.name.replace('كابتن ', '')[0])}</span>`;
const stars = r => r ? `<span class="stars">${I.star}<b class="en">${(+r).toFixed(1)}</b></span>` : '';
const yesNo = v => v ? `<span class="yn yes">${I.check} يرغب بالانضمام لفريق</span>` : `<span class="yn no">${I.x} غير متاح حاليًا</span>`;

function go(p, id) { if (p === 'place' && id) PID = id; if (p === 'coach' && id) CID = id; P = p; OPN = ''; render(); scrollTo(0, 0); }
function hideSpl() { $('spl').classList.add('out'); }

function render() {
  save();
  const nk = PARENT[P] && !NAV.some(n => n[0] === P) ? PARENT[P] : P;
  $('tabs').innerHTML = U ? NAV.map(([k, n]) => `<button class="${k === nk || (k === 'more' && !NAV.some(x => x[0] === nk)) ? 'on' : ''}" onclick="go('${k}')">${n}</button>`).join('') : '';
  const bk = BOTTOM.some(b => b[0] === nk) ? nk : 'more';
  $('bn').innerHTML = U ? BOTTOM.map(([k, n, ic]) => `<button class="${k === bk ? 'on' : ''}" onclick="go('${k}')">${ic}<span>${n}</span></button>`).join('') : '';
  $('hu').innerHTML = U ? `<span class="pts">${I.bolt}${fmt(mine())}</span><button class="avb ${U.member}" onclick="go('me')" aria-label="ملفي">${esc(U.name[0])}</button>` : '';
  document.body.classList.toggle('guest', !U);
  $('app').innerHTML = U ? (V[P] || V.home)() + footer() : V.onb();
  poll(U && P === 'com');
  if (U && P === 'com' && CMT === 'chat') drawChat();
}

const V = {
// ===================== التسجيل =====================
onb() {
  return `<div class="onb"><img src="assets/logo.svg" width="92" height="92" alt="">
  <h1 class="en">SAUDI SPORTSVERSE</h1><p class="lead">منصة حائل الرياضية — فعاليات، مشي، مدربون، ومجتمع رياضي واحد</p>
  <div class="card form">
    <h3>أنشئ حسابك</h3>
    <label>نوع الحساب</label>
    <div class="seg">${[['player', I.user, 'لاعب / عضو', 'شارك ونافس'], ['coach', I.whistle, 'مدرب', 'اعرض خدماتك واستقبل حجوزات']].map(([k, ic, n, d]) => `<button class="${OB.role === k ? 'on' : ''}" onclick="OB.role='${k}';render()">${ic}<b>${n}</b><small>${d}</small></button>`).join('')}</div>
    <label>الاسم<input id="nm" placeholder="${OB.role === 'coach' ? 'مثال: كابتن خالد' : 'اكتب اسمك'}" value="${esc(OB.name)}" oninput="OB.name=this.value" autocomplete="given-name"></label>
    <label>فريقك في دوري حائل</label>
    <div class="teams">${TEAMS.map(t => `<button class="tm ${OB.team === t.id ? 'on' : ''}" style="--c:${t.c}" onclick="OB.team='${t.id}';render()"><b>${t.e}</b>${t.n}</button>`).join('')}</div>
    <label>${OB.role === 'coach' ? 'تخصصاتك' : 'رياضاتك المفضلة'}</label>
    <div class="chips">${SP.map(s => `<button class="chip ${OB.int.includes(s) ? 'on' : ''}" onclick="tg('${s}')">${SPI[s]} ${s}</button>`).join('')}</div>
    <button class="btn lg" onclick="start()">إنشاء الحساب</button>
    <p class="fine">بياناتك محفوظة في متصفحك. تقدر تخفي اسمك من المنافسات في أي وقت.</p>
  </div></div>`;
},

// ===================== الرئيسية =====================
home() {
  const t = team(U.team), p = mine(), ts = todaySteps(), pct = Math.min(100, ts / CONFIG.stepGoal * 100);
  const up = allEvents().filter(e => e.date >= today()).sort((a, b) => a.date < b.date ? -1 : 1);
  const feat = approvedAds().filter(a => a.featured).slice(0, 3);
  const top = players().sort((a, b) => b.points - a.points).slice(0, 5);
  return `<section class="hero">
    <div class="hero-in"><span class="kicker">${I.pin} حائل • موسم الشتاء</span>
    <h1>اكتشف .. شارك .. حقق</h1>
    <p>أهلًا ${esc(U.name)} 👋 فعاليات حائل، منافسة المشي، المدربون، ومجتمعك الرياضي — كله في مكان واحد.</p>
    <div class="cta"><button class="btn" onclick="go('ev')">${I.cal} الفعاليات</button><button class="btn ghost" onclick="go('walk')">${I.walk} ابدأ المشي</button></div></div>
    <svg class="mt" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120V82l55-38 35 22 55-48 58 54 35-20 60 37 42-25 60 20v36z" fill="rgba(95,209,122,.16)"/><path d="M0 120V96l70-26 52 18 68-33 62 37 58-20 90 24v24z" fill="rgba(4,26,18,.9)"/></svg>
  </section>
  <div class="stats">
    <div><b class="en">${fmt(p)}</b><span>نقطة</span></div>
    <div><b class="en">${myLvl()}</b><span>${lvlName(myLvl())}</span></div>
    <div><b class="en">${fmt(ts)}</b><span>خطوة اليوم</span></div>
    <div><b>${plan(U.member).n}</b><span>العضوية</span></div>
  </div>
  <div class="tiles">${[['ev', I.cal, 'الفعاليات', 'كل فعاليات حائل'], ['walk', I.walk, 'المشي', 'نافس بالخطوات'], ['coaches', I.whistle, 'المدربون', 'احجز جلستك'], ['svc', I.bag, 'الخدمات', 'وإعلانات المزودين'], ['com', I.chat, 'المجتمع', 'شات، فرق، لاعبين'], ['talent', I.target, 'المواهب', 'أفضل اللاعبين'], ['member', I.crown, 'العضوية', 'مزايا وخصومات'], ['ai', I.ai, 'المساعد الذكي', 'اسأل أي شيء']].map(x => `<button class="tile" onclick="go('${x[0]}')">${x[1]}<b>${x[2]}</b><small>${x[3]}</small></button>`).join('')}</div>
  <div class="cards two">
    <button class="card walkcard" onclick="go('walk')"><div class="ring" style="--p:${pct}"><b class="en">${Math.round(pct)}%</b></div><div><small class="mut">خطواتك اليوم</small><b class="en bignum">${fmt(ts)}</b><small class="mut">الهدف ${fmt(CONFIG.stepGoal)} • هذا الأسبوع ${fmt(weekSteps())}</small></div>${I.arrow}</button>
    ${up[0] ? nextEv(up[0]) : ''}
  </div>
  ${feat.length ? secH(`${I.mega} إعلانات مميزة`, 'svc') + `<div class="cards">${feat.map(adCard).join('')}</div>` : ''}
  ${secH('فعاليات حائل', 'ev')}<div class="scr">${SP.map((s, i) => `<button class="spc" onclick="EVS=${i};go('ev')"><span>${SPI[s]}</span>${s}<small>${allEvents().filter(e => e.s === s && e.date >= today()).length} فعالية</small></button>`).join('')}</div>
  <div class="cards">${up.slice(0, 3).map(evCard).join('') || empty('لا توجد فعاليات قادمة.')}</div>
  ${secH('⚡ تحدي اليوم <span class="tag gold">نقاط ×2</span>', 'ch', 'كل التحديات')}<div class="cards daily">${chCard(daily())}</div>
  ${secH('مدربون مميزون', 'coaches')}<div class="cards">${coaches().sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 3).map(coachCard).join('')}</div>
  ${secH('🏆 أفضل اللاعبين', 'talent')}<div class="card">${top.map((x, i) => playerRow(x, i)).join('')}</div>
  ${secH('وجهات حائل', 'map')}<div class="scr">${PLACES.map(placeCard).join('')}</div>`;
},

// ===================== الخريطة والمواقع =====================
map() {
  return `${secH('استكشف حائل')}<p class="sub">اضغط على أي موقع لعرض رياضاته وتحدياته وفعالياته وخدماته.</p>
  <div class="mapwrap"><svg class="map" viewBox="0 0 100 80" role="img" aria-label="خريطة مواقع حائل الرياضية">
    <defs><pattern id="dn" width="6" height="3" patternUnits="userSpaceOnUse"><path d="M0 2Q1.5 0 3 2T6 2" fill="none" stroke="#e2b84d" stroke-opacity=".4" stroke-width=".3"/></pattern>
    <radialGradient id="rg" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#145a3e"/><stop offset="1" stop-color="#0a2c20"/></radialGradient></defs>
    <path d="M12 20Q20 6 45 5Q75 4 88 18Q96 35 92 55Q88 72 66 76Q40 79 22 70Q6 58 8 38Z" fill="url(#rg)" stroke="#5fd17a" stroke-opacity=".5" stroke-width=".4"/>
    <path d="M22 8Q50 2 80 10Q84 18 70 24Q50 28 28 24Q18 18 22 8Z" fill="url(#dn)"/>
    <g fill="#1d5c43" stroke="#5fd17a" stroke-opacity=".45" stroke-width=".3"><path d="M11 57 17 42l4 7 4-10 6 18z"/><path d="M71 70l5-13 4 6 4-9 5 16z"/></g>
    <circle cx="51" cy="47" r="12.5" fill="#5fd17a" fill-opacity=".05" stroke="#5fd17a" stroke-opacity=".35" stroke-dasharray="1 1" stroke-width=".3"/>
    <text x="51" y="64.5" font-size="2.6" text-anchor="middle" fill="#9bbfae">مدينة حائل</text>
    ${PLACES.map(x => { const ly = x.id === 'stad' ? x.y + 6 : x.y - 3.6; return `<g class="pin" tabindex="0" onclick="go('place','${x.id}')" onkeydown="if(event.key==='Enter')go('place','${x.id}')"><circle class="pls" cx="${x.x}" cy="${x.y}" r="4" fill="#5fd17a" opacity=".25"/><circle cx="${x.x}" cy="${x.y}" r="1.9" fill="#e2b84d" stroke="#061f17" stroke-width=".5"/><text x="${x.x}" y="${ly}" font-size="3" text-anchor="middle" fill="#eef5f0" font-weight="700" stroke="#061f17" stroke-width=".7" paint-order="stroke">${x.n}</text></g>`; }).join('')}
  </svg></div>
  ${secH('المواقع الرياضية')}<div class="cards">${PLACES.map(x => `<button class="card plc" onclick="go('place','${x.id}')"><span class="em">${x.e}</span><div><h3>${x.n}</h3><p class="mut">${x.t}</p></div>${I.arrow}</button>`).join('')}</div>`;
},
place() {
  const x = place(PID), ch = CH.filter(c => c.pl === x.id), ev = EV.filter(e => e.pl === x.id), sv = SV.filter(s => s.pl === x.id);
  return `<button class="lnk back" onclick="go('map')">${I.arrow} كل المواقع</button>
  <section class="hero sm"><div class="hero-in"><span class="kicker">${I.pin} حائل</span><h1>${x.e} ${x.n}</h1><p>${x.d}</p><div class="chips">${x.s.map(s => `<span class="chip on static">${SPI[s]} ${s}</span>`).join('')}</div></div></section>
  ${secH('الفعاليات')}<div class="cards">${ev.map(evCard).join('') || empty('لا توجد فعاليات في هذا الموقع حاليًا.')}</div>
  ${secH('التحديات')}<div class="cards">${ch.map(chCard).join('') || empty('لا توجد تحديات في هذا الموقع حاليًا.')}</div>
  ${secH('الخدمات')}<div class="cards">${sv.map(svCard).join('') || empty('لا توجد خدمات في هذا الموقع حاليًا.')}</div>`;
},

// ===================== الفعاليات =====================
ev() {
  const L = allEvents().filter(e => (e.date >= today()) === (EVF === 'up') && (EVS < 0 || e.s === SP[EVS])).sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (a.date < b.date ? -1 : 1) * (EVF === 'up' ? 1 : -1));
  return `<div class="sh"><h2>فعاليات حائل</h2><button class="btn sm ghost" onclick="PTYPE='event';go('post')">${I.plus} اقترح فعالية</button></div>
  <p class="sub">الرماية، الفروسية، تسلق الجبال، الهايكنج، المشي، السباحة، الرالي، وكرة القدم — كل فعاليات حائل في مكان واحد.</p>
  ${chipsBar(EVF, [['up', 'القادمة'], ['past', 'السابقة']], 'EVF')}${sportChips(EVS, 'EVS')}
  <div class="cards">${L.map(evCard).join('') || empty('لا توجد فعاليات في هذا التصنيف. <button class="lnk" onclick="PTYPE=\'event\';go(\'post\')">اقترح فعالية</button>')}</div>`;
},
ch() {
  const L = CH.filter(x => CF === 'all' || (CF === 'beg' && x.p <= 55) || (CF === 'act' && sub('c', x.id)));
  return `${secH('التحديات')}<div class="note">${I.check} النقاط تُمنح بعد اعتماد المشاركة، وتُضاف لرصيدك ورصيد فريقك${mult() > 1 ? ` — عضويتك تضاعف نقاطك ×${mult()}` : ''}.</div>
  ${chipsBar(CF, [['all', 'الكل'], ['beg', 'للمبتدئين'], ['act', 'تحدياتي']], 'CF')}
  <div class="cards">${L.map(chCard).join('') || empty('لا توجد تحديات.')}</div>`;
},

// ===================== المشي =====================
walk() {
  const ts = todaySteps(), pct = Math.min(100, ts / CONFIG.stepGoal * 100), wk = weekKey();
  const board = people().filter(p => p.steps > 0).sort((a, b) => b.steps - a.steps);
  const myRank = board.findIndex(p => p.me) + 1;
  const hist = WALK.slice().reverse().slice(0, 12);
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); return [k, stepsOn(k), ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'][d.getDay()]]; });
  const mx = Math.max(CONFIG.stepGoal, ...days.map(d => d[1]));
  return `<div class="sh"><h2>${I.walk} المشي في حدائق حائل</h2></div>
  ${LIVE ? `<div class="card live"><span class="kicker">${I.pin} ${park(LIVE.park).n}</span><div class="lvnum en" id="lv">${fmt(LIVE.steps)}</div><small class="mut">خطوة • المدة <b class="en" id="lt">00:00</b></small>
    <p class="fine">احمل جوالك أثناء المشي. العداد يعتمد على حساسات الحركة في الجوال.</p>
    <div class="inl center"><button class="btn lg" onclick="stopWalk()">${I.stop} إنهاء وحفظ</button><button class="btn ghost" onclick="stopWalk(true)">إلغاء</button></div></div>` : ''}
  <div class="cards two">
    <div class="card walkhero"><div class="ring lg" style="--p:${pct}"><b class="en">${fmt(ts)}</b><small>من ${fmt(CONFIG.stepGoal)}</small></div>
      <div class="wstats"><div><b class="en">${fmt(weekSteps())}</b><small>هذا الأسبوع</small></div><div><b class="en">${fmt(walkPts())}</b><small>نقاط المشي</small></div><div><b class="en">${myRank || '—'}</b><small>ترتيبك</small></div></div>
      <div class="week">${days.map(([k, v, n]) => `<div><i style="height:${Math.max(4, v / mx * 100)}%" class="${v >= CONFIG.stepGoal ? 'ok' : ''}"></i><small>${n}</small></div>`).join('')}</div>
      <p class="fine">كل ${fmt(CONFIG.stepsPerPoint)} خطوة = نقطة${mult() > 1 ? ' × ' + mult() + ' (عضويتك)' : ''} • حد أقصى ${CONFIG.maxStepPointsPerDay} نقطة يوميًا</p></div>
    <div class="card form"><h3>${I.plus} سجّل خطواتك</h3>
      <label>الحديقة أو الممشى<select id="wp">${parks().map(p => `<option value="${p.id}">${p.n}</option>`).join('')}</select></label>
      <div class="row"><label>عدد الخطوات<input id="ws" type="number" min="1" max="60000" placeholder="مثال: 8500"></label><label>المدة (دقيقة)<input id="wm" type="number" min="0" placeholder="اختياري"></label></div>
      <label>التاريخ<input id="wd" type="date" max="${today()}" value="${today()}"></label>
      <button class="btn" onclick="logSteps()">حفظ الخطوات</button>
      <p class="fine">انقل الرقم من تطبيق الصحة في جوالك، أو استخدم العداد المباشر أدناه.</p></div>
  </div>
  ${secH('🌳 حدائق حائل — ابدأ المشي')}
  <div class="cards">${parks().map(p => { const s = WALK.filter(w => w.park === p.id).reduce((a, w) => a + w.steps, 0); return `<div class="card park"><div><h3>🌳 ${esc(p.n)}</h3><p class="mut">${esc(p.d)}</p>${s ? `<small class="meta">${I.walk} مشيت هنا ${fmt(s)} خطوة</small>` : ''}</div><button class="btn sm" onclick="startWalk('${p.id}')" ${LIVE ? 'disabled' : ''}>${I.play} ابدأ</button></div>`; }).join('')}</div>
  <div class="sh"><h2>🏆 منافسة الخطوات — الأسبوع ${wk.split('-W')[1]}</h2></div>
  <div class="card"><div class="privacy"><div>${U.hidden ? I.eyeoff : I.eye}<span><b>${U.hidden ? 'اسمك مخفي' : 'اسمك ظاهر'} في المنافسة</b><small class="mut">${U.hidden ? 'تظهر باسم "مشارك مخفي"' : 'يظهر اسمك للجميع في الترتيب'}</small></span></div>
    <label class="sw"><input type="checkbox" ${U.hidden ? '' : 'checked'} onchange="setFlag('hidden',!this.checked)"><i></i></label></div>
    ${board.slice(0, 15).map((x, i) => `<div class="prow ${x.me ? 'me' : ''}"><span class="rk">${i + 1}</span>${avatar(x)}<span class="pn"><b>${esc(dn(x))}${x.me ? ' (أنت)' : ''}</b><small class="mut">${team(x.team).e} ${team(x.team).n} • مستوى ${x.level}</small></span><b class="en">${fmt(x.steps)}</b></div>`).join('') || '<p class="mut">لا يوجد مشاركون بعد.</p>'}
    ${myRank > 15 ? `<div class="prow me"><span class="rk">${myRank}</span>${avatar(myProfile())}<span class="pn"><b>${esc(dn(myProfile()))} (أنت)</b></span><b class="en">${fmt(weekSteps())}</b></div>` : ''}</div>
  ${hist.length ? secH('سجل المشي') + `<div class="card">${hist.map(w => `<div class="li"><span>${w.live ? '📱' : '✍️'} ${esc(park(w.park).n)}<br><small class="mut">${w.date}${w.min ? ' • ' + w.min + ' دقيقة' : ''}</small></span><span><b class="en">${fmt(w.steps)}</b> <small class="mut">خطوة</small>${w.p ? ` <span class="tag">+${w.p}</span>` : ''}</span></div>`).join('')}</div>` : ''}`;
},

// ===================== الخدمات والإعلانات =====================
svc() {
  const L = SV.filter(x => SVS < 0 || x.s === SP[SVS]), ads = approvedAds().filter(a => SVS < 0 || a.data.sport === SP[SVS]);
  const mineP = allSubs().filter(x => x.mine && x.status === 'pending');
  return `<div class="sh"><h2>الخدمات الرياضية</h2><button class="btn sm" onclick="PTYPE='ad';go('post')">${I.mega} أضف إعلان خدمة</button></div>
  <p class="sub">احجز مدربين ورحلات ومعدات من مزودين موثوقين في حائل${plan(U.member).disc ? ` — <b class="gold">عضويتك تمنحك خصم ${plan(U.member).disc}%</b>` : ''}.</p>
  ${sportChips(SVS, 'SVS')}
  ${mineP.length ? `<div class="note">${I.clock} لديك ${mineP.length} طلب بانتظار اعتماد الإدارة.</div>` : ''}
  ${ads.length ? secH(`${I.mega} إعلانات المزودين`) + `<div class="cards">${ads.map(adCard).join('')}</div>` : ''}
  ${secH('خدمات المنصة')}<div class="cards">${L.map(svCard).join('') || empty('لا توجد خدمات في هذا التصنيف.')}</div>
  <div class="card join"><div><h3>📣 أعلن عن خدمتك في حائل</h3><p class="mut">مدرب، نادي، أو مقدم رحلات؟ أضف إعلانك مجانًا، أو اجعله <b class="gold">إعلانًا مميزًا</b> يظهر في الرئيسية بـ ${CONFIG.featuredAdFee} ${CONFIG.currency} / أسبوع. عمولة المنصة ${S.com}% على الحجوزات المكتملة.</p></div>
  <button class="btn" onclick="PTYPE='ad';go('post')">${I.plus} أضف إعلانك</button></div>`;
},
post() {
  const ad = PTYPE === 'ad', c = U.coach || {};
  return `<button class="lnk back" onclick="go('${ad ? 'svc' : 'ev'}')">${I.arrow} رجوع</button>
  <div class="cards two"><div class="card form">
    <div class="seg sm">${[['ad', I.mega, 'إعلان خدمة'], ['event', I.cal, 'اقتراح فعالية']].map(([k, ic, n]) => `<button class="${PTYPE === k ? 'on' : ''}" onclick="PTYPE='${k}';render()">${ic}<b>${n}</b></button>`).join('')}</div>
    <label>${ad ? 'عنوان الخدمة' : 'اسم الفعالية'}<input id="f-t" maxlength="80" placeholder="${ad ? 'مثال: دروس سباحة للأطفال' : 'مثال: بطولة رماية الشتاء'}"></label>
    <div class="row"><label>الرياضة<select id="f-s">${sportOpts(U.int[0])}</select></label><label>الموقع في حائل<input id="f-loc" placeholder="الحي أو المكان"></label></div>
    ${ad ? `<div class="row"><label>السعر (${CONFIG.currency})<input id="f-price" type="number" min="0" value="${c.price || ''}"></label><label>لكل<input id="f-unit" value="جلسة"></label></div>`
      : `<div class="row"><label>التاريخ<input id="f-date" type="date" min="${today()}"></label><label>الوقت<input id="f-time" type="time"></label></div><div class="row"><label>السعة<input id="f-cap" type="number" min="1" value="50"></label><label>الشروط<input id="f-cond" placeholder="لا شروط"></label></div>`}
    <label>الوصف<textarea id="f-desc" rows="3" maxlength="400" placeholder="اكتب التفاصيل..."></textarea></label>
    <div class="row"><label>${ad ? 'اسم المعلن' : 'الجهة المنظمة'}<input id="f-org" value="${esc(U.name)}"></label><label>واتساب للتواصل<input id="f-phone" inputmode="tel" placeholder="9665XXXXXXXX" value="${esc(c.phone || '')}"></label></div>
    ${ad ? `<label class="check"><input type="checkbox" id="f-feat"> ⭐ إعلان مميز — يظهر أولًا وفي الرئيسية (${CONFIG.featuredAdFee} ${CONFIG.currency} / أسبوع)</label>` : ''}
    <button class="btn lg" onclick="submitPost()">${I.send} إرسال للمراجعة</button>
    <p class="fine">يُنشر بعد اعتماد الإدارة. الحجوزات تصلك على واتساب، وعمولة المنصة ${S.com}% على الحجوزات المكتملة.</p></div>
  <div class="card"><h3>كيف يعمل؟</h3>${[[I.send, 'أرسل طلبك', 'املأ البيانات وأرسلها للمراجعة.'], [I.check, 'اعتماد الإدارة', 'نراجع الطلب وننشره خلال وقت قصير.'], [I.users, 'يوصلك العملاء', 'الحجوزات والاستفسارات تجيك مباشرة على واتساب.'], [I.star, 'ميّز إعلانك', 'الإعلان المميز يظهر في الرئيسية وأعلى القائمة.']].map(x => `<div class="feat">${x[0]}<div><b>${x[1]}</b><small class="mut">${x[2]}</small></div></div>`).join('')}
  ${MYSUBS.length ? `<h3 style="margin-top:14px">طلباتي</h3>${MYSUBS.slice().reverse().map(m => { const s = allSubs().find(x => x.data?.t === m.t && x.type === m.type); const st = s ? { approved: 'منشور', pending: 'قيد المراجعة', rejected: 'مرفوض' }[s.status] : 'قيد المراجعة'; return `<div class="li"><span>${m.type === 'ad' ? '📣' : '📅'} ${esc(m.t)}</span><span class="tag ${st === 'مرفوض' ? 'red' : st === 'منشور' ? '' : 'gold'}">${st}</span></div>`; }).join('')}` : ''}</div></div>`;
},

// ===================== المدربون =====================
coaches() {
  const L = coaches().filter(c => COS < 0 || (c.sports || []).includes(SP[COS])).sort((a, b) => (b.member === 'gold') - (a.member === 'gold') || (b.rating || 0) - (a.rating || 0));
  return `<div class="sh"><h2>${I.whistle} مدربو حائل</h2>${U.role === 'coach' ? `<button class="btn sm ghost" onclick="go('me')">حسابي كمدرب</button>` : `<button class="btn sm ghost" onclick="EDIT=true;go('me')">${I.plus} سجّل كمدرب</button>`}</div>
  <p class="sub">مدربون معتمدون في كل الرياضات. احجز جلستك وتصلك التأكيدات على واتساب${plan(U.member).disc ? ` — خصم عضويتك ${plan(U.member).disc}%` : ''}.</p>
  ${sportChips(COS, 'COS')}<div class="cards">${L.map(coachCard).join('') || empty('لا يوجد مدربون في هذا التخصص بعد.')}</div>`;
},
coach() {
  const c = person(CID); if (!c) return empty('المدرب غير موجود.');
  const k = 'c:' + c.uid;
  return `<button class="lnk back" onclick="go('coaches')">${I.arrow} كل المدربين</button>
  <section class="hero sm prof"><div class="hero-in">${avatar(c, 'xl')}<div><span class="kicker">${I.whistle} مدرب ${c.coach?.cert ? '• ' + esc(c.coach.cert) : ''}</span><h1>${esc(c.name)}</h1>
  <p>${(c.sports || []).map(s => SPI[s] + ' ' + s).join(' • ')}</p><div class="inl">${stars(c.rating)}${memBadge(c.member)}${lvlBadge(c.level)}</div></div></div></section>
  <div class="stats"><div><b class="en">${c.coach?.exp || 0}</b><span>سنوات خبرة</span></div><div><b class="en">${fmt(c.coach?.price || 0)}</b><span>${CONFIG.currency} / جلسة</span></div><div><b class="en">${fmt(c.points)}</b><span>نقطة</span></div><div><b>${team(c.team).e}</b><span>${team(c.team).n}</span></div></div>
  <div class="cards two"><div class="card"><h3>نبذة</h3><p class="mut">${esc(c.bio || 'لا توجد نبذة بعد.')}</p>
    <div class="inl"><button class="btn ghost" onclick="mention('${c.uid}')">${I.chat} راسله في المجتمع</button></div></div>
  <div class="card sv ${OPN === k ? 'open' : ''}"><h3>احجز جلسة</h3>${c.me ? '<p class="mut">هذا حسابك — هكذا يراه اللاعبون.</p>' : bkForm(k, true)}</div></div>`;
},

// ===================== المجتمع (شات + لاعبين + فرق) =====================
com() {
  return `<div class="sh"><h2>${I.chat} مجتمع حائل الرياضي</h2><span class="status ${COMM.on ? 'on' : ''}"><i></i>${COMM.on ? 'متصل' : 'وضع تجريبي محلي'}</span></div>
  ${chipsBar(CMT, [['chat', '💬 الشات العام'], ['players', '🔎 ابحث عن لاعبين'], ['teams', '🛡️ الفرق']], 'CMT')}
  ${CMT === 'chat' ? `<div class="chat card big">
      <div class="rooms">${[['general', 'عام'], ['teams', 'البحث عن فريق'], ['coaches', 'المدربون']].map(([k, n]) => `<button class="${ROOM === k ? 'on' : ''}" onclick="ROOM='${k}';drawChat()">${n}</button>`).join('')}</div>
      <div class="chat-b" id="cbox"></div>
      <div class="chat-f"><input id="cmsg" maxlength="500" placeholder="اكتب رسالة للمجتمع..." onkeydown="if(event.key==='Enter')sendChat()"><button class="btn" onclick="sendChat()" aria-label="إرسال">${I.send}</button></div>
      <p class="fine pad">${U.hidden ? '🙈 اسمك مخفي — تظهر رسائلك باسم "مشارك مخفي".' : 'اسمك ومستواك يظهران مع رسائلك.'} التزم بالاحترام، والإدارة تحذف الرسائل المخالفة.</p></div>`
  : CMT === 'players' ? `<div class="card filters"><div class="row"><label>${I.search} بحث بالاسم<input id="pq" value="${esc(PQ)}" placeholder="اسم اللاعب" oninput="PQ=this.value;drawPlayers()"></label>
      <label>الرياضة<select onchange="PS=+this.value;drawPlayers()"><option value="-1">الكل</option>${SP.map((s, i) => `<option value="${i}" ${PS === i ? 'selected' : ''}>${SPI[s]} ${s}</option>`).join('')}</select></label></div>
      <label class="check"><input type="checkbox" ${POPEN ? 'checked' : ''} onchange="POPEN=this.checked;drawPlayers()"> فقط اللاعبين الراغبين بالانضمام لفريق</label></div>
      <div class="cards" id="plist">${playersList()}</div>`
  : `<div class="cards">${TEAMS.map(t => { const m = players().filter(p => p.team === t.id), op = m.filter(p => p.open).length, pts = t.w + earnedTeam(t.id); return `<div class="card teamc" style="--c:${t.c}"><div class="ch-h"><h3>${t.e} ${t.n}</h3>${U.team === t.id ? '<span class="tag">فريقك</span>' : ''}</div>
      <div class="wstats"><div><b class="en">${m.length}</b><small>عضو</small></div><div><b class="en">${op}</b><small>يبحث عن فريق</small></div><div><b class="en">${fmt(pts)}</b><small>نقاط الأسبوع</small></div></div>
      ${m.sort((a, b) => b.points - a.points).slice(0, 3).map((x, i) => playerRow(x, i)).join('')}
      ${U.team === t.id ? '' : `<button class="btn sm ghost" onclick="U.team='${t.id}';render();pushProfile();toast('انتقلت إلى ${t.n} ✓')">انضم لهذا الفريق</button>`}</div>`; }).join('')}</div>`}`;
},

// ===================== المواهب (استقطاب) =====================
talent() {
  const L = players().filter(p => (TS < 0 || (p.sports || []).includes(SP[TS])) && (!TOPEN || p.open)).sort((a, b) => (b.member === 'gold') - (a.member === 'gold') || b.points - a.points);
  const top3 = players().sort((a, b) => b.points - a.points).slice(0, 3);
  return `<div class="sh"><h2>${I.target} المواهب — استقطاب اللاعبين المتميزين</h2></div>
  <p class="sub">أعلى اللاعبين نقاطًا ومستوى في حائل. الأندية والمدربون يقدرون يطلبون التواصل مع اللاعبين الراغبين بالانضمام.</p>
  <div class="podium">${[1, 0, 2].map(i => top3[i] ? `<div class="pd p${i + 1}">${avatar(top3[i], 'lg')}<b>${esc(dn(top3[i]))}</b><small class="en">${fmt(top3[i].points)} نقطة</small><div class="step"><b class="en">${i + 1}</b></div></div>` : '').join('')}</div>
  <div class="card filters"><div class="row"><label>الرياضة<select onchange="TS=+this.value;render()"><option value="-1">كل الرياضات</option>${SP.map((s, i) => `<option value="${i}" ${TS === i ? 'selected' : ''}>${SPI[s]} ${s}</option>`).join('')}</select></label></div>
    <label class="check"><input type="checkbox" ${TOPEN ? 'checked' : ''} onchange="TOPEN=this.checked;render()"> فقط الراغبين بالانضمام لفريق</label></div>
  <div class="cards">${L.map((p, i) => talentCard(p, i)).join('') || empty('لا توجد نتائج.')}</div>
  <div class="card join"><div><h3>🎯 تبي تكون من المواهب؟</h3><p class="mut">اجمع النقاط من التحديات والفعاليات والمشي، وفعّل خيار "أرغب بالانضمام لفريق" في ملفك.</p></div>
  <label class="sw big"><input type="checkbox" ${U.open ? 'checked' : ''} onchange="setFlag('open',this.checked)"><i></i><span>${U.open ? 'متاح للفرق ✅' : 'غير متاح'}</span></label></div>`;
},

// ===================== العضوية =====================
member() {
  const cur = plan(U.member);
  return `${secH(`${I.crown} برنامج العضوية`)}<p class="sub">ضاعف نقاطك، واحصل على خصومات على الخدمات والمدربين، وتميّز في قائمة المواهب.</p>
  <div class="mcard ${U.member}"><div class="mc-top"><img src="assets/logo.svg" width="38" height="38" alt=""><span class="en">SAUDI SPORTSVERSE</span><b>${cur.n}</b></div>
    <div class="mc-name">${esc(U.name)}</div><div class="mc-row"><span><small>رقم العضوية</small><b class="en">${memberId()}</b></span><span><small>النقاط</small><b class="en">${fmt(mine())}</b></span><span><small>المستوى</small><b class="en">${myLvl()}</b></span></div></div>
  ${U.memberReq ? `<div class="note gold">${I.clock} طلب الاشتراك في العضوية ${plan(U.memberReq.plan).n} بانتظار التفعيل بعد الدفع. <button class="btn sm" onclick="activateMember()">تفعيل تجريبي</button></div>` : ''}
  <div class="plans">${PLANS.map(p => `<div class="plan ${p.id} ${U.member === p.id ? 'cur' : ''}"><h3>${p.id === 'basic' ? '' : I.crown} ${p.n}</h3><div class="pp"><b class="en">${p.price || 'مجانًا'}</b>${p.price ? `<small>${CONFIG.currency} / شهر</small>` : ''}</div>
    <ul>${p.perks.map(x => `<li>${I.check}${x}</li>`).join('')}</ul>
    ${U.member === p.id ? '<span class="tag">عضويتك الحالية</span>' : `<button class="btn ${p.id === 'gold' ? '' : 'ghost'}" onclick="subscribe('${p.id}')">${p.price ? 'اشترك الآن' : 'التحويل للأساسية'}</button>`}</div>`).join('')}</div>
  <p class="fine">الاشتراك يتم عبر واتساب، ويُفعّل بعد تأكيد الدفع.</p>`;
},

// ===================== الدوري =====================
league() {
  const L = TEAMS.map(t => ({ t, w: t.w + earnedTeam(t.id), m: t.m + earnedTeam(t.id) }));
  const blk = (k, title) => { const s = [...L].sort((a, b) => b[k] - a[k]), mx = s[0][k]; return `<div class="card"><h3>${title}</h3>` + s.map((r, i) => `<div class="lrow ${r.t.id === U.team ? 'me' : ''}"><span class="rk">${i + 1}</span><span class="ln">${r.t.e} ${r.t.n}</span><b class="en">${fmt(r[k])}</b><div class="bar"><i style="width:${r[k] / mx * 100}%;background:${r.t.c}"></i></div></div>`).join('') + '</div>'; };
  return `${secH('دوري حائل')}<p class="sub">كل نقطة تكسبها تُضاف لرصيد ${team(U.team).n}.</p><div class="cards two">${blk('w', 'الترتيب الأسبوعي')}${blk('m', 'الترتيب الشهري')}</div>
  ${secH('🏆 أفضل اللاعبين', 'talent')}<div class="card">${players().sort((a, b) => b.points - a.points).slice(0, 10).map((x, i) => playerRow(x, i)).join('')}</div>`;
},

// ===================== ملفي =====================
me() {
  const t = team(U.team), a = SUB.filter(s => s.st === 'معتمدة'), p = mine(), coach = U.role === 'coach', c = U.coach || {};
  const B = [[a.length >= 1, '🏅 أول إنجاز'], [p >= 100, '⭐ 100 نقطة'], [a.length >= 3, '🔥 متحمس'], [todaySteps() >= CONFIG.stepGoal, '🚶 10 آلاف خطوة'], [weekSteps() >= 70000, '👟 أسبوع نشيط'], [BK.length >= 1, '🛎️ أول حجز'], [U.member !== 'basic', '👑 عضو مميز'], [p >= 300, '🏆 نجم حائل']];
  return `<section class="hero sm prof"><div class="hero-in">${avatar(myProfile(), 'xl')}<div><span class="kicker">${coach ? I.whistle + ' حساب مدرب' : I.user + ' حساب لاعب'}</span><h1>${esc(U.name)}</h1>
  <p>${t.e} ${t.n} ${memBadge(U.member)} ${lvlBadge(myLvl())}</p>
  <div class="bar lg"><i style="width:${p % 100}%"></i></div><small>باقي ${100 - p % 100} نقطة للمستوى ${myLvl() + 1}</small></div></div></section>
  <div class="stats"><div><b class="en">${fmt(p)}</b><span>نقطة</span></div><div><b class="en">${fmt(weekSteps())}</b><span>خطوة / أسبوع</span></div><div><b class="en">${BK.length}</b><span>حجز</span></div><div><b class="en">${B.filter(x => x[0]).length}</b><span>وسام</span></div></div>
  <div class="row-btns"><button class="btn" onclick="EDIT=!EDIT;render()">${I.cog} ${EDIT ? 'إغلاق التعديل' : 'تعديل الملف'}</button>${coach ? `<button class="btn ghost" onclick="go('coach','${ID.uid}')">${I.eye} معاينة صفحتي</button>` : ''}<button class="btn ghost" onclick="share()">${I.share} شارك</button><button class="btn ghost" onclick="logout()">${I.out} خروج</button></div>
  ${EDIT ? `<div class="card form edit"><h3>تعديل الملف</h3>
    <div class="row"><label>الاسم<input id="pf-name" value="${esc(U.name)}" maxlength="40"></label><label>نوع الحساب<select id="pf-role"><option value="player" ${!coach ? 'selected' : ''}>لاعب</option><option value="coach" ${coach ? 'selected' : ''}>مدرب</option></select></label><label>الفريق<select id="pf-team">${TEAMS.map(x => `<option value="${x.id}" ${U.team === x.id ? 'selected' : ''}>${x.n}</option>`).join('')}</select></label></div>
    <label>${coach ? 'نبذة عنك (تظهر للاعبين)' : 'نبذة'}<textarea id="pf-bio" rows="2" maxlength="280">${esc(U.bio || '')}</textarea></label>
    <label>${coach ? 'التخصصات' : 'الرياضات'}</label><div class="checks">${SP.map((s, i) => `<label class="check"><input type="checkbox" id="pf-s${i}" ${U.int.includes(s) ? 'checked' : ''}> ${SPI[s]} ${s}</label>`).join('')}</div>
    <div class="coachf" ${coach ? '' : 'hidden'}><h3>${I.whistle} بيانات المدرب</h3><div class="row"><label>سنوات الخبرة<input id="pf-exp" type="number" min="0" value="${c.exp ?? ''}"></label><label>سعر الجلسة (${CONFIG.currency})<input id="pf-price" type="number" min="0" value="${c.price ?? ''}"></label></div>
    <div class="row"><label>الشهادة / الاعتماد<input id="pf-cert" value="${esc(c.cert || '')}" placeholder="مثال: مدرب معتمد"></label><label>واتساب لاستقبال الحجوزات<input id="pf-phone" inputmode="tel" value="${esc(c.phone || '')}" placeholder="9665XXXXXXXX"></label></div></div>
    <button class="btn" onclick="saveProfile()">حفظ</button></div>` : ''}
  <div class="cards two">
    <div class="card"><h3>الخصوصية والانضمام</h3>
      <div class="privacy"><div>${U.hidden ? I.eyeoff : I.eye}<span><b>إظهار اسمي</b><small class="mut">في منافسة الخطوات والشات والمواهب</small></span></div><label class="sw"><input type="checkbox" ${U.hidden ? '' : 'checked'} onchange="setFlag('hidden',!this.checked)"><i></i></label></div>
      ${coach ? '' : `<div class="privacy"><div>${I.users}<span><b>أرغب بالانضمام لفريق</b><small class="mut">تظهر للأندية والمدربين في قائمة المواهب</small></span></div><label class="sw"><input type="checkbox" ${U.open ? 'checked' : ''} onchange="setFlag('open',this.checked)"><i></i></label></div>`}</div>
    <div class="card"><h3>العضوية</h3><div class="li"><span>${I.crown} ${plan(U.member).n} • <span class="en">${memberId()}</span></span><button class="btn sm ghost" onclick="go('member')">${U.member === 'basic' ? 'ترقية' : 'التفاصيل'}</button></div>
      <h3 style="margin-top:12px">الأوسمة</h3><div class="chips">${B.map(([o, x]) => `<span class="chip static ${o ? 'on' : 'off'}">${x}</span>`).join('')}</div></div></div>
  <div class="cards two"><div class="card"><h3>مشاركاتي</h3>${SUB.length ? SUB.slice().reverse().map(s => `<div class="li"><span>${esc(s.t)}</span><span class="tag ${s.st === 'معتمدة' ? '' : 'gold'}">${s.st}</span></div>`).join('') : '<p class="mut">لا توجد مشاركات بعد.</p>'}</div>
  <div class="card"><h3>حجوزاتي</h3>${BK.length ? BK.slice().reverse().map(b => `<div class="li"><span>${b.e} ${esc(b.t)}<br><small class="mut">${esc(b.prov || '')} • ${b.date} • ${b.q}× • ${money(b.total)}</small></span><span class="tag ${b.st === 'ملغي' ? 'red' : b.st === 'مكتمل' ? '' : 'gold'}">${b.st}</span></div>`).join('') : `<p class="mut">لا توجد حجوزات. <button class="lnk" onclick="go('coaches')">تصفح المدربين</button></p>`}</div></div>`;
},

// ===================== المساعد الذكي =====================
ai() {
  return `${secH('المساعد الذكي')}
  <div class="chat card">
    <div class="chat-h"><span class="bot-av">${I.ai}</span><div><b>مساعد SPORTSVERSE</b><small class="mut">ذكاء اصطناعي • يعرف فعاليات ومدربي وحدائق حائل</small></div>${MSG.length ? `<button class="lnk" onclick="MSG=[];render()">محادثة جديدة</button>` : ''}</div>
    <div class="chat-b" id="chat">${MSG.length ? '' : `<div class="msg bot">مرحبًا ${esc(U.name)}! 👋 أنا مساعدك الرياضي في حائل. اسألني عن الفعاليات والمدربين والمشي والعضوية، أو اطلب خطة تمارين.</div>`}
    ${MSG.map(m => `<div class="msg ${m.me ? 'me' : 'bot'}">${esc(m.t)}</div>`).join('')}${BUSY ? '<div class="msg bot typing"><i></i><i></i><i></i></div>' : ''}</div>
    <div class="chips sugg">${['وش فعاليات هالأسبوع؟', 'أبي مدرب سباحة', 'وين أمشي في حائل؟', 'وش مزايا العضوية الذهبية؟', 'اعطني خطة تمارين أسبوعية'].map(q => `<button class="chip" onclick="ask('${q}')" ${BUSY ? 'disabled' : ''}>${q}</button>`).join('')}</div>
    <div class="chat-f"><input id="q" placeholder="اكتب سؤالك..." aria-label="رسالة إلى المساعد" onkeydown="if(event.key==='Enter')ask()" ${BUSY ? 'disabled' : ''}><button class="btn" onclick="ask()" ${BUSY ? 'disabled' : ''}>${I.send}</button></div>
  </div>`;
},

// ===================== تواصل معنا =====================
contact() {
  return `<section class="hero sm"><div class="hero-in"><span class="kicker">${I.chat} نحن هنا لمساعدتك</span><h1>تواصل معنا</h1><p>استفسارات، حجوزات، عضويات، إعلانات، شراكات ورعايات — نرد عليك مباشرة عبر واتساب.</p>
  <div class="cta"><a class="btn wa lg" href="${wa(CONFIG.waHello)}" target="_blank" rel="noopener">${WA_ICON} محادثة مباشرة عبر واتساب</a></div></div></section>
  <div class="cards two">
  <div class="card form"><h3>أرسل رسالة</h3>
    <label>الاسم<input id="cn" value="${esc(U.name)}"></label>
    <label>الموضوع<select id="ct">${['استفسار عام', 'حجز خدمة أو مدرب', 'العضوية والاشتراك', 'إعلان مميز', 'التسجيل كمدرب', 'تنظيم فعالية', 'شراكة أو رعاية', 'مشكلة تقنية'].map(o => `<option>${o}</option>`).join('')}</select></label>
    <label>الرسالة<textarea id="cm" rows="4" placeholder="اكتب رسالتك..."></textarea></label>
    <button class="btn wa lg" onclick="sendContact()">${WA_ICON} إرسال عبر واتساب</button></div>
  <div class="card"><h3>كيف نخدمك؟</h3>
    ${[[I.whistle, 'المدربون', 'سجّل كمدرب واستقبل حجوزات اللاعبين.'], [I.mega, 'الإعلانات', 'أعلن عن خدمتك وميّزها في الرئيسية.'], [I.crown, 'العضويات', 'اشترك وفعّل مزاياك بعد الدفع.'], [I.trophy, 'الشراكات والرعاية', 'ادعم فعاليات حائل الرياضية.']].map(x => `<div class="feat">${x[0]}<div><b>${x[1]}</b><small class="mut">${x[2]}</small></div></div>`).join('')}
  </div></div>`;
},

// ===================== المزيد =====================
more() {
  return `${secH('المزيد')}<div class="tiles">${[['me', I.user, 'ملفي', 'حسابك ونقاطك'], ['svc', I.bag, 'الخدمات', 'وإعلانات المزودين'], ['coaches', I.whistle, 'المدربون', 'احجز جلسة'], ['talent', I.target, 'المواهب', 'استقطاب اللاعبين'], ['member', I.crown, 'العضوية', 'المزايا والاشتراك'], ['ch', I.trophy, 'التحديات', 'اربح النقاط'], ['league', I.chart, 'دوري حائل', 'ترتيب الفرق'], ['map', I.pin, 'استكشف حائل', 'الوجهات الرياضية'], ['ai', I.ai, 'المساعد الذكي', 'اسأل أي شيء'], ['contact', I.chat, 'تواصل معنا', 'عبر واتساب'], ['admin', I.cog, 'لوحة الإدارة', 'العمولات والاعتمادات']].map(x => `<button class="tile" onclick="go('${x[0]}')">${x[1]}<b>${x[2]}</b><small>${x[3]}</small></button>`).join('')}</div>`;
},

// ===================== لوحة الإدارة =====================
admin() {
  const pend = SUB.filter(s => s.st === 'قيد المراجعة' || s.st === 'محجوز');
  const act = BK.filter(b => b.st !== 'ملغي'), done = BK.filter(b => b.st === 'مكتمل'), sum = (a, k) => a.reduce((t, b) => t + b[k], 0);
  const canAdmin = !COMM.on || COMM.admin, subs = allSubs(), waiting = subs.filter(x => x.status === 'pending');
  const subRow = x => `<div class="li col"><div class="row"><b>${x.type === 'ad' ? '📣' : '📅'} ${esc(x.data.t)} ${x.featured ? '<span class="tag gold">⭐ مميز</span>' : ''}${x.data.wantFeatured && !x.featured ? '<span class="tag gold">طلب تمييز</span>' : ''}</b><span class="tag ${x.status === 'approved' ? '' : x.status === 'rejected' ? 'red' : 'gold'}">${{ approved: 'منشور', pending: 'بانتظار', rejected: 'مرفوض' }[x.status]}</span></div>
    <small class="mut">${SPI[x.data.sport] || ''} ${x.data.sport} • ${esc(x.by)} • ${x.type === 'ad' ? money(x.data.price || 0) + ' / ' + esc(x.data.unit || '') : x.data.date + ' ' + (x.data.time || '')}${x.data.phone ? ' • ' + x.data.phone : ''}</small>${x.data.desc ? `<small>${esc(x.data.desc)}</small>` : ''}
    <div class="inl">${x.status !== 'approved' ? `<button class="btn sm" onclick="adminOp('approve','${x.id}')">اعتماد</button>` : ''}${x.status === 'pending' ? `<button class="btn sm ghost" onclick="adminOp('reject','${x.id}')">رفض</button>` : ''}<button class="btn sm ghost" onclick="adminOp('feature','${x.id}')">${x.featured ? 'إلغاء التمييز' : '⭐ تمييز'}</button><button class="btn sm ghost danger" onclick="adminOp('delete','${x.id}')">حذف</button></div></div>`;
  return `${secH('لوحة الإدارة')}
  <div class="card form admk"><div class="row"><label>${I.cog} مفتاح الإدارة (ADMIN_KEY)<input id="admk" type="password" value="${esc(ADMK)}" placeholder="للتحكم في المحتوى المشترك"></label><button class="btn" onclick="saveAdminKey()">اتصال</button></div>
    <small class="mut">${COMM.on ? (COMM.admin ? '✅ متصل كمسؤول — التعديلات تظهر لكل الزوار.' : '🔒 أدخل مفتاح الإدارة لاعتماد الإعلانات والفعاليات وإدارة الشات.') : 'وضع محلي: الإدارة تعمل على هذا المتصفح فقط (انشر على Netlify لتفعيل المجتمع المشترك).'}</small></div>
  <div class="kpis"><div class="kpi"><small>إجمالي الحجوزات</small><b class="en">${money(sum(act, 'total'))}</b></div><div class="kpi acc"><small>عمولة محققة</small><b class="en">${money(sum(done, 'com'))}</b></div><div class="kpi"><small>عمولة متوقعة</small><b class="en">${money(sum(act.filter(b => b.st !== 'مكتمل'), 'com'))}</b></div><div class="kpi"><small>بانتظار الاعتماد</small><b class="en">${waiting.length}</b></div></div>
  ${canAdmin ? `<div class="card"><h3>📣 الإعلانات والفعاليات المقترحة</h3>${subs.length ? subs.slice().sort((a, b) => (a.status === 'pending' ? -1 : 1) - (b.status === 'pending' ? -1 : 1) || b.ts - a.ts).map(subRow).join('') : '<p class="mut">لا توجد طلبات.</p>'}</div>
  <div class="card form"><h3>📅 إضافة فعالية مباشرة</h3>
    <div class="row"><label>اسم الفعالية<input id="ae-t"></label><label>الرياضة<select id="ae-s">${sportOpts()}</select></label><label>الموقع<input id="ae-loc" placeholder="حائل"></label></div>
    <div class="row"><label>التاريخ<input id="ae-date" type="date" min="${today()}"></label><label>الوقت<input id="ae-time" type="time"></label><label>السعة<input id="ae-cap" type="number" value="100"></label></div>
    <div class="row"><label>الشروط<input id="ae-cond" placeholder="لا شروط"></label><label>المنظم<input id="ae-org" placeholder="الإدارة"></label><label>واتساب المنظم<input id="ae-phone" inputmode="tel"></label></div>
    <label class="check"><input type="checkbox" id="ae-feat"> ⭐ فعالية مميزة</label><button class="btn" onclick="adminAddEvent()">إضافة ونشر</button></div>` : ''}
  <div class="cards two">
  <div class="card form"><h3>💰 إعدادات العمولة</h3>
    <label>نسبة العمولة العامة (%)<input id="scom" type="number" min="0" max="50" value="${S.com}"></label>
    <label>طريقة الاحتساب<select id="smode"><option value="customer" ${S.mode === 'customer' ? 'selected' : ''}>تُضاف على العميل (رسوم منصة)</option><option value="provider" ${S.mode === 'provider' ? 'selected' : ''}>تُخصم من مقدم الخدمة</option></select></label>
    <button class="btn" onclick="saveCom()">حفظ الإعدادات</button>
    <p class="fine">مستحقات المزودين (المكتملة): ${money(sum(done, 'pay'))}</p></div>
  <div class="card form"><h3>🌳 إضافة حديقة للمشي</h3><label>اسم الحديقة<input id="pk-n" placeholder="مثال: حديقة حي النقرة"></label><label>الوصف<input id="pk-d" placeholder="الحي أو الموقع"></label><button class="btn" onclick="addPark()">إضافة</button>
    ${U.memberReq ? `<h3 style="margin-top:14px">${I.crown} طلب عضوية</h3><div class="li"><span>${esc(U.name)} • ${plan(U.memberReq.plan).n}</span><button class="btn sm" onclick="activateMember()">تفعيل</button></div>` : ''}</div></div>
  <div class="card"><h3>🛎️ الحجوزات</h3>${BK.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>الخدمة</th><th>المزود</th><th>العميل</th><th>التاريخ</th><th>الإجمالي</th><th>العمولة</th><th>للمزود</th><th>الحالة</th><th></th></tr></thead><tbody>${BK.slice().reverse().map(b => `<tr><td>${b.e} ${esc(b.t)} <small class="mut">×${b.q}</small></td><td>${esc(b.prov || '')}</td><td>${esc(b.name)}</td><td>${b.date}</td><td>${money(b.total)}</td><td>${money(b.com)} <small class="mut">${b.rate}%</small></td><td>${money(b.pay)}</td><td><span class="tag ${b.st === 'ملغي' ? 'red' : b.st === 'مكتمل' ? '' : 'gold'}">${b.st}</span></td><td class="acts">${b.st === 'ملغي' || b.st === 'مكتمل' ? '' : (b.st === 'بانتظار التأكيد' ? `<button class="btn sm" onclick="bkSt(${b.id},'مؤكد')">تأكيد</button>` : `<button class="btn sm" onclick="bkSt(${b.id},'مكتمل')">إكمال</button>`) + `<button class="btn sm ghost" onclick="bkSt(${b.id},'ملغي')">إلغاء</button>`}</td></tr>`).join('')}</tbody></table></div>` : '<p class="mut">لا توجد حجوزات بعد.</p>'}</div>
  <div class="cards two"><div class="card"><h3>✅ مشاركات بانتظار الاعتماد</h3>${pend.length ? pend.map(s => `<div class="li"><span>${esc(s.t)}<br><small class="mut">${esc(s.res || 'حجز فعالية')}</small></span><button class="btn sm" onclick="appr(${SUB.indexOf(s)})">اعتماد</button></div>`).join('') : '<p class="mut">لا يوجد.</p>'}</div>
  ${canAdmin ? `<div class="card"><h3>💬 إدارة الشات</h3>${(COMM.on ? COMM.chat : LOC.chat).slice(-12).reverse().map(m => `<div class="li"><span><b>${esc(m.name || dn(person(m.uid)))}</b>: ${esc(m.text)}<br><small class="mut">${ago(m.ts)}</small></span><button class="btn sm ghost danger" onclick="adminOp('delmsg','${m.id}')">حذف</button></div>`).join('') || '<p class="mut">لا توجد رسائل.</p>'}</div>` : ''}</div>
  <div class="cards two"><div class="card form"><h3>➕ إضافة خدمة</h3>
    <div class="row"><label>اسم الخدمة<input id="vt"></label><label>مقدم الخدمة<input id="vp"></label></div>
    <div class="row"><label>الموقع<select id="vl">${PLACES.map(x => `<option value="${x.id}">${x.n}</option>`).join('')}</select></label><label>الرياضة<select id="vc">${sportOpts()}</select></label></div>
    <div class="row"><label>السعر<input id="vpr" type="number" value="100"></label><label>الوحدة<input id="vu" value="جلسة"></label><label>عمولة خاصة %<input id="vr" type="number" placeholder="—"></label></div>
    <button class="btn" onclick="addSv()">إضافة الخدمة</button></div>
  <div class="card form"><h3>🏆 إضافة تحدٍ</h3><label>اسم التحدي<input id="at"></label><div class="row"><label>الرياضة<select id="as">${sportOpts()}</select></label><label>الموقع<select id="ap2">${PLACES.map(x => `<option value="${x.id}">${x.n}</option>`).join('')}</select></label><label>النقاط<input id="ap" type="number" value="50"></label></div><button class="btn" onclick="addCh()">إضافة</button></div></div>`;
}
};

// ---------- البطاقات ----------
function placeCard(x) { return `<button class="pcard" onclick="go('place','${x.id}')"><span class="em">${x.e}</span><b>${x.n}</b><small>${x.t}</small></button>`; }
function chCard(x) {
  const s = sub('c', x.id), pl = place(x.pl), dbl = x.id === daily().id, pts = Math.round(x.p * (dbl ? 2 : 1) * mult());
  return `<div class="card ch"><div class="ch-h"><h3>${SPI[x.s] || ''} ${esc(x.t)}</h3><span class="tag ${dbl ? 'gold' : ''}">${pts} نقطة</span></div>
  <p class="meta">${I.pin} ${pl.n}</p><p class="mut">${esc(x.d)}</p>
  ${!s ? `<button class="btn" onclick="joinCh(${x.id})">انضم للتحدي</button>`
    : s.st === 'منضم' ? `<p class="hint">${esc(x.rule)}</p><div class="inl"><input id="r${x.id}" placeholder="النتيجة أو الإثبات"><button class="btn" onclick="sendRes(${x.id})">إرسال</button></div>`
    : `<div class="inl"><span class="tag ${s.st === 'معتمدة' ? '' : 'gold'}">${s.st === 'معتمدة' ? '✓ ' : ''}${s.st}</span>${s.st === 'قيد المراجعة' ? `<button class="btn sm ghost" onclick="appr(${SUB.indexOf(s)})">${I.bolt} اعتماد تجريبي</button>` : ''}</div>`}</div>`;
}
function evCard(e) {
  const s = sub('e', e.id), full = e.reg >= e.cap, d = new Date(e.date + 'T00:00'), loc = e.pl ? place(e.pl).n : e.loc;
  return `<div class="card ev ${e.featured ? 'feat-c' : ''}"><div class="ev-top"><div class="dt"><b class="en">${d.getDate()}</b><small>${MONTHS[d.getMonth()]}</small></div><div><span class="sp">${SPI[e.s] || ''} ${e.s}${e.ext ? ' • ' + esc(e.org) : ''}</span><h3>${esc(e.t)}</h3><p class="meta">${I.pin} ${esc(loc)} • ${I.clock} ${e.time}</p></div></div>
  ${e.desc ? `<p class="mut">${esc(e.desc)}</p>` : ''}<p class="mut">الفئة: ${e.aud} • الشروط: ${esc(e.cond)} • ${e.how}</p>
  ${e.ext ? '' : `<div class="bar"><i style="width:${Math.min(100, e.reg / e.cap * 100)}%"></i></div>`}
  <div class="ev-f"><span class="mut">${I.users} ${e.ext ? 'السعة ' + e.cap : e.reg + ' من ' + e.cap}</span>
  ${s ? `<span class="tag">${s.st === 'معتمدة' ? '✓ تم الحضور' : '✓ مسجّل'}</span>${s.st === 'محجوز' ? `<button class="btn sm ghost" onclick="appr(${SUB.indexOf(s)})">تأكيد الحضور</button>` : ''}`
    : `<button class="btn sm" ${(!e.open || full || e.date < today()) ? 'disabled' : ''} onclick="reg('${e.id}')">${e.date < today() ? 'انتهت' : full ? 'اكتمل العدد' : e.open ? 'سجّل الآن' : 'التسجيل مغلق'}</button>`}</div></div>`;
}
function bkForm(key, alwaysOpen) {
  const x = bookItem(key); if (!x) return '';
  const o = OPN === key || alwaysOpen, q = Math.max(1, Math.min(20, +($('sq')?.value || 1))), pr = price(x, q);
  if (!o) return `<button class="btn" onclick="OPN='${key}';render()">احجز الآن</button>`;
  return `<div class="bk"><div class="row"><label>التاريخ<input id="sd" type="date" min="${today()}" value="${$('sd')?.value || today()}"></label><label>العدد<input id="sq" type="number" min="1" max="20" value="${q}" oninput="OPN='${key}';render()"></label></div>
    <table class="pt"><tr><td>السعر (${q} × ${x.p})</td><td>${money(pr.base)}</td></tr>${pr.disc ? `<tr class="dsc"><td>خصم العضوية ${plan(U.member).n} (${plan(U.member).disc}%)</td><td>-${money(pr.disc)}</td></tr>` : ''}${S.mode === 'customer' && pr.com ? `<tr><td>رسوم المنصة (${pr.rate}%)</td><td>${money(pr.com)}</td></tr>` : ''}<tr class="tot"><td>الإجمالي</td><td>${money(pr.total)}</td></tr></table>
    <div class="inl"><button class="btn wa" onclick="book('${key}')">${WA_ICON} تأكيد الحجز عبر واتساب</button>${alwaysOpen ? '' : `<button class="btn ghost" onclick="OPN='';render()">إلغاء</button>`}</div></div>`;
}
function svCard(x) {
  const k = 's:' + x.id;
  return `<div class="card sv ${OPN === k ? 'open' : ''}"><div class="sv-h"><span class="em">${SPI[x.s] || '🏅'}</span><div><h3>${esc(x.t)}</h3><p class="meta">${esc(x.pr)} • ${place(x.pl).n}</p></div></div>
  <div class="sv-p"><b class="en">${money(price(x, 1).total)}</b><small>/ ${esc(x.u)}</small></div>${bkForm(k)}</div>`;
}
function adCard(a) {
  const k = 'a:' + a.id, d = a.data;
  return `<div class="card sv ad ${a.featured ? 'feat-c' : ''} ${OPN === k ? 'open' : ''}">${a.featured ? '<span class="ribbon">⭐ مميز</span>' : ''}<div class="sv-h"><span class="em">${SPI[d.sport] || '📣'}</span><div><h3>${esc(d.t)}</h3><p class="meta">${esc(d.org || a.by)}${d.loc ? ' • ' + esc(d.loc) : ''}</p></div></div>
  ${d.desc ? `<p class="mut">${esc(d.desc)}</p>` : ''}${d.price ? `<div class="sv-p"><b class="en">${money(price({ p: d.price }, 1).total)}</b><small>/ ${esc(d.unit || '')}</small></div>${bkForm(k)}` : `<a class="btn wa" href="${wa('استفسار عن إعلان: ' + d.t, d.phone || undefined)}" target="_blank" rel="noopener">${WA_ICON} تواصل</a>`}</div>`;
}
function coachCard(c) {
  return `<div class="card coachc ${c.member === 'gold' ? 'feat-c' : ''}"><div class="sv-h">${avatar(c, 'lg')}<div><h3>${esc(c.name)} ${c.me ? '<span class="tag">أنت</span>' : ''}</h3><p class="meta">${(c.sports || []).map(s => SPI[s] + ' ' + s).join(' • ') || 'مدرب'}</p><div class="inl tight">${stars(c.rating)}${memBadge(c.member)}</div></div></div>
  <p class="mut clamp">${esc(c.bio || '')}</p>
  <div class="cstats"><span>${I.clock} ${c.coach?.exp || 0} سنوات</span><span>${I.check} ${esc(c.coach?.cert || 'مدرب')}</span></div>
  <div class="ev-f"><span class="sv-p"><b class="en">${money(price({ p: c.coach?.price || 0 }, 1).total)}</b><small>/ جلسة</small></span><button class="btn sm" onclick="go('coach','${c.uid}')">الملف والحجز</button></div></div>`;
}
function playerRow(x, i) {
  return `<div class="prow ${x.me ? 'me' : ''}"><span class="rk">${i + 1}</span>${avatar(x)}<span class="pn"><b>${esc(dn(x))}${x.me ? ' (أنت)' : ''}</b><small class="mut">${team(x.team).e} ${team(x.team).n} • ${(x.sports || []).slice(0, 2).map(s => SPI[s]).join(' ')}</small></span>${lvlBadge(x.level)}<b class="en">${fmt(x.points)}</b></div>`;
}
function talentCard(p, i) {
  return `<div class="card talent ${p.member === 'gold' ? 'feat-c' : ''}">${p.member === 'gold' ? '<span class="ribbon">👑 مميز</span>' : ''}<div class="sv-h">${avatar(p, 'lg')}<div><h3>${esc(dn(p))}${p.me ? ' <span class="tag">أنت</span>' : ''}</h3><p class="meta">${team(p.team).e} ${team(p.team).n}</p></div></div>
  <div class="inl tight">${lvlBadge(p.level)}${memBadge(p.member)}</div>
  <div class="chips sm">${(p.sports || []).map(s => `<span class="chip static">${SPI[s]} ${s}</span>`).join('')}</div>
  <div class="cstats"><span>${I.bolt} ${fmt(p.points)} نقطة</span><span>${I.walk} ${fmt(p.steps || 0)} خطوة/أسبوع</span></div>
  <div class="ev-f">${yesNo(p.open)}${p.me ? '' : `<button class="btn sm ${p.open ? '' : 'ghost'}" onclick="scout('${p.uid}')" ${p.open ? '' : 'disabled'}>${I.target} استقطاب</button>`}</div></div>`;
}
function playersList() {
  const q = PQ.trim();
  const L = players().filter(p => (!q || dn(p).includes(q)) && (PS < 0 || (p.sports || []).includes(SP[PS])) && (!POPEN || p.open)).sort((a, b) => b.level - a.level || b.points - a.points);
  return L.map(p => `<div class="card pcardx"><div class="sv-h">${avatar(p, 'lg')}<div><h3>${esc(dn(p))}${p.me ? ' <span class="tag">أنت</span>' : ''}</h3><p class="meta">${team(p.team).e} ${team(p.team).n}</p></div>${lvlBadge(p.level)}</div>
  <div class="chips sm">${(p.sports || []).map(s => `<span class="chip static">${SPI[s]} ${s}</span>`).join('')}</div>
  <div class="ev-f">${yesNo(p.open)}${p.me ? '' : `<button class="btn sm ghost" onclick="mention('${p.uid}')">${I.chat} راسل</button>`}</div></div>`).join('') || empty('لا توجد نتائج مطابقة.');
}
function drawPlayers() { const el = $('plist'); if (el) el.innerHTML = playersList(); }
function drawChat() {
  const box = $('cbox'); if (!box) return;
  document.querySelectorAll('.rooms button').forEach(b => b.classList.toggle('on', b.getAttribute('onclick').includes(`'${ROOM}'`)));
  const L = chatMsgs().filter(m => m.room === ROOM);
  const stick = box.scrollHeight - box.scrollTop - box.clientHeight < 60;
  box.innerHTML = L.map(m => { const p = m.uid === ID.uid ? myProfile() : (person(m.uid) || { name: m.name, level: m.level, role: m.role, hidden: !m.name }); const me = m.uid === ID.uid;
    return `<div class="cm ${me ? 'mine' : ''}">${avatar(p)}<div><div class="cm-h"><b>${esc(dn(p))}</b>${p.role === 'coach' ? `<span class="tag sm">مدرب</span>` : ''}${p.level ? `<span class="lv sm">${I.bolt}${p.level}</span>` : ''}<small class="mut">${ago(m.ts)}</small></div><div class="cm-t">${esc(m.text)}</div></div></div>`; }).join('') || '<div class="empty">لا توجد رسائل في هذه الغرفة بعد. ابدأ المحادثة 👋</div>';
  if (stick || !box.dataset.init) { box.scrollTop = box.scrollHeight; box.dataset.init = 1; }
}
function nextEv(e) {
  const d = Math.max(0, Math.ceil((new Date(e.date + 'T00:00') - new Date()) / 864e5));
  return `<button class="card next" onclick="go('ev')"><span class="cd"><b class="en">${d}</b><small>يوم</small></span><span><small class="mut">أقرب فعالية</small><b>${SPI[e.s] || ''} ${esc(e.t)}</b><small class="mut">${e.pl ? place(e.pl).n : esc(e.loc)} • ${e.date}</small></span>${I.arrow}</button>`;
}
function footer() {
  return `<footer class="ft"><div class="ft-b"><img src="assets/logo.svg" width="36" height="36" alt=""><div><b class="en">SAUDI SPORTSVERSE</b><small>منصة حائل الرياضية</small></div></div>
  <nav>${[...NAV.slice(0, -1), ['ch', 'التحديات'], ['league', 'الدوري'], ['ai', 'المساعد الذكي'], ['contact', 'تواصل معنا']].map(([k, n]) => `<button onclick="go('${k}')">${n}</button>`).join('')}</nav>
  <a class="btn wa sm" href="${wa(CONFIG.waHello)}" target="_blank" rel="noopener">${WA_ICON} واتساب</a>
  <small class="mut">${CONFIG.showDemo ? 'نسخة تجريبية: بعض الفعاليات والمدربين للعرض. ' : ''}© ${new Date().getFullYear()} SAUDI SPORTSVERSE — حائل</small></footer>`;
}

// ---------- التشغيل ----------
load();
render();
$('wa').href = wa(CONFIG.waHello);
setTimeout(hideSpl, 2400);
sync().then(() => { if (U) { pushProfile(); render(); } });
