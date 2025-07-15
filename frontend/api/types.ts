// NOTE: these are not final

export interface User {
  email: string;
  password: string;
}

export interface UserFull extends User {
  name: string;
}

export interface Quantity {
  quantity: number;
}

export interface Ingredient {
  item_name: string;
  quantity: number;
}

export type Ingredients = Record<string, Ingredient[]>;

export interface Recipe {
  id: string;
  name: string;
  cuisine: string;
  calories: number | "N/A";
  difficulty: string;
  cookware_count: number;
  time: number | "N/A";
  image_url: string;
}

export interface RecipeFull {
  id: string;
  cuisine: string;
  calories: number | "N/A";
  difficulty: string;
  cookware_count: number;
  time: number | "N/A";
  image_url: string;
  ingredients: string[];
  description: string;
  instructions: string[];
}

export interface Appliance {
  id: string;
  name: string;
  type: string;
}

export interface ImageReq {
  image: string;
}

export interface LoginResponse {
  session_token: string;
}

export interface ScanReponse {
  boxes: { x1: number; y1: number; x2: number; y2: number }[];
}

export interface ClassifyResponse {
  ingredient: string;
  confidence: number;
}

export type SupermarketResponse = { name: string; category: string }[];

export interface IngredientAddReq {
  items: { item_id: string; quantity: number }[];
}
