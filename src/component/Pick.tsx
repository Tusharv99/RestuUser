import { useState } from "react";
import { FiPlus , FiMinus } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import foodData from "../data/foorData";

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
        {label === "Chicken" ? "🍗" : 
         label === "Seafood" ? "🐟" : 
         label === "Burger" ? "🍔" : "🍱"}
      </div>
      <span className="text-sm sm:text-base md:text-lg">
        {label === "Combo"
          ? "Value Combo Pack"
          : label === "Burger"
          ? "Burger & Fries"
          : ` ${label} Dish`}
      </span>
    </button>
  );
};

const FoodCard = ({
  food,
}: {
  food: {
    id: number;
    name: string;
    price: number;
    rating: number;
    image: string;
    category: string;
  };
}) => {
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
         image: food.image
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
    <div className="bg-white rounded-xl shadow-md ml-5 pb-4 hover:shadow-lg hover:scale-105 transition-all duration-200 h-full w-[75%]">
          <img
            src={food.image}
            alt={food.name}
            loading="lazy"
            className="w-full h-32 sm:h-40 object-cover rounded-md mb-3 sm:mb-4"
          />
          <h3 className="text-lg pl-4 sm:text-xl font-bold text-[#031B29]">{food.name}</h3>
          <div className="flex items-center justify-between mt-1 px-6 sm:mt-2 text-xs sm:text-sm">
            <span className="text-orange-500 font-semibold">⭐ {food.rating}</span>
            <span className="text-orange-600 font-bold pl-2 sm:pl-4">
            ₹{food.price.toFixed(2)}
            </span>
            <div className="flex justify-between items-center px-2 rounded-4xl w-[30%] border border-orange-500">
              <button 
                className="text-lg cursor-pointer" 
                onClick={decrement}
                aria-label="Decrease quantity"
              >
                <FiMinus/>
              </button>  
              <h1 className="text-lg">{count}</h1>
              <button 
                className="text-lg cursor-pointer" 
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

const QuickPickFood = () => {
  const [selectedCategory, setSelectedCategory] = useState("Chicken");
  const categories = ["Chicken", "Seafood", "Burger", "Combo"];
  const filteredItems = foodData.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-gray-100/60 w-full mt-10 sm:mt-16 md:mt-20 py-10 sm:py-16 px-4 sm:px-4 md:px-8 lg:px-10 xl:px-20 mx-auto">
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
               onClick={() => setSelectedCategory(category)}
             />
           ))}
         </div>
       </div>

        {/* Right Side Food Cards */}
        <div className="w-full md:w-3/4">
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3 md:gap-4 max-h-[750px] overflow-y-auto pr-2">
                {filteredItems.map((food) => (
                 <FoodCard key={food.id} food={food} />
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default QuickPickFood;