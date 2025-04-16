import { FiPlus, FiMinus, FiX, FiChevronDown } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

type PortionOption = {
  name: 'Small' | 'Medium' | 'Large';
  multiplier: number;
};

const CartPage = ({ darkMode, toggleDarkMode }) => {
  const navigate = useNavigate();
  const [showPortionDropdown, setShowPortionDropdown] = useState<Record<number, boolean>>({});
  
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    updateItemPortion,
    totalPrice, 
    isCartOpen, 
    toggleCart ,
    isCartLoading
  } = useCart();


  // Define new portion options with adjusted price multipliers
  const portionOptions: PortionOption[] = [
    { name: 'Small', multiplier: 0.7 },  // 30% less than medium
    { name: 'Medium', multiplier: 1 },   // Base price
    { name: 'Large', multiplier: 1.3 }   // 30% more than medium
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
    <div className={`${darkMode && "dark" }`}>
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
      

        {isCartLoading && (
          <div className="fixed inset-0 flex items-center justify-center z-50 bg-white dark:bg-neutral-900 bg-opacity-30">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
          </div>
        )}
        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
          <div 
            className="absolute inset-0 backdrop-filter backdrop-blur-lg" 
            onClick={toggleCart}>
          </div>
        </div>

        <div className="inline-block align-bottom  rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div className="bg-white dark:bg-neutral-900 px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Your Cart</h3>
              <button 
                onClick={toggleCart}
                className="text-gray-400 hover:text-gray-500"
              >
                <FiX className="h-6 w-6" />
              </button>
            </div>

            {/* Fixed height content area */}
            <div className="min-h-64 flex flex-col">
              {cartItems.length === 0 ? (
                <div className="flex-grow flex items-center justify-center py-8">
                  <div className="text-center">
                    <p className="text-gray-500 mb-2 dark:text-white">Your cart is empty</p>
                    <p className="text-gray-400 text-sm dark:text-white">Add items to get started</p>
                  </div>
                </div>
              ) : (
                <>
                  {/* Scrollable area for cart items */}
                  <div className="max-h-96 overflow-y-auto pr-2 space-y-4 flex-grow">
                    {cartItems.map(item => (
                      <div key={item.id} className="flex flex-col border-b pb-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <img 
                              src={item.image} 
                              alt={item.name} 
                              className="w-16 h-16 object-cover rounded-md mr-4"
                            />
                            <div>
                              <h4 className="font-medium text-gray-900 dark:text-white">{item.name}</h4>
                              <p className="text-orange-500 font-semibold dark:text-orange-200">₹{item.price.toFixed(2)}</p>
                              
                              {/* portion  dropdown */}
                              <div className="relative mt-1">
                                <button
                                  type="button"
                                  className="flex items-center text-sm bg-gray-50 hover:bg-gray-100 px-3 py-1 rounded-md transition-colors duration-150 border border-gray-200"
                                  onClick={() => togglePortionDropdown(item.id)}
                                >
                                  <span className="mr-1 font-medium">{item.portion || 'Medium'}</span>
                                  <FiChevronDown className={`ml-1 transform transition-transform duration-200 ${showPortionDropdown[item.id] ? 'rotate-180' : ''}`} />
                                </button>
                                
                                {showPortionDropdown[item.id] && (
                                  <div className="absolute z-50 mt-1 w-40 bg-white shadow-lg rounded-md py-1 border border-gray-100 transform transition-all duration-200 ease-in-out">
                                    {portionOptions.map((option) => (
                                      <button
                                        key={option.name}
                                        className={`block w-full text-left px-4 py-2 text-sm hover:bg-orange-50 transition-colors duration-150 ${item.portion === option.name ? 'bg-orange-50 text-orange-500 font-medium' : 'text-gray-700'}`}
                                        onClick={() => handlePortionSelect(item.id, option.name, option.multiplier)}
                                      >
                                        <div className="flex justify-between items-center">
                                          <span>{option.name}</span>
                                          <span className="text-xs text-gray-500">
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
                          
                          {/* Keep quantity controls in original style but in the same position */}
                          <div className="flex items-center">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1 text-gray-500 hover:text-orange-500 dark:text-white"
                            >
                              <FiMinus />
                            </button>
                            <span className="mx-2 w-8 text-center dark:text-white">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1 text-gray-500 hover:text-orange-500 dark:text-white"
                            >
                              <FiPlus />
                            </button>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="ml-4 border border-red-300 rounded-full p-2 items-center text-gray-400 hover:text-red-500"
                            >
                              <FiX />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Fixed bottom area for total and checkout button - always shown */}
            <div className="border-t pt-4 mt-4">
              <div className="flex justify-between text-lg font-bold">
                <span className='text-black dark:text-white'>Total:</span>
                <span className='text-black dark:text-white'>₹{totalPrice.toFixed(2)}</span>
              </div>
              <button 
                onClick={() => {
                  toggleCart(); // close the cart drawer
                  navigate('/checkout'); // then navigate
                }}
                disabled={cartItems.length === 0}
                className={`mt-4 w-full py-3 rounded-md transition-all duration-200 ${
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