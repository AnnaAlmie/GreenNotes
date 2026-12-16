export type FertilizerIcon =
  | "mineral"
  | "organic"
  | "flower"
  | "leaf"
  | "cactus"
  | "citrus"
  | "onion"
  | "notSafeForAnimals"
  | "waterBottom";

export interface Plant {
  id: string;
  title: string;
  image: string;
  titlePopular?: string;
  description?: string;
  light?: string;
  water?: string;
  fertilizers?: string;
  fertilizersIcon?: FertilizerIcon[];
  lifeArea?: string;
}
