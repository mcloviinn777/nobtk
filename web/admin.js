if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
let installEvt = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; const b = document.getElementById("install"); if (b) b.hidden = false; });
// iPhone has no install prompt: the button shows how to add the dashboard to the Home Screen
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const STANDALONE = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
if (IOS && !STANDALONE) document.addEventListener("DOMContentLoaded", () => { const b = document.getElementById("install"); if (b) b.hidden = false; });
document.addEventListener("click", (e) => { if (e.target && e.target.id === "install" && IOS && !installEvt) {
  let box = document.getElementById("ios-help"); if (box) { box.remove(); return; }
  box = document.createElement("div"); box.id = "ios-help"; box.className = "card"; box.style.cssText = "margin:12px auto;max-width:560px;border:1.5px solid var(--primary)";
  box.innerHTML = "<b>Installer sur iPhone</b><ol style='margin:8px 0 0;padding-left:20px;line-height:1.7'><li>Touche le bouton Partager (carré avec une flèche) en bas de Safari</li><li>Choisis « Sur l'écran d'accueil »</li><li>Touche « Ajouter » : NOBTK Admin apparaît avec les autres applis</li></ol>";
  document.getElementById("main").prepend(box); } });
window.addEventListener("appinstalled", () => { const b = document.getElementById("install"); if (b) b.hidden = true; });
document.addEventListener("click", async (e) => { if (e.target && e.target.id === "install" && installEvt) { installEvt.prompt(); try { await installEvt.userChoice; } catch (x) {} installEvt = null; e.target.hidden = true; } });

const C = window.NOBTK_CONFIG || {};
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const STATUSES = [["nouveau","Nouveau"],["contacte","Contacté"],["essai","En essai"],["payant","Payant"],["annule","Annulé"]];
const SUB = [["essai","En essai"],["payant","Payant"],["suspendu","Suspendu"],["annule","Annulé"]];
const DEF_SVC = [["coupe","Coupe classique",50,20],["degrade","Dégradé",60,25],["barbe","Barbe",30,15],["combo","Coupe + Barbe",80,35],["enfant","Enfant (-12 ans)",40,15]];
const DAYS = ["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"];
const fmt = (n) => String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const toD = (v) => v && v.toDate ? v.toDate() : (v ? new Date(v) : null);
const dateStr = (v) => { const d = toD(v); return d && !isNaN(d) ? d.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }) : "–"; };
const isoDay = (d) => { d = new Date(d); const p = (n) => String(n).padStart(2, "0"); return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); };
const addMonths = (d, m) => { const x = new Date(d); x.setMonth(x.getMonth() + m); return x; };
const ago = (ts) => { const m = Math.round((Date.now() - ts) / 60000); if (m < 1) return "à l'instant"; if (m < 60) return "il y a " + m + " min"; const h = Math.round(m / 60); if (h < 24) return "il y a " + h + " h"; return "il y a " + Math.round(h / 24) + " j"; };
const hhmm = (ts) => new Date(ts).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
const base = location.href.replace(/[^/]*([?#].*)?$/, "");
const wa = (p) => "https://wa.me/212" + String(p || "").replace(/\D/g, "").replace(/^0/, "");
const slugify = (s) => String(s || "salon").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 28) || "salon";
const AU = window.NOBTK_AUTH;
const monthlyOf = (x) => x.billing === "year" ? Math.round((x.price || 0) / 12) : (x.price || 0);
const tprice = (t, svcs) => t.price ?? ((svcs || []).find((s) => s.id === t.svc) || {}).price ?? ((DEF_SVC.find((s) => s[0] === t.svc) || [])[2] || 0);
// Price by number of chairs: Solo (1) 99 DH, Salon (2-3) 149 DH, Grand salon (4-5) 199 DH, then +50 DH per extra chair. Yearly = 10 months.
const nb4 = (n) => Math.max(1, Math.min(10, +n || 1));
const tierOf = (n) => { n = nb4(n); return n <= 1 ? { k: "solo", name: "Solo", m: 99 } : n <= 3 ? { k: "salon", name: "Salon", m: 149 } : { k: "grand", name: "Grand salon", m: 199 + 50 * Math.max(0, n - 5) }; };
const priceFor = (n, billing) => { const m = tierOf(n).m; return billing === "year" ? m * 10 : m; };
const planLabel = (x) => { const n = nb4(x.chairs || x.barbers); return tierOf(n).name + " · " + n + " fauteuil" + (n > 1 ? "s" : ""); };
// test and demo salons never expire
const isSpecial = (id) => id === "nobtk-demo" || /^test-\d+$/.test(id);
const endOfDay = (iso) => { const d = new Date(String(iso) + "T23:59:59"); return isNaN(d) ? null : d.getTime(); };
// a phone number reduced to 0XXXXXXXXX, to spot the same person signing up twice
const pkey = (v) => { let d = String(v || "").replace(/\D/g, ""); if (d.startsWith("212")) d = "0" + d.slice(3); if (d.length === 9) d = "0" + d; return d.length >= 10 ? d : ""; };
const nkey = (v) => String(v || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\b(barber|barbers|shop|salon|coiffure|coiffeur|chez|le|la|el|al)\b/g, "").replace(/[^a-z0-9\u0600-\u06ff]/g, "");

if (!C.firebase || !window.firebase) {
  $("main").innerHTML = `<div class="card empty">Firebase n'est pas configuré. Ajoute la configuration dans <b>config.js</b>.</div>`;
} else {
  // its own session: signing in here never touches the barber or client session of the same browser
  const app = firebase.initializeApp(C.firebase, "nobtk-admin");
  const auth = app.auth(), db = app.firestore();
  $("logout").onclick = () => auth.signOut();
  let stop = null;
  auth.onAuthStateChanged((u) => {
    if (stop) { stop(); stop = null; }
    $("logout").hidden = !u; $("who").textContent = u ? u.email : "";
    if (!u) return login(auth);
    // Being signed in is not enough: the account must be listed in owners/{uid}
    db.doc("owners/" + u.uid).get().then((s) => { if (auth.currentUser !== u) return; if (s.exists) stop = dashboard(db); else notOwner(u); })
      .catch((e) => { console.warn(e); notOwner(u, e); });
  });
}

function notOwner(u, e) {
  $("main").innerHTML = `<div class="card" style="max-width:520px;margin:40px auto;display:flex;flex-direction:column;gap:10px"><h1 style="font-size:24px">Accès refusé</h1>
    <p style="margin:0">${e && e.code !== "permission-denied" ? "Connexion impossible pour l'instant. Vérifie internet et recharge la page." : "Ce compte n'est pas propriétaire de NOBTK."}</p>
    <p class="muted" style="margin:0;font-size:13.5px">Si c'est ton compte : Firebase › Firestore › collection <b>owners</b> › ajoute un document avec cet identifiant :</p>
    <code style="font-size:15px;word-break:break-all;user-select:all">${esc(u.uid)}</code></div>`;
}

function login(auth) {
  $("main").innerHTML = `<form class="card" id="lf" style="max-width:400px;margin:40px auto;display:flex;flex-direction:column;gap:12px" novalidate>
    <h1 style="font-size:26px">Connexion admin</h1>
    <label style="font-weight:700;font-size:14px;display:flex;flex-direction:column;gap:6px">Email<input type="email" id="em" autocomplete="username"></label>
    <label style="font-weight:700;font-size:14px;display:flex;flex-direction:column;gap:6px">Mot de passe<input type="password" id="pw" autocomplete="current-password"></label>
    <div class="err" id="le" hidden></div>
    <button class="btn pri" type="submit">Se connecter</button>
    <p style="margin:0;color:var(--muted);font-size:13px">Le compte se crée dans Firebase › Authentication › Utilisateurs.</p></form>`;
  $("lf").onsubmit = async (e) => {
    e.preventDefault();
    try { await auth.signInWithEmailAndPassword($("em").value.trim(), $("pw").value); }
    catch (x) { const el = $("le"); el.textContent = "Email ou mot de passe incorrect."; el.hidden = false; }
  };
}

function dashboard(db) {
  let tab = "overview", pid = null, mountedPid = null, qrFor = null;
  let signups = [], profiles = [], filter = "all", q = "";
  const shopDocs = {}, shopTickets = {}, shopUnsubs = {}, unsubs = [];
  $("main").innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between"><h1 style="font-size:30px">Tableau de bord</h1>
      <div class="tabs" role="group"><button data-tab="overview" aria-pressed="true">Aperçu</button><button data-tab="salons" aria-pressed="false">Salons</button><button data-tab="signups" aria-pressed="false">Inscriptions</button><button data-tab="qr" aria-pressed="false">QR code vitrine</button></div></div>
    <div id="view"></div>`;
  const setTab = (t) => { tab = t; if (t !== "salons") pid = null; document.querySelectorAll("[data-tab]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.tab === t)); mountedPid = null; render(); window.scrollTo(0, 0); };
  document.querySelectorAll("[data-tab]").forEach((b) => b.onclick = () => setTab(b.dataset.tab));

  function watchShop(id) {
    if (shopUnsubs[id]) return;
    const a = db.doc("shops/" + id).onSnapshot((s) => { shopDocs[id] = s.exists ? s.data() : null; syncPlan(id); render(true); }, () => {});
    const b = db.collection("shops/" + id + "/tickets").onSnapshot((s) => { shopTickets[id] = s.docs.map((d) => ({ id: d.id, ...d.data() })); render(true); }, () => {});
    shopUnsubs[id] = () => { a(); b(); };
  }
  unsubs.push(db.collection("signups").orderBy("createdAt", "desc").onSnapshot((s) => { signups = s.docs.map((d) => ({ id: d.id, ...d.data() })); render(true); }, (e) => { console.warn(e); $("view").innerHTML = `<div class="err">Lecture refusée. Vérifie que ton compte est bien connecté.</div>`; }));
  unsubs.push(db.collection("shopProfiles").onSnapshot((s) => { profiles = s.docs.map((d) => ({ id: d.id, ...d.data() })); profiles.forEach((p) => { watchShop(p.id); syncPlan(p.id); }); render(true); }, (e) => console.warn(e)));
  watchShop(C.shopId || "salon-1");
  const tick = setInterval(() => render(true), 30000);

  // ---------- salon accounts ----------
  // A new code makes a new account and removes the old one's access, so phones using the old code are signed out.
  async function newAccess(id) {
    const code = AU.newCode(), rev = AU.newRev(), name = "nobtk-mk-" + rev;
    const app = firebase.initializeApp(C.firebase, name); let uid;
    try { await app.auth().setPersistence(firebase.auth.Auth.Persistence.NONE); uid = (await app.auth().createUserWithEmailAndPassword(AU.email(id, rev), AU.clean(code))).user.uid; await app.auth().signOut(); }
    finally { app.delete().catch(() => {}); }
    const old = await db.collection("members").where("shopId", "==", id).get();
    const w = db.batch();
    w.set(db.doc("members/" + uid), { shopId: id, createdAt: Date.now() });
    old.docs.forEach((d) => w.delete(d.ref));
    w.set(db.doc("shops/" + id), { loginRev: rev, pinHash: firebase.firestore.FieldValue.delete() }, { merge: true });
    await w.commit();
    return code;
  }
  // Names, phones and photos of tickets made by the old version move to the private cards.
  async function hideOldTickets(id) {
    const s = await db.collection("shops/" + id + "/tickets").get(), K = ["name", "phone", "photo"]; let n = 0;
    for (const d of s.docs) { const x = d.data(), a = {}, b = {}; K.forEach((k) => { if (k in x) { a[k] = firebase.firestore.FieldValue.delete(); if (x[k]) b[k] = x[k]; } });
      if (!Object.keys(a).length) continue; const w = db.batch(); w.set(db.doc("shops/" + id + "/private/" + d.id), b, { merge: true }); w.update(d.ref, a); await w.commit(); n++; }
    return n;
  }
  const oldSalons = () => profiles.filter((p) => shopDocs[p.id] && !shopDocs[p.id].loginRev);
  let securing = false;
  function askNewCodes(v) {
    if (oldSalons().length) { v.insertAdjacentHTML("afterbegin", `<div class="card" style="margin-bottom:14px;border:1.5px solid var(--primary);display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between"><div><b>${oldSalons().length} salon(s) sans nouveau code</b><div class="muted" style="font-size:13.5px">Crée leurs nouveaux codes, puis envoie-les depuis chaque profil. L'ancien code à 4 chiffres ne marche plus.</div></div><button class="btn pri sm" id="secureAll" type="button" ${securing ? "disabled" : ""}>Créer les nouveaux codes</button></div>`); $("secureAll").onclick = (e) => secureAll(e.target); }
  }
  async function secureAll(btn) {
    if (securing) return; securing = true; const list = oldSalons(); btn.disabled = true; let ok = 0;
    for (const p of list) { btn.textContent = `${ok + 1} / ${list.length}…`;
      try { await hideOldTickets(p.id); const pin = await newAccess(p.id);
        await db.collection("shopProfiles").doc(p.id).set({ pin, accessSentAt: null, history: [...(p.history || []), { at: Date.now(), type: "code", text: "Nouveau code sécurisé" }] }, { merge: true }); ok++; }
      catch (e) { console.warn(p.id, e); securing = false; btn.disabled = false; btn.textContent = `Erreur (${p.shop}) : réessayer`; return; } }
    securing = false; render();
  }

  // ---------- plan limits on the shop document ----------
  // The barber's phone can't change these (see firestore.rules): how many barbers the plan covers,
  // and until when it is paid. After that date + 3 days, clients can no longer take a ticket.
  const lastSync = {};
  function syncPlan(id) {
    const p = profiles.find((x) => x.id === id), sd = shopDocs[id];
    if (!p || !sd) return;
    const max = isSpecial(id) ? 4 : nb4(p.chairs || p.barbers);
    const until = isSpecial(id) || p.status === "suspendu" || p.status === "annule" ? null : endOfDay(p.status === "essai" ? (p.trialEnds || p.nextPayment) : p.nextPayment);
    const onTrial = p.status === "essai";
    const want = { maxBarbers: max, paidUntilMs: until, onTrial };
    const sig = JSON.stringify(want) + "|" + (sd.chairs || 1) + "|" + (sd.barbers || []).length;
    if (lastSync[id] === sig) return;
    const patch = {};
    if (sd.maxBarbers !== max) patch.maxBarbers = max;
    if (until == null) { if (sd.paidUntilMs != null) patch.paidUntilMs = firebase.firestore.FieldValue.delete(); }
    else if (sd.paidUntilMs !== until) patch.paidUntilMs = until;
    if (!!sd.onTrial !== onTrial) patch.onTrial = onTrial;
    if ((+sd.chairs || 1) > max) patch.chairs = max;
    if (Array.isArray(sd.barbers) && sd.barbers.length > (max > 1 ? max : 0)) patch.barbers = max > 1 ? sd.barbers.slice(0, max) : [];
    lastSync[id] = sig;
    if (Object.keys(patch).length) db.doc("shops/" + id).set(patch, { merge: true }).catch((e) => { console.warn(e); delete lastSync[id]; });
  }

  // ---------- the same salon signing up again (a new free trial) ----------
  function dupsOf(x) {
    const ph = pkey(x.phone), nm = nkey(x.shop), ad = nkey(x.address), city = nkey(x.city), out = [];
    const same = (y, yCity) => {
      const why = [];
      if (ph && pkey(y.phone) === ph) why.push("même téléphone");
      if (nm.length >= 3 && nkey(y.shop) === nm && nkey(yCity) === city) why.push("même nom");
      if (ad.length >= 8 && nkey(y.address) === ad) why.push("même adresse");
      return why;
    };
    profiles.forEach((p) => { if (p.signupId === x.id) return; const w = same(p, p.city); if (w.length) out.push({ name: p.shop, st: p.status, end: p.status === "essai" ? p.trialEnds : p.nextPayment, why: w, salon: true }); });
    signups.forEach((y) => { if (y.id === x.id || (toD(y.createdAt) || 0) > (toD(x.createdAt) || 0) || profiles.some((p) => p.signupId === y.id)) return; const w = same(y, y.city); if (w.length) out.push({ name: y.shop, st: y.status || "nouveau", why: w }); });
    return out;
  }
  const dupHtml = (x) => { const d = dupsOf(x); return d.length ? `<div class="dup">⚠️ Déjà vu : ${d.map((y) => `<b>${esc(y.name)}</b> (${esc(y.why.join(", "))}${y.salon ? " · salon " + esc(y.st || "") + (y.end ? ", jusqu'au " + dateStr(y.end) : "") : " · inscription " + esc(y.st)})`).join(" · ")}. Vérifie avant de donner un nouvel essai gratuit.</div>` : ""; };

  // ---------- live status of a shop: who's working ----------
  function live(id) {
    const sd = shopDocs[id] || {}; const seen = sd.lastSeen || 0; const on = Date.now() - seen < 3 * 60000;
    if (shopDocs[id] === null) return { k: "off", l: "Pas activé" };
    if (sd.active === false) return { k: "off", l: "Suspendu" };
    if (on && sd.paused) return { k: "pause", l: "En pause" };
    if (on) return { k: "on", l: "En service" };
    return { k: "idle", l: seen ? "Hors ligne · " + ago(seen) : "Jamais connecté" };
  }
  const liveChip = (id) => { const s = live(id); return `<span class="chip lv-${s.k}">${s.k === "on" ? '<i class="pulse"></i>' : ""}${esc(s.l)}</span>`; };
  function today(id) {
    const ts = shopTickets[id] || []; const sv = (shopDocs[id] || {}).services;
    const done = ts.filter((t) => t.status === "done");
    const last = ts.reduce((m, t) => Math.max(m, t.created || 0), 0);
    return { waiting: ts.filter((t) => t.status === "waiting").length, chair: ts.filter((t) => t.status === "chair" || t.status === "called").length, served: done.length,
      revenue: done.reduce((a, t) => a + tprice(t, sv), 0), noshow: ts.filter((t) => t.status === "noshow").length, app: ts.filter((t) => t.src === "app").length, total: ts.length, last };
  }
  const subChip = (st) => `<span class="chip st-${st === "suspendu" ? "annule" : st}">${esc((SUB.find((x) => x[0] === st) || [, st || "–"])[1])}</span>`;

  function render(fromData) {
    const v = $("view"); if (!v) return;
    if (tab === "overview") return renderOverview(v);
    if (tab === "signups") { if (fromData && document.activeElement && document.activeElement.id === "q") return; return renderSignups(v); }
    if (tab === "salons") { if (pid) { if (mountedPid !== pid) return renderProfile(v); return updateProfileLive(); } return renderSalons(v); }
    if (tab === "qr" && !fromData) return renderQr(v);
  }

  // ---------- Overview ----------
  function renderOverview(v) {
    const by = (st) => signups.filter((x) => (x.status || "nouveau") === st);
    const pays = profiles.filter((p) => p.status === "payant"), trials = profiles.filter((p) => p.status === "essai");
    const mrr = pays.reduce((a, x) => a + monthlyOf(x), 0), potential = trials.reduce((a, x) => a + monthlyOf(x), 0);
    const now = Date.now();
    const ending = trials.map((x) => ({ x, d: toD(x.trialEnds) })).filter((o) => o.d).sort((a, b) => a.d - b.d).slice(0, 6);
    const ids = profiles.map((p) => p.id); const states = ids.map((id) => live(id).k);
    const working = profiles.filter((p) => live(p.id).k === "on");
    const weeks = []; const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    for (let i = 7; i >= 0; i--) { const a = new Date(start); a.setDate(a.getDate() - i * 7); const b = new Date(a); b.setDate(b.getDate() + 7);
      weeks.push({ label: a.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }), n: signups.filter((x) => { const d = toD(x.createdAt); return d && d >= a && d < b; }).length }); }
    const maxW = Math.max(1, ...weeks.map((w) => w.n));
    const totalToday = ids.reduce((a, id) => a + today(id).served, 0), revToday = ids.reduce((a, id) => a + today(id).revenue, 0);
    v.innerHTML = `
      <div class="stats" style="margin-bottom:16px">
        <div class="card stat hl"><b>${fmt(mrr)} DH</b><span>Revenu mensuel (salons payants)</span></div>
        <div class="card stat"><b>${working.length} / ${profiles.length}</b><span>Salons en service maintenant</span></div>
        <div class="card stat"><b>${pays.length}</b><span>Salons payants</span></div>
        <div class="card stat"><b>${trials.length}</b><span>En essai gratuit</span></div>
        <div class="card stat"><b>${by("nouveau").length}</b><span>Inscriptions à traiter</span></div>
        <div class="card stat"><b>${fmt(potential)} DH</b><span>En plus si les essais paient</span></div>
      </div>
      <div class="ov">
        <div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px"><h3 style="font-size:17px">Qui travaille maintenant</h3><span class="muted" style="font-size:13px">${states.filter((k) => k === "on").length} en service · ${states.filter((k) => k === "pause").length} en pause · ${states.filter((k) => k === "idle").length} hors ligne</span></div>
          ${profiles.length ? profiles.slice().sort((a, b) => ({ on: 0, pause: 1, idle: 2, off: 3 }[live(a.id).k]) - ({ on: 0, pause: 1, idle: 2, off: 3 }[live(b.id).k])).map((p) => { const t = today(p.id); return `<button class="li rowbtn" data-open="${esc(p.id)}" type="button"><span style="text-align:left"><b>${esc(p.shop)}</b><small>${esc(p.city)} · ${t.served} servis aujourd'hui · ${t.waiting} en attente</small></span>${liveChip(p.id)}</button>`; }).join("") : `<div class="empty">Aucun salon activé. Active un salon depuis l'onglet Inscriptions, ou ajoute le salon pilote dans l'onglet Salons.</div>`}
          <p class="muted" style="margin:8px 0 0;font-size:12.5px">« En service » : le tableau du barbier est ouvert en ce moment. Aujourd'hui, tous salons : ${totalToday} clients servis, ${fmt(revToday)} DH.</p>
        </div>
        <div class="card"><h3 style="font-size:17px">Fins d'essai à venir</h3>
          ${ending.length ? ending.map(({ x, d }) => { const left = Math.ceil((d - now) / 864e5); return `<button class="li rowbtn" data-open="${esc(x.id)}" type="button"><span style="text-align:left"><b>${esc(x.shop)}</b><small>${esc(x.owner)} · ${fmt(x.price || 0)} DH / ${x.billing === "year" ? "an" : "mois"}</small></span><span class="days ${left <= 7 ? "urg" : ""}">${left < 0 ? "terminé" : left + " j"}</span></button>`; }).join("") : `<div class="empty">Aucun salon en essai.</div>`}
        </div>
        <div class="card"><h3 style="font-size:17px">Inscriptions par semaine</h3>
          <div class="bars">${weeks.map((w) => `<div><b>${w.n || ""}</b><i style="height:${Math.round(w.n / maxW * 100)}%"></i><span>${w.label}</span></div>`).join("")}</div>
        </div>
        <div class="card"><h3 style="font-size:17px">Dernières inscriptions</h3>
          ${signups.slice(0, 5).map((x) => { const st = x.status || "nouveau"; return `<div class="li"><span><b>${esc(x.shop)}</b><small>${esc(x.city)} · ${dateStr(x.createdAt)}</small></span><span class="chip st-${st}">${esc((STATUSES.find((s) => s[0] === st) || [, st])[1])}</span></div>`; }).join("") || `<div class="empty">Aucune inscription pour l'instant.</div>`}
        </div>
      </div>
      <div class="card" style="margin-top:16px"><h3 style="font-size:17px;margin-bottom:10px">Liens utiles</h3>
        <div class="lk">
          <a href="inscription.html" target="_blank" rel="noopener">Formulaire d'inscription<small>À envoyer aux barbiers</small></a>
          <a href="NOBTK-formulaire-inscription.pdf" target="_blank" rel="noopener">Formulaire PDF vierge<small>Pour WhatsApp ou email</small></a>
          <a href="https://github.com/mcloviinn777/nobtk/releases/latest" target="_blank" rel="noopener">Applications Android<small>Barbier et Admin</small></a>
        </div></div>`;
    bindOpen(v); askNewCodes(v);
  }
  const bindOpen = (v) => v.querySelectorAll("[data-open]").forEach((b) => b.onclick = () => { pid = b.dataset.open; tab = "salons"; document.querySelectorAll("[data-tab]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.tab === "salons")); mountedPid = null; render(); window.scrollTo(0, 0); });

  // ---------- Shops list ----------
  function renderSalons(v) {
    const pilotId = C.shopId || "salon-1";
    const pilotMissing = !profiles.find((p) => p.id === pilotId) && shopDocs[pilotId];
    v.innerHTML = `
      ${pilotMissing ? `<div class="card" style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-bottom:14px"><span><b>${esc(shopDocs[pilotId].name || "Salon pilote")}</b><br><span class="muted" style="font-size:13px">Ton salon pilote n'a pas encore de profil.</span></span><button class="btn pri" id="importPilot" type="button">Créer son profil</button></div>` : ""}
      <div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px"><h2 style="font-size:20px">Salons (${profiles.length})</h2><span class="muted" style="font-size:13px">Pour ajouter un salon : Inscriptions › Détails › Activer le salon</span></div>
        <div style="overflow-x:auto"><table class="tbl"><thead><tr><th>Salon</th><th>Maintenant</th><th>Abonnement</th><th style="text-align:right">Aujourd'hui</th><th style="text-align:right">Attente</th><th></th></tr></thead><tbody>
        ${profiles.length ? profiles.slice().sort((a, b) => String(a.shop).localeCompare(String(b.shop))).map((p) => { const t = today(p.id); const end = toD(p.status === "essai" ? p.trialEnds : p.nextPayment);
          return `<tr><td><div style="display:flex;gap:10px;align-items:center">${shopAv(p.id, p.shop, 40)}<div><b>${esc(p.shop)}</b><div class="muted" style="font-size:12.5px">${esc(p.city)} · ${esc(p.owner)}</div></div></div></td><td>${liveChip(p.id)}</td><td>${subChip(p.status)}<div class="muted" style="font-size:12px">${end ? (p.status === "essai" ? "fin d'essai " : "prochain paiement ") + dateStr(end) : ""}</div></td><td style="text-align:right"><b>${t.served}</b> servis<div class="muted" style="font-size:12px">${fmt(t.revenue)} DH</div></td><td style="text-align:right"><b>${t.waiting}</b></td><td style="text-align:right"><button class="btn ghost sm" data-open="${esc(p.id)}" type="button">Profil</button></td></tr>`; }).join("")
          : `<tr><td colspan="6" class="empty">Aucun salon activé pour l'instant.</td></tr>`}
        </tbody></table></div></div>`;
    bindOpen(v); syncPublic();
    askNewCodes(v);
    const ip = $("importPilot"); if (ip) ip.onclick = () => importPilot(ip);
  }

  async function importPilot(btn) {
    const id = C.shopId || "salon-1"; const sd = shopDocs[id] || {}; btn.disabled = true; btn.textContent = "Création…";
    const now = Date.now();
    const services = (sd.services && sd.services.length) ? sd.services : DEF_SVC.map((s) => ({ id: s[0], name: s[1], price: s[2], minutes: s[3] }));
    const trialEnds = isoDay(addMonths(now, 2));
    await db.doc("shops/" + id).set({ active: true, services }, { merge: true });
    const pin = await newAccess(id);
    await db.collection("shopProfiles").doc(id).set({ shopId: id, shop: sd.name || "Salon pilote", owner: "", phone: "", email: "", city: "Mohammedia", address: "", chairs: nb4(sd.chairs || 2), barbers: nb4(sd.chairs || 2),
      services, hours: [], plan: tierOf(sd.chairs || 2).k, billing: "month", price: priceFor(sd.chairs || 2, "month"), status: "essai", trialEnds, nextPayment: trialEnds, pin, notes: "Salon pilote",
      createdAt: now, activatedAt: now, history: [{ at: now, type: "activation", text: "Profil créé pour le salon pilote" }] });
    pid = id; mountedPid = null; render();
  }

  async function activate(x, btn) {
    btn.disabled = true; btn.textContent = "Activation…";
    try {
      let id = slugify(x.shop), n = 2; const taken = new Set(profiles.map((p) => p.id).concat([C.shopId || "salon-1"]));
      while (taken.has(id)) id = slugify(x.shop) + "-" + n++;
      const now = Date.now(), trialEnds = isoDay(addMonths(now, 2));
      const services = (x.services || []).filter((s) => s.name).map((s, i) => ({ id: "s" + (i + 1), name: s.name, price: +s.price || 0, minutes: +s.minutes || 20 }));
      const nb = nb4(x.chairs || x.barbers), billing = x.billing === "year" ? "year" : "month";
      await db.doc("shops/" + id).set({ name: x.shop, paused: false, chairs: nb, maxBarbers: nb, paidUntilMs: endOfDay(trialEnds), onTrial: true, grace: 5, blockDays: 7, services, hours: x.hours || [], city: x.city || "", address: x.address || "", active: true });
      const pin = await newAccess(id);
      await db.collection("shopProfiles").doc(id).set({ shopId: id, shop: x.shop, owner: x.owner || "", phone: x.phone || "", email: x.email || "", city: x.city || "", address: x.address || "", chairs: nb, barbers: nb,
        services, hours: x.hours || [], plan: tierOf(nb).k, billing, price: priceFor(nb, billing), status: "essai", trialEnds, nextPayment: trialEnds,
        pin, notes: "", signupId: x.id, source: x.source || "", createdAt: now, activatedAt: now, history: [{ at: now, type: "activation", text: "Salon activé, essai gratuit de 2 mois" }] });
      await db.collection("signups").doc(x.id).update({ status: "essai", shopId: id });
      pid = id; tab = "salons"; mountedPid = null; document.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tab === "salons")); render(); window.scrollTo(0, 0);
    } catch (e) { console.warn(e); btn.disabled = false; btn.textContent = "Erreur, réessaie"; }
  }

  // ---------- Shop profile ----------
  const P = () => profiles.find((p) => p.id === pid);
  const save = (data) => db.collection("shopProfiles").doc(pid).set(data, { merge: true });
  const saveShop = (data) => db.doc("shops/" + pid).set(data, { merge: true });
  // feedback on a photo button without removing its hidden file input
  const say = (inp, txt) => { const tn = inp.parentElement.firstChild; tn.nodeValue = txt; setTimeout(() => { tn.nodeValue = "Photo"; }, 1600); };
  const flash = (btn, ok) => { const l = btn.dataset.l || btn.textContent; btn.dataset.l = l; btn.textContent = ok ? "Enregistré" : "Erreur"; setTimeout(() => { btn.textContent = l; }, 1600); };
  const fieldRow = (id, label, val, type = "text") => `<label class="pf"><span>${label}</span><input id="${id}" type="${type}" value="${esc(val ?? "")}"></label>`;

  const okPhoto = (u) => typeof u === "string" && /^data:image\/(jpeg|png|webp);base64,/.test(u) && u.length < 300000;
  const shopAv = (id, name, size) => { const ph = (shopDocs[id] || {}).photo; return okPhoto(ph) ? `<img src="${ph}" alt="" style="width:${size}px;height:${size}px;border-radius:${Math.round(size / 4)}px;object-fit:cover;flex:none">` : `<span style="width:${size}px;height:${size}px;border-radius:${Math.round(size / 4)}px;background:var(--primary);color:var(--accent);display:inline-grid;place-items:center;font-weight:800;font-size:${Math.round(size / 2.6)}px;flex:none">${esc(String(name || "?").trim().charAt(0).toUpperCase())}</span>`; };
  // city and address are copied to the public salon document so clients can find the salon in "Trouve ton salon"
  const synced = new Set();
  function syncPublic() { profiles.forEach((p) => { const sd = shopDocs[p.id]; if (!sd || synced.has(p.id)) return; synced.add(p.id);
    if ((sd.city || "") !== (p.city || "") || (sd.address || "") !== (p.address || "")) db.doc("shops/" + p.id).set({ city: p.city || "", address: p.address || "" }, { merge: true }).catch(() => {}); }); }
  function renderProfile(v) {
    const p = P(); if (!p) { v.innerHTML = `<div class="card empty">Chargement du profil…</div>`; return; }
    mountedPid = pid; const id = p.id;
    const client = base + "index.html?s=" + encodeURIComponent(id), barber = client + "#barber", tv = client + "#screen";
    const svcs = (p.services && p.services.length) ? p.services : DEF_SVC.map((s) => ({ id: s[0], name: s[1], price: s[2], minutes: s[3] }));
    const hours = (p.hours && p.hours.length) ? p.hours : DAYS.map((d, i) => ({ day: d, open: i < 6, from: "09:00", to: "21:00" }));
    v.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:12px">
        <button class="btn ghost sm" id="back" type="button">← Tous les salons</button>
      </div>
      <div class="card pf-head">
        <div style="display:flex;flex-direction:column;align-items:center;gap:6px"><span id="pf-photo">${shopAv(id, p.shop, 76)}</span><label class="btn ghost sm" style="position:relative;overflow:hidden;padding:6px 10px;font-size:12.5px;cursor:pointer">Photo<input type="file" accept="image/*" id="pf-photo-btn" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer"></label></div>
        <div style="flex:1;min-width:0"><h2 style="font-size:26px" id="pf-name">${esc(p.shop)}</h2><div class="muted">${esc(p.city)} · ${esc(p.owner || "propriétaire non renseigné")} · identifiant <code>${esc(id)}</code></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px" id="pf-chips"></div></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${p.phone ? `<a class="btn ghost sm" href="${esc(wa(p.phone))}" target="_blank" rel="noopener" style="text-decoration:none">WhatsApp</a>` : ""}
          <button class="btn ghost sm" id="pf-pdf" type="button">PDF du salon</button>
          <button class="btn sm ${shopDocs[id] && shopDocs[id].active === false ? "pri" : "danger"}" id="pf-active" type="button">${shopDocs[id] && shopDocs[id].active === false ? "Réactiver le salon" : "Suspendre le salon"}</button>
        </div>
      </div>
      ${p.accessSentAt ? "" : `<div class="card" id="pf-access-banner" style="margin-top:14px;background:var(--primary);color:#fff;border-color:var(--primary);display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between">
        <div><b style="font-size:18px">Envoie ses accès au barbier</b><div style="color:#D9D6FF;font-size:14px">Identifiant <b style="color:#FFC53D">${esc(id)}</b> · Code <b style="color:#FFC53D">${esc(p.pin || "")}</b> · l'appli, le lien client et l'explication, en un seul message.</div></div>
        <button class="btn" id="pf-send-top" type="button" style="background:#25D366;color:#fff">Envoyer les accès sur WhatsApp</button></div>`}
      <div id="pf-live"></div>
      <div class="pf-grid">
        <section class="card"><h3>Abonnement</h3>
          <div class="pf-2">
            <label class="pf"><span>Statut</span><select id="pf-status">${SUB.map(([k, l]) => `<option value="${k}" ${p.status === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
            <label class="pf"><span>Facturation</span><select id="pf-billing"><option value="month" ${p.billing !== "year" ? "selected" : ""}>Mensuelle</option><option value="year" ${p.billing === "year" ? "selected" : ""}>Annuelle</option></select></label>
            ${fieldRow("pf-price", "Prix (DH)", p.price, "number")}
            ${fieldRow("pf-trial", "Fin de l'essai", p.trialEnds || "", "date")}
            ${fieldRow("pf-next", "Prochain paiement", p.nextPayment || "", "date")}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn pri sm" id="pf-sub-save" type="button">Enregistrer</button><button class="btn sm" style="background:var(--ok-soft);color:var(--ok)" id="pf-paid" type="button">Paiement reçu</button></div>
          <h4 style="margin:16px 0 6px;font-size:14px">Historique</h4><div id="pf-hist" class="hist"></div>
        </section>
        <section class="card"><h3>Accès du salon</h3>
          <div class="li"><span>Identifiant<small>À taper dans l'appli barbier</small></span><code style="font-size:16px;font-weight:800">${esc(id)}</code></div>
          <div class="li"><span>Code barbier<small>À donner seulement au barbier</small></span><span style="display:flex;gap:8px;align-items:center"><code style="font-size:18px;font-weight:800" id="pf-pin">${esc(p.pin || "–")}</code><button class="btn ghost sm" id="pf-newpin" type="button">Nouveau code</button></span></div>
          <div class="li"><span>Lien client (QR code)<small style="word-break:break-all">${esc(client)}</small></span><a href="${esc(client)}" target="_blank" rel="noopener">Ouvrir</a></div>
          <div class="li"><span>Tableau du barbier<small style="word-break:break-all">${esc(barber)}</small></span><a href="${esc(barber)}" target="_blank" rel="noopener">Ouvrir</a></div>
          <div class="li"><span>Écran TV<small style="word-break:break-all">${esc(tv)}</small></span><a href="${esc(tv)}" target="_blank" rel="noopener">Ouvrir</a></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn sm" id="pf-send" type="button" style="background:#25D366;color:#fff">Envoyer les accès sur WhatsApp</button><button class="btn ghost sm" id="pf-qr" type="button">Affiche QR code pour la vitrine</button></div>
          <p class="muted" style="font-size:12.5px;margin:10px 0 0">Avec l'appli barbier (APK) : à l'ouverture, le barbier tape l'identifiant et le code.</p>
        </section>
        <section class="card"><h3>Informations</h3>
          <div class="pf-2">
            ${fieldRow("pf-shop", "Nom du salon", p.shop)}${fieldRow("pf-owner", "Propriétaire", p.owner)}
            ${fieldRow("pf-phone", "Téléphone", p.phone, "tel")}${fieldRow("pf-email", "Email", p.email, "email")}
            ${fieldRow("pf-city", "Ville", p.city)}${fieldRow("pf-address", "Adresse", p.address)}
            <label class="pf" style="display:flex;align-items:center;gap:10px;flex-direction:row"><input id="pf-listed" type="checkbox" style="width:22px;height:22px" ${(shopDocs[id] || {}).listed === false ? "" : "checked"}><span style="text-transform:none;letter-spacing:0;font-size:14px;color:var(--ink)">Visible dans « Trouve ton salon » (décoche pour un salon de démo)</span></label>
            ${fieldRow("pf-barbers", "Fauteuils payés (1 à 10)", nb4(p.chairs || p.barbers), "number")}<div class="muted" style="font-size:12.5px;align-self:end;padding-bottom:10px">Formule : <b id="pf-tier">${esc(planLabel(p))} · ${priceFor(p.chairs || p.barbers, p.billing)} DH</b>. Le barbier ne peut pas utiliser plus de fauteuils dans l'appli.</div>
          </div>
          <button class="btn pri sm" id="pf-info-save" type="button" style="margin-top:12px">Enregistrer</button>
        </section>
        <section class="card"><h3>Services et prix</h3><p class="muted" style="font-size:13px;margin:0 0 8px">Ce que les clients de ce salon voient dans l'appli.</p>
          <div id="pf-svcs" style="display:flex;flex-direction:column;gap:6px">${svcs.map((s) => svcRow(s)).join("")}</div>
          <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn ghost sm" id="pf-svc-add" type="button">+ Service</button><button class="btn pri sm" id="pf-svc-save" type="button">Enregistrer</button></div>
        </section>
        <section class="card"><h3>Horaires</h3>
          <div id="pf-hours" style="display:flex;flex-direction:column;gap:6px">${hours.map((h) => `<div class="hr"><label style="display:flex;gap:6px;align-items:center;font-weight:700"><input type="checkbox" ${h.open ? "checked" : ""}> ${esc(h.day)}</label><input type="time" value="${esc(h.from || "09:00")}"><input type="time" value="${esc(h.to || "21:00")}"></div>`).join("")}</div>
          <button class="btn pri sm" id="pf-hours-save" type="button" style="margin-top:10px">Enregistrer</button>
        </section>
        <section class="card"><h3>Mes notes</h3><textarea id="pf-notes" rows="6" placeholder="Ce que tu veux retenir sur ce salon : rendez-vous, demandes, paiements en espèces…">${esc(p.notes || "")}</textarea>
          <button class="btn pri sm" id="pf-notes-save" type="button" style="margin-top:10px">Enregistrer</button></section>
      </div>`;
    $("back").onclick = () => { pid = null; mountedPid = null; render(); };
    $("pf-pdf").onclick = async () => { const b = $("pf-pdf"); b.disabled = true; try { await window.NOBTK_PDF({ ...P(), createdAt: P().activatedAt, trialEnds: P().trialEnds }, { share: true }); } catch (e) { console.warn(e); } b.disabled = false; };
    $("pf-active").onclick = async () => { const off = !(shopDocs[id] && shopDocs[id].active === false); await saveShop({ active: !off }); await save({ status: off ? "suspendu" : (P().status === "suspendu" ? "payant" : P().status), history: [...(P().history || []), { at: Date.now(), type: off ? "suspension" : "reprise", text: off ? "Salon suspendu : les clients ne peuvent plus prendre de ticket" : "Salon réactivé" }] }); mountedPid = null; render(); };
    $("pf-sub-save").onclick = async (e) => { const st = $("pf-status").value; const prev = P().status;
      await save({ status: st, billing: $("pf-billing").value, price: +$("pf-price").value || 0, trialEnds: $("pf-trial").value || null, nextPayment: $("pf-next").value || null,
        history: prev !== st ? [...(P().history || []), { at: Date.now(), type: "statut", text: "Statut : " + (SUB.find((x) => x[0] === st) || [, st])[1] }] : (P().history || []) });
      if (st === "suspendu" || st === "annule") await saveShop({ active: false }); else if (shopDocs[id] && shopDocs[id].active === false) await saveShop({ active: true });
      flash(e.target, true); };
    $("pf-paid").onclick = async (e) => { const p0 = P(); const amount = +$("pf-price").value || p0.price || 0; const base0 = toD($("pf-next").value || p0.nextPayment) || new Date();
      const next = isoDay(addMonths(base0 < new Date() ? new Date() : base0, $("pf-billing").value === "year" ? 12 : 1));
      await save({ status: "payant", nextPayment: next, lastPayment: isoDay(new Date()), history: [...(p0.history || []), { at: Date.now(), type: "paiement", amount, text: "Paiement reçu : " + fmt(amount) + " DH" }] });
      if (shopDocs[id] && shopDocs[id].active === false) await saveShop({ active: true });
      $("pf-next").value = next; $("pf-status").value = "payant"; flash(e.target, true); };
    $("pf-newpin").onclick = async (e) => { const bt = e.target; bt.disabled = true; let pin; try { pin = await newAccess(id); } catch (x) { console.warn(x); flash(bt, false); bt.disabled = false; return; } bt.disabled = false; await save({ pin, history: [...(P().history || []), { at: Date.now(), type: "code", text: "Nouveau code barbier" }] }); $("pf-pin").textContent = pin; const b = $("pf-send"); if (b) { b.textContent = "Envoyer le nouveau code sur WhatsApp"; } };
    $("pf-qr").onclick = () => { qrFor = id; setTab("qr"); };
    $("pf-billing").onchange = () => { $("pf-price").value = priceFor(P().chairs || P().barbers, $("pf-billing").value); };
    $("pf-listed").onchange = (e) => saveShop({ listed: e.target.checked });
    $("pf-photo-btn").onchange = async (e) => { const f = e.target.files && e.target.files[0]; e.target.value = ""; if (!f) return; try { const u = await window.NOBTK_IMG(f, 320, 0.8); { await saveShop({ photo: u }); $("pf-photo").innerHTML = `<img src="${u}" alt="" style="width:76px;height:76px;border-radius:19px;object-fit:cover">`; say(e.target, "Enregistré"); } } catch (x) { say(e.target, "Erreur"); } };
    $("pf-send").onclick = (e) => sendAccess(e.target);
    if ($("pf-send-top")) $("pf-send-top").onclick = (e) => sendAccess(e.target);
    $("pf-info-save").onclick = async (e) => { const d = { shop: $("pf-shop").value.trim(), owner: $("pf-owner").value.trim(), phone: $("pf-phone").value.trim(), email: $("pf-email").value.trim(), city: $("pf-city").value.trim(), address: $("pf-address").value.trim(), barbers: nb4($("pf-barbers").value) };
      d.chairs = d.barbers; $("pf-barbers").value = d.barbers;
      const p0 = P(), was = nb4(p0.chairs || p0.barbers);
      if (d.barbers !== was) { d.plan = tierOf(d.barbers).k; d.price = priceFor(d.barbers, p0.billing); $("pf-price").value = d.price;
        d.history = [...(p0.history || []), { at: Date.now(), type: "formule", text: "Formule : " + planLabel(d) + " · " + fmt(d.price) + " DH / " + (p0.billing === "year" ? "an" : "mois") }]; }
      $("pf-tier").textContent = planLabel(d) + " · " + priceFor(d.barbers, p0.billing) + " DH";
      await save(d); await saveShop({ name: d.shop, city: d.city, address: d.address, listed: $("pf-listed").checked }); $("pf-name").textContent = d.shop; flash(e.target, true); };
    $("pf-svc-add").onclick = () => { $("pf-svcs").insertAdjacentHTML("beforeend", svcRow({ id: "s" + Date.now().toString(36), name: "", price: "", minutes: 20 })); bindSvcDel(); };
    const bindSvcDel = () => document.querySelectorAll("#pf-svcs [data-del-svc]").forEach((b) => b.onclick = () => b.closest(".sv").remove());
    bindSvcDel();
    $("pf-svc-save").onclick = async (e) => { const list = [...document.querySelectorAll("#pf-svcs .sv")].map((r) => { const i = r.querySelectorAll("input"); return { id: r.dataset.id, name: i[0].value.trim(), price: +i[1].value || 0, minutes: +i[2].value || 20 }; }).filter((s) => s.name);
      await save({ services: list }); await saveShop({ services: list }); flash(e.target, true); };
    $("pf-hours-save").onclick = async (e) => { const list = [...document.querySelectorAll("#pf-hours .hr")].map((r, i) => { const x = r.querySelectorAll("input"); return { day: DAYS[i] || x[0].parentNode.textContent.trim(), open: x[0].checked, from: x[1].value, to: x[2].value }; });
      await save({ hours: list }); await saveShop({ hours: list }); flash(e.target, true); };
    $("pf-notes-save").onclick = async (e) => { await save({ notes: $("pf-notes").value }); flash(e.target, true); };
    loadDays(id);
    updateProfileLive();
  }
  // WhatsApp message with everything the barber needs to start
  function accessMsg(p) {
    const id = p.id, client = base + "index.html?s=" + encodeURIComponent(id);
    return `سلام ${p.owner || ""}، الصالون ديالك تفعل فـ NOBTK.\n\n` +
      `Salam ${p.owner || ""}, ton salon *${p.shop}* est activé sur NOBTK. 2 mois gratuits jusqu'au ${dateStr(p.trialEnds)}.\n\n` +
      `*1. Installe l'appli barbier* (fichier NOBTK.apk) :\nhttps://github.com/mcloviinn777/nobtk/releases/latest\n\n` +
      `*2. Ouvre-la et tape :*\nIdentifiant du salon : *${id}*\nCode du salon : *${p.pin}*\n(ou ouvre directement : ${client}#barber )\n\n` +
      `*3. Le lien pour tes clients :*\n${client}\nJe t'envoie aussi l'affiche avec le QR code pour ta vitrine.\n\n` +
      `Garde ton code pour toi. Une question ? Réponds à ce message.\nNOBTK · 06 34 36 44 22`;
  }
  async function sendAccess(btn) {
    const p = P(); if (!p) return;
    if (!p.phone) { btn.textContent = "Ajoute d'abord son téléphone"; setTimeout(() => btn.textContent = "Envoyer les accès sur WhatsApp", 2500); return; }
    window.open(wa(p.phone) + "?text=" + encodeURIComponent(accessMsg(p)), "_blank");
    await save({ accessSentAt: Date.now(), history: [...(p.history || []), { at: Date.now(), type: "acces", text: "Accès envoyés sur WhatsApp" }] });
    const bn = $("pf-access-banner"); if (bn) bn.remove();
  }
  function svcRow(s) { return `<div class="sv" data-id="${esc(s.id)}"><input aria-label="Service" value="${esc(s.name)}" placeholder="Service"><input aria-label="Prix" type="number" value="${esc(s.price)}" placeholder="DH"><input aria-label="Durée" type="number" value="${esc(s.minutes || s.min || 20)}" placeholder="min"><button class="ibtn" data-del-svc type="button" aria-label="Retirer">×</button></div>`; }

  let daysData = { id: null, list: [] };
  async function loadDays(id) {
    try { const s = await db.collection("shops/" + id + "/days").orderBy("date", "desc").limit(30).get(); daysData = { id, list: s.docs.map((d) => d.data()).reverse() }; }
    catch (e) { console.warn(e); daysData = { id, list: [] }; }
    if (pid === id) updateProfileLive();
  }

  function updateProfileLive() {
    const p = P(); const box = $("pf-live"); if (!p || !box) return;
    const id = p.id, t = today(id); const end = toD(p.status === "essai" ? p.trialEnds : p.nextPayment); const left = end ? Math.ceil((end - Date.now()) / 864e5) : null;
    $("pf-chips").innerHTML = liveChip(id) + subChip(p.status) + (end ? `<span class="chip" style="background:var(--surface-2);color:var(--muted)">${p.status === "essai" ? "Fin d'essai" : "Prochain paiement"} : ${dateStr(end)}${left != null ? " (" + (left < 0 ? "dépassé" : left + " j") + ")" : ""}</span>` : "");
    const days = daysData.id === id ? daysData.list : [];
    const maxD = Math.max(1, ...days.map((d) => d.served || 0));
    const tot = days.reduce((a, d) => ({ s: a.s + (d.served || 0), r: a.r + (d.revenue || 0), n: a.n + (d.noshow || 0) }), { s: 0, r: 0, n: 0 });
    const hours = Array(24).fill(0); days.forEach((d) => (d.byHour || []).forEach((n, h) => hours[h] += n || 0));
    const top = hours.map((n, h) => ({ n, h })).filter((x) => x.n).sort((a, b) => b.n - a.n).slice(0, 3);
    const hMax = Math.max(1, ...hours.slice(8, 24));
    box.innerHTML = `
      <div class="stats" style="margin:14px 0">
        <div class="card stat"><b>${t.waiting}</b><span>En attente maintenant</span></div>
        <div class="card stat"><b>${t.chair}</b><span>Au fauteuil</span></div>
        <div class="card stat"><b>${t.served}</b><span>Servis aujourd'hui</span></div>
        <div class="card stat hl"><b>${fmt(t.revenue)} DH</b><span>Chiffre du jour</span></div>
        <div class="card stat"><b>${t.noshow}</b><span>Absents aujourd'hui</span></div>
        <div class="card stat"><b>${t.last ? hhmm(t.last) : "–"}</b><span>Dernier ticket</span></div>
      </div>
      <div class="ov" style="margin-bottom:16px">
        <div class="card"><h3 style="font-size:17px">30 derniers jours</h3>
          ${days.length ? `<div class="bars">${days.map((d) => `<div title="${esc(d.date)} : ${d.served || 0} clients"><b>${d.served || ""}</b><i style="height:${Math.round((d.served || 0) / maxD * 100)}%"></i><span>${esc(String(d.date).slice(8))}</span></div>`).join("")}</div>
            <p class="muted" style="margin:8px 0 0;font-size:13px">${tot.s} clients · ${fmt(tot.r)} DH · ${tot.n} absents · moyenne ${Math.round(tot.s / days.length)} clients par jour</p>`
            : `<div class="empty">Les journées apparaissent ici chaque fois que le barbier appuie sur « Nouvelle journée ».</div>`}
        </div>
        <div class="card"><h3 style="font-size:17px">Heures les plus chargées</h3>
          ${top.length ? `<div class="bars" style="height:110px">${hours.slice(8, 24).map((n, i) => `<div><i style="height:${Math.round(n / hMax * 100)}%;${top.some((x) => x.h === i + 8) ? "background:var(--accent)" : ""}"></i><span>${i + 8}h</span></div>`).join("")}</div>
            <p class="muted" style="margin:8px 0 0;font-size:13px">Pic : ${top.map((x) => x.h + "h–" + (x.h + 1) + "h").join(", ")}</p>`
            : `<div class="empty">Pas encore assez de journées enregistrées.</div>`}
        </div>
      </div>`;
    const h = $("pf-hist"); if (h) h.innerHTML = (p.history || []).slice().reverse().map((e) => `<div class="li"><span>${esc(e.text)}</span><small class="muted">${dateStr(e.at)}</small></div>`).join("") || `<div class="muted" style="font-size:13px">Rien pour l'instant.</div>`;
  }

  // ---------- Sign-ups ----------
  function renderSignups(v) {
    const count = (st) => signups.filter((x) => (x.status || "nouveau") === st).length;
    const list = signups.filter((x) => (filter === "all" || (x.status || "nouveau") === filter) && (!q || JSON.stringify([x.shop, x.owner, x.city, x.phone]).toLowerCase().includes(q)));
    v.innerHTML = `
      <div class="stats" style="margin-bottom:16px">
        <div class="card stat"><b>${signups.length}</b><span>Inscriptions</span></div>
        <div class="card stat"><b>${count("nouveau")}</b><span>À contacter</span></div>
        <div class="card stat"><b>${count("essai")}</b><span>En essai gratuit</span></div>
        <div class="card stat"><b>${count("payant")}</b><span>Payants</span></div>
      </div>
      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;gap:10px;flex-wrap:wrap" class="noprint">
          <input type="search" id="q" placeholder="Chercher un salon, un nom, une ville…" value="${esc(q)}" style="flex:1 1 240px">
          <select id="flt" style="width:auto"><option value="all">Tous les statuts</option>${STATUSES.map(([k, l]) => `<option value="${k}" ${filter === k ? "selected" : ""}>${l}</option>`).join("")}</select>
          <a class="btn ghost" href="inscription.html" target="_blank" rel="noopener" style="text-decoration:none">Ouvrir le formulaire</a>
        </div>
        <div class="list">${list.length ? list.map(row).join("") : `<div class="empty">${signups.length ? "Aucun résultat." : "Aucune inscription pour l'instant. Partage le formulaire avec les barbiers : " + esc(base + "inscription.html")}</div>`}</div>
      </div>`;
    $("q").oninput = (e) => { q = e.target.value.toLowerCase(); const pos = e.target.selectionStart; renderSignups(v); const n = $("q"); n.focus(); n.setSelectionRange(pos, pos); };
    $("flt").onchange = (e) => { filter = e.target.value; renderSignups(v); };
    v.querySelectorAll("[data-status]").forEach((s) => s.onchange = () => db.collection("signups").doc(s.dataset.status).update({ status: s.value }));
    v.querySelectorAll("[data-activate]").forEach((b) => b.onclick = () => { const x = signups.find((y) => y.id === b.dataset.activate); if (x) activate(x, b); });
    bindOpen(v);
    v.querySelectorAll("[data-pdf]").forEach((b) => b.onclick = async () => {
      const x = signups.find((y) => y.id === b.dataset.pdf); if (!x) return;
      const l = b.textContent; b.disabled = true; b.textContent = "Création…";
      try { await window.NOBTK_PDF(x, { share: true }); } catch (e) { console.warn(e); }
      b.disabled = false; b.textContent = l;
    });
    v.querySelectorAll("[data-del]").forEach((b) => b.onclick = () => {
      if (b.dataset.armed) { db.collection("signups").doc(b.dataset.del).delete(); return; }
      b.dataset.armed = "1"; b.textContent = "Confirmer la suppression"; setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = "Supprimer"; } }, 4000);
    });
  }
  function row(x) {
    const st = x.status || "nouveau";
    const plan = planLabel(x);
    const svcRows = (x.services || []).map((s) => `<tr><td>${esc(s.name)} <span style="color:var(--muted)">· ${esc(s.minutes)} min</span></td><td><b>${esc(s.price)} DH</b></td></tr>`).join("");
    const hourRows = (x.hours || []).map((h) => `<tr><td>${esc(h.day)}</td><td>${h.open ? esc(h.from) + " – " + esc(h.to) : "<span style='color:var(--muted)'>Fermé</span>"}</td></tr>`).join("");
    return `<div class="card" style="padding:14px 16px">
      <div class="su">
        <div class="nm"><b>${esc(x.shop)}</b> <span class="chip st-${st}">${esc((STATUSES.find((s) => s[0] === st) || [, st])[1])}</span><div>${esc(x.owner)} · ${esc(x.city)} · inscrit le ${dateStr(x.createdAt)}</div>${dupHtml(x)}</div>
        <div style="font-size:14px"><b>${esc(plan)}</b><div style="color:var(--muted)">${fmt(x.price || 0)} DH / ${x.billing === "year" ? "an" : "mois"}</div></div>
        ${x.shopId ? `<button class="btn ghost sm" data-open="${esc(x.shopId)}" type="button">Voir le profil</button>` : `<button class="btn pri sm" data-activate="${esc(x.id)}" type="button">Activer le salon</button>`}
      </div>
      <details class="more"><summary>Détails</summary><div class="det">
        <div><h3 style="font-size:15px;margin-bottom:6px">Contact</h3>
          <div>${esc(x.phone)} · <a href="${esc(wa(x.phone))}" target="_blank" rel="noopener">WhatsApp</a></div>
          <div>${x.email ? esc(x.email) : "<span style='color:var(--muted)'>Pas d'email</span>"}</div>
          <div>${esc(x.address || "")}</div>
          <div style="color:var(--muted)">${x.barbers || 1} barbier(s) · Source : ${esc(x.source || "–")}</div>
          <label style="display:flex;gap:6px;align-items:center;margin-top:8px;font-size:13px">Statut <select data-status="${esc(x.id)}" style="width:auto;padding:6px 8px">${STATUSES.map(([k, l]) => `<option value="${k}" ${k === st ? "selected" : ""}>${l}</option>`).join("")}</select></label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn ghost sm" data-pdf="${esc(x.id)}" type="button">Télécharger le PDF</button><button class="btn danger sm" data-del="${esc(x.id)}" type="button">Supprimer</button></div></div>
        <div><h3 style="font-size:15px;margin-bottom:6px">Services</h3><table>${svcRows}</table></div>
        <div><h3 style="font-size:15px;margin-bottom:6px">Horaires</h3><table>${hourRows}</table></div>
      </div></details></div>`;
  }

  // ---------- QR poster ----------
  function renderQr(v) {
    const options = profiles.map((p) => [p.id, p.shop]); const pilot = C.shopId || "salon-1";
    if (!options.find((o) => o[0] === pilot)) options.unshift([pilot, (shopDocs[pilot] || {}).name || "Salon pilote"]);
    const sel = qrFor && options.find((o) => o[0] === qrFor) ? qrFor : options[0][0];
    const name = (options.find((o) => o[0] === sel) || [, ""])[1];
    const url = base + "index.html?s=" + encodeURIComponent(sel);
    v.innerHTML = `<div class="card noprint" style="margin-bottom:12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap"><label style="font-weight:700">Salon</label><select id="qrsel" style="width:auto">${options.map(([i, n]) => `<option value="${esc(i)}" ${i === sel ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></div>
      <div class="card poster">
      <div id="qr"></div>
      <div style="display:flex;flex-direction:column;gap:10px;max-width:420px">
        <div style="font-weight:800;color:var(--primary)">${esc(name)}</div>
        <h2 style="font-size:28px">Prenez votre ticket sur NOBTK</h2>
        <p style="margin:0;color:var(--muted)">Scannez, choisissez votre service, et revenez quand c'est votre tour.</p>
        <p style="margin:0;font-weight:700;direction:rtl;font-size:18px">خود نوبتك من التيليفون، و رجع ملي توصل نوبتك</p>
        <code style="font-size:13px;word-break:break-all">${esc(url)}</code>
        <div class="noprint" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn pri" type="button" id="pr">Imprimer l'affiche</button></div>
      </div></div>`;
    try { new QRCode($("qr"), { text: url, width: 240, height: 240, colorDark: "#15143A", colorLight: "#FFFFFF" }); } catch (e) { $("qr").textContent = url; }
    $("pr").onclick = () => window.print();
    $("qrsel").onchange = (e) => { qrFor = e.target.value; renderQr(v); };
  }

  render();
  return () => { unsubs.forEach((f) => f()); Object.values(shopUnsubs).forEach((f) => f()); clearInterval(tick); };
}
