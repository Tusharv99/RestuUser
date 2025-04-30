import { FiPlus, FiMinus, FiX, FiChevronDown } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

type PortionOption = {
  name: 'Small' | 'Medium' | 'Large';
  multiplier: number;
};

interface CartProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}


const CartPage :React.FC<CartProps> = ({ darkMode }) => {
  const navigate = useNavigate();
  const [showPortionDropdown, setShowPortionDropdown] = useState<Record<number, boolean>>({});
  
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    updateItemPortion,
    totalPrice, 
    isCartOpen, 
    toggleCart,
    isCartLoading
  } = useCart();

  const portionOptions: PortionOption[] = [
    { name: 'Small', multiplier: 0.7 },
    { name: 'Medium', multiplier: 1 },
    { name: 'Large', multiplier: 1.3 }
  ];

  const togglePortionDropdown = (itemId: number) => {
    setShowPortionDropdown(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const handlePortionSelect = (itemId: number, portionName: PortionOption['name'], priceMultiplier: number) => {
    updateItemPortion(itemId, portionName, priceMultiplier);
    setShowPortionDropdown(prev => ({
      ...prev,
      [itemId]: false
    }));
  };

  if (!isCartOpen) return null;

  return (
    <div className={`${darkMode && "dark"}`}>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex items-center justify-center min-h-screen pt-10 xs:pt-15 sm:pt-16 px-2 xs:px-3 sm:px-4 pb-10 xs:pb-16 sm:pb-20 text-center sm:block sm:p-0">
          {isCartLoading && (
            <div className="fixed inset-0 flex items-center justify-center z-50 bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] bg-opacity-30">
              <div className="animate-spin rounded-full h-10 xs:h-12 w-10 xs:w-12 border-b-2 border-orange-500"></div>
            </div>
          )}
          
          <div className="fixed inset-0 transition-opacity" aria-hidden="true">
            <div 
              className="absolute inset-0 backdrop-filter backdrop-blur-lg" 
              onClick={toggleCart}>
            </div>
          </div>

          <div className="inline-block align-bottom rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full max-w-[95%] xs:max-w-md">
            <div className="bg-[var(--bg-light)] dark:bg-[var(--bg-dark)] px-3 xs:px-4 sm:px-6 pt-4 xs:pt-5 pb-3 xs:pb-4">
              <div className="flex justify-between items-center mb-3 xs:mb-4">
                <h3 className="text-xl xs:text-2xl font-bold text-[var(--label)] dark:text-[var(--text-dark)]">
                  Your Cart
                </h3>
                <button 
                  onClick={toggleCart}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <FiX className="h-5 xs:h-6 w-5 xs:w-6" />
                </button>
              </div>

              <div className="min-h-48 xs:min-h-56 sm:min-h-64 flex flex-col">
                {cartItems.length === 0 ? (
                  <div className="flex-grow flex items-center justify-center py-6 xs:py-8">
                    <div className="text-center">
                      <p className="text-gray-500 mb-2 dark:text-[var(--text-dark)] text-sm xs:text-base">
                        Your cart is empty
                      </p>
                      <p className="text-gray-400 text-xs xs:text-sm dark:text-[var(--text-dark)]">
                        Add items to get started
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="max-h-[50vh] xs:max-h-[55vh] sm:max-h-96 overflow-y-auto pr-1 xs:pr-2 space-y-3 xs:space-y-4 flex-grow">
                      {cartItems.map(item => (
                        <div key={item.id} className="flex flex-col border-b pb-3 xs:pb-4">
                          <div className="flex items-center justify-between gap-2 xs:gap-3">
                            <div className="flex items-center flex-1 min-w-0">
                              <img 
                                src={item.image} 
                                alt={item.name} 
                                className="w-12 xs:w-14 sm:w-16 h-12 xs:h-14 sm:h-16 object-cover rounded-md mr-2 xs:mr-3 sm:mr-4"
                              />
                              <div className="min-w-0">
                                <h4 className="font-medium text-[var(--label)] dark:text-[var(--text-dark)] text-sm xs:text-base truncate">
                                  {item.name}
                                </h4>
                                <p className="text-[var(--accent-color)] font-semibold dark:text-orange-200 text-sm xs:text-base">
                                    ₹{item.price ? item.price.toFixed(2) : '0.00'}
                                 </p>
                                
                                <div className="relative mt-1">
                                  <button
                                    type="button"
                                    className="flex items-center text-xs xs:text-sm bg-gray-50 hover:bg-gray-100 px-2 xs:px-3 py-1 rounded-md transition-colors duration-150 border border-gray-200"
                                    onClick={() => togglePortionDropdown(item.id)}
                                  >
                                    <span className="mr-1 font-medium truncate">{item.portion || 'Medium'}</span>
                                    <FiChevronDown className={`ml-1 transform transition-transform duration-200 ${showPortionDropdown[item.id] ? 'rotate-180' : ''}`} />
                                  </button>
                                  
                                  {showPortionDropdown[item.id] && (
                                    <div className="absolute z-50 mt-1 w-32 xs:w-40 bg-[var(--bg-light)] shadow-lg rounded-md py-1 border border-gray-100 transform transition-all duration-200 ease-in-out">
                                      {portionOptions.map((option) => (
                                        <button
                                          key={option.name}
                                          className={`block w-full text-left px-3 xs:px-4 py-1 xs:py-2 text-xs xs:text-sm hover:bg-orange-50 transition-colors duration-150 ${item.portion === option.name ? 'bg-orange-50 text-[var(--accent-color)] font-medium' : 'text-[var(--label)]'}`}
                                          onClick={() => handlePortionSelect(item.id, option.name, option.multiplier)}
                                        >
                                          <div className="flex justify-between items-center">
                                            <span>{option.name}</span>
                                            <span className="text-2xs xs:text-xs text-gray-500">
                                              {option.multiplier < 1 ? '-30%' : option.multiplier > 1 ? '+30%' : 'Base'}
                                            </span>
                                          </div>
                                        </button>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex items-center">
                              <div className="flex items-center">
                                <button 
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="p-1 text-gray-500 hover:text-[var(--accent-color)] dark:text-[var(--text-dark)]"
                                >
                                  <FiMinus className="h-3 xs:h-4 w-3 xs:w-4" />
                                </button>
                                <span className="mx-1 xs:mx-2 w-6 xs:w-8 text-center text-sm xs:text-base dark:text-[var(--text-dark)]">
                                  {item.quantity}
                                </span>
                                <button 
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="p-1 text-gray-500 hover:text-[var(--accent-color)] dark:text-[var(--text-dark)]"
                                >
                                  <FiPlus className="h-3 xs:h-4 w-3 xs:w-4" />
                                </button>
                              </div>
                              <button 
                                onClick={() => removeFromCart(item.id)}
                                className="ml-2 xs:ml-3 sm:ml-4 border border-red-300 rounded-full p-1 xs:p-2 items-center text-gray-400 hover:text-red-500"
                              >
                                <FiX className="h-3 xs:h-4 w-3 xs:w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="border-t pt-3 xs:pt-4 mt-3 xs:mt-4">
                <div className="flex justify-between text-base xs:text-lg font-bold">
                  <span className='text-[var(--text-light)] dark:text-[var(--text-dark)]'>Total:</span>
                  <span className='text-[var(--text-light)] dark:text-[var(--text-dark)]'>₹{totalPrice.toFixed(2)}</span>
                </div>
                <button 
                  onClick={() => {
                    toggleCart();
                    navigate('/checkout');
                  }}
                  disabled={cartItems.length === 0}
                  className={`mt-3 xs:mt-4 w-full py-2 xs:py-3 rounded-md transition-all duration-200 text-sm xs:text-base ${
                    cartItems.length === 0 
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                      : 'bg-orange-500 text-white hover:bg-orange-600'
                  }`}
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;