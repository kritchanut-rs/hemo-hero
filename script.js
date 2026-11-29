(() => {
'use strict';
const $ = s => document.querySelector(s);
const LIMIT = 20, PER = 5;
const STAGE = ['ด่าน 1 · HEMO KNOWLEDGE', 'ด่าน 2 · EMERGENCY MISSION', 'ด่าน 3 · FINAL CHALLENGE'];

// [คำถาม, ตัวเลือก, index คำตอบที่ถูก, คำอธิบาย]
const Q = [
// ด่าน 1
['ฮีโมฟีเลียเกิดจากสาเหตุใด?',
 ['ติดเชื้อไวรัสจากผู้ป่วยคนอื่น', 'ร่างกายขาดหรือมีปัจจัยการแข็งตัวของเลือดบกพร่อง', 'เกล็ดเลือดมีสีผิดปกติ', 'ขาดวิตามินซีรุนแรง'], 1,
 'เกิดจากความผิดปกติทางพันธุกรรม ทำให้สร้างปัจจัยการแข็งตัวของเลือด (clotting factor) ได้น้อยหรือบกพร่อง เลือดจึงออกง่ายและหยุดยาก โรคนี้ไม่ใช่โรคติดต่อ'],
['ข้อใดเป็นอาการที่พบได้บ่อยในผู้ป่วยฮีโมฟีเลีย?',
 ['ผมร่วงเป็นกระจุก', 'เลือดออกในข้อ เช่น เข่า ข้อศอก ทำให้ปวดบวม', 'ไข้สูงเป็นรอบ ๆ', 'ผิวและตาเหลือง'], 1,
 'อาการสำคัญคือเลือดออกง่ายและหยุดยาก เช่น ฟกช้ำง่าย เลือดกำเดาไหลนาน เลือดออกหลังถอนฟันหรือผ่าตัด และเลือดออกในข้อหรือกล้ามเนื้อ'],
['ยีนที่ก่อให้เกิดฮีโมฟีเลียส่วนใหญ่ ถ่ายทอดแบบใด?',
 ['อยู่บนโครโมโซม Y แบบยีนเด่น', 'อยู่บนโครโมโซมร่างกายคู่ที่ 21 แบบยีนเด่น', 'อยู่บนโครโมโซม X แบบยีนด้อย', 'ถ่ายทอดผ่านไมโทคอนเดรียจากพ่อ'], 2,
 'ยีนอยู่บนโครโมโซม X แบบยีนด้อย (X-linked recessive) จึงพบในเพศชายมากกว่า ส่วนเพศหญิงมักเป็นพาหะ'],
['แม่เป็นพาหะ พ่อปกติ ลูกชายแต่ละคนมีโอกาสเป็นฮีโมฟีเลียกี่เปอร์เซ็นต์?',
 ['0%', '25%', '100%', '50%'], 3,
 'ลูกชายได้รับโครโมโซม X จากแม่ 1 ใน 2 แบบ จึงมีโอกาส 50% ส่วนลูกสาวมีโอกาส 50% ที่จะเป็นพาหะ'],
['ข้อใดถูกต้องเกี่ยวกับฮีโมฟีเลีย A และ B?',
 ['A ขาดปัจจัย VIII และ B ขาดปัจจัย IX', 'A ขาดปัจจัย IX และ B ขาดปัจจัย VIII', 'A ติดต่อได้ B ติดต่อไม่ได้', 'ทั้งสองชนิดขาดวิตามินเค'], 0,
 'ฮีโมฟีเลีย A ขาดปัจจัย VIII (พบบ่อยกว่า) ฮีโมฟีเลีย B ขาดปัจจัย IX ทั้งสองชนิดเป็นพันธุกรรมและไม่ติดต่อ'],
// ด่าน 2
['เด็กที่เป็นฮีโมฟีเลียล้มเป็นแผลถลอกที่แขน เลือดซึมไม่หยุด ควรทำอย่างไรก่อน?',
 ['เปิดผ้าดูแผลทุก 30 วินาที', 'ใช้ผ้าสะอาดกดแผลแน่นต่อเนื่อง และยกแขนสูง', 'ทายาหม่องที่แผล', 'ใช้เชือกรัดแขนให้แน่นที่สุด'], 1,
 'กดแผลต่อเนื่องอย่างน้อย 10 นาทีโดยไม่เปิดดู หากเลือดไม่หยุด แผลลึก หรือกว้าง ให้รีบไปโรงพยาบาลและแจ้งว่าเป็นฮีโมฟีเลีย'],
['ผู้ป่วยฮีโมฟีเลียมีเลือดกำเดาไหล ควรทำอย่างไร?',
 ['เงยหน้าไปด้านหลัง', 'นอนราบแล้วเอาทิชชูยัดลึก ๆ', 'นั่งโน้มตัวไปข้างหน้า แล้วบีบปีกจมูกส่วนอ่อนไว้', 'สั่งน้ำมูกแรง ๆ ให้เลือดออกหมด'], 2,
 'นั่งโน้มตัวไปข้างหน้าเพื่อไม่ให้เลือดไหลลงคอ และบีบปีกจมูกต่อเนื่อง ถ้าไม่หยุดภายใน 10–15 นาที ให้ไปพบแพทย์'],
['หลังเล่นกีฬา เพื่อนที่เป็นฮีโมฟีเลียมีเข่าบวม ปวด อุ่น สงสัยเลือดออกในข้อ ควรทำอย่างไร?',
 ['ฝืนเล่นต่อให้หายปวด', 'นวดเข่าแรง ๆ', 'กินแอสไพรินแก้ปวด', 'หยุดใช้ข้อ ประคบเย็นผ่านผ้า พันกระชับ ยกสูง และติดต่อแพทย์ทันที'], 3,
 'เลือดออกในข้อ (เลือดออกภายใน) ต้องพักข้อและรีบติดต่อแพทย์เพื่อรับการรักษาตามแผน ห้ามใช้แอสไพรินหรือยากลุ่ม NSAIDs เพราะทำให้เลือดออกง่ายขึ้น'],
['ผู้ป่วยฮีโมฟีเลียศีรษะกระแทกแรง แต่ยังรู้สึกตัวดี ไม่มีแผล ควรทำอย่างไร?',
 ['ไปโรงพยาบาลทันที แม้ยังไม่มีอาการ', 'รอดูอาการที่บ้าน 3 วัน', 'นอนพักโดยไม่ต้องบอกใคร', 'กินแอสไพรินป้องกันปวดหัว'], 0,
 'ศีรษะกระแทกอาจมีเลือดออกในสมองซึ่งแสดงอาการช้า จึงต้องพบแพทย์ทันที และแจ้งว่าเป็นฮีโมฟีเลีย'],
['กดแผลให้เพื่อนที่เป็นฮีโมฟีเลียนาน 15 นาที เลือดยังไม่หยุด ควรทำอย่างไร?',
 ['รอให้เลือดหยุดเอง', 'พาไปโรงพยาบาลทันที หรือโทร 1669 ขณะกดแผลต่อ', 'ให้กินยาที่เพื่อนแนะนำ', 'ปล่อยแผลเปิดให้ลมโกรก'], 1,
 'เลือดไม่หยุดหลังกดแผลต่อเนื่องเป็นสัญญาณต้องรักษาโดยแพทย์ ผู้ป่วยอาจต้องได้รับปัจจัยการแข็งตัวของเลือดทดแทน'],
// ด่าน 3
['การรักษาหลักของฮีโมฟีเลียคือข้อใด?',
 ['กินวิตามินเคทุกวัน', 'ให้ปัจจัยการแข็งตัวของเลือดที่ขาดทดแทน ตามแผนของแพทย์', 'ให้ยาปฏิชีวนะ', 'ปลูกถ่ายเกล็ดเลือดทุกสัปดาห์'], 1,
 'ให้ปัจจัยการแข็งตัวของเลือดทดแทนเมื่อมีเลือดออก หรือให้เป็นประจำเพื่อป้องกัน (prophylaxis) ปัจจุบันมียากลุ่มอื่นด้วย ทั้งหมดต้องอยู่ในการดูแลของแพทย์'],
['อะไรช่วยป้องกันภาวะข้อเสื่อมจากเลือดออกในข้อซ้ำ ๆ ได้ดีที่สุด?',
 ['รอให้ปวดมากก่อนค่อยรักษา', 'ไม่ขยับข้อเลยตลอดชีวิต', 'ใช้ยาแอสไพรินเป็นประจำ', 'รับการรักษาป้องกันสม่ำเสมอตามแพทย์ และรักษาเร็วเมื่อมีเลือดออก'], 3,
 'เลือดออกในข้อซ้ำ ๆ ทำให้ข้อเสื่อมและผิดรูป การรักษาเร็วและสม่ำเสมอ พร้อมกายภาพบำบัดช่วยลดความเสียหายได้'],
['กิจกรรมใดเหมาะกับผู้ป่วยฮีโมฟีเลียมากที่สุด?',
 ['รักบี้', 'ว่ายน้ำ', 'มวย', 'ฟุตบอลแบบปะทะ'], 1,
 'กีฬาแรงกระแทกต่ำ เช่น ว่ายน้ำ ช่วยเสริมกล้ามเนื้อรอบข้อ ควรปรึกษาแพทย์หรือนักกายภาพก่อนเลือกกีฬา และเลี่ยงกีฬาปะทะ'],
['ก่อนถอนฟันหรือผ่าตัด ผู้ป่วยฮีโมฟีเลียควรทำอย่างไร?',
 ['ไม่ต้องบอกใคร เพราะเป็นเรื่องส่วนตัว', 'หยุดยาที่ใช้อยู่เองหนึ่งสัปดาห์', 'แจ้งทันตแพทย์/ศัลยแพทย์ และประสานแพทย์ผู้ดูแลเพื่อเตรียมการรักษาก่อน', 'รอให้เลือดออกแล้วค่อยบอก'], 2,
 'หัตถการเหล่านี้เสี่ยงเลือดออกมาก ต้องวางแผนร่วมกับแพทย์โรคเลือด และห้ามหยุดหรือปรับยาเองโดยไม่ปรึกษาแพทย์'],
['ข้อใดเป็นความเข้าใจที่ถูกต้องเกี่ยวกับการใช้ชีวิตกับฮีโมฟีเลีย?',
 ['ติดต่อได้จากการใช้ของร่วมกัน', 'หายขาดได้ด้วยยาบำรุงเลือด', 'ผู้ป่วยเรียนและทำงานได้ เมื่อได้รับการรักษาและดูแลที่เหมาะสม', 'ผู้ชายเท่านั้นที่อาจเป็นพาหะ'], 2,
 'ฮีโมฟีเลียไม่ติดต่อ เพื่อนและครอบครัวไม่ต้องรังเกียจ ผู้ป่วยใช้ชีวิตได้ใกล้เคียงปกติเมื่อได้รับการรักษาและดูแลต่อเนื่อง']
];

const $$ = s => [...document.querySelectorAll(s)];
let db, uid = 'demo', demo = false, off = 0, room, role, meta, players = {}, mine = {}, myScore = 0;
let tick, busy, onP, pRef, aRef, mRef, ready, myName = '';
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const now = () => Date.now() + off;
const ts = () => demo ? Date.now() : firebase.database.ServerValue.TIMESTAMP;
const isHost = () => role === 'host' || demo;
const canPlay = () => role === 'player' || demo;
const qid = i => Math.floor(i / PER) === 1 ? 's-em' : 's-q';

function show(id) { $$('.screen').forEach(s => s.classList.toggle('on', s.id === id)); window.scrollTo(0, 0); }
function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 4000); }
function load(on) { $('#loading').hidden = !on; }
function fail(e) {
  load(0); console.error(e);
  const c = e && (e.code || e.message || '');
  toast(/PERMISSION_DENIED/.test(c) ? 'ไม่มีสิทธิ์เข้าถึงข้อมูล ตรวจสอบ Rules ของ Firebase ใน README'
    : /operation-not-allowed/.test(c) ? 'ยังไม่ได้เปิด Anonymous Sign-in ใน Firebase Authentication'
    : 'เชื่อมต่อไม่สำเร็จ ตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง');
}

// ---------- เริ่มต้น / Firebase ----------
function init() {
  const c = window.FIREBASE_CONFIG;
  if (!window.firebase || !c || /YOUR_/.test(c.apiKey + c.databaseURL)) {
    demo = true; $('#demo-badge').hidden = false; $('#demo').hidden = false; return Promise.resolve();
  }
  firebase.initializeApp(c);
  db = firebase.database();
  db.ref('.info/serverTimeOffset').on('value', s => off = s.val() || 0);
  return firebase.auth().signInAnonymously().then(u => { uid = u.user.uid; });
}

function save() { localStorage.setItem('hh', JSON.stringify({ room, role, name: myName })); }
function leave() {
  clearInterval(tick); [pRef, aRef, mRef].forEach(r => r && r.off());
  pRef = aRef = mRef = null; onP = null; room = role = meta = null; players = {}; mine = {}; myScore = 0;
  if (!demo) localStorage.removeItem('hh');
  demo = !window.firebase || !window.FIREBASE_CONFIG || /YOUR_/.test(window.FIREBASE_CONFIG.apiKey);
  uid = demo ? 'demo' : uid; show('s-menu');
}
function enter(code, r) {
  room = code; role = r; mine = {}; save();
  mRef = db.ref(`rooms/${room}/meta`);
  mRef.on('value', s => render(s.val()), fail);
  if (isHost()) attachPlayers();
}
function attachPlayers() {
  if (demo || pRef) return;
  pRef = db.ref(`rooms/${room}/players`);
  pRef.on('value', s => { players = s.val() || {}; onP && onP(); }, fail);
}

async function createRoom() {
  load(1);
  try {
    await ready; let c;
    for (let k = 0; k < 5; k++) {
      c = String(Math.floor(100000 + Math.random() * 900000));
      if (!(await db.ref(`rooms/${c}/meta`).once('value')).exists()) break;
    }
    await db.ref(`rooms/${c}/meta`).set({ host: uid, state: 'lobby', qi: 0, qStart: 0 });
    load(0); enter(c, 'host');
  } catch (e) { fail(e); }
}
async function joinRoom() {
  const c = $('#jc').value.replace(/\D/g, ''), n = $('#jn').value.trim().slice(0, 16);
  if (c.length !== 6) return toast('กรอกรหัสห้อง 6 หลัก');
  if (!n) return toast('กรอกชื่อผู้เล่นก่อน');
  load(1);
  try {
    await ready;
    const ms = await db.ref(`rooms/${c}/meta`).once('value');
    if (!ms.exists()) { load(0); return toast('ไม่พบห้องนี้ ตรวจสอบรหัสอีกครั้ง'); }
    const ps = await db.ref(`rooms/${c}/players/${uid}`).once('value');
    if (ms.val().state !== 'lobby' && !ps.exists()) { load(0); return toast('เกมเริ่มไปแล้ว เข้าห้องใหม่ไม่ได้'); }
    myScore = ps.exists() ? ps.val().score || 0 : 0; myName = n;
    await db.ref(`rooms/${c}/players/${uid}`).set({ name: n, score: myScore });
    load(0); enter(c, 'player');
  } catch (e) { fail(e); }
}
async function rejoin() {
  const sv = JSON.parse(localStorage.getItem('hh') || 'null'); if (!sv) return;
  load(1);
  try {
    await ready;
    const ms = await db.ref(`rooms/${sv.room}/meta`).once('value');
    if (!ms.exists()) { load(0); localStorage.removeItem('hh'); $('#rj').hidden = true; return toast('ห้องนี้ปิดไปแล้ว'); }
    if (sv.role === 'host') { load(0); return ms.val().host === uid ? enter(sv.room, 'host') : toast('ไม่ใช่ Host ของห้องนี้'); }
    $('#jc').value = sv.room; $('#jn').value = sv.name || ''; load(0); joinRoom();
  } catch (e) { fail(e); }
}

// ---------- การควบคุมเกม ----------
function act(p) {
  if (demo) { if (p.qStart) p.qStart = Date.now(); Object.assign(meta, p); render(meta); }
  else db.ref(`rooms/${room}/meta`).update(p).catch(fail);
}
const A = {
  menu: leave,
  'go-create': () => demo ? toast('ยังไม่ได้ตั้งค่า Firebase ลองโหมดทดลองแทน') : show('s-create'),
  'go-join': () => demo ? toast('ยังไม่ได้ตั้งค่า Firebase ลองโหมดทดลองแทน') : show('s-join'),
  create: createRoom, join: joinRoom, rejoin,
  demo() {
    room = 'DEMO'; role = 'player'; uid = 'demo'; myScore = 0; mine = {}; myName = 'ผู้ทดลอง';
    players = { demo: { name: myName, score: 0 } };
    meta = { host: 'demo', state: 'question', qi: 0, qStart: Date.now() }; render(meta);
  },
  start() { act({ state: 'question', qi: 0, qStart: ts() }); },
  reveal() { act({ state: 'reveal' }); },
  end() { if (confirm('จบเกมและแสดงผลสุดท้ายเลยหรือไม่?')) act({ state: 'final' }); },
  next() {
    const i = meta.qi;
    if (meta.state === 'board') return act({ state: 'question', qi: i + 1, qStart: ts() });
    if (i === Q.length - 1) return act({ state: 'final' });
    if ((i + 1) % PER === 0) return act({ state: 'board' });
    act({ state: 'question', qi: i + 1, qStart: ts() });
  }
};
document.addEventListener('click', e => {
  const o = e.target.closest('.opt'); if (o) return answer(+o.dataset.i);
  const b = e.target.closest('[data-a]'); if (b && A[b.dataset.a]) A[b.dataset.a]();
});

function render(m) {
  if (!m) { toast('ห้องนี้ถูกปิดแล้ว'); return leave(); }
  meta = m; clearInterval(tick); busy = 0; if (aRef) { aRef.off(); aRef = null; }
  if (m.state === 'lobby') return showLobby();
  if (m.state === 'question' || m.state === 'reveal') return showQ(m);
  if (m.state === 'board') return showBoard();
  showFinal();
}

// ---------- Lobby ----------
function showLobby() {
  show('s-lobby'); $('#lc').textContent = room;
  const h = isHost(), box = $('#qrbox'), url = location.href.split(/[?#]/)[0] + '?room=' + room;
  box.hidden = $('#lu').hidden = $('#startbtn').hidden = !h; $('#wait').hidden = h;
  if (h) {
    box.innerHTML = '';
    if (window.QRCode) new QRCode(box, { text: url, width: 176, height: 176, colorDark: '#1b3a6b' });
    $('#lu').textContent = url;
  }
  onP = () => {
    const l = Object.values(players);
    $('#pc').textContent = l.length; $('#startbtn').disabled = !l.length;
    $('#pl').innerHTML = l.map(p => `<li>${esc(p.name)}</li>`).join('');
  };
  attachPlayers(); onP();
}

// ---------- คำถาม / Emergency Mission ----------
function hostBar(m) {
  if (!isHost()) return '';
  const i = m.qi, last = i === Q.length - 1, end = (i + 1) % PER === 0;
  const stop = '<button class="btn ghost" data-a="end">จบเกม</button>';
  return m.state === 'question'
    ? `<span>ตอบแล้ว <b id="ac">0</b>/${Object.keys(players).length}</span><button class="btn" data-a="reveal">เฉลยเลย</button>${stop}`
    : `<button class="btn" data-a="next">${last ? 'ดูผลสุดท้าย' : end ? 'ดูอันดับ' : 'ข้อต่อไป ▶'}</button>${stop}`;
}
function showQ(m) {
  const i = m.qi, q = Q[i], id = qid(i), em = id === 's-em';
  $('#' + id).innerHTML =
    `<div class="top"><span>${STAGE[Math.floor(i / PER)]}</span><span>ข้อ ${i + 1}/${Q.length}</span><b class="timer" id="tm">${LIMIT}</b></div>
     <svg class="mascot"><use href="#${em ? 'plt' : 'rbc'}"/></svg>
     ${em ? '<div class="alert">🚑 สถานการณ์ฉุกเฉิน</div>' : ''}
     <h2>${q[0]}</h2>
     <div class="opts">${q[1].map((o, k) => `<button class="opt" data-i="${k}">${o}</button>`).join('')}</div>
     <div class="fb"></div><div class="host">${hostBar(m)}</div>`;
  show(id);
  if (canPlay() && mine[i] === undefined && !demo) {
    mine[i] = null;
    db.ref(`rooms/${room}/answers/${i}/${uid}`).once('value').then(s => { if (s.exists()) { mine[i] = { c: s.val().c, pts: s.val().p }; if (meta.qi === i) mark(); } });
  }
  mark();
  if (m.state === 'question') {
    const sec = $('#' + id);
    tick = setInterval(() => {
      const left = Math.min(LIMIT, Math.max(0, Math.ceil(LIMIT - (now() - meta.qStart) / 1000))), t = sec.querySelector('#tm');
      if (t) t.textContent = left;
      if (left === 0 && isHost() && !busy) { busy = 1; act({ state: 'reveal' }); }
    }, 250);
    if (isHost() && !demo) {
      aRef = db.ref(`rooms/${room}/answers/${i}`);
      aRef.on('value', s => {
        const n = s.numChildren(), a = $('#' + qid(i) + ' #ac'); if (a) a.textContent = n;
        if (meta.state === 'question' && n > 0 && n >= Object.keys(players).length && !busy) { busy = 1; act({ state: 'reveal' }); }
      });
    }
  }
}
function mark() {
  const m = meta, i = m.qi, q = Q[i], el = $('#' + qid(i)), rev = m.state === 'reveal', c = mine[i];
  el.querySelectorAll('.opt').forEach((b, k) => {
    b.classList.toggle('sel', !!c && c.c === k && !rev);
    b.classList.toggle('ok', rev && k === q[2]);
    b.classList.toggle('bad', rev && !!c && c.c === k && k !== q[2]);
    b.disabled = rev || !!c || !canPlay();
  });
  const fb = el.querySelector('.fb'), right = c && c.c === q[2];
  if (rev) {
    const head = c ? (right ? '✅ ถูกต้อง! +' + c.pts + ' คะแนน' : '❌ ยังไม่ถูก') : canPlay() ? '⏰ ไม่ได้ตอบ' : 'เฉลย';
    fb.innerHTML = `<div class="expl ${c ? (right ? 'good' : 'miss') : ''}"><b>${head}</b><p>${q[3]}</p></div>`;
    if (c) el.querySelector('.mascot').classList.add(right ? 'happy' : 'sad');
  } else fb.textContent = c ? 'ส่งคำตอบแล้ว… รอเฉลย' : '';
}
function answer(i) {
  const m = meta; if (!canPlay() || m.state !== 'question' || mine[m.qi]) return;
  const el = (now() - m.qStart) / 1000;
  if (el > LIMIT + 1) return toast('หมดเวลาแล้ว');
  const ok = i === Q[m.qi][2], p = ok ? 100 + Math.round(50 * Math.max(0, 1 - el / LIMIT)) : 0;
  mine[m.qi] = { c: i, pts: p }; mark();
  if (demo) { myScore += p; players.demo.score = myScore; setTimeout(() => act({ state: 'reveal' }), 600); return; }
  const qi = m.qi;
  db.ref(`rooms/${room}/answers/${qi}/${uid}`).transaction(cur => cur === null ? { c: i, p, t: Math.round(el * 10) / 10 } : undefined, (e, committed) => {
    if (e) { mine[qi] = null; if (meta.qi === qi) mark(); return fail(e); }
    if (committed) { myScore += p; db.ref(`rooms/${room}/players/${uid}/score`).set(myScore).catch(fail); }
  }, false);
}

// ---------- Leaderboard / Final ----------
const sorted = () => Object.entries(players).map(([id, p]) => ({ id, name: p.name || '?', score: p.score || 0 })).sort((a, b) => b.score - a.score);
const rows = (l, n) => l.slice(0, n).map((p, i) => `<li class="${p.id === uid ? 'me' : ''}"><i>${['🥇', '🥈', '🥉'][i] || i + 1}</i><span>${esc(p.name)}</span><b>${p.score}</b></li>`).join('');
const rank = l => { const r = l.findIndex(p => p.id === uid); return r < 0 || !canPlay() ? '' : `อันดับของคุณ: ${r + 1}/${l.length} · ${l[r].score} คะแนน`; };

function showBoard() {
  show('s-board');
  const st = Math.floor(meta.qi / PER) + 1;
  $('#bt').textContent = `อันดับหลังจบด่านที่ ${st}`;
  $('#bh').innerHTML = isHost() ? `<button class="btn" data-a="next">เริ่มด่านถัดไป ▶</button><button class="btn ghost" data-a="end">จบเกม</button>` : '';
  onP = () => { const l = sorted(); $('#lb').innerHTML = rows(l, 10); $('#myrank').textContent = rank(l); };
  attachPlayers(); onP();
}
let revT = [];
function showFinal() {
  show('s-final'); clearInterval(tick); revT.forEach(clearTimeout); revT = [];
  const pod = $('#pod'), cls = ['p1', 'p2', 'p3'], medal = ['🥇', '🥈', '🥉'];
  let built = false, done = false;
  pod.className = 'pod'; pod.innerHTML = ''; $('#fl').innerHTML = ''; $('#fme').textContent = '';
  onP = () => {
    const l = sorted(); if (!l.length) return;
    const n = Math.min(3, l.length);
    if (!built) {
      built = true;
      pod.innerHTML = [1, 0, 2].filter(k => k < n).map(k => `<div class="${cls[k]} hid" data-k="${k}"></div>`).join('');
      const order = [2, 1, 0].filter(k => k < n);
      order.forEach((k, i) => {
        const delay = 1200 + i * 2000 + (i === order.length - 1 ? 800 : 0);
        revT.push(setTimeout(() => {
          const el = pod.querySelector(`[data-k="${k}"]`); if (el) el.classList.remove('hid');
          if (k === 0) pod.classList.add('glow');
          if (i === order.length - 1) revT.push(setTimeout(() => { done = true; onP && onP(); }, 900));
        }, delay));
      });
    }
    pod.querySelectorAll('[data-k]').forEach(el => { const k = +el.dataset.k; el.innerHTML = `${medal[k]}<br>${esc(l[k].name)}<small>${l[k].score} คะแนน</small>`; });
    if (done) { $('#fl').innerHTML = rows(l, 10); $('#fme').textContent = rank(l); }
  };
  attachPlayers(); onP();
  if (!demo) localStorage.removeItem('hh');
}

// ---------- เริ่มทำงาน ----------
const pr = new URLSearchParams(location.search).get('room');
if (pr) { $('#jc').value = pr.replace(/\D/g, '').slice(0, 6); show('s-join'); }
load(1);
ready = init().then(() => {
  load(0);
  const sv = JSON.parse(localStorage.getItem('hh') || 'null');
  if (sv && !demo) { const b = $('#rj'); b.hidden = false; b.textContent = `กลับเข้าห้อง ${sv.room}`; }
}).catch(e => { fail(e); });
})();
