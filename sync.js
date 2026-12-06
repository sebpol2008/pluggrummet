/* Pluggrummet: inloggning med Google och synk mellan enheter (Firebase, gratisplanen).
   Allt appen sparar i localStorage under pr_-nycklar speglas till Firestore under users/{uid}/kv/{nyckel}.
   Reglerna i Firebase gör att bara den inloggade personen kan läsa och skriva sin egen data. */
(function () {
  'use strict';
  var CONFIG = {
    apiKey: 'AIzaSyDbi8Yo9REgWDhzXKR4yvjMsfo9UpmOgEc',
    authDomain: 'pluggrummet-8875d.firebaseapp.com',
    projectId: 'pluggrummet-8875d',
    storageBucket: 'pluggrummet-8875d.firebasestorage.app',
    messagingSenderId: '690222590587',
    appId: '1:690222590587:web:c817010f215c53df8e50de'
  };
  var SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  var KEYS = ['pr_courses', 'pr_levels', 'pr_course', 'pr_chat', 'pr_chat_course', 'pr_packs', 'pr_qhist', 'pr_qstats',
    'pr_bank_seen', 'pr_qbank_ai', 'pr_write', 'pr_read', 'pr_prac', 'pr_sheet_course', 'pr_make_mode', 'pr_kit_last',
    'pr_qn', 'pr_search', 'pr_exam', 'pr_exam_hist', 'pr_accent', 'pr_size', 'pr_theme', 'pr_intro'];
  var CHUNK = 200000; // tecken per Firestore-dokument (gränsen är 1 MB)

  var LS = null;
  try { LS = window.localStorage; } catch (e) {}
  var proto = window.Storage && Storage.prototype;
  var oSet = proto && proto.setItem, oRem = proto && proto.removeItem;
  function rawGet(k) { try { return LS.getItem(k); } catch (e) { return null; } }
  function rawSet(k, v) { try { if (v === null) oRem.call(LS, k); else oSet.call(LS, k, v); return true; } catch (e) { return false; } }

  // Metadata: vem som är inloggad, vilken version av varje nyckel vi har sett, och vad som ändrats lokalt.
  var meta = (function () { try { return JSON.parse(rawGet('pr_sync') || 'null'); } catch (e) { return null; } })() || {};
  meta.base = meta.base || {}; meta.dirty = meta.dirty || {}; meta.cn = meta.cn || {};
  function saveMeta() { rawSet('pr_sync', JSON.stringify(meta)); }
  var paused = false;
  function synced(k) { return KEYS.indexOf(k) >= 0 || (k === 'pr_key' && !!meta.withKey); }

  var pushTimer = null;
  function touched(k) {
    if (paused || !meta.uid || !synced(k)) return;
    meta.dirty[k] = Date.now(); saveMeta();
    clearTimeout(pushTimer); pushTimer = setTimeout(function () { push(); }, 3000);
  }
  if (LS && proto) {
    proto.setItem = function (k, v) { oSet.call(this, k, v); if (this === LS) touched(String(k)); };
    proto.removeItem = function (k) { oRem.call(this, k); if (this === LS) touched(String(k)); };
  }

  /* ---------- Sammanslagning när två enheter ändrat samma sak ---------- */
  function uniq(list, keyFn) {
    var seen = {}, out = [];
    list.forEach(function (x) { var k = keyFn(x); if (!seen[k]) { seen[k] = 1; out.push(x); } });
    return out;
  }
  var J = function (x) { return JSON.stringify(x); };
  function objMerge(limit) {
    return function (a, b) {
      var out = {};
      Object.keys(b).forEach(function (k) { out[k] = b[k]; });
      Object.keys(a).forEach(function (k) {
        var x = a[k], y = out[k];
        if (Array.isArray(x) && Array.isArray(y)) out[k] = uniq(y.concat(x), J).slice(-limit);
        else if (x && y && typeof x === 'object' && typeof y === 'object' && 'best' in x) {
          out[k] = { n: Math.max(x.n || 0, y.n || 0), best: Math.max(x.best || 0, y.best || 0), last: x.last };
        } else out[k] = x;
      });
      return out;
    };
  }
  var MERGE = {
    pr_packs: function (a, b) {
      if (!Array.isArray(a) || !Array.isArray(b)) return a;
      return uniq(a.concat(b), function (p) { return p && p.id; }).sort(function (x, y) { return (y.createdAt || 0) - (x.createdAt || 0); });
    },
    pr_courses: function (a, b) { return Array.isArray(a) && Array.isArray(b) ? uniq(a.concat(b), J) : a; },
    pr_exam: function (a, b) {
      var G = 'FEDCBA', out = {};
      Object.keys(b).forEach(function (k) { out[k] = b[k]; });
      Object.keys(a).forEach(function (k) {
        var x = a[k], y = out[k];
        if (!y) { out[k] = x; return; }
        var newer = (x.at || 0) >= (y.at || 0) ? x : y;
        out[k] = { n: Math.max(x.n || 0, y.n || 0), best: G.indexOf(x.best) >= G.indexOf(y.best) ? x.best : y.best, last: newer.last, at: newer.at, pts: newer.pts };
      });
      return out;
    },
    pr_exam_hist: objMerge(40),
    pr_read: objMerge(999), pr_qstats: objMerge(999), pr_qhist: objMerge(80), pr_bank_seen: objMerge(40), pr_qbank_ai: objMerge(30)
  };
  function mergeVal(k, local, remote, localNewer) {
    if (local === null) return remote;
    if (remote === null) return local;
    if (MERGE[k]) {
      try {
        var a = JSON.parse(local), b = JSON.parse(remote);
        if (a && b && typeof a === 'object' && typeof b === 'object') return JSON.stringify(MERGE[k](a, b));
      } catch (e) {}
    }
    return localNewer ? local : remote;
  }

  /* ---------- Firebase ---------- */
  var fb = null, user = null, sdkPromise = null, busy = false, lastPull = 0, lastSync = 0, status = '';
  function loadScript(src) {
    return new Promise(function (ok, bad) {
      var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s);
    });
  }
  function loadSdk() {
    if (sdkPromise) return sdkPromise;
    sdkPromise = loadScript(SDK + 'firebase-app-compat.js')
      .then(function () { return Promise.all([loadScript(SDK + 'firebase-auth-compat.js'), loadScript(SDK + 'firebase-firestore-compat.js')]); })
      .then(function () {
        fb = window.firebase; fb.initializeApp(CONFIG);
        fb.auth().getRedirectResult().catch(function (e) { setStatus(errText(e), true); });
        fb.auth().onAuthStateChanged(onUser);
        return fb;
      })
      .catch(function (e) { sdkPromise = null; throw e; });
    return sdkPromise;
  }
  function col() { return fb.firestore().collection('users').doc(user.uid).collection('kv'); }

  function onUser(u) {
    user = u;
    if (u) {
      if (meta.uid !== u.uid) {
        var first = !meta.uid && !meta.prev;
        var other = meta.prev && meta.prev !== u.uid;
        meta.base = {}; meta.dirty = {}; meta.cn = {};
        if (other) {
          // En annan person loggar in på den här enheten: börja från deras data, inte förra personens.
          paused = true; KEYS.concat(['pr_key']).forEach(function (k) { rawSet(k, null); }); paused = false;
        } else {
          // Det som redan finns på enheten slås ihop med kontot.
          var now = Date.now();
          KEYS.forEach(function (k) { if (rawGet(k) !== null) meta.dirty[k] = first ? 1 : now; });
        }
        meta.uid = u.uid; meta.prev = u.uid; saveMeta();
      }
      sync();
    } else if (meta.uid) {
      meta.uid = null; saveMeta();
    }
    render();
  }

  async function pull() {
    var snap = await col().get();
    var docs = {};
    snap.forEach(function (d) { docs[d.id] = d.data(); });
    var changed = [];
    Object.keys(docs).forEach(function (id) {
      if (id.indexOf('__') >= 0 || (KEYS.indexOf(id) < 0 && id !== 'pr_key')) return;
      var d = docs[id], t = d.t || 0;
      if (t <= (meta.base[id] || 0)) return;
      var value = null;
      if (!d.del) {
        var parts = [d.p || ''];
        for (var i = 1; i < (d.n || 1); i++) {
          var c = docs[id + '__' + i];
          if (!c || c.t !== t) return; // ofullständig, vänta till nästa gång
          parts.push(c.p || '');
        }
        value = parts.join('');
      }
      if (id === 'pr_key') {
        // Nyckeln raderas aldrig på andra enheter. Finns den i kontot följer den med hit.
        meta.base[id] = t;
        if (value) { meta.withKey = true; if (value !== rawGet(id)) { rawSet(id, value); changed.push(id); } }
        return;
      }
      var local = rawGet(id);
      if (meta.dirty[id]) {
        var merged = mergeVal(id, local, value, meta.dirty[id] > t);
        if (merged !== local) { rawSet(id, merged); changed.push(id); }
        meta.dirty[id] = Date.now();
      } else if (value !== local) {
        rawSet(id, value); changed.push(id);
      }
      meta.base[id] = t; meta.cn[id] = d.n || 1;
    });
    saveMeta();
    return changed;
  }

  async function push() {
    if (!user || !fb) return;
    var keys = Object.keys(meta.dirty);
    for (var j = 0; j < keys.length; j++) {
      var k = keys[j], stamp = meta.dirty[k];
      if (!synced(k)) { delete meta.dirty[k]; continue; }
      var v = rawGet(k), t = Date.now(), db = fb.firestore(), batch = db.batch(), ref = col();
      var chunks = [];
      if (v !== null) for (var i = 0; i < v.length; i += CHUNK) chunks.push(v.slice(i, i + CHUNK));
      if (!chunks.length) chunks.push('');
      batch.set(ref.doc(k), { t: t, n: chunks.length, p: chunks[0], del: v === null });
      for (var c = 1; c < chunks.length; c++) batch.set(ref.doc(k + '__' + c), { t: t, p: chunks[c] });
      for (var o = chunks.length; o < (meta.cn[k] || 1); o++) batch.delete(ref.doc(k + '__' + o));
      await batch.commit();
      meta.base[k] = t; meta.cn[k] = chunks.length;
      if (meta.dirty[k] === stamp) delete meta.dirty[k];
      saveMeta();
    }
    lastSync = Date.now(); render();
  }

  async function sync(manual) {
    if (!user || busy) return;
    busy = true; setStatus('Synkar…');
    try {
      var changed = await pull();
      lastPull = Date.now();
      await push();
      setStatus('');
      if (changed.length) { if (userLogin) { toast('Hämtar din data…'); setTimeout(function () { location.reload(); }, 600); } else refreshApp(); }
      else if (userLogin) toast('Inloggad! Det du pluggar sparas nu i ditt konto.');
      else if (manual) toast('Allt är redan synkat');
      userLogin = false;
    } catch (e) {
      setStatus(navigator.onLine === false ? 'Du är offline. Det du gör sparas och synkas när du är online igen.' : errText(e), true);
    } finally { busy = false; render(); }
  }

  /* ---------- Visa nya data i appen ---------- */
  var interacted = false;
  ['pointerdown', 'keydown'].forEach(function (ev) { window.addEventListener(ev, function () { interacted = true; }, { once: true, capture: true }); });
  function refreshApp() {
    if (!interacted) {
      var tries = 0;
      (function wait() {
        if (document.getElementById('intro') && tries++ < 25) return setTimeout(wait, 300);
        if (!interacted) location.reload(); else offerReload();
      })();
    } else offerReload();
  }
  function offerReload() {
    if (document.getElementById('sync-reload')) return;
    var b = document.createElement('button');
    b.id = 'sync-reload'; b.type = 'button'; b.className = 'toast';
    b.style.cssText = 'border:0;cursor:pointer;bottom:calc(70px + env(safe-area-inset-bottom,0px))';
    b.textContent = '↻ Ny data från din andra enhet. Tryck för att visa';
    b.addEventListener('click', function () { location.reload(); });
    document.body.appendChild(b);
  }
  function toast(m) {
    var t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = m;
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 1800);
  }

  /* ---------- Knappar och text i Inställningar ---------- */
  function errText(e) {
    var c = (e && e.code) || '';
    if (c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request') return 'Inloggningen avbröts.';
    if (c === 'auth/configuration-not-found' || c === 'auth/operation-not-allowed') return 'Google-inloggning är inte påslagen i Firebase än. Gå till Authentication → Sign-in method → Google → Enable → Spara.';
    if (c === 'auth/unauthorized-domain') return 'Den här adressen är inte godkänd i Firebase. Lägg till den under Authentication → Settings → Authorized domains.';
    if (c === 'auth/network-request-failed' || c === 'unavailable') return 'Kunde inte nå Google. Kolla internet och försök igen.';
    if (c === 'permission-denied') return 'Firebase nekade åtkomst. Kolla att reglerna under Firestore → Rules är publicerade.';
    if (c === 'resource-exhausted') return 'Dagens gratiskvot för synk är slut. Det synkas automatiskt i morgon.';
    return 'Synken fungerade inte just nu' + (c ? ' (' + c + ')' : '') + '. Försök igen om en stund.';
  }
  function setStatus(m, bad) { status = m; statusBad = !!bad; render(); }
  var statusBad = false;
  function $(id) { return document.getElementById(id); }
  function hhmm(t) { var d = new Date(t); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function render() {
    var text = $('sync-text'); if (!text) return;
    var on = !!user;
    if ($('cd-sync')) $('cd-sync').hidden = on || !!meta.uid;
    $('sync-delete-row').hidden = !on;
    $('sync-login').hidden = on; $('sync-now').hidden = !on; $('sync-logout').hidden = !on; $('sync-key-row').hidden = !on;
    $('sync-login').disabled = false;
    $('sync-key').checked = !!meta.withKey;
    if (on) {
      var who = user.displayName ? user.displayName + ' (' + (user.email || '') + ')' : (user.email || 'ditt Google-konto');
      text.textContent = 'Inloggad som ' + who + '. Det du pluggar sparas i ditt konto och följer med till dina andra enheter.' +
        (lastSync ? ' Senast synkat ' + hhmm(lastSync) + '.' : '');
    } else {
      text.textContent = 'Logga in med Google så sparas det du pluggar (kurser, lästa kapitel, quizresultat, sparat, chattar och skrivträning) och följer med mellan mobilen och datorn.';
    }
    var s = $('sync-status'); s.hidden = !status; s.textContent = status; s.className = 'notice' + (statusBad ? ' bad' : '');
  }
  var TERMS_V = '2';
  function openTerms(forLogin) {
    var d = $('terms-dialog'); if (!d) return;
    $('terms-accept-row').hidden = !forLogin; $('terms-accept').hidden = !forLogin;
    $('terms-check').checked = false; $('terms-accept').disabled = true;
    if (d.open) d.close();
    try { d.showModal(); } catch (e) { d.setAttribute('open', ''); }
    d.scrollTop = 0;
  }
  var userLogin = false;
  function login() {
    if (rawGet('pr_terms') !== TERMS_V) { openTerms(true); if (!fb) loadSdk().catch(function () {}); return; }
    setStatus(''); userLogin = true;
    var go = function () {
      var p = new fb.auth.GoogleAuthProvider();
      p.setCustomParameters({ prompt: 'select_account' });
      fb.auth().signInWithPopup(p).catch(function (e) {
        var c = e && e.code;
        if (c === 'auth/popup-blocked' || c === 'auth/operation-not-supported-in-this-environment') {
          fb.auth().signInWithRedirect(p).catch(function (e2) { setStatus(errText(e2), true); });
        } else setStatus(errText(e), true);
      });
    };
    if (fb) go(); // direkt i klicket, annars blockeras popup-fönstret
    else { $('sync-login').disabled = true; setStatus('Laddar…'); loadSdk().then(function () { setStatus(''); go(); }).catch(function () { setStatus('Kunde inte ladda inloggningen. Kolla internet.', true); }); }
  }
  function bind() {
    if (!$('sync-login')) return;
    Array.prototype.forEach.call(document.querySelectorAll('[data-sync-login]'), function (b) { b.addEventListener('click', login); });
    $('sync-now').addEventListener('click', function () { sync(true); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-terms-open]'), function (b) { b.addEventListener('click', function () { openTerms(false); }); });
    $('terms-check').addEventListener('change', function (e) { $('terms-accept').disabled = !e.target.checked; });
    $('terms-close').addEventListener('click', function () { $('terms-dialog').close(); });
    $('terms-accept').addEventListener('click', function () {
      rawSet('pr_terms', TERMS_V); $('terms-dialog').close(); login();
    });
    $('sync-delete').addEventListener('click', function () {
      var b = $('sync-delete');
      if (b.dataset.confirm !== '1') { b.dataset.confirm = '1'; b.textContent = 'Säker? Kontot och all data i molnet raderas för gott. Tryck igen'; return; }
      b.dataset.confirm = ''; b.textContent = 'Radera mitt konto och all data i molnet';
      deleteAccount();
    });
    $('sync-logout').addEventListener('click', function () {
      if (!fb) return;
      push().catch(function () {}).then(function () { return fb.auth().signOut(); }).then(function () { toast('Utloggad. Det som finns på enheten ligger kvar.'); });
    });
    $('sync-key').addEventListener('change', function (e) {
      meta.withKey = e.target.checked;
      meta.dirty.pr_key = Date.now(); saveMeta();
      if (!meta.withKey && user) {
        // Ta bort nyckeln från kontot (men inte från den här enheten).
        col().doc('pr_key').set({ t: Date.now(), n: 1, p: '', del: true }).catch(function () {});
        delete meta.dirty.pr_key; saveMeta();
        toast('Nyckeln sparas inte längre i kontot');
      } else { push().catch(function () {}); toast('Nyckeln följer nu med till dina andra enheter'); }
    });
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind); else bind();

  // Ladda Firebase direkt om man varit inloggad förut, annars först när man öppnar Inställningar.
  function maybeLoad() { if (meta.uid || meta.prev || rawGet('pr_courses') === null || /installningar/.test(location.hash)) loadSdk().catch(function () {}); }
  maybeLoad();
  window.addEventListener('hashchange', maybeLoad);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && user && Date.now() - lastPull > 30000) sync();
    if (document.visibilityState === 'hidden' && user && Object.keys(meta.dirty).length) push().catch(function () {});
  });
  window.addEventListener('online', function () { if (user) sync(); });

  /* ---------- Radera kontot (GDPR: rätten att bli raderad) ---------- */
  async function deleteAccount() {
    if (!user || !fb) return;
    setStatus('Raderar…');
    try {
      var snap = await col().get(), db = fb.firestore(), batch = db.batch(), n = 0;
      for (var i = 0; i < snap.docs.length; i++) {
        batch.delete(snap.docs[i].ref);
        if (++n % 400 === 0) { await batch.commit(); batch = db.batch(); }
      }
      await batch.commit();
      try { await user.delete(); }
      catch (e) {
        if (e && e.code === 'auth/requires-recent-login') {
          await user.reauthenticateWithPopup(new fb.auth.GoogleAuthProvider());
          await user.delete();
        } else throw e;
      }
      meta = { base: {}, dirty: {}, cn: {} }; saveMeta(); rawSet('pr_terms', null);
      setStatus('Ditt konto och all din data i molnet är raderade. Det som finns på den här enheten ligger kvar.');
    } catch (e) {
      setStatus('Kunde inte radera allt: ' + errText(e), true);
    }
  }

  window.PRSync = {
    // Används av "Radera all sparad data": raderar bara på den här enheten, inte i kontot.
    localWipe: function () { paused = true; clearTimeout(pushTimer); return fb && user ? Promise.race([fb.auth().signOut().catch(function () {}), new Promise(function (r) { setTimeout(r, 1500); })]) : Promise.resolve(); },
    sync: sync
  };
})();
