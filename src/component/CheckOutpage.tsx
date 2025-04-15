// src/components/CheckoutPage.tsx
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { FiShoppingCart } from "react-icons/fi";


const CheckoutPage = ({ darkMode, toggleDarkMode }) => {
  const { cartItems, totalPrice } = useCart();
      const { totalItems, toggleCart } = useCart();
  
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    email: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle order submission here
    console.log('Order submitted:', { formData, paymentMethod, cartItems });
    // You would typically send this to your backend
  };

  return (
    <div className={`${darkMode && "dark" }`}>
    <div className=" bg-white dark:bg-slate-900 pt-30 px-40 ">
    
      <h1 className="text-3xl font-bold mb-8 text-black dark:text-white">Checkout</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Left Column - Order Summary */}
        <div className="bg-white dark:bg-neutral-900 rounded-lg shadow-md p-6 h-fit sticky top-4">
          <h2 className="text-xl font-semibold mb-4 dark:text-white">Order Summary</h2>
          
          <div className="space-y-4 mb-6">
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between border-b pb-2">
                <div>
                  <p className="font-medium dark:text-white">{item.name} × {item.quantity}</p>
                </div>
                <p className="text-orange-500 dark:text-orange-300">₹{(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between text-lg font-bold mb-6">
              <span className='dark:text-white'>Total:</span>
              <span className='dark:text-white'>₹{totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Right Column - Address and Payment */}
        <div className="bg-white dark:bg-neutral-900 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4 dark:text-white">Shipping Information</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 mb-1 dark:text-white">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border dark:text-white rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1 dark:text-white">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full px-4 py-2 dark:text-white border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-1 dark:text-white">City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 dark:text-white border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1 dark:text-white">State</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 dark:text-white border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-1 dark:text-white">ZIP Code</label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 dark:text-white border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1 dark:text-white">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 dark:text-white border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-1 dark:text-white">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 dark:text-white border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>

            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-4 dark:text-white">Payment Method</h2>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="card"
                    name="payment"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="h-4 w-4 dark:text-white text-orange-500 focus:ring-orange-500"
                  />
                  <label htmlFor="card" className="ml-2 block text-gray-700 dark:text-gray-300">
                    Credit/Debit Card
                  </label>
                </div>
                
                {paymentMethod === 'card' && (
                  <div className="ml-6 mt-2 space-y-3">
                    <div>
                      <label className="block text-gray-700 mb-1 dark:text-white">Card Number</label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 dark:text-white py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-700 mb-1 dark:text-white">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full px-4 dark:text-white py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 mb-1 dark:text-white">CVV</label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full px-4 dark:text-white py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center">
                  <input
                    type="radio"
                    id="cash"
                    name="payment"
                    checked={paymentMethod === 'cash'}
                    onChange={() => setPaymentMethod('cash')}
                    className="h-4 w-4 dark:text-white text-orange-500 focus:ring-orange-500"
                  />
                  <label htmlFor="cash" className="ml-2 block text-gray-700 dark:text-white">
                    Cash on Delivery
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-3 rounded-md hover:bg-orange-600 transition font-medium"
              >
                Place Order
              </button>
              <Link
                to="/"
                className="block text-center text-orange-500 dark:text-orange-300 hover:text-orange-600 mt-4"
              >
                Back to Menu
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
    </div>
  );
};

export default CheckoutPage;