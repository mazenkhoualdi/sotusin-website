// src/data/clients.js

// Importer tous les logos (noms exacts des fichiers dans src/assets/images/clients)
import ADWYA from "../assets/images/clients/ADWYA.png";
import Sanofi from "../assets/images/clients/sanofi-Aventis.png";
import CocaCola from "../assets/images/clients/coca-cola.png";
import Mecaprotec from "../assets/images/clients/Mecaprotrec.png";
import STAS from "../assets/images/clients/STAS.png";
import Rades from "../assets/images/clients/MUNICIPALITE RADES.png";
import Provital from "../assets/images/clients/Provital TMT.png";
import Nutrimix from "../assets/images/clients/Nutrimix.png";
import Premix from "../assets/images/clients/Premix.png";
import Jomaa from "../assets/images/clients/jomaa.png";
import TRANSTU from "../assets/images/clients/TRANSTU.png";
import SOTETEL from "../assets/images/clients/SOTETEL.png";
import ESSAADA from "../assets/images/clients/essada.png";
import ConceptCar from "../assets/images/clients/CONCEPT CAR.png";
import Hydopro from "../assets/images/clients/hydopro.png";
import PalmaAlu from "../assets/images/clients/PALMA ALU.png";
import LAD from "../assets/images/clients/LAD.png";
import FAD from "../assets/images/clients/F.A.D.png";
import SOTIPAPIER from "../assets/images/clients/SOTIPAPIER.png";
import MedOil from "../assets/images/clients/MED OIL COMPANY.png";
import MedOilSenegal from "../assets/images/clients/MED OIL SENEGAL.png";
import SABA from "../assets/images/clients/SABA.png";
import ENNAJEH from "../assets/images/clients/ENNAJEH.png";
import DICK from "../assets/images/clients/dick - sna.png";
import SNABorj from "../assets/images/clients/SNA BORJ CEDRIA.png";
import SNAHeni from "../assets/images/clients/SNA SIDI EL HENI.png";
import GIPACHAHRAZED from "../assets/images/clients/GIPA CHAHRAZED.png";
import GIPACORNET from "../assets/images/clients/GIPA CORNET.png";
import GIPA from "../assets/images/clients/GIPA.png";
import CAVEO from "../assets/images/clients/caveo.png";
import ASSAD from "../assets/images/clients/assad.png";

// Structure des clients avec leur logo (correspondance vérifiée avec les fichiers réels)
export const CLIENTS = [
  { name: "ADWYA", logo: ADWYA },
  { name: "Sanofi-Aventis", logo: Sanofi },
  { name: "Coca-Cola", logo: CocaCola },
  { name: "Mecaprotec", logo: Mecaprotec },
  { name: "STAS", logo: STAS },
  { name: "Municipalité Radès", logo: Rades },
  { name: "Provital TMT", logo: Provital },
  { name: "Nutrimix", logo: Nutrimix },
  { name: "Premix", logo: Premix },
  { name: "Jomaa", logo: Jomaa },
  { name: "TRANSTU", logo: TRANSTU },
  { name: "SOTETEL", logo: SOTETEL },
  { name: "ESSAADA", logo: ESSAADA },
  { name: "Concept Car", logo: ConceptCar },
  { name: "Hydopro", logo: Hydopro },
  { name: "Palma Alu", logo: PalmaAlu },
  { name: "LAD", logo: LAD },
  { name: "F.A.D", logo: FAD },
  { name: "SOTIPAPIER", logo: SOTIPAPIER },
  { name: "MED OIL Company", logo: MedOil },
  { name: "MED OIL Sénégal", logo: MedOilSenegal },
  { name: "SABA", logo: SABA },
  { name: "ENNAJEH", logo: ENNAJEH },
  { name: "Dick - SNA", logo: DICK },
  { name: "SNA Borj Cedria", logo: SNABorj },
  { name: "SNA Sidi El Heni", logo: SNAHeni },
  { name: "GIPA Chahrazed", logo: GIPACHAHRAZED },
  { name: "GIPA Cornet", logo: GIPACORNET },
  { name: "GIPA", logo: GIPA },
  { name: "Caveo", logo: CAVEO },
  { name: "Assad", logo: ASSAD },
];

// Catégories pour le filtrage
export const CLIENT_CATEGORIES = {
  Agroalimentaire: [
    "ADWYA",
    "Coca-Cola",
    "Nutrimix",
    "Premix",
    "Provital TMT",
    "ESSAADA",
    "SABA",
    "ENNAJEH",
    "Assad",
    "Caveo",
  ],
  Industrie: [
    "Sanofi-Aventis",
    "Mecaprotec",
    "STAS",
    "SOTIPAPIER",
    "LAD",
    "F.A.D",
    "Dick - SNA",
    "SNA Borj Cedria",
    "SNA Sidi El Heni",
  ],
  Services: [
    "TRANSTU",
    "SOTETEL",
    "Jomaa",
    "GIPA Chahrazed",
    "GIPA Cornet",
    "GIPA",
  ],
  Automobile: ["Concept Car", "Palma Alu"],
  "Pétrole & Gaz": ["MED OIL Company", "MED OIL Sénégal", "Hydopro"],
  Public: ["Municipalité Radès"],
};

// Statistiques
export const CLIENT_STATS = {
  total: CLIENTS.length,
  categories: Object.keys(CLIENT_CATEGORIES).length,
  satisfaction: "95%",
};
