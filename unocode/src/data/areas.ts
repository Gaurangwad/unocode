export type Zone = "Central" | "North" | "South" | "East" | "West";

export interface Area {
  id: string;
  name: string;
  zone: Zone;
}

/** Bengaluru localities used for area-wise views, search and locators. */
export const AREAS: Area[] = [
  { id: "indiranagar", name: "Indiranagar", zone: "East" },
  { id: "koramangala", name: "Koramangala", zone: "South" },
  { id: "hsr-layout", name: "HSR Layout", zone: "South" },
  { id: "btm-layout", name: "BTM Layout", zone: "South" },
  { id: "jayanagar", name: "Jayanagar", zone: "South" },
  { id: "jp-nagar", name: "JP Nagar", zone: "South" },
  { id: "banashankari", name: "Banashankari", zone: "South" },
  { id: "whitefield", name: "Whitefield", zone: "East" },
  { id: "marathahalli", name: "Marathahalli", zone: "East" },
  { id: "bellandur", name: "Bellandur", zone: "East" },
  { id: "sarjapur", name: "Sarjapur Road", zone: "East" },
  { id: "cv-raman-nagar", name: "CV Raman Nagar", zone: "East" },
  { id: "electronic-city", name: "Electronic City", zone: "South" },
  { id: "mg-road", name: "MG Road", zone: "Central" },
  { id: "ulsoor", name: "Ulsoor", zone: "Central" },
  { id: "domlur", name: "Domlur", zone: "Central" },
  { id: "richmond-town", name: "Richmond Town", zone: "Central" },
  { id: "malleshwaram", name: "Malleshwaram", zone: "West" },
  { id: "rajajinagar", name: "Rajajinagar", zone: "West" },
  { id: "vijayanagar", name: "Vijayanagar", zone: "West" },
  { id: "hebbal", name: "Hebbal", zone: "North" },
  { id: "yelahanka", name: "Yelahanka", zone: "North" },
  { id: "yeshwanthpur", name: "Yeshwanthpur", zone: "North" },
  { id: "rt-nagar", name: "RT Nagar", zone: "North" },
];

export const AREA_MAP: Record<string, Area> = Object.fromEntries(
  AREAS.map((a) => [a.id, a])
);

export function areaName(id?: string): string {
  if (!id) return "Bengaluru";
  return AREA_MAP[id]?.name ?? "Bengaluru";
}
