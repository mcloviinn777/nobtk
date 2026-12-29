const C = window.NOBTK_CONFIG || {};
let db = null, auth = null;
try { if (C.firebase && window.firebase) { firebase.initializeApp(C.firebase); db = firebase.firestore(); auth = firebase.auth(); } } catch (e) { console.warn(e); }

const DEFAULT_SVCS = [["Coupe classique",50,20],["Dégradé",60,25],["Barbe",30,15],["Coupe + Barbe",80,35],["Enfant (-12 ans)",40,15]];
const DAYS = ["Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"];
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let billing = "month";

function svcRow(n, p, d) {
  const row = document.createElement("div"); row.className = "svc-row";
  row.innerHTML = `<input type="text" maxlength="40" aria-label="Service" value="${esc(n)}"><input type="number" min="0" max="2000" aria-label="Prix en DH" value="${p}"><input class="dur" type="number" min="5" max="240" aria-label="Durée en minutes" value="${d}"><button type="button" class="ibtn" aria-label="Retirer ce service"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>`;
  row.querySelector("button").onclick = () => row.remove();
  $("svcs").appendChild(row);
}
DEFAULT_SVCS.forEach((s) => svcRow(...s));
$("addSvc").onclick = () => svcRow("", "", 20);

DAYS.forEach((d, i) => {
  const open = i < 6;
  const el = document.createElement("div"); el.className = "day" + (open ? "" : " off");
  el.innerHTML = `<label class="chk"><input type="checkbox" ${open ? "checked" : ""}> ${d}</label><input type="time" value="09:00" aria-label="${d} ouverture"><input type="time" value="21:00" aria-label="${d} fermeture">`;
  el.querySelector("input[type=checkbox]").onchange = (e) => el.classList.toggle("off", !e.target.checked);
  $("days").appendChild(el);
});

// Price by number of chairs: Solo (1) 99 DH, Salon (2-3) 149 DH, Grand salon (4-5) 199 DH, then +50 DH per extra chair. Yearly = 10 months.
const TIERS = [{ k: "solo", name: "Solo", who: "1 fauteuil", m: 99 }, { k: "salon", name: "Salon", who: "2 à 3 fauteuils", m: 149 }, { k: "grand", name: "Grand salon", who: "4 à 5 fauteuils", m: 199 }];
const tierOf = (n) => n <= 1 ? TIERS[0] : n <= 3 ? TIERS[1] : TIERS[2];
const nBarbers = () => Math.max(1, Math.min(10, parseInt($("barbers").value) || 1));
const monthly = (n) => tierOf(n).m + 50 * Math.max(0, n - 5);
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
function trialEnd() { const d = new Date(); d.setMonth(d.getMonth() + 2); return d; }
function updatePlan() {
  const ch = nBarbers(), T = tierOf(ch);
  const m = monthly(ch), y = m * 10;
  $("planName").textContent = `${T.name} · ${ch} fauteuil${ch > 1 ? "s" : ""}`;
  $("tiers").innerHTML = TIERS.map((x) => `<div class="${x === T && ch <= 5 ? "on" : ""}"><b>${x.name}</b>${x.who}<br>${billing === "year" ? fmt(x.m * 10) + " DH / an" : x.m + " DH / mois"}</div>`).join("") + `<div class="${ch > 5 ? "on" : ""}"><b>6 fauteuils et +</b>199 DH + 50 DH par fauteuil en plus${ch > 5 ? "<br>= " + (billing === "year" ? fmt(m * 10) + " DH / an" : m + " DH / mois") : ""}</div>`;
  $("planPrice").textContent = billing === "year" ? `${fmt(y)} DH / an` : `${m} DH / mois`;
  $("planTrial").textContent = "jusqu'au " + trialEnd().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}
document.querySelectorAll("[data-bill]").forEach((b) => b.onclick = () => {
  billing = b.dataset.bill;
  document.querySelectorAll("[data-bill]").forEach((x) => x.setAttribute("aria-pressed", x === b));
  updatePlan();
});
$("barbers").oninput = updatePlan; $("barbers").onchange = () => { $("barbers").value = nBarbers(); updatePlan(); }; updatePlan();

function phoneKey(p) { let d = String(p || "").replace(/\D/g, ""); if (d.startsWith("212")) d = "0" + d.slice(3); if (d.length === 9 && /^[5-7]/.test(d)) d = "0" + d; return /^0[5-7]\d{8}$/.test(d) ? d : null; }

function collect() {
  const ch = nBarbers();
  const services = [...document.querySelectorAll(".svc-row:not(.svc-head)")].map((r) => {
    const i = r.querySelectorAll("input"); return { name: i[0].value.trim(), price: Number(i[1].value) || 0, minutes: Number(i[2].value) || 20 };
  }).filter((s) => s.name);
  const hours = [...document.querySelectorAll(".day")].map((d, i) => {
    const i2 = d.querySelectorAll("input"); return { day: DAYS[i], open: i2[0].checked, from: i2[1].value, to: i2[2].value };
  });
  return {
    shop: $("shop").value.trim(), city: $("city").value.trim(), address: $("address").value.trim(),
    chairs: ch, barbers: ch,
    owner: $("owner").value.trim(), phone: phoneKey($("phone").value) || $("phone").value.trim(), email: $("email").value.trim(),
    services, hours, billing, plan: tierOf(ch).k,
    price: billing === "year" ? monthly(ch) * 10 : monthly(ch),
    trialEnds: trialEnd().toISOString().slice(0, 10),
    source: $("source").value, status: "nouveau", createdAt: new Date().toISOString()
  };
}

function waLink(d) {
  const txt = `Salam NOBTK, nouvelle inscription :\nSalon : ${d.shop} (${d.city})\nNom : ${d.owner}\nTél : ${d.phone}\nFauteuils : ${d.chairs}\nFormule : ${tierOf(d.chairs).name} ${d.billing === "year" ? "annuel" : "mensuel"} (${d.price} DH)`;
  return "https://wa.me/212634364422?text=" + encodeURIComponent(txt);
}

function check(d, needConsent) {
  if (!d.shop) return "Écris le nom de ton salon.";
  if (!d.owner) return "Écris ton nom complet.";
  if (!phoneKey($("phone").value)) return "Écris un numéro marocain valide (06 ou 07…).";
  if (d.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) return "L'adresse email n'est pas valide.";
  if (!d.services.length) return "Ajoute au moins un service avec son prix.";
  if (needConsent && !$("consent").checked) return "Coche la case pour accepter d'être contacté.";
  return "";
}
function showErr(m) { const err = $("err"); err.textContent = m; err.hidden = false; err.scrollIntoView({ behavior: "smooth", block: "center" }); }
async function downloadPdf(d, btn) {
  const label = btn.textContent; btn.disabled = true; btn.textContent = "Création du PDF…";
  try { await window.NOBTK_PDF(d); } catch (x) { console.warn(x); alertBox("Le PDF n'a pas pu être créé. Vérifie ta connexion internet et réessaie."); }
  btn.disabled = false; btn.textContent = label;
}
function alertBox(m) { const e = $("err"); if (e) showErr(m); }
$("pdfBtn").onclick = () => { const d = collect(); const m = check(d, false); if (m) return showErr(m); $("err").hidden = true; downloadPdf(d, $("pdfBtn")); };

$("form").onsubmit = async (e) => {
  e.preventDefault();
  const err = $("err"); const fail = showErr;
  const d = collect();
  const m = check(d, true); if (m) return fail(m);
  err.hidden = true;
  const btn = $("submit"); btn.disabled = true; btn.textContent = "Envoi…";
  let saved = false;
  if (db) {
    try {
      if (!auth.currentUser) await new Promise((r) => { const off = auth.onAuthStateChanged(() => { off(); r(); }); });
      if (!auth.currentUser) await auth.signInAnonymously();
      const uid = auth.currentUser.uid;
      // the server accepts at most 5 sign-ups per device
      for (let i = 0; i < 5 && !saved; i++) {
        try { await db.collection("signups").doc(uid + "_" + i).set({ ...d, createdAt: firebase.firestore.FieldValue.serverTimestamp() }); saved = true; }
        catch (x) { if (x.code !== "permission-denied") throw x; }
      }
    } catch (x) { console.warn(x); }
  }
  $("main").innerHTML = `<section class="card done">
    <div class="ok"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></div>
    <h1 style="font-size:30px">Merci ${esc(d.owner.split(" ")[0])} !</h1>
    <p class="muted" style="margin:0;max-width:46ch">${saved ? "Ton inscription est bien reçue." : "Ton inscription est prête."} Tes 2 mois gratuits commencent le jour de l'activation.</p>
    <div style="background:var(--primary-soft);color:var(--primary);border-radius:14px;padding:14px 16px;max-width:46ch;font-weight:600;text-align:left">Ton <b>identifiant</b> et ton <b>code salon</b> arrivent sur WhatsApp au ${esc(d.phone)} dès que NOBTK active ton salon.</div>
    <div style="display:flex;flex-direction:column;gap:10px;width:100%;max-width:420px">
      <button class="btn acc" type="button" id="pdfShare">Envoyer mon inscription (PDF) à NOBTK</button>
      <button class="btn ghost" type="button" id="pdfDone">Télécharger le PDF sur mon téléphone</button>
      <a class="btn ghost" href="${waLink(d)}" target="_blank" rel="noopener" style="text-decoration:none">Écrire à NOBTK sur WhatsApp</a>
    </div>
    <div class="err" id="err" hidden></div>
  </section>`;
  $("pdfDone").onclick = () => downloadPdf(d, $("pdfDone"));
  $("pdfShare").onclick = async () => {
    const b = $("pdfShare"), l = b.textContent; b.disabled = true; b.textContent = "Préparation du PDF…";
    let r = "";
    try { r = await window.NOBTK_PDF(d, { share: true, text: "Salam NOBTK, voici l'inscription de " + d.shop + ". WhatsApp : 06 34 36 44 22" }); } catch (x) { console.warn(x); }
    b.disabled = false; b.textContent = l;
    // phones that can't attach files: the PDF is downloaded, then WhatsApp opens so the barber can attach it
    if (r === "saved") window.open(waLink(d), "_blank");
  };
  window.scrollTo(0, 0);
};
