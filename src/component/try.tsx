import { useState } from "react";
import React from "react";

import chicken1 from "../assets/chicken1.jpg";
import chicken2 from "../assets/chicken2.jpg";
import chicken3 from "../assets/chicken3.jpg";
import chicken4 from "../assets/chicken4.jpg";
import sea1 from "../assets/sea1.avif";
import sea2 from "../assets/sea2.jpg";
import sea3 from "../assets/sea3.jpg";
import sea4 from "../assets/sea4.avif";
import burger1 from "../assets/burger1.jpg";
import burger2 from "../assets/burger2.jpg";
import burger3 from "../assets/burger3.jpg";
import burger4 from "../assets/burger4.jpg";
import meal2 from "../assets/meal2.jpg";
import meal3 from "../assets/meal3.jpg";
import meal4 from "../assets/meal4.jpg";
import meal1 from "../assets/meal1.jpg";

type FoodType = {
  id: number;
  name: string;
  price: number;
  rating: number;
  image: string;
  category: string;
};

const foodData: FoodType[] = [
  { id: 1, name: "Chicken And Olive Pizza", price: 19.0, rating: 4.5, image: chicken1, category: "Chicken" },
  { id: 2, name: "Chicken Masala", price: 99.0, rating: 5.0, image: chicken2, category: "Chicken" },
  { id: 3, name: "Rosted Chicken", price: 65.0, rating: 2.5, image: chicken3, category: "Chicken" },
  { id: 4, name: "Chicken Wings", price: 28.0, rating: 3.5, image: chicken4, category: "Chicken" },
  { id: 5, name: "Grilled Salmon", price: 45.0, rating: 4.7, image: sea1, category: "Seafood" },
  { id: 6, name: "Shrimp Skewers", price: 38.0, rating: 4.3, image: sea2, category: "Seafood" },
  { id: 7, name: "Crab Curry", price: 59.0, rating: 4.8, image: sea3, category: "Seafood" },
  { id: 8, name: "Fish Fry", price: 29.0, rating: 4.0, image: sea4, category: "Seafood" },
  { id: 9, name: "Classic Burger", price: 15.0, rating: 4.2, image: burger1, category: "Burger" },
  { id: 10, name: "Cheese Fries", price: 9.0, rating: 3.9, image: burger2, category: "Burger" },
  { id: 11, name: "Veggie Burger", price: 13.5, rating: 4.1, image: burger3, category: "Burger" },
  { id: 12, name: "Double Patty Burger", price: 17.0, rating: 4.6, image: burger4, category: "Burger" },
  { id: 13, name: "Family Combo Meal", price: 49.0, rating: 4.5, image: meal1, category: "Combo" },
  { id: 14, name: "Lunch Combo", price: 35.0, rating: 4.0, image: meal2, category: "Combo" },
  { id: 15, name: "Dinner Combo", price: 55.0, rating: 4.7, image: meal3, category: "Combo" },
  { id: 16, name: "Value Combo", price: 25.0, rating: 4.3, image: meal4, category: "Combo" },
];

const CategoryButton = ({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) => {
  return (
    <button
      className={`flex items-center gap-3 px-4 py-3 rounded-full transition-all text-lg w-full cursor-pointer ${
        active
          ? "bg-white text-orange-500 font-bold shadow-[0px_0px_48px_-7px_rgba(0,_0,_0,_0.1)]"
          : "bg-transparent text-black"
      }`}
      onClick={onClick}
    >
      <div
        className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border ${
          active ? "border-orange-500" : "border-gray-300"
        } flex items-center justify-center text-sm sm:text-base`}
      >
        {label === "Chicken" ? "🍗" : label === "Seafood" ? "🐟" : label === "Burger" ? "🍔" : "🍱"}
      </div>
      <span className="text-sm sm:text-base md:text-lg">
        {label === "Combo"
          ? "Value Combo Pack"
          : label === "Burger"
          ? "Burger & Fries"
          : `All ${label} Dish`}
      </span>
    </button>
  );
};

const FoodCard = React.memo(({ food }: { food: FoodType }) => {
  return (
    <div className="bg-white rounded-xl shadow-md ml-5 pb-4 hover:shadow-lg transition-shadow h-full w-[75%]">
      <img
        src={food.image}
        alt={food.name}
        loading="lazy"
        className="w-full h-32 sm:h-40 object-cover rounded-md mb-3 sm:mb-4"
      />
      <h3 className="text-lg pl-4 sm:text-xl font-bold text-[#031B29]">{food.name}</h3>
      <div className="flex items-center mt-1 px-6 sm:mt-2 text-xs sm:text-sm">
        <span className="text-orange-500 font-semibold">⭐ {food.rating}</span>
        <span className="text-orange-600 font-bold pl-2 sm:pl-4">${food.price.toFixed(2)}</span>
      </div>
    </div>
  );
});

const QuickPickFood = () => {
  const [selectedCategory, setSelectedCategory] = useState("Chicken");
  const [loading, setLoading] = useState(false);
  const categories = ["Chicken", "Seafood", "Burger", "Combo"];

  const handleCategoryChange = (category: string) => {
    setLoading(true);
    setTimeout(() => {
      setSelectedCategory(category);
      setLoading(false);
    }, 300); // Simulate transition delay
  };

  const filteredItems = foodData.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-gray-100/60 w-full mt-10 sm:mt-16 md:mt-20 py-10 sm:py-16 px-4 sm:px-6 md:px-12 lg:px-20 xl:px-32 mx-auto">
      <div className="container mx-auto flex flex-col md:flex-row gap-6 sm:gap-8">
        {/* Left Side Category Buttons */}
        <div className="w-full md:w-1/4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mb-4 sm:mb-6 lg:mb-8">
            Quick Pick Food
          </h2>
          <div className="grid grid-cols-2 gap-2 sm:gap-3 md:flex md:flex-col">
            {categories.map((category) => (
              <CategoryButton
                key={category}
                label={category}
                active={selectedCategory === category}
                onClick={() => handleCategoryChange(category)}
              />
            ))}
          </div>
        </div>

        {/* Right Side Food Cards */}
        <div className="w-full md:w-3/4">
          {loading ? (
            <div className="flex items-center justify-center h-full min-h-[200px] text-lg font-semibold">
              Loading...
            </div>
          ) : (
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 transition-opacity duration-500 ${
                loading ? "opacity-0" : "opacity-100"
              }`}
            >
              {filteredItems.map((food) => (
                <FoodCard key={food.id} food={food} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuickPickFood;
