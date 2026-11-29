// ============================================================
//  Données de la semaine — c'est le SEUL fichier à modifier
//  chaque semaine. Garder 7 jours, du lundi au dimanche.
//  - programme : qui vient / ce qui se passe ce jour-là
//  - midi / soir : liste de plats (laisser [] si rien)
//  - notes : astuces de recette, rappels…
//  Chaque élément s'écrit soit "texte" (identique dans les deux
//  langues, ex. un prénom), soit { fr: "…", pt: "…" }.
// ============================================================
window.SEMAINE = {
  debut: "2026-11-30", // date du lundi (AAAA-MM-JJ)
  jours: [
    { // Lundi
      soir: [
        { fr: "Fondue chinoise", pt: "Fondue chinesa" },
        { fr: "Riz", pt: "Arroz" },
      ],
    },
    { // Mardi
      soir: [
        { fr: "Risotto aux morilles", pt: "Risotto de morchelas" },
        { fr: "Choux de Bruxelles", pt: "Couves de Bruxelas" },
      ],
    },
    { // Mercredi
      programme: ["Myriam ?"],
      soir: [{ fr: "Restes", pt: "Restos" }],
    },
    { // Jeudi
      soir: [
        { fr: "Blancs de poulet à la moutarde", pt: "Peitos de frango com mostarda" },
        { fr: "Panais au four", pt: "Cherovia no forno" },
        { fr: "Carottes au four", pt: "Cenouras no forno" },
      ],
    },
    { // Vendredi
      soir: [
        "Bacalhau",
        { fr: "Pommes de terre", pt: "Batata" },
        { fr: "Poireau", pt: "Alho-francês" },
        { fr: "Navet / fanes ?", pt: "Nabo / grelos ?" },
      ],
    },
    { // Samedi
      programme: [
        { fr: "Gael travail", pt: "Gael trabalha" },
        { fr: "Gael sapin", pt: "Gael árvore de Natal" },
      ],
    },
    { // Dimanche
      programme: ["Laetitia"],
      soir: [
        { fr: "Filet mignon", pt: "Lombinho" },
        { fr: "Riz", pt: "Arroz" },
        { fr: "Chou", pt: "Couve" },
      ],
    },
  ],
};
