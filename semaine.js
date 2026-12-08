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
      soir: [
        { fr: "Curry rouge thaï à la courge et au poulet", pt: "Caril vermelho tailandês com abóbora e frango" },
        { fr: "Riz jasmin", pt: "Arroz jasmim" },
      ],
      notes: [
        { fr: "Revenir oignon, ail, gingembre + 2 c. à s. de pâte de curry rouge, 1 min",
          pt: "Refogar cebola, alho, gengibre + 2 c. sopa de pasta de caril vermelho, 1 min" },
        { fr: "Dorer le poulet en morceaux, ajouter courge en cubes + 4 dl lait de coco + 1 dl d'eau : 20 min à feu doux",
          pt: "Alourar o frango aos pedaços, juntar abóbora aos cubos + 4 dl de leite de coco + 1 dl de água: 20 min em lume brando" },
        { fr: "Finir avec sauce poisson, jus de citron vert, basilic thaï ou coriandre",
          pt: "Terminar com molho de peixe, sumo de lima, manjericão tailandês ou coentros" },
      ],
    },
    { // Dimanche
      programme: [{ fr: "Laura et Gael", pt: "Laura e Gael" }],
      soir: ["Pizza", "Tiramisu"],
    },
  ],
};
