export const PHONE = "06 00 00 00 00";
export const PHONE_TEL = "+33600000000";
export const PHONE_SMS = "0600000000";
export const GOOGLE_REVIEWS =
  "https://www.google.com/maps/search/Phil+%26+Jo+plombier+Bergerac";

export const services = [
  { tag: "Urgence", title: "Fuite d'eau", text: "Recherche et réparation de fuite, sous évier, WC, canalisation ou mur.", from: 90, icon: "drop" },
  { tag: "Ça s'écoule", title: "Débouchage", text: "Évier, douche, WC ou évacuation extérieure bouchés : on remet tout à flot.", from: 120, icon: "pipe" },
  { tag: "Eau chaude", title: "Chauffe-eau", text: "Panne, entartrage ou remplacement de ballon électrique ou thermodynamique.", from: 180, icon: "tank" },
  { tag: "Bien au chaud", title: "Chaudière & chauffage", text: "Entretien annuel, dépannage, purge et équilibrage des radiateurs.", from: 110, icon: "flame" },
  { tag: "Neuf", title: "Robinetterie", text: "Pose ou remplacement de mitigeurs, robinets, chasses d'eau.", from: 85, icon: "tap" },
  { tag: "Projet", title: "Salle de bain", text: "Douche à l'italienne, remplacement de baignoire, rénovation complète.", from: 1800, icon: "bath" },
] as const;

export type Job = {
  id: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  base: number;
  step: number;
  fmt?: (n: number) => string;
};

export const jobs: Job[] = [
  { id: "fuite", label: "Fuites", unit: "Nombre de fuites", min: 1, max: 5, base: 90, step: 45 },
  { id: "debouchage", label: "Débouchage", unit: "Évacuations bouchées", min: 1, max: 4, base: 120, step: 60 },
  { id: "chauffe-eau", label: "Chauffe-eau", unit: "Capacité du ballon", min: 1, max: 4, base: 650, step: 130, fmt: (n) => ["100 L", "150 L", "200 L", "300 L"][n - 1] },
  { id: "chauffage", label: "Chauffage", unit: "Radiateurs à purger", min: 1, max: 10, base: 110, step: 15 },
  { id: "robinets", label: "Robinets", unit: "Robinets à poser", min: 1, max: 6, base: 85, step: 60 },
  { id: "sdb", label: "Salle de bain", unit: "Surface (m²)", min: 3, max: 12, base: 1800, step: 450 },
];

export const zones: Record<string, string> = {
  "24000": "Périgueux",
  "24100": "Bergerac",
  "24112": "Bergerac",
  "24130": "Prigonrieux",
  "24150": "Lalinde",
  "24200": "Sarlat",
  "24240": "Sigoulès",
  "24300": "Nontron",
  "24380": "Vergt",
  "24400": "Mussidan",
  "24500": "Eymet",
  "24520": "Mouleydier",
  "24600": "Ribérac",
  "24680": "Gardonne",
  "24750": "Trélissac",
};

export const towns = [
  "Bergerac", "Creysse", "Prigonrieux", "Mouleydier", "Lembras", "Gardonne", "La Force",
  "Lamonzie-Saint-Martin", "Lalinde", "Sigoulès", "Eymet", "Mussidan", "Périgueux",
  "Sarlat", "Ribérac", "Vergt",
];
