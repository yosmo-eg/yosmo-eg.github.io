/* Yosmo — طلبات العملاء: تحميل Firebase ودوال مشتركة بين صفحات الطلب والمتابعة ولوحة المدير.
   البيانات: yosmoOrders/{code} ومجموعة فرعية messages — محكومة بقواعد Firestore:
   القراءة بمعرفة الكود فقط، والقائمة والتعديل للمدير وحده. */
(function () {
'use strict';
var SDK = [
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js',
  'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js',
  'firebase-config.js?v=1'
];
var loading = null, auth = null, db = null;

var STATUS = {
  new: 'طلب جديد',
  reviewing: 'قيد المراجعة',
  agreed: 'تم الاتفاق',
  building: 'قيد التنفيذ',
  done: 'تم التسليم',
  canceled: 'ملغي'
};
var STEPS = ['new', 'reviewing', 'agreed', 'building', 'done'];
var STEP_LABELS = ['استلمنا طلبك', 'بنراجع التفاصيل', 'تم الاتفاق', 'شغالين على الموقع', 'تم التسليم'];

function one(src) {
  return new Promise(function (res, rej) {
    var s = document.createElement('script');
    s.src = src; s.onload = res; s.onerror = rej;
    document.head.appendChild(s);
  });
}
function load() {
  if (loading) return loading;
  loading = SDK.reduce(function (p, f) { return p.then(function () { return one(f); }); }, Promise.resolve())
    .then(function () {
      if (!firebase.apps.length) firebase.initializeApp(window.FIREBASE_CONFIG);
      auth = firebase.auth(); db = firebase.firestore();
      return true;
    })
    .catch(function () { loading = null; return false; });
  return loading;
}
function ts() { return firebase.firestore.FieldValue.serverTimestamp(); }

/* كود متابعة مقروء: حروف وأرقام من غير الملتبس منها (0/O و1/I/L) */
var ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function newCode() {
  var r = crypto.getRandomValues(new Uint8Array(6)), c = '';
  for (var i = 0; i < 6; i++) c += ABC[r[i] % ABC.length];
  return 'YS-' + c;
}
function normCode(c) {
  var x = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (x.indexOf('YS') === 0) x = x.slice(2);
  return x ? 'YS-' + x : '';
}

function createOrder(d) {
  return load().then(function (ok) {
    if (!ok) throw new Error('load');
    var ref = db.collection('yosmoOrders').doc(newCode());
    return ref.get().then(function (snap) {
      if (snap.exists) return createOrder(d);
      return ref.set({
        name: d.name, serviceType: d.service, details: d.details,
        budget: d.budget || '', links: d.links || '', contact: d.contact || '',
        status: 'new', createdAt: ts()
      }).then(function () { return ref.id; });
    });
  });
}
function watchOrder(code, cb, err) {
  return load().then(function (ok) {
    if (!ok) { if (err) err(new Error('load')); return function () {}; }
    return db.collection('yosmoOrders').doc(code).onSnapshot(cb, err || function () {});
  });
}
function watchMessages(code, cb, err) {
  return load().then(function (ok) {
    if (!ok) { if (err) err(new Error('load')); return function () {}; }
    return db.collection('yosmoOrders').doc(code).collection('messages')
      .orderBy('createdAt').limit(200).onSnapshot(cb, err || function () {});
  });
}
function sendMessage(code, from, text) {
  return load().then(function (ok) {
    if (!ok) throw new Error('load');
    return db.collection('yosmoOrders').doc(code).collection('messages')
      .add({ from: from, text: text, createdAt: ts() });
  });
}

/* المدير */
function onAuth(cb) {
  return load().then(function (ok) { if (!ok) { cb(null); return; } auth.onAuthStateChanged(cb); });
}
function signInGoogle() {
  return load().then(function (ok) {
    if (!ok) throw new Error('load');
    return auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
  });
}
function signOut() { return load().then(function (ok) { if (ok) return auth.signOut(); }); }
function watchOrders(cb, err) {
  return load().then(function (ok) {
    if (!ok) { if (err) err(new Error('load')); return function () {}; }
    return db.collection('yosmoOrders').orderBy('createdAt', 'desc').limit(200).onSnapshot(cb, err || function () {});
  });
}
function setStatus(code, status) {
  return load().then(function (ok) {
    if (!ok) throw new Error('load');
    return db.collection('yosmoOrders').doc(code).update({ status: status, updatedAt: ts() });
  });
}

window.YO = {
  STATUS: STATUS, STEPS: STEPS, STEP_LABELS: STEP_LABELS,
  load: load, createOrder: createOrder, normCode: normCode,
  watchOrder: watchOrder, watchMessages: watchMessages, sendMessage: sendMessage,
  onAuth: onAuth, signInGoogle: signInGoogle, signOut: signOut,
  watchOrders: watchOrders, setStatus: setStatus
};
})();
