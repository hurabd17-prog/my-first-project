'use strict';
/* شاشة الكاشير: تعرض الطلبات لحظياً وتنبّه بصوت لكل طلب جديد */
const FB_VERSION = '10.12.2';
const $ = s => document.querySelector(s);
const MENU = Object.fromEntries(products.map(p => [p.id, p]));
const money = n => new Intl.NumberFormat('en-US').format(n) + ' د.ع';
const STATUS_LABEL = { new: 'جديد', preparing: 'قيد التحضير', ready: 'جاهز', done: 'تم التسليم', cancelled: 'ملغي' };
const NEXT = { new: ['preparing', 'ابدأ التحضير'], preparing: ['ready', 'جاهز'], ready: ['done', 'تم التسليم'] };

let db = null, auth = null, unsub = null, first = true, soundOn = false, audioCtx = null, wake = null, unread = 0;
const baseTitle = document.title;

function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'on') for (const [ev, fn] of Object.entries(v)) el.addEventListener(ev, fn);
    else el.setAttribute(k, v);
  }
  kids.flat().forEach(c => { if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c))); });
  return el;
}
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 3000);
}
function loadScript(src) {
  return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('load')); document.head.appendChild(s); });
}
const ready = () => { const c = window.FIREBASE_CONFIG; return !!(c && c.projectId && c.apiKey && !/PASTE/i.test(c.apiKey + c.projectId)); };

/* ---------- الصوت ---------- */
function beep() {
  if (!soundOn || !audioCtx) return;
  const now = audioCtx.currentTime;
  [880, 1175, 880, 1175].forEach((f, i) => {
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(audioCtx.destination);
    const t0 = now + i * 0.22;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.5, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.2);
    o.start(t0); o.stop(t0 + 0.22);
  });
}
async function keepAwake() {
  try { if ('wakeLock' in navigator) wake = await navigator.wakeLock.request('screen'); } catch (e) {}
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && soundOn) keepAwake(); });
$('#soundBtn').addEventListener('click', () => {
  if (!soundOn) {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    audioCtx.resume(); soundOn = true; $('#soundBtn').textContent = '🔊 الصوت شغّال';
    keepAwake(); beep();
  } else { soundOn = false; $('#soundBtn').textContent = '🔇 فعّل الصوت'; }
});

/* ---------- الدخول ---------- */
function showLogin(msg) {
  $('#appView').hidden = true; $('#loginView').hidden = false; $('#loginError').textContent = msg || '';
  if (unsub) { unsub(); unsub = null; }
}
async function boot() {
  if (!ready()) { showLogin('Firebase غير مضبوط بعد (ملف firebase-config.js).'); return; }
  try {
    const base = `https://www.gstatic.com/firebasejs/${FB_VERSION}`;
    await loadScript(`${base}/firebase-app-compat.js`);
    await loadScript(`${base}/firebase-auth-compat.js`);
    await loadScript(`${base}/firebase-firestore-compat.js`);
    firebase.initializeApp(window.FIREBASE_CONFIG);
    auth = firebase.auth(); db = firebase.firestore();
    db.settings({ experimentalAutoDetectLongPolling: true, merge: true });
  } catch (e) { showLogin('ما كدرنا نتصل بـ Firebase، تأكد من الإنترنت.'); return; }
  auth.onAuthStateChanged(u => { if (u) startApp(); else showLogin(); });
}
$('#loginForm').addEventListener('submit', async e => {
  e.preventDefault(); $('#loginError').textContent = '';
  if (!auth) return;
  try { await auth.signInWithEmailAndPassword($('#emailInput').value.trim(), $('#passInput').value); $('#passInput').value = ''; }
  catch (err) { $('#loginError').textContent = 'البريد أو كلمة السر غير صحيحة'; }
});
$('#logoutBtn').addEventListener('click', () => auth && auth.signOut());

/* ---------- الطلبات ---------- */
let orders = new Map();
function startApp() {
  $('#loginView').hidden = true; $('#appView').hidden = false;
  first = true; orders = new Map();
  const since = firebase.firestore.Timestamp.fromMillis(Date.now() - 18 * 3600e3);
  unsub = db.collection('orders').where('createdAt', '>=', since).orderBy('createdAt', 'desc').limit(150).onSnapshot(snap => {
    $('#conn').textContent = 'متصل'; $('#conn').className = 'conn ok';
    let fresh = 0;
    snap.docChanges().forEach(ch => {
      if (ch.type === 'removed') { orders.delete(ch.doc.id); return; }
      const d = ch.doc.data({ serverTimestamps: 'estimate' });
      if (ch.type === 'added' && !first && d.status === 'new') fresh++;
      orders.set(ch.doc.id, { id: ch.doc.id, ...d });
    });
    if (fresh) { beep(); unread += fresh; document.title = `(${unread}) طلب جديد | الكاشير`; toast(`🔔 طلب جديد (${fresh})`); }
    first = false; render();
  }, err => {
    $('#conn').textContent = 'غير متصل'; $('#conn').className = 'conn bad';
    if (err && err.code === 'permission-denied') { showLogin('هذا الحساب ما عنده صلاحية الكاشير.'); auth.signOut(); }
  });
}
window.addEventListener('focus', () => { unread = 0; document.title = baseTitle; });

function fmtTime(o) {
  const t = o.createdAt && o.createdAt.toDate ? o.createdAt.toDate() : new Date();
  return t.toLocaleTimeString('ar-IQ', { hour: '2-digit', minute: '2-digit' });
}
function card(o) {
  const items = (Array.isArray(o.items) ? o.items : []).slice(0, 30).map(i => {
    const p = MENU[i && i.id]; const q = Math.min(20, Math.max(1, parseInt(i && i.qty, 10) || 1));
    return { name: p ? p.name : String(i && i.id || '؟').slice(0, 40), qty: q, line: p ? p.price * q : 0 };
  });
  const total = items.reduce((s, i) => s + i.line, 0);
  const acts = h('div', { class: 'acts' });
  if (NEXT[o.status]) {
    acts.append(h('button', { class: 'btn gold', type: 'button', on: { click: () => setStatus(o.id, NEXT[o.status][0]) } }, NEXT[o.status][1]));
    acts.append(h('button', { class: 'btn cancel', type: 'button', on: { click: () => { if (confirm('إلغاء هذا الطلب؟')) setStatus(o.id, 'cancelled'); } } }, 'إلغاء'));
  }
  return h('article', { class: 'order ' + o.status },
    h('div', { class: 'head' }, h('span', { class: 'table' }, 'طاولة ' + String(o.table || '؟').slice(0, 10)), h('span', { class: 'code' }, '#' + o.id.slice(-4).toUpperCase())),
    h('div', { class: 'meta' }, fmtTime(o) + (o.name ? ' · ' + String(o.name).slice(0, 40) : '') + ' · ' + (STATUS_LABEL[o.status] || '')),
    h('ul', {}, items.map(i => h('li', {}, h('span', {}, i.name), h('b', {}, '×' + i.qty)))),
    o.note ? h('div', { class: 'note' }, '📝 ' + String(o.note).slice(0, 200)) : null,
    h('div', { class: 'total' }, h('span', {}, 'المجموع'), h('span', {}, money(total))),
    acts);
}
function render() {
  const all = [...orders.values()].sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0));
  const by = s => all.filter(o => o.status === s);
  const fill = (id, list) => { const el = $(id); el.replaceChildren(...list.map(card)); };
  const nw = by('new').reverse(), pr = by('preparing').reverse(), rd = by('ready').reverse();
  const dn = all.filter(o => o.status === 'done' || o.status === 'cancelled');
  fill('#colNew', nw); fill('#colPrep', pr); fill('#colReady', rd); fill('#colDone', dn);
  $('#cNew').textContent = nw.length; $('#cPrep').textContent = pr.length; $('#cReady').textContent = rd.length; $('#cDone').textContent = dn.length;
  $('#empty').hidden = nw.length + pr.length + rd.length > 0;
}
async function setStatus(id, status) {
  try { await db.collection('orders').doc(id).update({ status }); }
  catch (e) { toast('ما انحفظ التغيير، تأكد من الاتصال'); }
}
boot();
