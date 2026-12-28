// Photos d'illustration (Wikimedia Commons, Unsplash et Pexels, licences libres). Remplacez-les par vos propres photos.
(() => {
  const P = {
  "Maisons": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Person_cleaning_living_room_floor_with_vacuum_cleaner_in_modern_home.jpg/960px-Person_cleaning_living_room_floor_with_vacuum_cleaner_in_modern_home.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Person_cleaning_living_room_floor_with_vacuum_cleaner_in_modern_home.jpg",
    "auteur": "Shixart1985",
    "licence": "CC BY 2.0"
  },
  "Piscines": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Reily_Student-Recreation_Center_Natatorium%2C_cleaning_swimming_pool.jpg/960px-Reily_Student-Recreation_Center_Natatorium%2C_cleaning_swimming_pool.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Reily_Student-Recreation_Center_Natatorium,_cleaning_swimming_pool.jpg",
    "auteur": "Tulane Public Relations",
    "licence": "CC BY 2.0"
  },
  "Restaurants": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/HK_Sai_Ying_Pun_Lin_Heung_Kui_restaurant_cleaning_lady_n_kitchen_Aug-2012.JPG/960px-HK_Sai_Ying_Pun_Lin_Heung_Kui_restaurant_cleaning_lady_n_kitchen_Aug-2012.JPG",
    "page": "https://commons.wikimedia.org/wiki/File:HK_Sai_Ying_Pun_Lin_Heung_Kui_restaurant_cleaning_lady_n_kitchen_Aug-2012.JPG",
    "auteur": "EahJoseph",
    "licence": "CC BY-SA 3.0"
  },
  "Fauteuils et canapés": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Person_using_a_handheld_vacuum_cleaner_on_a_couch_in_a_living_room.jpg/960px-Person_using_a_handheld_vacuum_cleaner_on_a_couch_in_a_living_room.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Person_using_a_handheld_vacuum_cleaner_on_a_couch_in_a_living_room.jpg",
    "auteur": "Shixart1985",
    "licence": "CC BY 2.0"
  },
  "Vitres": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Window_Cleaner_%2826920202060%29.jpg/960px-Window_Cleaner_%2826920202060%29.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Window_Cleaner_(26920202060).jpg",
    "auteur": "Michael Coghlan from Adelaide, Australia",
    "licence": "CC BY-SA 2.0"
  },
  "Panneaux solaires": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Cleaning_solar_panel.jpg/960px-Cleaning_solar_panel.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Cleaning_solar_panel.jpg",
    "auteur": "Deo photographer",
    "licence": "CC BY-SA 4.0"
  },
  "Marbre": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Polished_Porcelain_Floor_Tiling.jpg/960px-Polished_Porcelain_Floor_Tiling.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Polished_Porcelain_Floor_Tiling.jpg",
    "auteur": "ColumbD",
    "licence": "CC BY-SA 4.0"
  },
  "Vitres en hauteur": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Cleaning_windows_skyscrapers_02.jpg/960px-Cleaning_windows_skyscrapers_02.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Cleaning_windows_skyscrapers_02.jpg",
    "auteur": "Buiobuione",
    "licence": "CC BY-SA 4.0"
  },
  "Bureaux": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/LOOM_office_workspaces.jpg/960px-LOOM_office_workspaces.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:LOOM_office_workspaces.jpg",
    "auteur": "Loominade",
    "licence": "CC0"
  },
  "Après une fête": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Sink_full_of_dirty_dishes.jpg/960px-Sink_full_of_dirty_dishes.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Sink_full_of_dirty_dishes.jpg",
    "auteur": "Historyofspiders",
    "licence": "CC0"
  },
  "Salles de bain": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Woman_cleaning_toilets.jpg/960px-Woman_cleaning_toilets.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Woman_cleaning_toilets.jpg",
    "auteur": "Emergency Brake",
    "licence": "CC BY 2.0"
  },
  "Parties communes": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Staircase_in_a_1960s_apt_building.jpg/960px-Staircase_in_a_1960s_apt_building.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Staircase_in_a_1960s_apt_building.jpg",
    "auteur": "Kotivalo",
    "licence": "CC BY-SA 4.0"
  },
  "Commerces": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/French_Quarter_Tourist_Shop_Interior_New_Orleans.jpg/960px-French_Quarter_Tourist_Shop_Interior_New_Orleans.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:French_Quarter_Tourist_Shop_Interior_New_Orleans.jpg",
    "auteur": "MeRyan",
    "licence": "CC BY 2.0"
  },
  "Locations de vacances": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/2011-07-28-Hotel_Katajanokka-by-RalfR-01.jpg/960px-2011-07-28-Hotel_Katajanokka-by-RalfR-01.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:2011-07-28-Hotel_Katajanokka-by-RalfR-01.jpg",
    "auteur": "Ralf Roletschek (talk) - Fahrradtechnik auf fahrradmonteur.d",
    "licence": "FAL"
  },
  "Matelas, tapis et moquettes": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/26/Cleaned_and_uncleaned_area_of_carpet.png",
    "page": "https://commons.wikimedia.org/wiki/File:Cleaned_and_uncleaned_area_of_carpet.png",
    "auteur": "Marks",
    "licence": "CC BY-SA 4.0"
  },
  "Intérieur de voiture": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Cleaning_interior.jpg/960px-Cleaning_interior.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Cleaning_interior.jpg",
    "auteur": "Juanacosta84",
    "licence": "CC BY-SA 4.0"
  },
  "Terrasses et façades basses": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Jetmaster_pressure_washer_cleaning_gate.webp",
    "page": "https://commons.wikimedia.org/wiki/File:Jetmaster_pressure_washer_cleaning_gate.webp",
    "auteur": "Javier1599",
    "licence": "CC BY 4.0"
  },
  "Climatiseurs": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/5233Aircon_cleaning_in_the_Philippines_15.jpg/960px-5233Aircon_cleaning_in_the_Philippines_15.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:5233Aircon_cleaning_in_the_Philippines_15.jpg",
    "auteur": "Judgefloro",
    "licence": "CC0"
  },
  "Écoles et salles de prière": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Classroom_843785861.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Classroom_843785861.jpg",
    "auteur": "strngwrldfrwl from Japan",
    "licence": "CC BY-SA 2.0"
  },
  "Abonnements": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Cleaning_facilities.jpg/960px-Cleaning_facilities.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Cleaning_facilities.jpg",
    "auteur": "Rwebogora",
    "licence": "CC BY-SA 4.0"
  },
  "Déménagement": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Some_old_moving_boxes_from_Sweden.jpg/960px-Some_old_moving_boxes_from_Sweden.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Some_old_moving_boxes_from_Sweden.jpg",
    "auteur": "Boivie",
    "licence": "CC BY 4.0"
  },
  "Après travaux": {
    "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/An_industrial_vacuum_cleaner_in_Ecopark%2C_Hung_Yen.jpg/960px-An_industrial_vacuum_cleaner_in_Ecopark%2C_Hung_Yen.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:An_industrial_vacuum_cleaner_in_Ecopark,_Hung_Yen.jpg",
    "auteur": "Donald Trung",
    "licence": "CC BY-SA 4.0"
  },
  "Nettoyage vapeur": {"src": "https://images.unsplash.com/photo-1776585617123-84cb50100bd0?auto=format&fit=crop&w=960&h=640&q=75", "page": "https://images.unsplash.com/photo-1776585617123-84cb50100bd0?auto=format&fit=crop&w=960&h=640&q=75", "auteur": "Unsplash", "licence": "licence Unsplash"},
  "Ponçage de parquet": {"src": "https://images.unsplash.com/photo-1770982726897-5e85ad0601c3?auto=format&fit=crop&w=960&h=640&q=75", "page": "https://unsplash.com/photos/AdxxHwHXg0Q", "auteur": "Unsplash", "licence": "licence Unsplash"},
  "Cristallisation du marbre": {"src": "https://images.pexels.com/photos/7045766/pexels-photo-7045766.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=960&h=640", "page": "https://www.pexels.com/photo/interior-of-hallway-with-marble-floor-in-luxury-apartment-7045766/", "auteur": "Pexels", "licence": "licence Pexels"},
  "Espaces verts": {"src": "https://images.pexels.com/photos/6728925/pexels-photo-6728925.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=960&h=640", "page": "https://www.pexels.com/photo/a-person-cutting-grass-with-a-lawn-mower-6728925/", "auteur": "Pexels", "licence": "licence Pexels"},
  "Hygiène et petite maintenance": {"src": "https://images.pexels.com/photos/29226620/pexels-photo-29226620.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=960&h=640", "page": "https://www.pexels.com/photo/professional-plumber-installing-a-radiator-pipe-29226620/", "auteur": "Pexels", "licence": "licence Pexels"},
  "Cuisine en profondeur": {"src": "https://images.pexels.com/photos/9462746/pexels-photo-9462746.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=960&h=640", "page": "https://www.pexels.com/photo/a-woman-cleaning-a-kitchen-9462746/", "auteur": "Pexels", "licence": "licence Pexels"}
};
  window.PHOTOS = P;
  const credits = [];
  document.querySelectorAll("#services .carte, .photos-espace .carte").forEach(carte => {
    const nom = carte.querySelector("h3, h2").textContent;
    const p = P[nom];
    if (!p) return;
    const img = document.createElement("img");
    img.src = p.src; img.alt = ""; img.loading = "lazy"; img.className = "vignette";
    img.onerror = () => img.remove();
    carte.prepend(img);
    carte.classList.add("avec-photo");
    if (p.page) credits.push([nom, p]);
  });
  const bloc = document.createElement("details");
  bloc.className = "credits";
  bloc.innerHTML = "<summary>Photos d'illustration : crédits (recadrées)</summary>";
  credits.forEach(([nom, p]) => {
    const a = document.createElement("a");
    a.href = p.page; a.target = "_blank"; a.rel = "noopener";
    a.textContent = `${nom} — ${p.auteur}, ${p.licence}`;
    bloc.appendChild(a);
  });
  (document.getElementById("services") || document.querySelector(".photos-espace"))?.appendChild(bloc);
})();
