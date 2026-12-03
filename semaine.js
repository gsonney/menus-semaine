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
        { fr: "Blancs de poulet moutarde-miel au four", pt: "Peitos de frango com mostarda e mel no forno" },
        { fr: "Panais au four", pt: "Cherovia no forno" },
        { fr: "Carottes au four", pt: "Cenouras no forno" },
        { fr: "Riz", pt: "Arroz" },
      ],
      notes: [
        { fr: "Four 200 °C. Panais + carottes en bâtonnets, huile, miel, thym : 35–40 min, retourner à mi-cuisson",
          pt: "Forno a 200 °C. Cherovia + cenouras aos palitos, azeite, mel, tomilho: 35–40 min, virar a meio" },
        { fr: "Poulet : badigeonner moutarde (Dijon + ancienne), miel, huile ; poser sur la plaque les 20 dernières min",
          pt: "Frango: pincelar com mostarda (Dijon + antiga), mel e azeite; pôr no tabuleiro nos últimos 20 min" },
        { fr: "Lancer le riz 20 min avant la fin. Repos du poulet 5 min avant de servir",
          pt: "Pôr o arroz 20 min antes do fim. Deixar o frango repousar 5 min antes de servir" },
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
