import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import foodData from "../data/foorData";
import { CiStar } from "react-icons/ci";
import { useCart } from "../context/CartContext";
import { FiCheck } from "react-icons/fi";
import { FiPlus , FiMinus } from "react-icons/fi";


import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../components/ui/carousel";

interface ItemProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}


const Item : React.FC<ItemProps> = ({ darkMode }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cartItems, updateQuantity } = useCart();
  const [isAdded, setIsAdded] = useState(false);
  const [count, setCount] = useState<number>(0);

  const nextButtonRef = useRef<HTMLButtonElement | null>(null);

  const item = foodData.find((food) => food.id.toString() === id);
  const itemImages = item ? [item.image, item.image, item.image] : [];

  // Initialize count with the current quantity if item is already in cart
  useEffect(() => {
    if (item) {
      const cartItem = cartItems.find(cartItem => cartItem.id === item.id);
      setCount(cartItem ? cartItem.quantity : 0);
    }
  }, [item, cartItems]);

  // Auto click next every 2s
  useEffect(() => {
    const interval = setInterval(() => {
      nextButtonRef.current?.click();
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleAddToCart = () => {
    if (item) {
      addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        description: item.description || ""
      });
      setIsAdded(true);
      setCount(1);
      setTimeout(() => setIsAdded(false), 2000);
    }
  };

  const increment = () => {
    if (!item) return;
    
    const newCount = count + 1;
    setCount(newCount);
    
    if (newCount === 1) {
      addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        description: item.description || ""
      });
    } else {
      updateQuantity(item.id, newCount);
    }
  };

  const decrement = () => {
    if (!item) return;
    
    const newCount = count > 0 ? count - 1 : 0;
    setCount(newCount);
    updateQuantity(item.id, newCount);
  };

  if (!item) return null;

  return (
    <div className={`${darkMode && "dark" }`}>
    <div className="w-full min-h-screen py-40 px-4 sm:px-6 md:px-10 lg:px-20 xl:px-40 flex justify-center items-start bg-[var(--bg-light)] dark:bg-[var(--bg-dark)]">
      <div className="bg-[var(--bg-light)] dark:bg-[var(--card-bg)] flex flex-col md:flex-row gap-8 p-4 sm:p-6 md:p-8 rounded-xl w-full max-w-6xl relative shadow-[0px_0px_70px_2px_rgba(0,_0,_0,_0.1)] overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-2 right-3 cursor-pointer hover:text-orange-600 text-2xl sm:text-3xl font-bold text-orange-500 transition-colors z-10"
        >
          ✕
        </button>

        {/* Carousel */}
        <div className="w-full md:w-1/2 h-60 sm:h-72 md:h-auto">
          <Carousel className="w-full h-full">
            <CarouselContent>
              {itemImages.map((image, index) => (
                <CarouselItem key={index} className="h-full">
                  <div className="h-full p-1">
                    <img 
                      src={image} 
                      alt={`${item.name} - image ${index + 1}`} 
                      className="w-full h-full object-cover rounded-md"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext ref={nextButtonRef} className="right-2" />
          </Carousel>
        </div>

        {/* Details */}
        <div className="flex flex-col md:w-1/2 gap-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--text-light)] dark:text-[var(--text-dark)]">
            {item.name}
          </h2>
          <p className="text-base sm:text-lg text-[var(--accent-color)] dark:text-[var(--accent-dark)]">
            Price: ₹{item.price.toFixed(2)}
          </p>
          <p className="text-sm sm:text-lg text-neutral-800 dark:text-neutral-200 flex items-center gap-2">
            Rating: <CiStar className="text-orange-500" /> {item.rating}
          </p>
          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
           {item.description}
          </p>

          <div className="flex justify-between items-center px-1 xs:px-3 px-4 py-2 rounded-4xl w-[25%] xs:w-[35%] border border-orange-500 dark:border-orange-300">
        <button 
          className="text-md xs:text-base cursor-pointer text-black dark:text-[var(--text-dark)]" 
          onClick={decrement}
          aria-label="Decrease quantity"
        >
          <FiMinus/>
        </button>  
        <h1 className="text-xl font-semibold xs:text-base text-black dark:text-[var(--text-dark)]">
          {count}
        </h1>
        <button 
          className="text-md xs:text-base cursor-pointer text-black dark:text-[var(--text-dark)]" 
          onClick={increment}
          aria-label="Increase quantity"
        >
          <FiPlus />
        </button>   
      </div>
          
          <button 
            className={`mt-8 sm:mt-10 text-lg sm:text-xl ${
              isAdded 
                ? 'bg-green-500 hover:bg-green-600' 
                : 'bg-orange-500 hover:bg-orange-600'
            } text-white transition-all py-2 rounded-full flex items-center justify-center gap-2`}
            onClick={handleAddToCart}
          >
            {isAdded ? (
              <>
                <FiCheck className="text-xl" />
                Added
              </>
            ) : (
              "Add to Cart"
            )}
          </button>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Item;
