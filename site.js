// Animations, menu, formulaire et coordonnées (les valeurs sont dans config.js).
document.documentElement.classList.add("js");

const barre = document.querySelector(".barre");
const surDefilement = () => barre.classList.toggle("fixee", scrollY > 30 || document.body.dataset.barre === "fixe");
addEventListener("scroll", surDefilement, { passive: true });
surDefilement();

const menu = document.querySelector(".menu");
const burger = document.querySelector(".burger");
function ouvrirMenu(ouvert) {
  menu.classList.toggle("ouvert", ouvert);
  burger.setAttribute("aria-expanded", ouvert);
}
burger.addEventListener("click", () => ouvrirMenu(!menu.classList.contains("ouvert")));
menu.addEventListener("click", () => ouvrirMenu(false));

const observateur = new IntersectionObserver(entrees => entrees.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("visible"); observateur.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".anime").forEach(el => observateur.observe(el));

const hero = document.querySelector(".hero");
if (hero) {
  for (let i = 0; i < 18; i++) {
    const b = document.createElement("span");
    const taille = 12 + Math.random() * 50;
    b.className = "bulle";
    b.style.cssText = `width:${taille}px;height:${taille}px;left:${Math.random() * 100}%;animation-duration:${9 + Math.random() * 12}s;animation-delay:-${Math.random() * 15}s`;
    hero.appendChild(b);
  }
}

function activer(id, valeur, lien, texte) {
  const a = document.getElementById(id);
  if (!a || !valeur) return;
  a.href = lien;
  if (texte) a.querySelector("small").textContent = texte;
}
activer("whatsapp", CONTACT.whatsapp, `https://wa.me/${CONTACT.whatsapp}`, `+${CONTACT.whatsapp}`);
activer("telegram", CONTACT.telegram, `https://t.me/${CONTACT.telegram}`, `@${CONTACT.telegram}`);
activer("telephone", CONTACT.telephone, `tel:+${CONTACT.telephone}`, `+${CONTACT.telephone}`);
activer("telephone2", CONTACT.telephone2, `tel:+${CONTACT.telephone2}`, `+${CONTACT.telephone2}`);
activer("email", CONTACT.email, `mailto:${CONTACT.email}`, CONTACT.email);
activer("bulle-wa", CONTACT.whatsapp, `https://wa.me/${CONTACT.whatsapp}`);

const formulaire = document.getElementById("formulaire");
if (formulaire) {
  const jour = new Date();
  jour.setMinutes(jour.getMinutes() - jour.getTimezoneOffset());
  document.getElementById("date").min = jour.toISOString().slice(0, 16);
  const ouverture = Date.now();

  const choisi = new URLSearchParams(location.search).get("service");
  const liste = document.getElementById("service");
  if ([...liste.options].some(o => o.value === choisi)) liste.value = choisi;

  const champAutre = document.getElementById("champ-autre");
  const montrerAutre = () => {
    if (!champAutre) return;
    champAutre.hidden = liste.value !== "Autre";
    document.getElementById("autre").required = !champAutre.hidden;
  };
  liste.addEventListener("change", montrerAutre);
  montrerAutre();

  const position = document.getElementById("position");
  if (position) position.addEventListener("click", () => {
    const etat = document.getElementById("etat-position");
    if (!navigator.geolocation) { etat.textContent = "Localisation indisponible : écrivez votre quartier."; return; }
    etat.textContent = "Recherche de votre position…";
    navigator.geolocation.getCurrentPosition(async p => {
      const { latitude, longitude } = p.coords;
      const point = `${latitude.toFixed(5)},${longitude.toFixed(5)}`;
      document.getElementById("carte").value = `https://www.google.com/maps?q=${point}`;
      let nom = "";
      try {
        // Nom du quartier et de la ville (OpenStreetMap)
        const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=16&accept-language=fr&lat=${latitude}&lon=${longitude}`);
        const a = (await r.json()).address || {};
        nom = [...new Set([a.neighbourhood || a.suburb || a.quarter || a.village, a.city || a.town || a.municipality || a.county].filter(Boolean))].join(", ");
      } catch (e) {}
      if (nom) document.getElementById("lieu").value = nom;
      etat.textContent = nom ? "Position ajoutée à votre demande." : "Position ajoutée. Écrivez aussi votre quartier.";
    }, () => { etat.textContent = "Localisation indisponible : écrivez votre quartier."; },
    { enableHighAccuracy: true, timeout: 15000 });
  });

  formulaire.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(formulaire);
    // Anti-robots : champ piège rempli ou envoi en moins de 3 secondes
    if (d.get("site_web") || Date.now() - ouverture < 3000) return;
    const lignes = ["Bonjour, je souhaite réserver.", `Nom : ${d.get("nom")}`, `Téléphone : ${d.get("telephone")}`, `Service : ${d.get("service") === "Autre" ? d.get("autre") : d.get("service")}`, `Lieu : ${d.get("lieu")}`];
    if (d.get("carte")) lignes.push(`Localisation : ${d.get("carte")}`);
    if (d.get("societe")) lignes.push(`Société : ${d.get("societe")}`);
    if (d.get("email")) lignes.push(`E-mail : ${d.get("email")}`);
    if (d.get("quand")) {
      const [jourChoisi, heure] = d.get("quand").split("T");
      lignes.push(`Date et heure souhaitées : ${jourChoisi.split("-").reverse().join("/")} à ${heure}`);
    }
    if (d.get("details")) lignes.push(`Détails : ${d.get("details")}`);
    if (!CONTACT.whatsapp) {
      document.getElementById("message").textContent = "Maquette : le numéro WhatsApp n'est pas encore configuré.";
      return;
    }
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(lignes.join("\n"))}`, "_blank", "noopener");
  });
}

const plan = document.getElementById("plan");
if (plan && CONTACT.adresse) {
  document.getElementById("texte-adresse").textContent = CONTACT.adresse;
  plan.src = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.adresse)}&output=embed`;
  plan.hidden = false;
}

// Pied de page : réseaux sociaux et partenaires (liens dans config.js)
const rond = (couleur, dessin) => `<circle cx="24" cy="24" r="24" fill="${couleur}"/>${dessin}`;
const carre = (couleur, dessin) => `<rect width="48" height="48" rx="11" fill="${couleur}"/>${dessin}`;
const LOGOS = {
  WhatsApp: rond("#25D366", '<path d="M11 37l2.1-7.3A13.5 13.5 0 1 1 18 34.6z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path fill="#fff" d="M19.5 17c.6-.6 1.8-.6 2.2.2l1.6 3.8c.2.5-.6 1.400-1.200 2.100 1.600 3 3.800 5 6.800 6.400.600-.700 1.300-1.800 1.900-1.800l3.600 1.800c.500.300.200 2.400-1 3.400-1.400 1.200-3.400 1.500-5.800.700-5.400-1.700-10.400-7.300-10.400-11.400 0-2.300 1.200-4.200 2.300-5.200z"/>'),
  Telegram: rond("#229ED9", '<path fill="#fff" d="M10 23.400l25.500-9.800c1.200-.4 2.300.3 1.900 2.100L33 36.200c-.3 1.4-1.2 1.800-2.400 1.100l-6.600-4.9-3.2 3.100c-.4.4-.7.7-1.3.7l.5-6.8 12.300-11.100c.5-.5-.1-.7-.8-.3L16.300 27.600l-6.500-2c-1.400-.4-1.4-1.4.2-2.200z"/>'),
  Facebook: rond("#1877F2", '<path fill="#fff" d="M27 48V31h5.7l1-7H27v-4.500c0-2 1-3.500 3.800-3.500H34V9.800C32.800 9.600 31 9.4 29 9.4c-5.2 0-8.500 3.100-8.500 8.8V24H15v7h5.500v17z"/>'),
  LinkedIn: carre("#0A66C2", '<path fill="#fff" d="M11 19h6v19h-6zM14 9.500a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zM21 19h5.700v2.600c.8-1.5 2.800-3.100 5.800-3.1 6 0 7.1 4 7.1 9.100V38h-6v-9.200c0-2.2 0-5-3-5s-3.500 2.400-3.500 4.900V38h-6z"/>'),
  Instagram: carre("url(#ig)", '<defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#feda75"/><stop offset=".4" stop-color="#d62976"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient></defs><g fill="none" stroke="#fff" stroke-width="3"><rect x="11" y="11" width="26" height="26" rx="8"/><circle cx="24" cy="24" r="6"/></g><circle cx="31.5" cy="16.5" r="2" fill="#fff"/>'),
  TikTok: rond("#010101", '<path fill="#fff" d="M25 11h5c.4 3.6 2.6 6 6 6.400v5c-2.200 0-4.200-.7-6-1.900v9.500a9 9 0 1 1-9-9h1.500v5.200A4 4 0 1 0 25 30z"/>'),
  Email: rond("#EA4335", '<rect x="11" y="15" width="26" height="19" rx="3" fill="#fff"/><path d="M12 17l12 10 12-10" fill="none" stroke="#EA4335" stroke-width="2.5"/>')
};
const logo = nom => `<svg viewBox="0 0 48 48" aria-hidden="true">${LOGOS[nom] || ""}</svg>`;

// Logos sur les cartes de la page Contact
[["whatsapp", "WhatsApp"], ["telegram", "Telegram"], ["email", "Email"]].forEach(([id, nom]) => {
  const icone = document.querySelector(`#${id} .icone`);
  if (icone) icone.innerHTML = logo(nom);
});
function lienExterne(a, lien) {
  if (!lien) return;
  a.href = lien; a.target = "_blank"; a.rel = "noopener";
}
const liensPied = {
  WhatsApp: CONTACT.whatsapp && `https://wa.me/${CONTACT.whatsapp}`,
  Telegram: CONTACT.telegram && `https://t.me/${CONTACT.telegram}`,
  Email: CONTACT.email && `mailto:${CONTACT.email}`,
  ...CONTACT.reseaux
};
Object.entries(liensPied).forEach(([nom, lien]) => {
  const a = document.createElement("a");
  a.innerHTML = logo(nom);
  a.setAttribute("aria-label", nom);
  a.title = lien ? nom : `${nom} : bientôt`;
  lienExterne(a, lien);
  document.getElementById("sociaux").appendChild(a);
});
const partenaires = CONTACT.partenaires.length ? CONTACT.partenaires : [{ nom: "Bientôt disponible" }];
partenaires.forEach(({ nom, lien }) => {
  const a = document.createElement("a");
  a.textContent = nom;
  lienExterne(a, lien);
  document.getElementById("partenaires").appendChild(a);
});
document.getElementById("annee").textContent = new Date().getFullYear();

// Numéro et bouton « Réserver » en haut de chaque page
const reserver = document.createElement("div");
reserver.className = "reserver";
const numeros = document.createElement("span");
numeros.className = "numeros";
[CONTACT.telephone, CONTACT.telephone2].filter(Boolean).forEach(n => {
  const appel = document.createElement("a");
  appel.href = `tel:+${n}`;
  appel.dir = "ltr";
  appel.textContent = `+${n.replace(/^(225)(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/, "$1 $2 $3 $4 $5 $6")}`;
  numeros.appendChild(appel);
});
reserver.appendChild(numeros);
const bouton = document.createElement("a");
bouton.className = "bouton";
bouton.href = "reservation.html";
bouton.textContent = "Réserver";
reserver.appendChild(bouton);
document.querySelector(".barre .burger").before(reserver);
