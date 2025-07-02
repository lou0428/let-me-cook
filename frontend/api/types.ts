export interface Recipe {
  id: string;
  name: string;
  cuisine: string;
  calories: number;
  difficulty: string;
  cookware: number;
  cooking_time: number;
}

export interface Appliance {
  id: string;
  name: string;
  type: string;
}
