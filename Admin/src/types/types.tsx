export type Category = {
      emoji: string;
      name: string;
    };
    
    export type MenuItem = {
      id: string;
      name: string;
      price: number;
      category: string;
      image: string | ArrayBuffer | null; // Updated to handle file data
    };
    
    export const CATEGORIES: Category[] = [
      { emoji: "🍗", name: "Chicken Dish" },
      { emoji: "🐟", name: "Seafood Dish" },
      { emoji: "🍔", name: "Burger & Fries" },
      { emoji: "🍱", name: "Value Combo Pack" },
      { emoji: "🍱", name: "Chinese" },
      { emoji: "🍱", name: "Veg" },
      { emoji: "🍱", name: "Asian" },
      { emoji: "🍱", name: "Indian" },
      { emoji: "🍱", name: "English" },
      { emoji: "🍱", name: "American" },
      { emoji: "🍱", name: "Salad" },
      { emoji: "🍱", name: "Drinks" },
      { emoji: "🍱", name: "Desserts" },
 
    ];
 














 