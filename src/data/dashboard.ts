// Sample figures copied from the Figma prototype. There is no backend in this build.

export const unit = {
  model: "PC300-8M2",
  type: "Small-Medium Machine, Hydraulic Excavator",
  bucket: "2.2 m³ Me",
  fuel: "605 L",
  image: "/images/unit-pc300.webp",
};

export type LeaderRow = { name: string; score: string };

export const operatorLeaderboard: LeaderRow[] = [
  { name: "Bejo Tejo", score: "8.9" },
  { name: "Rio Irawan", score: "8.4" },
  { name: "Abdul Rahman", score: "8.2" },
  { name: "Zaky Salam", score: "7.8" },
  { name: "Theodore Idris", score: "7.6" },
  { name: "Udin Setyo", score: "7.4" },
  { name: "Theodore Idris", score: "7.2" },
  { name: "Theodore Idris", score: "7.2" },
];

export const operatorSelf = { rank: 10, name: "Wisnu Aryo", score: "6.7" };

export const siteLeaderboard: LeaderRow[] = [
  { name: "Sumatera Barat", score: "8.9" },
  { name: "Kalimantan Timur", score: "8.4" },
  { name: "Kalimantan Barat", score: "8.2" },
  { name: "Sulawesi Selatan", score: "7.8" },
  { name: "Kalimantan Selatan", score: "7.6" },
  { name: "Banten", score: "7.4" },
  { name: "Theodore Idris", score: "7.2" },
  { name: "Theodore Idris", score: "7.2" },
];

export const siteSelf = { rank: 5, name: "Kalimantan Selatan", score: "6.7" };

export const carbonProduction = {
  days: ["18 Nov", "19 Nov", "20 Nov", "21 Nov", "22 Nov", "25 Nov", "26 Nov", "27 Nov"],
  values: [22.5, 36.0, 45.5, 42.5, 48.2, 52.5, 46.0, 53.4],
  /** Points up to and including this index are actual readings; the rest are forecast. */
  lastActual: 4,
  total: "195kg",
  change: "5,5%",
  average: "56kg",
};

export const fuelConsumption = {
  days: ["18 Nov", "19 Nov", "20 Nov", "21 Nov", "22 Nov"],
  values: [54.5, 59.5, 51.0, 68.0, 64.5],
  highlight: 3,
};

export const ratios = [
  { label: "EO Mode Ratio", value: 0.67, color: "#ffe666" },
  { label: "Job Efficiency", value: 0.67, color: "#ffd500" },
  { label: "Avg Idling", value: 0.67, color: "#ccaa00" },
  { label: "Travel Ratio", value: 0.67, color: "#837116" },
];

export const quota = { used: 195, total: 250 };

export const score = { value: 6.7, max: 10, label: "Normal" };

export const operatorProfile = {
  name: "Wisnu Aryo",
  id: "72038937",
  site: "Site Kalimantan Selatan",
  email: "wisnuaryo@unitedtractors.com",
  phone: "+62 821-2345-6789",
  avatar: "/images/avatar-wisnu.webp",
  supervisor: {
    name: "Theodosius Wahyu",
    role: "Operator Supervisor",
    avatar: "/images/avatar-theodosius.webp",
  },
  credit: "Rp120.000",
  /** The same balance as a number, before any voucher is redeemed in the prototype. */
  creditValue: 120000,
};

export const site = {
  name: "Site Kalimantan Selatan",
  area: "24.000",
  totals: [
    { label: "Total Area", value: "5", icon: "map-pin" },
    { label: "Total Unit", value: "64", icon: "unit" },
    { label: "Total Operator", value: "120", icon: "helmet" },
  ],
};

export const unitPopulation = [
  { label: "Wheel Loader", color: "#ffe666" },
  { label: "Excavator", color: "#ffd500" },
  { label: "Motor Grader", color: "#ecb91f" },
  { label: "Bulldozer", color: "#ccaa00" },
  { label: "Dump Truck", color: "#837116" },
];

export const unitCarbon = [
  { label: "Excavator", value: 25 },
  { label: "Wheel Loader", value: 14 },
  { label: "Bulldozer", value: 16.8 },
  { label: "Motor Grader", value: 7 },
  { label: "Dump Truck", value: 18.8 },
];
