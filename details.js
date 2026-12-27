// Clic sur une carte de service : fenêtre avec le détail. [ce qui est fait] et "à préciser".
(() => {
  const D = {
    "Maisons": [["Dépoussiérage et sols", "Cuisine et salle de bain", "Chambres et salon", "Sortie des déchets"], "La surface, le nombre de pièces et la fréquence souhaitée."],
    "Piscines": [["Retrait des feuilles et débris", "Brossage des parois et de la ligne d’eau", "Aspiration du fond", "Nettoyage des abords"], "La taille du bassin et l’état de l’eau."],
    "Restaurants": [["Salle, tables et chaises", "Sols et plans de travail de la cuisine", "Sanitaires", "Passage avant ou après le service"], "La surface et vos horaires d’ouverture."],
    "Fauteuils et canapés": [["Aspiration", "Traitement des taches", "Nettoyage adapté au tissu ou au cuir"], "Le nombre de places, la matière et les taches à traiter."],
    "Vitres": [["Faces intérieures et extérieures accessibles", "Cadres et rebords", "Finition sans traces"], "Le nombre de fenêtres ou de vitrines et l’étage."],
    "Panneaux solaires": [["Retrait de la poussière et des fientes", "Rinçage avec un matériel qui ne raye pas", "Contrôle visuel après nettoyage"], "Le nombre de panneaux, la hauteur et l’accès au toit."],
    "Bureaux": [["Postes de travail et surfaces", "Salles de réunion", "Sols et sanitaires", "Vidage des corbeilles"], "La surface, le nombre de postes et les horaires possibles."],
    "Marbre": [["Nettoyage avec des produits non acides", "Traitement des taches", "Lustrage"], "La surface et l’état du marbre (taches, rayures, perte de brillance)."],
    "Vitres en hauteur": [["Étude du site avant tout devis", "Choix du moyen d’accès et de la sécurité", "Nettoyage des vitres et façades"], "La hauteur, le nombre d’étages et des photos."],
    "Après travaux": [["Évacuation des poussières", "Traces de peinture et de ciment", "Vitres, sols et surfaces"], "La surface et le type de travaux réalisés."],
    "Déménagement": [["Placards et rangements vides", "Cuisine et salle de bain", "Sols et vitres"], "La surface et la date du déménagement."],
    "Après une fête": [["Ramassage des déchets", "Vaisselle", "Tables et sols"], "Le lieu et le nombre d’invités."],
    "Cuisine en profondeur": [["Four et plaques", "Hotte", "Réfrigérateur", "Placards et crédence"], "Les appareils à nettoyer."],
    "Salles de bain": [["Détartrage", "Joints", "Traitement des moisissures", "Robinetterie et miroirs"], "Le nombre de salles de bain et leur état."],
    "Parties communes": [["Escaliers et paliers", "Hall d’entrée", "Rampes et interrupteurs"], "Le nombre d’étages et la fréquence."],
    "Commerces": [["Sols et comptoirs", "Vitrine", "Sanitaires"], "Le type de commerce, la surface et les horaires."],
    "Locations de vacances": [["Ménage entre deux clients", "Changement et lavage du linge", "Signalement des dégâts constatés"], "La taille du logement et le calendrier des arrivées."],
    "Matelas, tapis et moquettes": [["Aspiration en profondeur", "Détachage", "Nettoyage des fibres et séchage"], "Le nombre, les dimensions et les taches."],
    "Intérieur de voiture": [["Aspiration", "Sièges et moquettes", "Tableau de bord et vitres intérieures"], "Le modèle du véhicule et l’état de l’intérieur."],
    "Terrasses et façades basses": [["Retrait des mousses et salissures", "Lavage sous pression adapté au support", "Rinçage des abords"], "La surface, le matériau et l’accès à l’eau."],
    "Climatiseurs": [["Dépose et lavage des filtres", "Nettoyage de la façade et des grilles"], "Le nombre d’appareils et leur hauteur."],
    "Écoles et salles de prière": [["Sols et tapis", "Salles et mobilier", "Sanitaires"], "La surface et les horaires où les salles sont libres."],
    "Abonnements": [["Passage chaque semaine ou chaque mois", "Jour et heure convenus", "Pour bureaux, piscines ou panneaux solaires"], "Le service voulu et la fréquence."]
  };

  const fenetre = document.createElement("dialog");
  fenetre.className = "fiche";
  fenetre.setAttribute("aria-labelledby", "fiche-titre");
  fenetre.innerHTML = `<button type="button" class="fermer" aria-label="Fermer">✕</button>
    <div class="icone"></div><h2 id="fiche-titre"></h2><p class="resume"></p>
    <h3>Ce que nous faisons</h3><ul></ul>
    <h3>À nous préciser</h3><p class="preciser"></p>
    <a class="bouton" href="reservation.html">Réserver ce service →</a>`;
  document.body.appendChild(fenetre);
  const q = s => fenetre.querySelector(s);

  document.querySelectorAll("#services .carte").forEach(carte => {
    const titre = carte.querySelector("h3");
    const nom = titre.textContent;
    if (!D[nom]) return;
    const lien = carte.querySelector("a[data-service]");
    lien.textContent = "Voir les détails →";
    carte.classList.add("cliquable");
    carte.addEventListener("click", e => {
      e.preventDefault();
      q(".icone").innerHTML = carte.querySelector(".icone").innerHTML;
      q("h2").textContent = nom;
      q(".resume").textContent = titre.parentElement.querySelector("p").textContent;
      q("ul").replaceChildren(...D[nom][0].map(t => Object.assign(document.createElement("li"), { textContent: t })));
      q(".preciser").textContent = D[nom][1];
      q("a").href = `reservation.html?service=${encodeURIComponent(lien.dataset.service)}`;
      fenetre.showModal();
    });
  });

  q(".fermer").onclick = () => fenetre.close();
  fenetre.addEventListener("click", e => { if (e.target === fenetre) fenetre.close(); });
})();
