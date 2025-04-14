import chicken1 from "../assets/chicken1.webp";
import chicken2 from "../assets/chicken2.webp";
import chicken3 from "../assets/chicken3.webp";
import chicken4 from "../assets/chicken4.webp";
import sea1 from "../assets/sea1.webp";
import sea2 from "../assets/sea2.webp";
import sea3 from "../assets/sea3.webp";
import sea4 from "../assets/sea4.webp";
import burger1 from "../assets/burger1.webp";
import burger2 from "../assets/burger2.webp";
import burger3 from "../assets/burger3.webp";
import burger4 from "../assets/burger4.webp";
import meal1 from "../assets/meal1.webp";
import meal2 from "../assets/meal2.webp";
import meal3 from "../assets/meal3.webp";
import meal4 from "../assets/meal4.webp";

const foodData = [
  // Chicken
  { id: 1, name: "Chicken And Olive Pizza", price: 190, rating: 4.5, image: chicken1, category: "Chicken" },
  { id: 2, name: "Chicken Masala", price: 990, rating: 5.0, image: chicken2, category: "Chicken" },
  { id: 3, name: "Rosted Chicken", price: 650, rating: 2.5, image: chicken3, category: "Chicken" },
  { id: 4, name: "Chicken Wings", price: 280, rating: 3.9, image: chicken4, category: "Chicken" },
  { id: 17, name: "Spicy Chicken Nuggets", price: 320, rating: 4.2, image: chicken1, category: "Chicken" },
  { id: 18, name: "Garlic Chicken", price: 410, rating: 4.3, image: chicken2, category: "Chicken" },
  { id: 19, name: "Chicken Drumsticks", price: 370, rating: 4.1, image: chicken3, category: "Chicken" },
  { id: 20, name: "Tandoori Chicken", price: 450, rating: 4.6, image: chicken4, category: "Chicken" },

  // Seafood
  { id: 5, name: "Grilled Salmon", price: 450, rating: 4.7, image: sea1, category: "Seafood" },
  { id: 6, name: "Shrimp Skewers", price: 380, rating: 4.3, image: sea2, category: "Seafood" },
  { id: 7, name: "Crab Curry", price: 590, rating: 4.8, image: sea3, category: "Seafood" },
  { id: 8, name: "Fish Fry", price: 290, rating: 4.0, image: sea4, category: "Seafood" },
  { id: 21, name: "Lobster Roll", price: 670, rating: 4.4, image: sea1, category: "Seafood" },
  { id: 22, name: "Prawn Masala", price: 420, rating: 4.2, image: sea2, category: "Seafood" },
  { id: 23, name: "Seafood Platter", price: 850, rating: 4.6, image: sea3, category: "Seafood" },
  { id: 24, name: "Butter Garlic Fish", price: 370, rating: 4.5, image: sea4, category: "Seafood" },

  // Burger
  { id: 9, name: "Classic Burger", price: 150, rating: 4.2, image: burger1, category: "Burger" },
  { id: 10, name: "Cheese Fries", price: 180, rating: 3.9, image: burger2, category: "Burger" },
  { id: 11, name: "Veggie Burger", price: 135, rating: 4.1, image: burger3, category: "Burger" },
  { id: 12, name: "Double Patty Burger", price: 160, rating: 4.6, image: burger4, category: "Burger" },
  { id: 25, name: "Bacon Cheese Burger", price: 190, rating: 4.7, image: burger1, category: "Burger" },
  { id: 26, name: "BBQ Burger", price: 200, rating: 4.3, image: burger2, category: "Burger" },
  { id: 27, name: "Spicy Chicken Burger", price: 210, rating: 4.5, image: burger3, category: "Burger" },
  { id: 28, name: "Mushroom Melt", price: 220, rating: 4.4, image: burger4, category: "Burger" },

  // Combo
  { id: 13, name: "Family Combo Meal", price: 400, rating: 4.5, image: meal1, category: "Combo" },
  { id: 14, name: "Lunch Combo", price: 350, rating: 4.0, image: meal2, category: "Combo" },
  { id: 15, name: "Dinner Combo", price: 550, rating: 4.7, image: meal3, category: "Combo" },
  { id: 16, name: "Value Combo", price: 250, rating: 4.3, image: meal4, category: "Combo" },
  { id: 29, name: "Super Saver Combo", price: 390, rating: 4.6, image: meal1, category: "Combo" },
  { id: 30, name: "Happy Combo", price: 420, rating: 4.2, image: meal2, category: "Combo" },
  { id: 31, name: "Evening Combo", price: 460, rating: 4.5, image: meal3, category: "Combo" },
  { id: 32, name: "Kids Combo", price: 310, rating: 4.4, image: meal4, category: "Combo" },
];

export default foodData;
