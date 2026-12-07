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
  debut: "2026-12-07", // date du lundi (AAAA-MM-JJ)
  jours: [
    { // Lundi
      soir: [
        { fr: "Lentilles à la courge", pt: "Lentilhas com abóbora" },
        { fr: "Riz", pt: "Arroz" },
        { fr: "Poireau", pt: "Alho-francês" },
        { fr: "Pak choï", pt: "Pak choi" },
      ],
    },
    { // Mardi
      programme: ["Laura", { fr: "Marché de Noël", pt: "Mercado de Natal" }],
    },
    { // Mercredi
      programme: ["Micaela"],
      soir: [
        { fr: "Poisson", pt: "Peixe" },
        { fr: "Pommes de terre", pt: "Batata" },
        { fr: "Haricots verts", pt: "Feijão-verde" },
      ],
    },
    { // Jeudi
      programme: [{ fr: "Isa sapin", pt: "Isa árvore de Natal" }],
      soir: [{ fr: "Restes", pt: "Restos" }],
    },
    { // Vendredi
      programme: [{ fr: "Fête de l'école", pt: "Festa da escola" }],
      soir: [{ fr: "Pâtes ?", pt: "Massa?" }],
    },
    { // Samedi
    },
    { // Dimanche
      programme: [{ fr: "Laura et Gael", pt: "Laura e Gael" }],
      soir: ["Pizza", "Tiramisu"],
    },
  ],
};
