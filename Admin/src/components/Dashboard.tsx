import { useRestaurant } from '../context/RestaurantContext';
import orders from '../data/orders.json';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = {
  success: '#4ade80',
  pending: '#facc15',
};

export const Dashboard = () => {
  const { menuItems } = useRestaurant();

  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + Number(order.price), 0);

  const paymentStats = [
    { name: 'Success', value: orders.filter(o => o.paymentStatus === 'success').length },
    { name: 'Pending', value: orders.filter(o => o.paymentStatus === 'pending').length }
  ];

  const deliveryStats = [
    { name: 'Success', value: orders.filter(o => o.deliveryStatus === 'success').length },
    { name: 'Pending', value: orders.filter(o => o.deliveryStatus === 'pending').length }
  ];

  return (
    <div className="md:pl-64">
      <div className="p-4 sm:p-6 md:p-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-6 md:mb-10 text-center font-serif">
          Dashboard
        </h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 md:mb-10">
          <Card title="Total Menu Items" value={menuItems.length} color="blue" />
          <Card title="Total Orders" value={totalOrders} color="orange" />
          <Card title="Total Revenue" value={`₹${totalRevenue.toFixed(2)}`} color="green" />
        </div>

        {/* Pie Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          <PieChartCard title="Payment Status" data={paymentStats} />
          <PieChartCard title="Delivery Status" data={deliveryStats} />
        </div>
      </div>
    </div>
  );
};

const Card = ({ title, value, color }) => {
  const colorClasses = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-800', value: 'text-blue-600' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-800', value: 'text-orange-600' },
    green: { bg: 'bg-green-50', text: 'text-green-800', value: 'text-green-600' },
  };

  return (
    <div className={`${colorClasses[color].bg} p-4 sm:p-6 rounded-xl shadow-sm`}>
      <h2 className={`text-sm sm:text-md font-medium ${colorClasses[color].text}`}>{title}</h2>
      <p className={`text-2xl sm:text-3xl font-bold ${colorClasses[color].value} mt-2`}>{value}</p>
    </div>
  );
};

const PieChartCard = ({ title, data }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 sm:p-6">
    <h2 className="text-md sm:text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3 sm:mb-4">
      {title}
    </h2>
    <div className="h-[300px] sm:h-[350px] md:h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={50}
            outerRadius={80}
            label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.name.toLowerCase()]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  </div>
);