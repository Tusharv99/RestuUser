import { useRestaurant } from '../context/RestaurantContext';
import { AddItemForm } from './AddItemForm';

export const Dashboard = () => {
  const { menuItems } = useRestaurant();

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-gray-800 mb-8 text-center font-serif">Dashboard</h1>
        
        <div className="grid grid-cols-1 gap-8 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Restaurant Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-blue-800">Total Menu Items</h3>
                <p className="text-2xl font-bold text-blue-600">{menuItems.length}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-green-800">Average Price</h3>
                <p className="text-2xl font-bold text-green-600">
                ₹{(menuItems.reduce((sum, item) => sum + item.price, 0) / (menuItems.length || 1)).toFixed(2)}
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-purple-800">Average Rating</h3>
                <p className="text-2xl font-bold text-purple-600">
                  {(menuItems.reduce((sum, item) => sum + item.rating, 0) / (menuItems.length || 1)).toFixed(1)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Add Item Form below statistics */}
        {/* <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Add New Menu Item</h2>
          <AddItemForm />
        </div> */}
      </div>
    </div>
  );
};