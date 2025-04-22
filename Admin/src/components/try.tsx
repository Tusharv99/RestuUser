import { useRestaurant } from '../context/RestaurantContext';
import { FiPackage, FiDollarSign, FiStar, FiClock, FiTrendingUp, FiUsers } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Sample data for the chart
const salesData = [
  { name: 'Mon', sales: 12 },
  { name: 'Tue', sales: 19 },
  { name: 'Wed', sales: 15 },
  { name: 'Thu', sales: 28 },
  { name: 'Fri', sales: 32 },
  { name: 'Sat', sales: 40 },
  { name: 'Sun', sales: 35 },
];
export const Dashboard = () => {
  const { menuItems } = useRestaurant();
  
  // Calculate metrics - FIXED VERSION
  const totalItems = menuItems.length;
  const averagePrice = (menuItems.reduce((sum, item) => sum + item.price, 0) / (totalItems || 1));
  const popularItems = [...menuItems].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 3);
  const averageRating = (menuItems.reduce((sum, item) => sum + (item.rating || 0), 0) / (totalItems || 1));
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-boldtext-[var(--label)]">Dashboard Overview</h1>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors">
            Generate Report
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Menu Items */}
          <div className="bg-[var(--bg-light)] p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Menu Items</p>
                <h3 className="text-2xl font-bold mt-1">{totalItems}</h3>
              </div>
              <div className="p-3 rounded-full bg-blue-50 text-blue-500">
                <FiPackage size={20} />
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-2">+2 from last week</p>
          </div>

          {/* Average Price */}
          <div className="bg-[var(--bg-light)] p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Avg. Price</p>
                <h3 className="text-2xl font-bold mt-1">₹{averagePrice.toFixed(2)}</h3>
              </div>
              <div className="p-3 rounded-full bg-green-50 text-green-500">
                <FiDollarSign size={20} />
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-2">+5% from last month</p>
          </div>

          {/* Average Rating */}
          <div className="bg-[var(--bg-light)] p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Avg. Rating</p>
                <h3 className="text-2xl font-bold mt-1">{averageRating.toFixed(1)}/5</h3>
              </div>
              <div className="p-3 rounded-full bg-yellow-50 text-yellow-500">
                <FiStar size={20} />
              </div>
            </div>
            <div className="flex items-center mt-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <FiStar 
                    key={i} 
                    size={14} 
                    className={i < Math.floor(averageRating) ? "text-yellow-400" : "text-gray-300"} 
                    fill={i < Math.floor(averageRating) ? "#facc15" : "none"}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-400 ml-2">({totalItems} items)</span>
            </div>
          </div>

          {/* Preparation Time */}
          <div className="bg-[var(--bg-light)] p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Avg. Prep Time</p>
                <h3 className="text-2xl font-bold mt-1">15 min</h3>
              </div>
              <div className="p-3 rounded-full bg-purple-50 text-purple-500">
                <FiClock size={20} />
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-2">Most items: 10-20 min</p>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sales Chart */}
          <div className="bg-[var(--bg-light)] p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Weekly Sales Performance</h2>
              <select className="text-sm border border-gray-200 rounded-md px-3 py-1">
                <option>This Week</option>
                <option>Last Week</option>
                <option>This Month</option>
              </select>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="sales" fill="#F97316" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Popular Items */}
          <div className="bg-[var(--bg-light)] p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-6">Top Rated Items</h2>
            <div className="space-y-4">
              {popularItems.map((item, index) => (
                <div key={item.id} className="flex items-center">
                  <div className="w-10 h-10 rounded-md bg-gray-100 flex items-center justify-center mr-4">
                    <span className="text-xs text-gray-500">IMG</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">{item.name}</h4>
                    <div className="flex items-center">
                      <FiStar size={14} className="text-yellow-400" fill="#facc15" />
                      <span className="text-sm dark:text-[var(--text-secondary)] ml-1">{item.rating?.toFixed(1) || 'N/A'}</span>
                    </div>
                  </div>
                  <div className="text-[var(--accent-color)] font-medium">₹{item.price.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Recent Activity */}
          <div className="bg-[var(--bg-light)] p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {[
                { action: 'New menu item added', time: '2 hours ago' },
                { action: 'Price updated for Pizza Margherita', time: '5 hours ago' },
                { action: '3 new orders received', time: '1 day ago' },
                { action: 'Restaurant information updated', time: '2 days ago' },
              ].map((activity, i) => (
                <div key={i} className="flex items-start">
                  <div className="p-1.5 rounded-full bg-blue-50 text-blue-500 mr-4 mt-0.5">
                    <FiTrendingUp size={14} />
                  </div>
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add New Item */}
          <div className="bg-[var(--bg-light)] p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-6">Add New Menu Item</h2>
            
          </div>
        </div>
      </div>
    </div>
  );
};