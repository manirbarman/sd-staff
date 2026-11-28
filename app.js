/* SD Interiors staff web app (iPhone / any browser). Same Google Sheet backend as the Android app. */
'use strict';

const API = 'https://script.google.com/macros/s/AKfycbzxpm2DZhNYsMUQhu4RqMjAlHzEQ8OE8ypiFDbDjdjNHj_67ru2Edq-Fl6Hs7ux1Sut/exec';

const ICON = {
  clock: 'M11.99,2C6.47,2 2,6.48 2,12s4.47,10 9.99,10C17.52,22 22,17.52 22,12S17.52,2 11.99,2zM12,20c-4.42,0 -8,-3.58 -8,-8s3.58,-8 8,-8 8,3.58 8,8 -3.58,8 -8,8zM12.5,7H11v6l5.25,3.15 0.75,-1.23 -4.5,-2.67z',
  calendar: 'M20,3h-1V1h-2v2H7V1H5v2H4c-1.1,0 -2,0.9 -2,2v16c0,1.1 0.9,2 2,2h16c1.1,0 2,-0.9 2,-2V5c0,-1.1 -0.9,-2 -2,-2zM20,21H4V8h16v13z',
  wallet: 'M21,18v1c0,1.1 -0.9,2 -2,2H5c-1.11,0 -2,-0.9 -2,-2V5c0,-1.1 0.89,-2 2,-2h14c1.1,0 2,0.9 2,2v1h-9c-1.11,0 -2,0.9 -2,2v8c0,1.1 0.89,2 2,2h9zM12,16h10V8H12v8zM16,13.5c-0.83,0 -1.5,-0.67 -1.5,-1.5s0.67,-1.5 1.5,-1.5 1.5,0.67 1.5,1.5 -0.67,1.5 -1.5,1.5z',
  person: 'M12,12c2.21,0 4,-1.79 4,-4s-1.79,-4 -4,-4 -4,1.79 -4,4 1.79,4 4,4zM12,14c-2.67,0 -8,1.34 -8,4v2h16v-2c0,-2.66 -5.33,-4 -8,-4z',
  note: 'M14,2H6c-1.1,0 -1.99,0.9 -1.99,2L4,20c0,1.1 0.89,2 1.99,2H18c1.1,0 2,-0.9 2,-2V8l-6,-6zM16,18H8v-2h8v2zM16,14H8v-2h8v2zM13,9V3.5L18.5,9H13z',
  receipt: 'M18,17H6v-2h12v2zM18,13H6v-2h12v2zM18,9H6V7h12v2zM3,22l1.5,-1.5L6,22l1.5,-1.5L9,22l1.5,-1.5L12,22l1.5,-1.5L15,22l1.5,-1.5L18,22l1.5,-1.5L21,22V2l-1.5,1.5L18,2l-1.5,1.5L15,2l-1.5,1.5L12,2l-1.5,1.5L9,2 7.5,3.5 6,2 4.5,3.5 3,2v20z',
  star: 'M12,17.27L18.18,21l-1.64,-7.03L22,9.24l-7.19,-0.61L12,2 9.19,8.63 2,9.24l5.46,4.73L5.82,21z',
  place: 'M12,2C8.13,2 5,5.13 5,9c0,5.25 7,13 7,13s7,-7.75 7,-13c0,-3.87 -3.13,-7 -7,-7zM12,11.5c-1.38,0 -2.5,-1.12 -2.5,-2.5s1.12,-2.5 2.5,-2.5 2.5,1.12 2.5,2.5 -1.12,2.5 -2.5,2.5z',
  check: 'M12,2C6.48,2 2,6.48 2,12s4.48,10 10,10 10,-4.48 10,-10S17.52,2 12,2zM10,17l-5,-5 1.41,-1.41L10,14.17l7.59,-7.59L19,8l-9,9z',
  logout: 'M17,7l-1.41,1.41L18.17,11H8v2h10.17l-2.58,2.58L17,17l5,-5zM4,5h8V3H4c-1.1,0 -2,0.9 -2,2v14c0,1.1 0.9,2 2,2h8v-2H4V5z',
  back: 'M20,11H7.83l5.59,-5.59L12,4l-8,8 8,8 1.41,-1.41L7.83,13H20v-2z',
  group: 'M16,11c1.66,0 2.99,-1.34 2.99,-3S17.66,5 16,5c-1.66,0 -3,1.34 -3,3s1.34,3 3,3zM8,11c1.66,0 2.99,-1.34 2.99,-3S9.66,5 8,5C6.34,5 5,6.34 5,8s1.34,3 3,3zM8,13c-2.33,0 -7,1.17 -7,3.5V19h14v-2.5c0,-2.33 -4.67,-3.5 -7,-3.5zM16,13c-0.29,0 -0.62,0.02 -0.97,0.05 1.16,0.84 1.97,1.97 1.97,3.45V19h6v-2.5c0,-2.33 -4.67,-3.5 -7,-3.5z',
  map: 'M20.5,3l-0.16,0.03L15,5.1 9,3 3.36,4.9c-0.21,0.07 -0.36,0.25 -0.36,0.48V20.5c0,0.28 0.22,0.5 0.5,0.5l0.16,-0.03L9,18.9l6,2.1 5.64,-1.9c0.21,-0.07 0.36,-0.25 0.36,-0.48V3.5c0,-0.28 -0.22,-0.5 -0.5,-0.5zM15,19l-6,-2.11V5l6,2.11V19z',
  camera: 'M9,2L7.17,4H4c-1.1,0 -2,0.9 -2,2v12c0,1.1 0.9,2 2,2h16c1.1,0 2,-0.9 2,-2V6c0,-1.1 -0.9,-2 -2,-2h-3.17L15,2H9zM12,17c-2.76,0 -5,-2.24 -5,-5s2.24,-5 5,-5 5,2.24 5,5 -2.24,5 -5,5z',
  dashboard: 'M3,13h8V3H3v10zM3,21h8v-6H3v6zM13,21h8V11h-8v10zM13,3v6h8V3h-8z',
  grid: 'M4,8h4V4H4v4zM10,20h4v-4h-4v4zM4,20h4v-4H4v4zM4,14h4v-4H4v4zM10,14h4v-4h-4v4zM16,4v4h4V4h-4zM10,8h4V4h-4v4zM16,14h4v-4h-4v4zM16,20h4v-4h-4v4z'
};
const icon = (n, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24"><path d="${ICON[n]}"/></svg>`;

// ------------------------------------------------------------------ small helpers

const app = document.getElementById('app');
const store = {
  get: k => { try { return localStorage.getItem('sd_' + k) || ''; } catch (e) { return ''; } },
  set: (k, v) => { try { localStorage.setItem('sd_' + k, v); } catch (e) {} },
  del: k => { try { localStorage.removeItem('sd_' + k); } catch (e) {} }
};
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => ('0' + n).slice(-2);
const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => ymd(new Date());
const thisMonth = () => today().slice(0, 7);
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const monthName = m => MONTHS[Number(m.slice(5, 7)) - 1] + ' ' + m.slice(0, 4);
const shiftMonth = (m, n) => { const d = new Date(Number(m.slice(0, 4)), Number(m.slice(5, 7)) - 1 + n, 1); return ymd(d).slice(0, 7); };
const addDays = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return ymd(d); };
const niceDate = s => new Date(s + 'T12:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const rupees = v => (Number(v) < 0 ? '-' : '') + '₹ ' + Math.abs(Math.round(Number(v) || 0)).toLocaleString('en-IN');
const initials = n => (String(n).trim().split(/\s+/).map(p => p[0] || '').join('').slice(0, 2) || 'SD').toUpperCase();
const isAdmin = () => store.get('role') === 'admin';
const isMaster = () => isAdmin() && store.get('level') !== 'Supervisor';
const hello = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };

function deviceId() {
  let id = store.get('device');
  if (!id) { id = 'web-' + Math.random().toString(36).slice(2) + Date.now().toString(36); store.set('device', id); }
  return id;
}

function toast(m) {
  const t = document.getElementById('toast');
  t.textContent = m;
  t.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove('show'), 2600);
}

function busy(on, text) {
  document.getElementById('busyText').textContent = text || 'Please wait...';
  document.getElementById('busy').style.display = on ? 'flex' : 'none';
}

function pill(s) {
  const ok = ['Approved', 'Active', 'On duty', 'Present', 'Marked present', 'Paid'];
  const bad = ['Rejected', 'Inactive', 'Location OFF', 'Absent', 'Not punched', 'Pending pay'];
  const warn = ['Pending', 'Half day', 'Leave', 'On leave', 'Part paid'];
  const cls = ok.includes(s) ? 'p-ok' : bad.includes(s) ? 'p-bad' : warn.includes(s) ? 'p-warn' : 'p-mut';
  return s ? `<span class="pill ${cls}">${esc(s)}</span>` : '';
}

/** Bottom sheet. Returns {el, close}. */
function sheet(html) {
  const m = document.createElement('div');
  m.className = 'modal';
  m.innerHTML = `<div class="sheet">${html}</div>`;
  document.body.appendChild(m);
  const close = () => m.remove();
  m.addEventListener('click', e => { if (e.target === m) close(); });
  m.querySelectorAll('[data-close]').forEach(b => b.onclick = close);
  return { el: m, close };
}

function ask(msg) {
  return new Promise(res => {
    const s = sheet(`<div style="font-size:16px;margin:4px 2px 4px">${esc(msg)}</div>
      <div class="row"><button class="btn navy" data-no style="background:#EEF2F7;color:#1B2638">No</button><button class="btn" data-yes>Yes</button></div>`);
    s.el.querySelector('[data-yes]').onclick = () => { s.close(); res(true); };
    s.el.querySelector('[data-no]').onclick = () => { s.close(); res(false); };
  });
}

function alertBox(msg) {
  sheet(`<div style="font-size:16px;margin:4px 2px">${esc(msg)}</div><button class="btn" data-close>OK</button>`);
}

// ------------------------------------------------------------------ server

async function api(action, body) {
  body = Object.assign({}, body || {}, { action: action });
  const t = store.get('token');
  if (t) body.token = t;
  let res;
  try {
    const r = await fetch(API, { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'text/plain;charset=utf-8' } });
    res = await r.json();
  } catch (e) {
    throw new Error('No internet or server busy. Try again.');
  }
  if (!res.ok) {
    const m = String(res.error || 'Something went wrong');
    if (/log in again|not active/i.test(m) && t) { logout(m); throw new Error(m); }
    throw new Error(m);
  }
  return res;
}

/** Runs a server call with the busy overlay and shows errors. */
async function run(text, fn) {
  if (text) busy(true, text);
  try { return await fn(); } catch (e) { alertBox(e.message); return null; } finally { if (text) busy(false); }
}

// ------------------------------------------------------------------ screens

let backFn = null;

/** Builds a screen. opts: {title, sub, back, tab}. Returns the page element. */
function screen(opts) {
  stopMaps();
  backFn = opts.back || null;
  let html = '';
  if (opts.title) {
    html += `<div class="bar">${opts.back ? `<button class="iconbtn" id="backBtn">${icon('back')}</button>` : '<span style="width:6px"></span>'}
      <div class="t"><b>${esc(opts.title)}</b>${opts.sub ? `<small>${esc(opts.sub)}</small>` : ''}</div></div>`;
  }
  html += `<div class="page${opts.title ? '' : ' top'}" id="page"></div>`;
  if (opts.tab != null) html += navHtml(opts.tab);
  app.innerHTML = html;
  document.querySelector('meta[name=theme-color]').content = opts.title ? '#0F1F4B' : '#ffffff';
  if (opts.back) document.getElementById('backBtn').onclick = opts.back;
  app.querySelectorAll('.nav button').forEach(b => b.onclick = () => NAV()[Number(b.dataset.i)][2]());
  window.scrollTo(0, 0);
  return document.getElementById('page');
}

function NAV() {
  return isAdmin()
    ? [['dashboard', 'Home', adminHome], ['check', 'Today', todayBoard], ['group', 'Staff', staffList], ['grid', 'More', adminMore]]
    : [['clock', 'Home', staffHome], ['calendar', 'Attendance', () => calendar(null, null, thisMonth())], ['wallet', 'Advance', myAdvances], ['person', 'Profile', profile]];
}

function navHtml(sel) {
  return `<div class="nav">${NAV().map((n, i) => `<button data-i="${i}" class="${i === sel ? 'on' : ''}">${icon(n[0])}<span>${n[1]}</span></button>`).join('')}</div>`;
}

const add = (page, html) => { page.insertAdjacentHTML('beforeend', html); return page.lastElementChild; };
const on = (root, sel, fn) => root.querySelectorAll(sel).forEach(el => el.onclick = e => fn(el, e));

function goHome() {
  if (!store.get('token')) return login();
  return isAdmin() ? adminHome() : staffHome();
}

function logout(msg) {
  stopTracking();
  ['token', 'role', 'id', 'name', 'level'].forEach(store.del);
  login(msg);
}

async function askLogout() {
  if (!(await ask('Log out of this phone?'))) return;
  await run('Logging out...', () => api('logout').catch(() => null));
  logout();
}

// ------------------------------------------------------------------ login (Option A)

function plain() {
  stopMaps();
  backFn = null;
  app.innerHTML = '<div class="page top" id="page" style="display:flex;flex-direction:column;justify-content:center;min-height:100vh;padding:28px"></div>';
  document.querySelector('meta[name=theme-color]').content = '#ffffff';
  return document.getElementById('page');
}

function bigLogo(page, title, sub) {
  add(page, `<div><img class="logo" src="icon-192.png" alt=""><h1>${esc(title)}</h1><div class="muted center" style="margin-bottom:18px">${esc(sub)}</div></div>`);
}

function login(msg) {
  const p = plain();
  bigLogo(p, 'SD Interiors', 'Staff attendance');
  add(p, `<div>${msg ? `<div class="center" style="color:var(--bad);margin-bottom:6px">${esc(msg)}</div>` : ''}
    <label class="f">Mobile number</label><input id="ph" type="tel" inputmode="numeric" placeholder="10-digit number" value="${esc(store.get('phone'))}">
    <button class="btn" id="go">Get OTP</button><div class="link" id="su">New here? Create account</div></div>`);
  p.querySelector('#go').onclick = async () => {
    const ph = p.querySelector('#ph').value.replace(/\D/g, '').slice(-10);
    if (ph.length !== 10) return alertBox('Enter your 10-digit mobile number.');
    store.set('phone', ph);
    const r = await run('Sending code...', () => api('sendOtp', { phone: ph }));
    if (r) otp(ph, r.sentBy || '');
  };
  p.querySelector('#su').onclick = signup;
}

function otp(phone, sentBy) {
  const p = plain();
  bigLogo(p, 'Enter code', sentBy.indexOf('WhatsApp') === 0 ? 'Sent on WhatsApp to +91 ' + phone : 'Ask your admin for your 6-digit code');
  add(p, `<div><label class="f">6-digit code</label><input id="code" type="tel" inputmode="numeric" maxlength="6" autocomplete="one-time-code">
    <button class="btn" id="go">Log in</button><div class="link" id="re">Send a new code</div><div class="link" id="ch" style="color:var(--muted)">Change number</div></div>`);
  p.querySelector('#go').onclick = async () => {
    const code = p.querySelector('#code').value.trim();
    if (code.length !== 6) return alertBox('Enter the 6-digit code.');
    const r = await run('Logging in...', () => api('verifyOtp', { phone: phone, code: code, deviceId: deviceId() }));
    if (!r) return;
    store.set('token', r.token); store.set('role', r.role); store.set('id', r.id); store.set('name', r.name); store.set('level', r.level || '');
    goHome();
  };
  p.querySelector('#re').onclick = async () => { if (await run('Sending code...', () => api('sendOtp', { phone: phone }))) toast('New code sent'); };
  p.querySelector('#ch').onclick = () => login();
}

async function signup() {
  const r = await run('Loading...', () => api('admins'));
  if (!r) return;
  let selfie = null;
  const p = plain();
  bigLogo(p, 'Create account', 'Your admin will approve it');
  add(p, `<div><label class="f">Full name</label><input id="nm" autocapitalize="words">
    <label class="f">Mobile number</label><input id="ph" type="tel" inputmode="numeric">
    <label class="f">Master admin</label><select id="ad"><option value="">Choose your admin</option>${r.admins.map(a => `<option value="${esc(a.id)}">${esc(a.name)}</option>`).join('')}</select>
    <button class="sm" id="sf">Take selfie</button><span id="sfl" style="color:var(--ok)"></span>
    <button class="btn" id="go">Create account</button><div class="link" id="li">Already registered? Log in</div></div>`);
  p.querySelector('#sf').onclick = async () => {
    const b = await selfieCam('Sign-up selfie', 'Take selfie', 'var(--blue)');
    if (b) { selfie = b; p.querySelector('#sfl').textContent = ' Selfie added ✓'; }
  };
  p.querySelector('#li').onclick = () => login();
  p.querySelector('#go').onclick = async () => {
    const nm = p.querySelector('#nm').value.trim(), ph = p.querySelector('#ph').value.replace(/\D/g, '').slice(-10), ad = p.querySelector('#ad').value;
    if (!nm) return alertBox('Enter your name.');
    if (ph.length !== 10) return alertBox('Enter your 10-digit mobile number.');
    if (!ad) return alertBox('Choose your master admin.');
    if (!selfie) return alertBox('Take a selfie first.');
    const res = await run('Creating account...', () => api('signup', { name: nm, phone: ph, adminId: ad, deviceId: deviceId(), selfieBase64: selfie }));
    if (!res) return;
    store.set('phone', ph);
    const q = plain();
    bigLogo(q, 'Thank you!', 'Your employee ID is ' + res.employeeId);
    add(q, `<div><div class="center">${esc(p.querySelector('#ad').selectedOptions[0].text)} will approve your account. After that, log in with your mobile number.</div><button class="btn" id="go">Go to login</button></div>`);
    q.querySelector('#go').onclick = () => login();
  };
}

// ------------------------------------------------------------------ location and camera

function getFix(timeoutMs, maxAge) {
  return new Promise(res => {
    if (!navigator.geolocation) return res(null);
    navigator.geolocation.getCurrentPosition(
      p => res({ lat: p.coords.latitude, lng: p.coords.longitude, accuracy: Math.round(p.coords.accuracy), time: new Date(p.timestamp).toISOString(), ts: Date.now() }),
      () => res(null),
      { enableHighAccuracy: true, timeout: timeoutMs || 10000, maximumAge: maxAge == null ? 30000 : maxAge });
  });
}
let lastFix = null;

/** Scales an image (file or canvas) to max 1024 px and returns base64 JPEG without the prefix. */
function toJpeg(src) {
  return new Promise((resolve, reject) => {
    const draw = img => {
      const s = Math.min(1, 1024 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL('image/jpeg', 0.75).split(',')[1]);
    };
    if (src instanceof HTMLCanvasElement) return draw(src);
    const url = URL.createObjectURL(src);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); draw(img); };
    img.onerror = () => reject(new Error('Could not read the photo'));
    img.src = url;
  });
}

/** Opens the phone camera (back camera for site photos and bills). */
function pickPhoto(front) {
  return new Promise(res => {
    const i = document.createElement('input');
    i.type = 'file'; i.accept = 'image/*'; i.setAttribute('capture', front ? 'user' : 'environment');
    i.style.display = 'none';
    document.body.appendChild(i);
    i.onchange = async () => { const f = i.files[0]; i.remove(); res(f ? await toJpeg(f).catch(() => null) : null); };
    i.click();
  });
}

/** Full-screen front camera like the Android app. Falls back to the phone camera. */
function selfieCam(title, btnText, color) {
  return new Promise(async res => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return res(await pickPhoto(true));
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 } }, audio: false });
    } catch (e) {
      return res(await pickPhoto(true));
    }
    const box = document.createElement('div');
    box.className = 'cam';
    box.innerHTML = `<video playsinline autoplay muted></video>
      <div class="top"><button class="iconbtn" id="cx">${icon('back')}</button><b style="flex:1;text-align:center">${esc(title)}</b>${icon('camera')}</div>
      <div class="bot"><div>Keep your face inside the screen</div><button class="btn" id="shoot" style="background:${color}">${esc(btnText)}</button></div>`;
    document.body.appendChild(box);
    const v = box.querySelector('video');
    v.srcObject = stream;
    const stop = () => { stream.getTracks().forEach(t => t.stop()); box.remove(); };
    box.querySelector('#cx').onclick = () => { stop(); res(null); };
    box.querySelector('#shoot').onclick = async () => {
      const c = document.createElement('canvas');
      c.width = v.videoWidth || 720; c.height = v.videoHeight || 960;
      c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
      stop();
      res(await toJpeg(c));
    };
  });
}

// Live location while the app is open and the person is on duty (iPhone stops this when the app is closed).
let watchId = null, buffer = [], lastSend = 0;
function startTracking() {
  if (watchId != null || !navigator.geolocation) return;
  watchId = navigator.geolocation.watchPosition(p => {
    if (p.coords.accuracy > 150) return;
    buffer.push({ time: new Date(p.timestamp).toISOString(), lat: p.coords.latitude, lng: p.coords.longitude, accuracy: Math.round(p.coords.accuracy) });
    if (Date.now() - lastSend > 5 * 60000) sendPings();
  }, () => {}, { enableHighAccuracy: true, maximumAge: 60000 });
}
function stopTracking() {
  if (watchId != null) navigator.geolocation.clearWatch(watchId);
  watchId = null;
  sendPings();
}
async function sendPings() {
  if (!buffer.length || !store.get('token')) return;
  const batch = buffer.splice(0, buffer.length);
  lastSend = Date.now();
  try { await api('pings', { points: batch }); } catch (e) { buffer = batch.concat(buffer).slice(-2000); }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') sendPings(); });

// ------------------------------------------------------------------ maps (Leaflet + OpenStreetMap)

let maps = [];
function stopMaps() { maps.forEach(m => { try { m.remove(); } catch (e) {} }); maps = []; }

function drawMap(el, pts, line) {
  if (!window.L || !pts.length) return;
  const m = L.map(el, { zoomControl: false, attributionControl: true });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(m);
  const ll = pts.map(p => [p[0], p[1]]);
  if (line && ll.length > 1) {
    L.polyline(ll, { color: '#3D9BE9', weight: 5 }).addTo(m);
    L.circleMarker(ll[0], { radius: 9, color: '#fff', fillColor: '#2E8B57', fillOpacity: 1, weight: 3 }).addTo(m);
    L.circleMarker(ll[ll.length - 1], { radius: 9, color: '#fff', fillColor: '#D9534F', fillOpacity: 1, weight: 3 }).addTo(m);
  } else {
    pts.forEach((p, i) => L.circleMarker([p[0], p[1]], { radius: 10, color: '#fff', fillColor: '#3D9BE9', fillOpacity: 1, weight: 3 })
      .addTo(m).bindTooltip(p[2] || String(i + 1), { permanent: pts.length > 1, direction: 'top', offset: [0, -8] }));
  }
  if (ll.length === 1) m.setView(ll[0], 17); else m.fitBounds(ll, { padding: [24, 24] });
  maps.push(m);
}

// ------------------------------------------------------------------ staff home (Option A)

let clockTimer = null;
async function staffHome() {
  const p = screen({ tab: 0 });
  add(p, `<div class="row"><div class="grow"><div class="muted">${hello()}</div><div style="font-size:22px;font-weight:600">${esc(store.get('name'))}</div></div>
    <img src="icon-192.png" style="width:44px;height:44px;border-radius:12px" alt=""></div>`);
  add(p, `<div class="muted center" style="margin-top:26px">${new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}</div>`);
  const clock = add(p, '<div class="clock"></div>');
  const tick = () => { const d = new Date(); clock.textContent = pad(d.getHours() % 12 || 12) + ':' + pad(d.getMinutes()); };
  tick(); clearInterval(clockTimer); clockTimer = setInterval(tick, 10000);
  const ring = add(p, `<div class="ring"><button class="punch" id="punch">${icon('clock')}<span>Loading...</span></button></div>`);
  const loc = add(p, `<div class="loc">${icon('place')}<span>Checking your location...</span></div>`);
  add(p, '<div class="center" style="color:var(--blue);font-size:12px;margin-top:2px">Tap to refresh location</div>');
  const tri = add(p, '<div class="tri"><div><b id="tin">--:--</b><span>In</span></div><div><b id="tout">--:--</b><span>Out</span></div><div><b id="thr">0 h</b><span>Worked</span></div></div>');
  const notice = add(p, '<div></div>');
  const checkLoc = async () => {
    loc.innerHTML = `${icon('place')}<span>Checking your location...</span>`; loc.style.color = 'var(--muted)';
    const f = await getFix(10000, 30000);
    if (!f) { loc.innerHTML = `${icon('place')}<span>Location not found. Allow location for this site in Settings.</span>`; loc.style.color = 'var(--bad)'; return; }
    lastFix = f;
    try {
      const r = await api('where', { lat: f.lat, lng: f.lng });
      loc.innerHTML = `${icon('place')}<span>${esc(r.text)} (±${f.accuracy} m)</span>`;
      loc.style.color = r.inside ? 'var(--ok)' : 'var(--bad)';
    } catch (e) { loc.innerHTML = `${icon('place')}<span>${esc(e.message)}</span>`; }
  };
  loc.onclick = checkLoc;
  p.querySelector('.loc + div').onclick = checkLoc;
  checkLoc();
  try {
    const r = await api('me');
    const btn = ring.querySelector('#punch');
    const onDuty = !!r.onDuty;
    btn.classList.toggle('out', onDuty);
    btn.querySelector('span').textContent = onDuty ? 'Punch Out' : 'Punch In';
    btn.onclick = () => punch(onDuty ? 'OUT' : 'IN');
    if (onDuty) startTracking(); else stopTracking();
    let first = null, last = null;
    (r.today || []).forEach(x => { if (!first && x.type === 'IN') first = x.time; if (x.type === 'OUT') last = x.time; });
    if (first) tri.querySelector('#tin').textContent = first;
    if (last) tri.querySelector('#tout').textContent = last;
    tri.querySelector('#thr').textContent = onDuty ? 'On duty' : last ? 'Done' : '0 h';
  } catch (e) { toast(e.message); }
  try {
    const n = await api('announcements');
    if (n.notices && n.notices.length) {
      const x = n.notices[0];
      const b = add(notice, `<div class="banner"><b>📢 ${esc(x.title || 'Notice')}</b>${x.message ? `<div style="margin-top:4px">${esc(x.message)}</div>` : ''}</div>`);
      b.onclick = notices;
    }
  } catch (e) {}
}

async function punch(type) {
  const fixP = getFix(10000, 30000);
  const b64 = await selfieCam('Selfie Attendance: ' + (type === 'IN' ? 'Punch In' : 'Punch Out'), type === 'IN' ? 'Punch In' : 'Punch Out',
    type === 'IN' ? 'var(--blue)' : 'var(--navy)');
  if (!b64) return;
  const r = await run('Saving punch...', async () => {
    let f = await fixP;
    if (!f && lastFix && Date.now() - lastFix.ts < 120000) f = lastFix;
    const body = { type: type, time: f ? f.time : new Date().toISOString(), selfieBase64: b64 };
    if (f) { body.lat = f.lat; body.lng = f.lng; body.accuracy = f.accuracy; }
    return api('punch', body);
  });
  if (!r) return;
  if (type === 'IN') { startTracking(); toast('Punched in' + (r.site ? ' at ' + r.site : '')); } else { stopTracking(); toast('Punched out'); }
  staffHome();
}

// ------------------------------------------------------------------ attendance calendar

function dayColor(d) {
  if (d.status === 'Present') return d.value > 1 ? ['#3D9BE9', '#fff'] : ['#1E7A46', '#fff'];
  if (d.status === 'Half day') return ['#CDEBD8', '#1B2638'];
  if (d.status === 'Absent') return ['#C0392B', '#fff'];
  if (d.status === 'Leave') return ['#FFE7A8', '#1B2638'];
  if (d.status === 'Weekly off' || d.status === 'Holiday') return ['#E6EAF0', '#1B2638'];
  return ['#F4F6F9', d.status === 'Future' ? '#B8C2D0' : '#1B2638'];
}

async function calendar(empId, name, month) {
  const mine = !empId;
  const p = screen(mine ? { title: 'My Attendance', sub: monthName(month), tab: 1 }
    : { title: name || 'Attendance', sub: monthName(month), back: staffList });
  add(p, `<div class="row" style="margin-top:6px"><button class="sm" id="pv">‹ Prev</button><div class="grow center" style="font-weight:600">${monthName(month)}</div><button class="sm" id="nx">Next ›</button></div>`);
  p.querySelector('#pv').onclick = () => calendar(empId, name, shiftMonth(month, -1));
  p.querySelector('#nx').onclick = () => calendar(empId, name, shiftMonth(month, 1));
  const body = add(p, '<div><div class="muted" style="padding:14px 4px">Loading...</div></div>');
  const r = await run(null, () => mine ? api('myAttendance', { month }) : api('staffAttendance', { employeeId: empId, month }));
  if (!r) return;
  const t = r.tally;
  let html = `<div class="tiles"><div class="tile"><b style="color:var(--ok)">${t.Present}</b><span>Present</span></div><div class="tile"><b style="color:var(--warn)">${t['Half day']}</b><span>Half</span></div>
    <div class="tile"><b style="color:var(--bad)">${t.Absent}</b><span>Absent</span></div><div class="tile"><b style="color:var(--blue)">${t.OT}</b><span>Overtime</span></div></div><div class="cal">`;
  html += ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => `<div class="h">${d}</div>`).join('');
  const lead = r.days.length ? r.days[0].dow : 0;
  for (let i = 0; i < lead; i++) html += '<div></div>';
  const td = today();
  r.days.forEach((d, i) => {
    const [bg, fg] = dayColor(d);
    html += `<div class="d${d.date === td ? ' today' : ''}${d.status === 'Future' ? ' fut' : ''}" data-i="${i}" style="background:${bg};color:${fg}">${d.day}</div>`;
  });
  html += `</div><div class="muted" style="font-size:11px;margin:8px 2px 0">Green present · light green half day · blue overtime · red absent · yellow leave · grey off</div>
    <div id="detail"><div class="muted" style="padding:14px 4px">Tap a date to see punch times, places and the route.</div></div>`;
  body.innerHTML = html;
  on(body, '.d:not(.fut)', el => {
    body.querySelectorAll('.d.sel').forEach(x => x.classList.remove('sel'));
    el.classList.add('sel');
    dayDetail(body.querySelector('#detail'), r.days[Number(el.dataset.i)], empId, name);
  });
}

function dayDetail(box, d, empId, name) {
  stopMaps();
  const pts = [];
  let html = `<div class="card"><div class="row"><h2 class="grow">${niceDate(d.date)}</h2>${pill(d.status)}</div>${d.detail ? `<div class="muted" style="margin-top:4px">${esc(d.detail)}</div>` : ''}`;
  if (!d.punches.length) html += '<div class="muted" style="margin-top:8px">No punches on this day.</div>';
  d.punches.forEach(x => {
    const has = x.lat !== '' && x.lat != null && Number(x.lat) !== 0;
    if (has) pts.push([Number(x.lat), Number(x.lng), (x.type === 'IN' ? 'In ' : 'Out ') + x.time]);
    html += `<div class="row" style="margin-top:10px"><span style="color:${x.type === 'IN' ? 'var(--ok)' : 'var(--navy)'}">${icon(x.type === 'IN' ? 'check' : 'logout')}</span>
      <div class="grow"><b>${x.type === 'IN' ? 'Punch in' : 'Punch out'} ${esc(x.time)}</b>${x.manual ? ' <span class="muted">(added by admin)</span>' : ''}
      <div class="muted">${esc(x.site || '')}${has ? (x.site ? ' · ' : '') + Number(x.lat).toFixed(5) + ', ' + Number(x.lng).toFixed(5) : ''}</div></div>
      ${has ? `<a class="sm" style="margin:0" target="_blank" href="https://www.google.com/maps?q=${x.lat},${x.lng}">Map</a>` : ''}</div>`;
  });
  if (pts.length) html += '<div class="map" id="dmap"></div>';
  if (d.punches.length) html += '<button class="btn" id="rt">See the route travelled</button>';
  if (isAdmin() && empId) html += '<button class="btn navy" id="fx">Fix this day</button>';
  html += '</div>';
  box.innerHTML = html;
  if (pts.length) drawMap(box.querySelector('#dmap'), pts, false);
  const rt = box.querySelector('#rt');
  if (rt) rt.onclick = () => route(empId, name, d.date);
  const fx = box.querySelector('#fx');
  if (fx) fx.onclick = () => fixSheet(empId, name, d.date, () => calendar(empId, name, d.date.slice(0, 7)));
}

async function route(empId, name, date) {
  const r = await run('Loading route...', () => api('route', empId ? { employeeId: empId, date } : { date }));
  if (!r) return;
  const p = screen({ title: 'Route · ' + date, sub: name || '', back: () => calendar(empId, name, date.slice(0, 7)) });
  add(p, `<div class="tiles"><div class="tile"><b style="color:var(--blue)">${r.km}</b><span>km travelled</span></div><div class="tile"><b>${r.stops.length}</b><span>stops (5+ min)</span></div></div>`);
  if (!r.points.length) add(p, '<div class="muted" style="padding:12px 4px">No location points for this day. The route is recorded only while on duty with location on.</div>');
  else {
    const m = add(p, '<div class="map" style="height:300px"></div>');
    drawMap(m, r.points.map(x => [x.lat, x.lng]), true);
    add(p, '<div class="muted" style="font-size:12px;margin:4px">Green = start · Red = end</div>');
    const step = Math.max(1, Math.floor(r.points.length / 20));
    let url = 'https://www.google.com/maps/dir';
    for (let i = 0; i < r.points.length; i += step) url += '/' + r.points[i].lat + ',' + r.points[i].lng;
    url += '/' + r.points[r.points.length - 1].lat + ',' + r.points[r.points.length - 1].lng;
    add(p, `<a class="btn" style="text-decoration:none" target="_blank" href="${url}">Open route in Google Maps</a>`);
  }
  if (isAdmin() && empId) {
    const c = add(p, `<div class="card"><h2>Bike expense</h2><div class="muted">${r.km} km × ₹${r.rate} per km</div><div class="money" style="color:var(--blue)">${rupees(r.bike)}</div>
      ${r.bike > 0 ? '<button class="btn" id="te">Add as travel expense</button>' : ''}<div class="muted" style="margin-top:8px;font-size:12px">Change the rate in the sheet: Settings → Bike rate per km.</div></div>`);
    const te = c.querySelector('#te');
    if (te) te.onclick = async () => {
      if (!(await ask(`Add ${rupees(r.bike)} travel expense for ${name}? It will be paid with this month's salary.`))) return;
      if (await run('Saving...', () => api('addTravelExpense', { employeeId: empId, date, km: r.km, amount: r.bike }))) toast('Travel expense added');
    };
  }
  if (r.stops.length) {
    add(p, '<div class="sec">Stops</div>');
    r.stops.forEach(s => add(p, `<div class="card row"><b class="grow">${esc(s.start)} · ${esc(s.minutes)} min</b>${s.map ? `<a class="sm" style="margin:0" target="_blank" href="${esc(s.map)}">Map</a>` : ''}</div>`));
  }
}

// ------------------------------------------------------------------ staff: advance, profile and more

async function myAdvances() {
  const p = screen({ title: 'Advance', sub: 'Money taken in advance', tab: 2 });
  const r = await run('Loading...', () => api('myAdvances'));
  if (!r) return;
  add(p, `<div class="banner" style="cursor:default"><div class="muted">Total advance taken</div><div class="money">${rupees(r.total)}</div></div>`);
  add(p, `<div class="sec">Advances (${r.entries.length})</div>`);
  if (!r.entries.length) add(p, '<div class="muted" style="padding:12px 4px">No advance taken.</div>');
  r.entries.forEach(e => add(p, `<div class="card row"><div class="grow"><b>${esc(e.date)}</b>${e.note ? `<div class="muted">${esc(e.note)}</div>` : ''}</div><b>${rupees(e.amount)}</b></div>`));
}

function profileHead(p, name, sub) {
  add(p, `<div class="card row"><div class="grow"><div style="font-size:19px;font-weight:600">${esc(name)}</div>${sub ? `<div style="color:var(--blue);font-size:13px">${esc(sub)}</div>` : ''}<div class="muted">SD Interiors</div></div>
    <div class="avatar">${esc(initials(name))}</div></div>`);
}

function gridTiles(p, items) {
  const g = add(p, `<div class="grid">${items.map((t, i) => `<div class="gt" data-i="${i}"><div class="c">${icon(t[0])}</div>${esc(t[1])}</div>`).join('')}</div>`);
  on(g, '.gt', el => items[Number(el.dataset.i)][2]());
}

function profile() {
  const p = screen({ title: 'Profile', tab: 3 });
  profileHead(p, store.get('name'), store.get('id'));
  gridTiles(p, [['person', 'My details', details], ['clock', 'Request Leave', leave], ['receipt', 'Payslips', payslips],
    ['wallet', 'Expense Claims', myExpenses], ['note', 'Notes', notes], ['star', 'Holidays', holidays], ['dashboard', 'Notices', notices]]);
  add(p, '<div class="link" style="color:var(--bad)" id="lo">Log out</div>').onclick = askLogout;
}

async function details() {
  const r = await run('Loading...', () => api('me'));
  if (!r) return;
  sheet(`<h2>My details</h2><div style="line-height:1.8;margin-top:8px">Name: ${esc(r.name)}<br>Employee ID: ${esc(r.id)}${r.phone ? '<br>Mobile: +91 ' + esc(r.phone) : ''}
    ${r.admin ? '<br>Admin: ' + esc(r.admin) : ''}<br>Shift: ${esc(r.shift)}${r.site ? '<br>Site: ' + esc(r.site) : ''}${r.joined ? '<br>Joined: ' + esc(r.joined) : ''}</div>
    <div class="muted" style="margin-top:10px">To change your details, ask your admin.</div><button class="btn" data-close>OK</button>`);
}

async function leave() {
  const p = screen({ title: 'Request Leave', back: profile });
  const f = add(p, `<div class="card"><label class="f">From</label><input type="date" id="fr" value="${today()}"><label class="f">To</label><input type="date" id="to" value="${today()}">
    <label class="f">Leave type</label><select id="ty"><option>Paid</option><option>Sick</option><option>Unpaid</option></select>
    <label class="f">Reason</label><input id="rs"><button class="btn" id="go">Send request</button></div>`);
  f.querySelector('#go').onclick = async () => {
    if (await run('Sending...', () => api('leaveRequest', { from: f.querySelector('#fr').value, to: f.querySelector('#to').value, type: f.querySelector('#ty').value, reason: f.querySelector('#rs').value }))) {
      toast('Leave request sent'); leave();
    }
  };
  add(p, '<div class="sec">My requests</div>');
  const r = await run(null, () => api('myLeaves'));
  if (!r) return;
  if (!r.leaves.length) add(p, '<div class="muted" style="padding:12px 4px">No requests yet.</div>');
  r.leaves.forEach(l => add(p, `<div class="card"><div class="row"><b class="grow">${esc(l.from)} → ${esc(l.to)}</b>${pill(l.status)}</div><div class="muted">${esc(l.type)} leave · ${esc(l.days)} day(s)</div></div>`));
}

async function payslips() {
  const p = screen({ title: 'Payslips', back: profile });
  const r = await run('Loading...', () => api('myPayslips'));
  if (!r) return;
  if (!r.months.length) add(p, '<div class="muted" style="padding:12px 4px">No payslips yet.</div>');
  r.months.forEach(m => {
    const c = add(p, `<div class="card"><div class="row"><b class="grow">${monthName(m.month)}</b>${m.paid >= m.net && m.net > 0 ? pill('Paid') : m.paid > 0 ? pill('Part paid') : ''}</div>
      <div class="muted">Net pay ${rupees(m.net)}${m.paid > 0 ? ' · paid ' + rupees(m.paid) : ''}</div><button class="sm">Open payslip</button></div>`);
    c.querySelector('button').onclick = () => getPayslip(null, m.month, false);
  });
}

async function getPayslip(empId, month, share) {
  const r = await run('Getting payslip...', () => api('payslip', empId ? { month, employeeId: empId } : { month }));
  if (r) openPdf(r.fileName, r.pdfBase64, share);
}

async function openPdf(name, b64, share) {
  const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
  const file = new File([bytes], name, { type: 'application/pdf' });
  if (share && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: name }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const url = URL.createObjectURL(file);
  const a = document.createElement('a');
  a.href = url; a.target = '_blank'; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

async function viewPhoto(url) {
  const r = await run('Loading photo...', () => api('photo', { url }));
  if (r) sheet(`<img src="data:image/jpeg;base64,${r.base64}" style="width:100%;border-radius:12px"><button class="btn" data-close>Close</button>`);
}

async function myExpenses() {
  let bill = null;
  const p = screen({ title: 'Expense Claims', sub: 'Get money back for work expenses', back: profile });
  const f = add(p, `<div class="card"><h2>New claim</h2><label class="f">Amount (₹)</label><input id="am" type="number" inputmode="decimal">
    <label class="f">Category</label><select id="ct"><option>Travel</option><option>Food</option><option>Material</option><option>Tools</option><option>Other</option></select>
    <label class="f">Date</label><input type="date" id="dt" value="${today()}"><label class="f">Details</label><input id="nt">
    <button class="sm" id="ph">Add bill photo</button><span id="phl" style="color:var(--ok)"></span><button class="btn" id="go">Send claim</button></div>`);
  f.querySelector('#ph').onclick = async () => { const b = await pickPhoto(false); if (b) { bill = b; f.querySelector('#phl').textContent = ' Bill added ✓'; } };
  f.querySelector('#go').onclick = async () => {
    const body = { amount: f.querySelector('#am').value, category: f.querySelector('#ct').value, date: f.querySelector('#dt').value, note: f.querySelector('#nt').value };
    if (bill) body.photoBase64 = bill;
    if (await run('Sending...', () => api('addExpense', body))) { toast('Claim sent'); myExpenses(); }
  };
  add(p, '<div class="sec">My claims</div>');
  const r = await run(null, () => api('myExpenses'));
  if (!r) return;
  if (!r.claims.length) add(p, '<div class="muted" style="padding:12px 4px">No claims yet.</div>');
  r.claims.forEach(x => add(p, `<div class="card"><div class="row"><b class="grow">${rupees(x.amount)} · ${esc(x.category)}</b>${pill(x.status)}</div>
    <div class="muted">${esc(x.date)}${x.note ? ' · ' + esc(x.note) : ''}${x.paidIn ? ' · paid with ' + monthName(x.paidIn) + ' salary' : ''}</div></div>`));
}

async function notes() {
  const admin = isAdmin();
  const p = screen({ title: admin ? 'Staff notes' : 'Notes', sub: admin ? 'Work notes and site photos' : 'Work done and site photos', back: admin ? adminMore : profile });
  if (!admin) {
    let photo = null;
    const f = add(p, `<div class="card"><h2>Add a note</h2><label class="f">Site or client</label><input id="st" autocapitalize="words">
      <label class="f">What did you do?</label><textarea id="nt"></textarea><button class="sm" id="ph">Add site photo</button><span id="phl" style="color:var(--ok)"></span>
      <button class="btn" id="go">Save note</button></div>`);
    f.querySelector('#ph').onclick = async () => { const b = await pickPhoto(false); if (b) { photo = b; f.querySelector('#phl').textContent = ' Photo added ✓'; } };
    f.querySelector('#go').onclick = async () => {
      const body = { site: f.querySelector('#st').value, note: f.querySelector('#nt').value };
      if (photo) body.photoBase64 = photo;
      if (await run('Saving...', () => api('addNote', body))) { toast('Note saved'); notes(); }
    };
    add(p, '<div class="sec">My recent notes</div>');
  }
  const r = await run(admin ? 'Loading...' : null, () => api(admin ? 'notes' : 'myNotes'));
  if (!r) return;
  if (!r.notes.length) add(p, '<div class="muted" style="padding:12px 4px">No notes yet.</div>');
  r.notes.forEach(n => {
    const c = add(p, `<div class="card"><b>${esc(admin ? n.name : (n.site || 'Note'))}</b><div class="muted">${esc(n.time)}${admin && n.site ? ' · ' + esc(n.site) : ''}</div>
      ${n.note ? `<div style="margin-top:6px">${esc(n.note)}</div>` : ''}${n.photo ? '<button class="sm">View photo</button>' : ''}</div>`);
    const b = c.querySelector('button');
    if (b) b.onclick = () => viewPhoto(n.photo);
  });
}

async function holidays() {
  const p = screen({ title: 'Holidays', back: isAdmin() ? adminMore : profile });
  if (isMaster()) {
    const f = add(p, `<div class="card"><h2>Add a holiday</h2><label class="f">Date</label><input type="date" id="dt" value="${today()}">
      <label class="f">Holiday name</label><input id="nm" autocapitalize="words"><button class="btn" id="go">Add holiday</button></div>`);
    f.querySelector('#go').onclick = async () => { if (await run('Saving...', () => api('addHoliday', { date: f.querySelector('#dt').value, name: f.querySelector('#nm').value }))) holidays(); };
  }
  const r = await run('Loading...', () => api('holidays'));
  if (!r) return;
  if (!r.holidays.length) add(p, '<div class="muted" style="padding:12px 4px">No holidays added yet.</div>');
  r.holidays.forEach(h => {
    const c = add(p, `<div class="card row"><span style="color:var(--blue)">${icon('star')}</span><div class="grow"><b>${esc(h.name)}</b><div class="muted">${esc(h.date)}</div></div>
      ${isMaster() ? '<button class="sm bad" style="margin:0">Delete</button>' : ''}</div>`);
    const b = c.querySelector('button');
    if (b) b.onclick = async () => { if (await ask('Delete ' + h.name + '?') && await run('Deleting...', () => api('deleteHoliday', { date: h.date, name: h.name }))) holidays(); };
  });
}

async function notices() {
  const p = screen({ title: 'Notices', back: isAdmin() ? adminMore : staffHome });
  if (isMaster()) {
    const f = add(p, `<div class="card"><h2>Send a notice to all staff</h2><label class="f">Title</label><input id="tt"><label class="f">Message</label><textarea id="ms"></textarea>
      <button class="btn" id="go">Send notice</button></div>`);
    f.querySelector('#go').onclick = async () => { if (await run('Sending...', () => api('announce', { title: f.querySelector('#tt').value, message: f.querySelector('#ms').value }))) { toast('Notice sent'); notices(); } };
  }
  const r = await run('Loading...', () => api('announcements'));
  if (!r) return;
  if (!r.notices.length) add(p, '<div class="muted" style="padding:12px 4px">No notices yet.</div>');
  r.notices.forEach(n => add(p, `<div class="card"><b>${esc(n.title || 'Notice')}</b><div class="muted">${esc(n.time)} · ${esc(n.by)}</div>${n.message ? `<div style="margin-top:6px">${esc(n.message)}</div>` : ''}</div>`));
}

// ------------------------------------------------------------------ admin

function tiles(items) {
  return `<div class="tiles">${items.map(t => `<div class="tile"><b style="color:${t[2] || 'var(--text)'}">${esc(t[0])}</b><span>${esc(t[1])}</span></div>`).join('')}</div>`;
}

function adminTools() {
  const t = [['check', 'Today', todayBoard], ['group', 'Staff', staffList], ['calendar', 'Leave Requests', adminLeaves], ['wallet', 'Expense Claims', adminExpenses],
    ['map', 'Staff Map', liveMap], ['camera', 'Selfies', () => selfies(today())], ['note', 'Staff Notes', notes]];
  if (isMaster()) t.push(['receipt', 'Payroll & Salary', payroll], ['wallet', 'Advances', advanceSummary], ['place', 'Sites', sites],
    ['star', 'Holidays', holidays], ['dashboard', 'Notices', notices], ['receipt', 'Reports', reports]);
  return t;
}

async function adminHome() {
  const p = screen({ tab: 0 });
  add(p, `<div class="row"><div class="grow"><div class="muted">${hello()} · ${isMaster() ? 'Master admin' : 'Supervisor'}</div><div style="font-size:22px;font-weight:600">${esc(store.get('name'))}</div></div>
    <img src="icon-192.png" style="width:44px;height:44px;border-radius:12px" alt=""></div>`);
  const counts = add(p, tiles([['…', 'On duty'], ['…', 'To approve'], ['…', 'Claims']]));
  add(p, '<div class="sec">Quick actions</div>');
  gridTiles(p, adminTools());
  const alerts = add(p, '<div></div>');
  const r = await run(null, () => api('live'));
  if (!r) return;
  if (r.level) store.set('level', r.level);
  const n = r.counts;
  counts.outerHTML = tiles([[n.onDuty, 'On duty', 'var(--ok)'], [n.pendingSignups + n.pendingLeaves + (n.pendingExpenses || 0), 'To approve', 'var(--blue)'], [n.pendingExpenses || 0, 'Claims', 'var(--warn)']]);
  if (r.alerts && r.alerts.length) {
    add(alerts, '<div class="sec">Today\'s alerts</div>');
    r.alerts.slice(0, 10).forEach(a => add(alerts, `<div class="card"><div class="row"><b class="grow">${esc(a.name)}</b><span class="muted">${esc(a.time)}</span></div><div style="color:var(--bad);font-weight:600">${esc(a.text)}</div></div>`));
  }
}

function adminMore() {
  const p = screen({ title: 'More', tab: 3 });
  profileHead(p, store.get('name'), isMaster() ? 'Master admin' : 'Supervisor');
  gridTiles(p, adminTools());
  add(p, '<div class="link" style="color:var(--bad)">Log out</div>').onclick = askLogout;
}

async function todayBoard() {
  const p = screen({ title: 'Today', sub: new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' }), tab: 1 });
  const r = await run('Loading...', () => api('today'));
  if (!r) return;
  const groups = ['Not punched', 'On duty', 'Punched out', 'Marked present', 'On leave', 'Absent', 'Off today'];
  const by = {};
  r.people.forEach(x => (by[x.group] = by[x.group] || []).push(x));
  const c = g => (by[g] || []).length;
  add(p, tiles([[c('On duty') + c('Punched out') + c('Marked present'), 'Present', 'var(--ok)'], [c('Not punched'), 'Not punched', 'var(--bad)'], [c('On leave'), 'On leave', 'var(--warn)']]));
  groups.forEach(g => {
    if (!by[g]) return;
    add(p, `<div class="sec">${g} (${by[g].length})</div>`);
    by[g].forEach(x => {
      const card = add(p, `<div class="card"><div class="row"><b class="grow">${esc(x.name)} · ${esc(x.id)}</b>${pill(x.group)}</div>
        ${x.detail || x.site ? `<div class="muted" style="margin-top:4px">${esc(x.detail || x.site)}</div>` : ''}
        <div>${x.phone ? `<a class="sm" href="tel:+91${esc(x.phone)}">Call</a><a class="sm ok" target="_blank" href="https://wa.me/91${esc(x.phone)}">WhatsApp</a>` : ''}
        <button class="sm dark" data-a="fix">Fix</button>${x.selfie ? '<button class="sm mut" data-a="sf">Selfie</button>' : ''}</div></div>`);
      on(card, '[data-a=fix]', () => fixSheet(x.id, x.name, today(), todayBoard));
      on(card, '[data-a=sf]', () => viewPhoto(x.selfie));
    });
  });
  if (!r.people.length) add(p, '<div class="muted" style="padding:12px 4px">No active staff yet.</div>');
}

function fixSheet(id, name, date, after) {
  const s = sheet(`<h2>Fix attendance · ${esc(name)}</h2><label class="f">Date</label><input type="date" id="dt" value="${date}">
    <label class="f">What to do</label><select id="md"><option value="pin">Add missed punch in</option><option value="pout">Add missed punch out</option>
    <option value="Present">Mark present</option><option value="Half day">Mark half day</option><option value="Absent">Mark absent</option><option value="Leave">Mark leave</option><option value="Clear">Clear mark</option></select>
    <label class="f">Time (for a missed punch)</label><input type="time" id="tm" value="09:30"><label class="f">Reason</label><input id="rs">
    <div class="row"><button class="btn" data-close style="background:#EEF2F7;color:#1B2638">Cancel</button><button class="btn" id="go">Save</button></div>`);
  s.el.querySelector('#go').onclick = async () => {
    const md = s.el.querySelector('#md').value;
    const body = { employeeId: id, date: s.el.querySelector('#dt').value, reason: s.el.querySelector('#rs').value };
    if (md === 'pin' || md === 'pout') Object.assign(body, { mode: 'punch', type: md === 'pin' ? 'IN' : 'OUT', time: s.el.querySelector('#tm').value });
    else Object.assign(body, { mode: 'mark', status: md });
    if (await run('Saving...', () => api('fixAttendance', body))) { s.close(); toast('Saved'); after(); }
  };
}

async function staffList() {
  const p = screen({ title: 'Staff', sub: 'Tap a person for details', tab: 2 });
  const r = await run('Loading...', () => api('staffList'));
  if (!r) return;
  const pending = r.staff.filter(s => s.status === 'Pending'), active = r.staff.filter(s => s.status === 'Active'),
    others = r.staff.filter(s => s.status !== 'Pending' && s.status !== 'Active');
  const card = s => {
    const c = add(p, `<div class="card${s.status !== 'Pending' ? ' tap' : ''}"><div class="row"><b class="grow">${esc(s.name)} · ${esc(s.id)}</b>${pill(s.status)}</div>
      <div class="muted" style="margin-top:4px">+91 ${esc(s.phone)}${s.site ? ' · ' + esc(s.site) : ''}</div>
      ${s.status === 'Pending' ? `<div><button class="sm ok" data-a="ok">Approve</button><button class="sm bad" data-a="no">Reject</button>${s.selfie ? '<button class="sm mut" data-a="sf">Selfie</button>' : ''}</div>` : ''}</div>`);
    if (s.status === 'Pending') {
      on(c, '[data-a=ok]', () => setStatus(s.id, 'Active'));
      on(c, '[data-a=no]', async () => { if (await ask('Reject ' + s.name + '?')) setStatus(s.id, 'Rejected'); });
      on(c, '[data-a=sf]', () => viewPhoto(s.selfie));
    } else c.onclick = () => staffDetail(s);
  };
  if (pending.length) { add(p, `<div class="sec">Waiting for approval (${pending.length})</div>`); pending.forEach(card); }
  add(p, `<div class="sec">Active (${active.length})</div>`);
  if (!active.length) add(p, '<div class="muted" style="padding:12px 4px">No active staff yet.</div>');
  active.forEach(card);
  if (others.length) { add(p, `<div class="sec">Inactive (${others.length})</div>`); others.forEach(card); }
}

async function setStatus(id, status) {
  if (await run('Saving...', () => api('setStatus', { employeeId: id, status }))) staffList();
}

function staffDetail(s) {
  const p = screen({ title: s.name, sub: s.id + ' · ' + s.status, back: staffList });
  const salary = isMaster() && s.salaryAmount ? `<div class="muted">Salary ${rupees(String(s.salaryAmount).replace(/[^\d.]/g, ''))} ${esc(String(s.salaryType).toLowerCase())}${s.emi ? ' · advance cut ' + rupees(String(s.emi).replace(/[^\d.]/g, '')) + '/month' : ''}</div>` : '';
  add(p, `<div class="card"><b>+91 ${esc(s.phone)}</b><div class="muted">Shift ${esc(s.shiftStart)} – ${esc(s.shiftEnd)} · full day ${esc(s.fullDay)} h · off ${esc(s.weeklyOff)}</div>
    ${s.site ? `<div class="muted">Site: ${esc(s.site)}</div>` : ''}${salary}
    <div><a class="sm" href="tel:+91${esc(s.phone)}">Call</a><a class="sm ok" target="_blank" href="https://wa.me/91${esc(s.phone)}">WhatsApp</a></div></div>`);
  const t = [['calendar', 'Attendance', () => calendar(s.id, s.name, thisMonth())], ['check', 'Fix Attendance', () => fixSheet(s.id, s.name, today(), () => staffDetail(s))],
    ['map', "Today's Route", () => route(s.id, s.name, today())], ['person', 'Edit Details', () => editStaff(s)]];
  if (isMaster()) t.push(['wallet', 'Advance', () => ledger(s.id)]);
  gridTiles(p, t);
  const acts = add(p, '<div></div>');
  if (s.status === 'Active') {
    add(acts, '<button class="sm bad">Deactivate</button>').onclick = async () => { if (await ask('Deactivate ' + s.name + '? They will be logged out.')) setStatus(s.id, 'Inactive'); };
    add(acts, '<button class="sm">Reset phone</button>').onclick = async () => {
      if (await ask('Let ' + s.name + ' log in on a new phone?') && await run('Saving...', () => api('resetDevice', { employeeId: s.id }))) toast('Phone reset');
    };
  } else add(acts, '<button class="sm ok">Activate</button>').onclick = () => setStatus(s.id, 'Active');
}

function editStaff(s) {
  const p = screen({ title: 'Edit ' + s.name, sub: s.id, back: () => staffDetail(s) });
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'None'];
  const opt = (list, v) => list.map(x => `<option${String(v).toLowerCase() === x.toLowerCase() ? ' selected' : ''}>${x}</option>`).join('');
  const f = add(p, `<div class="card"><label class="f">Name</label><input id="Name" value="${esc(s.name)}"><label class="f">Mobile number</label><input id="Phone" type="tel" value="${esc(s.phone)}">
    <label class="f">Site (names from Sites, comma separated; blank = any site)</label><input id="Site" value="${esc(s.site)}">
    <label class="f">Shift start</label><input type="time" id="ShiftStart" value="${esc(s.shiftStart || '09:30')}"><label class="f">Shift end</label><input type="time" id="ShiftEnd" value="${esc(s.shiftEnd || '18:30')}">
    <label class="f">Hours for a full day</label><input id="Full" type="number" value="${esc(s.fullDay)}"><label class="f">Weekly off</label><select id="Off">${opt(days, s.weeklyOff)}</select>
    ${isMaster() ? `<div class="sec">Salary</div><label class="f">Salary type</label><select id="Type">${opt(['Monthly', 'Daily', 'Hourly'], s.salaryType)}</select>
    <label class="f">Salary amount (₹ per month / day / hour)</label><input id="Amt" type="number" value="${esc(s.salaryAmount)}">
    <label class="f">Days in a month (for monthly salary)</label><select id="Md">${opt(['30', '26', 'Calendar'], s.monthDays)}</select>
    <label class="f">Monthly advance cut (₹, blank = none)</label><input id="Emi" type="number" value="${esc(s.emi)}">` : ''}
    <button class="btn" id="go">Save</button></div>`);
  const v = id => f.querySelector('#' + id).value;
  f.querySelector('#go').onclick = async () => {
    const fields = { 'Name': v('Name'), 'Phone': v('Phone'), 'Site': v('Site'), 'Shift start': v('ShiftStart'), 'Shift end': v('ShiftEnd'),
      'Full day hours': v('Full'), 'Weekly off': v('Off') };
    if (isMaster()) Object.assign(fields, { 'Salary type': v('Type'), 'Salary amount': v('Amt'), 'Month days': v('Md'), 'Advance EMI': v('Emi') });
    if (await run('Saving...', () => api('updateStaff', { employeeId: s.id, fields }))) { toast('Saved'); staffList(); }
  };
}

async function adminLeaves() {
  const p = screen({ title: 'Leave Requests', sub: 'Approve or reject', back: adminMore });
  const r = await run('Loading...', () => api('leaves'));
  if (!r) return;
  if (!r.leaves.length) add(p, '<div class="muted" style="padding:12px 4px">No pending requests.</div>');
  r.leaves.forEach(l => {
    const c = add(p, `<div class="card"><div class="row"><b class="grow">${esc(l.name)} · ${esc(l.employeeId)}</b>${pill(l.type)}</div>
      <div style="margin-top:4px">${esc(l.from)} → ${esc(l.to)} · ${esc(l.days)} day(s)</div>${l.reason ? `<div class="muted">${esc(l.reason)}</div>` : ''}
      <div><button class="sm ok" data-a="ok">Approve</button><button class="sm bad" data-a="no">Reject</button></div></div>`);
    const go = async st => { if (await run('Saving...', () => api('decideLeave', { requestId: l.id, status: st }))) adminLeaves(); };
    on(c, '[data-a=ok]', () => go('Approved'));
    on(c, '[data-a=no]', () => go('Rejected'));
  });
}

async function adminExpenses() {
  const p = screen({ title: 'Expense Claims', sub: "Approved claims are paid with this month's salary", back: adminMore });
  const r = await run('Loading...', () => api('expenses'));
  if (!r) return;
  if (!r.claims.length) add(p, '<div class="muted" style="padding:12px 4px">No pending claims.</div>');
  r.claims.forEach(x => {
    const c = add(p, `<div class="card"><div class="row" style="align-items:flex-start">${x.thumb ? `<img data-a="bill" src="data:image/png;base64,${x.thumb}" style="width:64px;height:64px;object-fit:cover;border-radius:10px">` : ''}
      <div class="grow"><b>${esc(x.name)} · ${rupees(x.amount)}</b><div class="muted">${esc(x.category)} · ${esc(x.date)}</div>${x.note ? `<div>${esc(x.note)}</div>` : ''}</div></div>
      <div><button class="sm ok" data-a="ok">Approve</button><button class="sm bad" data-a="no">Reject</button>${x.bill && !x.thumb ? '<button class="sm mut" data-a="bill">Bill</button>' : ''}</div></div>`);
    const go = async st => { if (await run('Saving...', () => api('decideExpense', { claimId: x.id, status: st }))) adminExpenses(); };
    on(c, '[data-a=ok]', () => go('Approved'));
    on(c, '[data-a=no]', () => go('Rejected'));
    on(c, '[data-a=bill]', () => viewPhoto(x.bill));
  });
}

async function liveMap() {
  const p = screen({ title: 'Staff Map', sub: "Everyone's latest location", back: adminMore });
  const r = await run('Loading...', () => api('live'));
  if (!r) return;
  const onDuty = r.live.filter(l => (l.status === 'On duty' || l.status === 'Location OFF') && Number(l.lat));
  if (onDuty.length) {
    const m = add(p, '<div class="map" style="height:320px"></div>');
    drawMap(m, onDuty.map((l, i) => [Number(l.lat), Number(l.lng), (i + 1) + '. ' + l.name]), false);
  } else add(p, '<div class="muted" style="padding:12px 4px">No one is on duty with location right now.</div>');
  const card = (l, num) => {
    const c = add(p, `<div class="card"><div class="row"><b class="grow">${num}${esc(l.name)}</b>${pill(l.status)}</div>
      <div class="muted" style="margin-top:4px">Last seen ${esc(l.lastSeen)}${l.stoppedMin ? ' · stopped ' + esc(l.stoppedMin) + ' min' : ''}</div>
      <div>${l.map ? `<a class="sm" target="_blank" href="${esc(l.map)}">Open map</a>` : ''}<button class="sm">Today's route</button></div></div>`);
    c.querySelector('button').onclick = () => route(l.id, l.name, today());
  };
  onDuty.forEach((l, i) => card(l, (i + 1) + '. '));
  const rest = r.live.filter(l => !onDuty.includes(l));
  if (rest.length) { add(p, '<div class="sec">Not on duty</div>'); rest.forEach(l => card(l, '')); }
}

async function selfies(date) {
  const p = screen({ title: 'Selfies', sub: date, back: adminMore });
  add(p, '<div><button class="sm" id="pv">‹ Previous day</button><button class="sm" id="nx">Next day ›</button></div>');
  p.querySelector('#pv').onclick = () => selfies(addDays(date, -1));
  p.querySelector('#nx').onclick = () => selfies(addDays(date, 1));
  const r = await run('Loading photos...', () => api('selfies', { date }));
  if (!r) return;
  if (!r.selfies.length) return add(p, '<div class="muted" style="padding:12px 4px">No punch selfies on this day.</div>');
  const g = add(p, `<div class="thumbs">${r.selfies.map((x, i) => `<div class="card" data-i="${i}">${x.thumb ? `<img src="data:image/png;base64,${x.thumb}">` : '<img alt="">'}
    <b style="display:block;margin-top:6px">${esc(x.name)}</b><div class="muted">${x.type === 'IN' ? 'In' : 'Out'} ${esc(x.time)}${x.site ? ' · ' + esc(x.site) : ''}</div>
    ${x.mock ? '<div style="color:var(--bad);font-weight:600;font-size:12px">Fake GPS flagged</div>' : ''}</div>`).join('')}</div>`);
  on(g, '.card', el => viewPhoto(r.selfies[Number(el.dataset.i)].url));
}

function monthOptions(n) {
  let o = '';
  for (let i = 0; i < n; i++) { const m = shiftMonth(thisMonth(), -i); o += `<option value="${m}">${monthName(m)}</option>`; }
  return o;
}

function payroll() {
  const p = screen({ title: 'Payroll & Salary', sub: 'Salary from attendance', back: adminMore });
  const f = add(p, `<div class="card"><label class="f">Month</label><select id="mo">${monthOptions(6)}</select><button class="btn" id="calc">Calculate payroll</button></div>`);
  const out = add(p, '<div></div>');
  const load = async calc => {
    const month = f.querySelector('#mo').value;
    const r = await run(calc ? 'Calculating...' : 'Loading...', () => api(calc ? 'runPayroll' : 'payroll', { month }));
    if (!r) return;
    out.innerHTML = '';
    if (!r.rows.length) return add(out, '<div class="muted" style="padding:12px 4px">Not calculated yet for this month.</div>');
    const net = r.rows.reduce((t, x) => t + Number(x.net || 0), 0), paid = r.rows.reduce((t, x) => t + Number(x.paid || 0), 0);
    add(out, tiles([[rupees(net), 'Total net'], [rupees(paid), 'Paid', 'var(--ok)'], [rupees(net - paid), 'Pending', 'var(--bad)']]));
    r.rows.forEach(x => {
      const n = Number(x.net || 0), pd = Number(x.paid || 0);
      const c = add(out, `<div class="card"><div class="row"><b class="grow">${esc(x.name)} · ${esc(x.id)}</b>${pill(pd >= n && n > 0 ? 'Paid' : pd > 0 ? 'Part paid' : 'Pending pay')}</div>
        <div class="muted">Payable days ${esc(x.payable)} · overtime +${esc(x.ot)} days</div>
        <div style="font-weight:600;margin-top:4px">Net ${rupees(n)}${Number(x.cut) > 0 ? ' (advance cut ' + rupees(x.cut) + ')' : ''}${Number(x.expenses) > 0 ? ' · incl. claims ' + rupees(x.expenses) : ''}</div>
        ${pd > 0 ? `<div class="muted">Paid ${rupees(pd)} · pending ${rupees(n - pd)}</div>` : ''}
        <div><button class="sm ok" data-a="pay">Pay</button><button class="sm" data-a="ps">Payslip</button><button class="sm ok" data-a="wa">Share</button></div></div>`);
      on(c, '[data-a=pay]', () => paySheet(x, month, Math.max(0, n - pd), () => load(false)));
      on(c, '[data-a=ps]', () => getPayslip(x.id, month, false));
      on(c, '[data-a=wa]', () => getPayslip(x.id, month, true));
    });
  };
  f.querySelector('#mo').onchange = () => load(false);
  f.querySelector('#calc').onclick = async () => { if (await ask('Calculate payroll for ' + monthName(f.querySelector('#mo').value) + '? This replaces any earlier calculation for that month.')) load(true); };
  load(false);
}

function paySheet(x, month, pending, after) {
  const s = sheet(`<h2>Salary paid · ${esc(x.name)}</h2><label class="f">Amount paid (₹)</label><input id="am" type="number" value="${Math.round(pending)}">
    <label class="f">Paid by</label><select id="md"><option>Cash</option><option>UPI</option><option>Bank</option></select><label class="f">Date</label><input type="date" id="dt" value="${today()}">
    <label class="f">Note (optional)</label><input id="nt"><div class="row"><button class="btn" data-close style="background:#EEF2F7;color:#1B2638">Cancel</button><button class="btn" id="go">Save</button></div>`);
  s.el.querySelector('#go').onclick = async () => {
    const q = id => s.el.querySelector('#' + id).value;
    if (await run('Saving...', () => api('paySalary', { employeeId: x.id, month, amount: q('am'), mode: q('md'), date: q('dt'), note: q('nt') }))) { s.close(); toast('Payment saved'); after(); }
  };
}

function reports() {
  const p = screen({ title: 'Reports', sub: 'Monthly PDFs to view or share', back: adminMore });
  const f = add(p, `<div class="card"><label class="f">Month</label><select id="mo">${monthOptions(12)}</select>
    <div class="sec">Attendance report</div><button class="sm" data-k="attendance" data-s="0">Open PDF</button><button class="sm ok" data-k="attendance" data-s="1">Share</button>
    <div class="sec">Salary report</div><button class="sm" data-k="salary" data-s="0">Open PDF</button><button class="sm ok" data-k="salary" data-s="1">Share</button></div>
    <div class="muted" style="padding:12px 4px">The salary report needs payroll calculated for that month first.</div>`);
  on(f, 'button', async el => {
    const r = await run('Making report...', () => api('report', { kind: el.dataset.k, month: f.querySelector('#mo').value }));
    if (r) openPdf(r.fileName, r.pdfBase64, el.dataset.s === '1');
  });
}

async function sites() {
  const p = screen({ title: 'Sites', sub: 'Staff can punch in only at these places', back: adminMore });
  add(p, '<button class="btn">Add this place as a site</button>').onclick = async () => {
    const f = await run('Getting your location...', () => getFix(12000, 15000));
    if (!f) return alertBox('Could not get your location. Allow location for this site.');
    const s = sheet(`<h2>New site</h2><div class="muted">${f.lat.toFixed(5)}, ${f.lng.toFixed(5)} (±${f.accuracy} m)</div><label class="f">Site name</label><input id="nm" autocapitalize="words">
      <label class="f">Allowed distance (metres)</label><input id="rd" type="number" value="200">
      <div class="row"><button class="btn" data-close style="background:#EEF2F7;color:#1B2638">Cancel</button><button class="btn" id="go">Save</button></div>`);
    s.el.querySelector('#go').onclick = async () => {
      if (await run('Saving...', () => api('addSite', { name: s.el.querySelector('#nm').value, lat: f.lat, lng: f.lng, radius: s.el.querySelector('#rd').value }))) { s.close(); toast('Site saved'); sites(); }
    };
  };
  const r = await run('Loading...', () => api('sites'));
  if (!r) return;
  if (!r.sites.length) return add(p, '<div class="muted" style="padding:12px 4px">No sites yet. Staff can punch in anywhere until you add one.</div>');
  drawMap(add(p, '<div class="map"></div>'), r.sites.map((s, i) => [s.lat, s.lng, (i + 1) + '. ' + s.name]), false);
  r.sites.forEach((s, i) => {
    const c = add(p, `<div class="card"><div class="row"><b class="grow">${i + 1}. ${esc(s.name)}</b><span class="pill p-blue">${s.radius} m</span></div>
      <div><a class="sm" target="_blank" href="https://www.google.com/maps?q=${s.lat},${s.lng}">Map</a><button class="sm bad">Delete</button></div></div>`);
    c.querySelector('button').onclick = async () => { if (await ask('Delete site ' + s.name + '?') && await run('Deleting...', () => api('deleteSite', { name: s.name }))) sites(); };
  });
}

async function advanceSummary() {
  const p = screen({ title: 'Advances', sub: 'Tap a person to add or see entries', back: adminMore });
  const r = await run('Loading...', () => api('advanceSummary'));
  if (!r) return;
  const total = r.staff.reduce((t, s) => t + Math.max(0, Number(s.balance) || 0), 0);
  add(p, `<div class="card"><div class="muted">Total advance still to recover</div><div class="money" style="color:var(--bad)">${rupees(total)}</div></div><div class="sec">Staff</div>`);
  r.staff.forEach(s => {
    const b = Number(s.balance) || 0;
    add(p, `<div class="card tap row"><div class="grow"><b>${esc(s.name)}</b><div class="muted">${esc(s.id)} · ${s.count} entries</div></div>
      <b style="color:${b > 0 ? 'var(--bad)' : b < 0 ? 'var(--ok)' : 'var(--muted)'}">${rupees(b)}</b></div>`).onclick = () => ledger(s.id);
  });
}

async function ledger(id) {
  const r = await run('Loading...', () => api('advanceLedger', { employeeId: id }));
  if (!r) return;
  const p = screen({ title: 'Advance · ' + r.name, sub: id, back: advanceSummary });
  const b = add(p, `<div><div class="row"><button class="btn red" data-t="Advance given">You gave ₹</button><button class="btn green" data-t="Cash returned">You got ₹</button></div>
    <button class="btn" data-t="Cut from salary" style="height:44px">Cut from salary</button>
    <div class="muted" style="font-size:12px;margin:8px 4px">Tip: set a fixed monthly cut in the person's Edit Details, and payroll deducts it automatically.</div></div>`);
  on(b, 'button', el => {
    const s = sheet(`<h2>${esc(el.textContent)}</h2><label class="f">Amount (₹)</label><input id="am" type="number" inputmode="decimal">
      <label class="f">Date</label><input type="date" id="dt" value="${today()}"><label class="f">Note (optional)</label><input id="nt">
      <div class="row"><button class="btn" data-close style="background:#EEF2F7;color:#1B2638">Cancel</button><button class="btn" id="go">Save</button></div>`);
    s.el.querySelector('#go').onclick = async () => {
      const am = s.el.querySelector('#am').value;
      if (!am) return alertBox('Enter an amount.');
      if (await run('Saving...', () => api('addAdvance', { employeeId: id, type: el.dataset.t, amount: am, date: s.el.querySelector('#dt').value, note: s.el.querySelector('#nt').value }))) {
        s.close(); toast('Saved'); ledger(id);
      }
    };
  });
  const bal = Number(r.balance) || 0;
  add(p, `<div class="card" style="background:${bal > 0 ? '#FDECEA' : '#E8F6EE'};border:0"><div class="muted">${bal > 0 ? 'Still to recover' : bal < 0 ? 'You have to give' : 'All settled'}</div>
    <div class="money" style="color:${bal > 0 ? 'var(--bad)' : 'var(--ok)'}">${rupees(Math.abs(bal))}</div></div><div class="sec">Entries (${r.entries.length})</div>`);
  if (!r.entries.length) add(p, '<div class="muted" style="padding:12px 4px">No entries yet.</div>');
  r.entries.forEach(e => {
    const g = e.type === 'Advance given';
    add(p, `<div class="card row"><div class="grow"><b>${esc(e.type)}</b><div class="muted">${esc(e.date)}${e.note ? ' · ' + esc(e.note) : ''}</div></div>
      <div style="text-align:right"><b style="color:${g ? 'var(--bad)' : 'var(--ok)'}">${g ? '+ ' : '− '}${rupees(e.amount)}</b><div class="muted" style="font-size:12px">Bal ${rupees(e.balance)}</div></div></div>`);
  });
}

// ------------------------------------------------------------------ start

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
setTimeout(() => {
  const s = document.getElementById('splash');
  s.style.opacity = '0';
  setTimeout(() => s.remove(), 450);
}, 1100);
goHome();
