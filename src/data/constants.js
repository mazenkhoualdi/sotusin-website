// Palette du site. Ces valeurs sont dupliquées en variables CSS dans
// src/styles/index.css (:root) pour les cas où Tailwind a besoin d'une
// valeur littérale (classes hover:/focus: avec arbitrary value) — garder les
// deux synchronisées si ces couleurs changent à nouveau.
export const T = {
  navy: "#0F2A43",
  navyDeep: "#0A1D2E",
  steel: "#2C5F7C",
  slate: "#58707F",
  canvas: "#F0F1F3",     // fond global de la page (remplace le blanc pur)
  fog: "#E7E9EC",        // fond des sections alternées, un ton plus soutenu que canvas
  line: "#DBDEE3",       // bordures, cohérent sur canvas et blanc
  ink: "#16232E",
  muted: "#5B6B76",
  accent: "#0D7377",     // bleu-vert (teal) — remplace l'orange d'origine
  accentDark: "#0A5B5E", // variante foncée pour les états hover
  accentSoft: "#E1F0EF", // teinte claire pour fonds actifs/sélectionnés
  accentLight: "#8FD8D2",// teinte claire pour texte sur fond sombre (navy)
  white: "#FFFFFF",      // réservé aux surfaces "carte" élevées sur le fond gris
};

export const CATEGORY_LABEL = {
  ALL: "Tout",
  CM: "Charpente métallique",
  CH: "Chaudronnerie",
  TY: "Tuyauterie",
};
