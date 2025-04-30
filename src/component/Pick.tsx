import { useState } from "react";
import { FiPlus , FiMinus } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import foodData from "../data/foorData";
import { Link } from "react-router-dom";

interface FoodItem {
  id: number;
  name: string;
  price: number;
  image: string;
  rating: number;
  category: string;
  description?: string;
}

interface CategoryButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

const CategoryButton: React.FC<CategoryButtonProps> = ({ label, active, onClick }) => {
  return (
    <button
      className={`flex items-center gap-2 xs:gap-3 px-3 xs:px-4 py-2 xs:py-3 rounded-full transition-all text-sm xs:text-base sm:text-lg w-full cursor-pointer ${
        active 
          ? "bg-[var(--bg-light)] text-[var(--accent-color)] dark:bg-neutral-500/60 dark:text-orange-400 font-bold shadow-[0px_0px_48px_-7px_rgba(0,_0,_0,_0.1)]" 
          : "bg-transparent text-black dark:text-[var(--text-dark)]"
      }`}
      onClick={onClick}
    >
      <div
        className={`w-7 xs:w-8 sm:w-10 h-7 xs:h-8 sm:h-10 rounded-full border ${
          active ? "border-orange-500 dark:border-orange-400" : "border-gray-300"
        } flex items-center justify-center text-xs xs:text-sm sm:text-base`}
      >
        {label === "Chicken" ? "🍗" : 
         label === "Seafood" ? "🐟" : 
         label === "Burger" ? "🍔" : "🍱"}
      </div>
      <span className="text-xs xs:text-sm sm:text-base md:text-lg">
        {label === "Combo"
          ? "Combo Pack"
          : label === "Burger"
          ? "Burger & Fries"
          : ` ${label} Dish`}
      </span>
    </button>
  );
};

const FoodCard: React.FC<{ food: FoodItem }> = ({ food }) => {
  const [count, setCount] = useState<number>(0);
  const { addToCart, updateQuantity } = useCart();

  const increment = () => {
    const newCount = count + 1;
    setCount(newCount);
    if (newCount === 1) {
      addToCart({
        id: food.id,
        name: food.name,
        price: food.price,
        image: food.image,
        description: ""
      });
    } else {
      updateQuantity(food.id, newCount);
    }
  };

  const decrement = () => {
    const newCount = count > 0 ? count - 1 : 0;
    setCount(newCount);
    updateQuantity(food.id, newCount);
  };

  return (
    <div className="bg-[var(--bg-light)] dark:bg-neutral-700 rounded-xl shadow-md mx-auto xs:ml-2 sm:ml-5 pb-2 xs:pb-3 sm:pb-4 hover:shadow-lg hover:scale-105 transition-all duration-200 h-full w-[90%] xs:w-[85%] sm:w-[80%]">
      <Link to={`/item/${food.id}`} className="block">
        <img
          src={food.image}
          alt={food.name}
          loading="lazy"
          className="w-full h-24 xs:h-28 sm:h-32 md:h-36 lg:h-40 object-cover rounded-md mb-2 xs:mb-3 sm:mb-4"
        />
      </Link>
      <h3 className="text-sm xs:text-base sm:text-lg md:text-xl font-bold text-black dark:text-[var(--text-dark)] pl-2 xs:pl-3 sm:pl-4">
        {food.name}
      </h3>
      <div className="flex items-center justify-between mt-1 xs:mt-2 px-2 xs:px-4 sm:px-6 text-xs xs:text-sm">
        <span className="text-[var(--accent-color)] font-semibold dark:text-[var(--text-dark)]">
          ⭐ {food.rating}
        </span>
        <span className="text-orange-600 font-bold pl-1 xs:pl-2 sm:pl-4 dark:text-[var(--text-dark)]">
          ₹{food.price.toFixed(2)}
        </span>
        <div className="flex justify-between items-center px-1 xs:px-2 py-1 rounded-4xl w-[25%] xs:w-[35%] border border-orange-500 dark:border-orange-300">
          <button 
            className="text-sm xs:text-base cursor-pointer text-black dark:text-[var(--text-dark)]" 
            onClick={decrement}
            aria-label="Decrease quantity"
          >
            <FiMinus/>
          </button>  
          <h1 className="text-sm xs:text-base text-black dark:text-[var(--text-dark)]">
            {count}
          </h1>
          <button 
            className="text-sm xs:text-base cursor-pointer text-black dark:text-[var(--text-dark)]" 
            onClick={increment}
            aria-label="Increase quantity"
          >
            <FiPlus />
          </button>   
        </div>
      </div>
    </div>
  );
};
interface QuickPickFoodProps {
  darkMode: boolean;
}

const QuickPickFood: React.FC<QuickPickFoodProps> = ({ darkMode }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("Chicken");
  const categories: string[] = ["Chicken", "Seafood", "Burger", "Combo"];
  const filteredItems = foodData.filter((item: FoodItem) => item.category === selectedCategory);

  return (
    <div className={`${darkMode && "dark"}`}>
    <div className="bg-gray-100/60 dark:bg-neutral-900 w-full py-10 xs:py-14 sm:py-18 md:py-20 lg:py-24 xl:py-28 px-3 xs:px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 mx-auto">
      <div className="container mx-auto flex flex-col md:flex-row gap-4 xs:gap-5 sm:gap-6 md:gap-8 lg:gap-10">
        {/* Left Side Category Buttons */}
        <div className="w-full md:w-[28%] lg:w-1/4">
          <h2 className="text-black dark:text-[var(--text-dark)] text-2xl xs:text-3xl sm:text-4xl md:text-[2.5rem] lg:text-5xl font-serif font-bold mb-3 xs:mb-4 sm:mb-5 md:mb-6 lg:mb-7 xl:mb-8">
            Quick Pick Food
          </h2>
          <div className="text-black dark:text-[var(--text-dark)] grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-2 md:flex md:flex-col gap-2 xs:gap-3 sm:gap-4">
            {categories.map((category) => (
              <CategoryButton
                key={category}
                label={category}
                active={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              />
            ))}
          </div>
          <Link to="/menu">
            <button className="bg-[var(--accent-color)] hover:bg-orange-600 transition-colors text-white py-2 text-lg items-center justify-center rounded-4xl w-full mt-6 cursor-pointer">
              See All Items
            </button>
          </Link>
        </div>

        {/* Right Side Food Cards */}
        <div className="w-full md:w-[72%] lg:w-3/4">
          <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 xs:gap-4 sm:gap-5 md:gap-6 max-h-[500px] xs:max-h-[550px] sm:max-h-[600px] md:max-h-[650px] lg:max-h-[700px] xl:max-h-[750px] overflow-y-auto pr-1 xs:pr-2">
            {filteredItems.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default QuickPickFood;
