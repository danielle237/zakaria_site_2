// Les tuiles « avant / après » défilent en carrousel.
(() => {
  const piste = document.querySelector("#realisations .grille");
  if (!piste) return;
  // Photos d'illustration avant/après (Wikimedia Commons). Remplacez-les par les vôtres.
  const PHOTOS_AA = {
  "Cuisine : avant / après": { src: "avant-apres-cuisine.jpg" },
  "Sols extérieurs : avant / après": { src: "avant-apres-sol.jpg" },
  "Façades : avant / après": { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Before_and_after_low_pressure_cleaning.jpg/960px-Before_and_after_low_pressure_cleaning.jpg", page: "https://commons.wikimedia.org/wiki/File:Before_and_after_low_pressure_cleaning.jpg", auteur: "East Coast Powerwashing", licence: "CC BY-SA 3.0" },
  "Vitres : avant / après": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Before_and_after_window_cleaning.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Before_and_after_window_cleaning.jpg",
    "auteur": "Daniel Christensen",
    "licence": "CC BY-SA 3.0"
  },
  "Tapis et moquettes : avant / après": {
    "src": "https://upload.wikimedia.org/wikipedia/commons/2/26/Cleaned_and_uncleaned_area_of_carpet.png",
    "page": "https://commons.wikimedia.org/wiki/File:Cleaned_and_uncleaned_area_of_carpet.png",
    "auteur": "Marks",
    "licence": "CC BY-SA 4.0"
  }
};
  piste.querySelectorAll("figure").forEach(tuile => {
    const p = PHOTOS_AA[tuile.querySelector("figcaption").textContent];
    if (!p) return;
    const cadre = tuile.querySelector(".photo");
    cadre.className = "photo remplie";
    cadre.innerHTML = `<img alt="" src="${p.src}"><span class="etiquette">Photo d'illustration</span>`;
    if (!p.page) return; // photo de la brochure CVMS : pas de crédit externe
    const credit = document.createElement("a");
    credit.className = "credit-aa"; credit.href = p.page; credit.target = "_blank"; credit.rel = "noopener";
    credit.textContent = `${p.auteur}, ${p.licence}`;
    tuile.appendChild(credit);
  });
  const bloc = document.createElement("div");
  bloc.className = "carrousel";
  piste.before(bloc);
  bloc.innerHTML = `<button type="button" class="fleche avant" aria-label="Image précédente">‹</button>
    <button type="button" class="fleche apres" aria-label="Image suivante">›</button>`;
  bloc.prepend(piste);
  piste.className = "piste";
  piste.querySelectorAll(".anime").forEach(t => t.classList.remove("anime"));

  const pas = () => piste.firstElementChild.offsetWidth + 24;
  const sens = () => document.documentElement.dir === "rtl" ? -1 : 1;
  function avancer(n) {
    const fin = piste.scrollWidth - piste.clientWidth - 5;
    const position = Math.abs(piste.scrollLeft);
    if (n > 0 && position >= fin) return piste.scrollTo({ left: 0, behavior: "smooth" });
    if (n < 0 && position <= 5) return piste.scrollTo({ left: sens() * piste.scrollWidth, behavior: "smooth" });
    piste.scrollBy({ left: sens() * n * pas(), behavior: "smooth" });
  }
  bloc.querySelector(".avant").onclick = () => avancer(-1);
  bloc.querySelector(".apres").onclick = () => avancer(1);

  let pause = false;
  ["mouseenter", "focusin", "touchstart"].forEach(e => bloc.addEventListener(e, () => pause = true, { passive: true }));
  ["mouseleave", "focusout"].forEach(e => bloc.addEventListener(e, () => pause = false));
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => { if (!pause && !document.hidden) avancer(1); }, 3500);
})();
