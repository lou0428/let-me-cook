// NOTE: these are not final

export interface Ingredient {
  name: string;
  quantity: number;
}

export interface Recipe {
  id: string;
  name: string;
  cuisine: string;
  calories: number;
  difficulty: string;
  cookware: number;
  cooking_time: number;
  image: string;
}

export interface RecipeFull extends Recipe {
  ingredients: Ingredient[];
  description: string;
  instructions: string;
}

export interface Appliance {
  id: string;
  name: string;
  type: string;
}
