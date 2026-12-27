// Assistant guidé (réponses préparées, aucune donnée envoyée à un serveur).
(() => {
  const ancien = document.getElementById("bulle-wa");
  if (ancien) ancien.remove();

  const SERVICES = ["Maison", "Piscine", "Restaurant", "Fauteuils et canapés", "Vitres", "Panneaux solaires", "Bureaux", "Marbre", "Vitres en hauteur", "Après travaux", "Déménagement", "Après une fête", "Cuisine en profondeur", "Salles de bain", "Parties communes", "Commerces", "Locations de vacances", "Matelas, tapis et moquettes", "Intérieur de voiture", "Terrasses et façades basses", "Climatiseurs", "Écoles et salles de prière", "Abonnements", "Autre"];
  const boite = document.createElement("div");
  boite.innerHTML = `
    <button class="bouton flottant" id="ouvrir-chat" type="button" aria-expanded="false" aria-controls="chat"><img src="logo-cvms.png" alt=""> <span>Nous écrire</span></button>
    <div class="chat" id="chat" role="dialog" aria-label="Assistant Claire Vitre" hidden>
      <div class="chat-tete"><img class="avatar" src="logo-cvms.png" alt=""><div><strong>Claire</strong><small>Assistante virtuelle</small></div><button type="button" id="fermer-chat" aria-label="Fermer">✕</button></div>
      <div class="chat-fil" aria-live="polite"></div>
      <div class="chat-choix"></div>
      <form class="chat-saisie"><input aria-label="Votre message" placeholder="Écrivez votre message…" autocomplete="off"><button type="submit" aria-label="Envoyer">➤</button></form>
    </div>`;
  document.body.append(...boite.children);

  const chat = document.getElementById("chat");
  const ouvrir = document.getElementById("ouvrir-chat");
  const fil = chat.querySelector(".chat-fil");
  const choix = chat.querySelector(".chat-choix");
  const saisie = chat.querySelector("input");
  let etape = null, devis = {};

  function bulle(texte, qui) {
    const p = document.createElement("p");
    p.className = "msg " + qui;
    p.textContent = texte;
    fil.appendChild(p);
    fil.scrollTop = fil.scrollHeight;
    return p;
  }
  function proposer(liste) {
    choix.replaceChildren(...liste.map(([texte, action]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = texte;
      b.onclick = () => { bulle(texte, "moi"); choix.replaceChildren(); action(); };
      return b;
    }));
    fil.scrollTop = fil.scrollHeight;
  }
  function dire(texte, liste = []) {
    choix.replaceChildren();
    const attente = bulle("• • •", "bot attente");
    setTimeout(() => { attente.remove(); bulle(texte, "bot"); proposer(liste); }, 600);
  }

  const menu = () => [["🧽 Demander un devis", demanderService], ["📋 Vos services", services], ["📞 Vous contacter", contacter]];
  function services() { dire("Nous nettoyons les maisons, bureaux, restaurants, piscines, marbre, fauteuils et canapés, vitres (y compris en hauteur) et panneaux solaires, et bien plus : après travaux, déménagement, matelas et tapis, voiture, abonnements…", menu()); }
  function contacter() { dire("Toutes nos coordonnées sont sur la page Contact.", [["Ouvrir la page Contact", () => location.href = "contact.html"], ...menu().slice(0, 2)]); }
  function demanderService() {
    etape = null; devis = {};
    dire("Avec plaisir ! Pour quel service ?", SERVICES.map(s => [s, () => { devis.service = s; etape = "lieu"; dire("Dans quel quartier ou quelle ville ?"); }]));
  }
  function terminer() {
    const texte = `Bonjour, je souhaite un devis.\nService : ${devis.service}\nLieu : ${devis.lieu}\nDétails : ${devis.details}`;
    dire(`Voici votre demande :\n${texte}`, [
      ["✅ Envoyer sur WhatsApp", () => {
        if (!CONTACT.whatsapp) return dire("Notre numéro WhatsApp n'est pas encore configuré.", menu());
        window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(texte)}`, "_blank", "noopener");
      }],
      ["↺ Recommencer", demanderService]
    ]);
  }
  function repondre(message) {
    if (etape === "lieu") { devis.lieu = message; etape = "details"; return dire("Merci. Donnez-moi quelques détails : surface, quantité, date souhaitée…"); }
    if (etape === "details") { devis.details = message; etape = null; return terminer(); }
    const m = message.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (/prix|tarif|combien|cout|devis|price|quote|how much|سعر|ثمن|تقدير|بقداش/.test(m)) return dire("Le prix dépend du travail à faire. Le devis est gratuit.", menu());
    if (/service|piscine|vitre|panneau|fauteuil|canape|maison|restaurant|bureau|marbre|hauteur|travaux|demenage|fete|cuisine|bain|commerce|matelas|tapis|moquette|voiture|terrasse|facade|clim|ecole|abonnement|nettoy|service|clean|pool|window|خدم|تنظيف|مسبح|زجاج/.test(m)) return services();
    if (/contact|telephone|numero|whatsapp|telegram|mail|adresse|phone|address|اتصال|هاتف|عنوان|رقم/.test(m)) return contacter();
    if (/bonjour|bonsoir|salut|allo|bsr|hello|hi\b|مرحبا|سلام|اهلا/.test(m)) return dire("Bonjour ! Comment puis-je vous aider ?", menu());
    dire("Je n'ai pas la réponse à cette question. Voici ce que je peux faire :", menu());
  }

  function afficher(oui) {
    chat.hidden = !oui;
    ouvrir.setAttribute("aria-expanded", oui);
    ouvrir.hidden = oui;
    if (oui) {
      if (!fil.children.length) dire("Bonjour 👋 Je suis Claire, l'assistante virtuelle de Claire Vitre. Que puis-je faire pour vous ?", menu());
      saisie.focus();
    } else ouvrir.focus();
  }
  ouvrir.onclick = () => afficher(true);
  document.getElementById("fermer-chat").onclick = () => afficher(false);
  chat.addEventListener("keydown", e => { if (e.key === "Escape") afficher(false); });
  chat.querySelector("form").addEventListener("submit", e => {
    e.preventDefault();
    const message = saisie.value.trim();
    if (!message) return;
    saisie.value = "";
    bulle(message, "moi");
    repondre(message);
  });
})();
