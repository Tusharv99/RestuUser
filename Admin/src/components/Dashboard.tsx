import { useRestaurant } from '../context/RestaurantContext';
import { AddItemForm } from './AddItemForm';
import orders from '../data/orders.json';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = {
  success: '#4ade80', // green
  pending: '#facc15', // yellow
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
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-gray-800 mb-10 text-center font-serif">Dashboard</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card title="Total Menu Items" value={menuItems.length} color="blue" />
          <Card title="Total Orders" value={totalOrders} color="orange" />
          <Card title="Total Revenue" value={`₹${totalRevenue.toFixed(2)}`} color="green" />
        </div>

        {/* Pie Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <PieChartCard title="Payment Status" data={paymentStats} />
          <PieChartCard title="Delivery Status" data={deliveryStats} />
        </div>
      </div>
    </div>
  );
};

const Card = ({ title, value, color }) => (
  <div className={`bg-${color}-50 p-6 rounded-xl shadow-sm`}>
    <h2 className={`text-md font-medium text-${color}-800`}>{title}</h2>
    <p className={`text-3xl font-bold text-${color}-600 mt-2`}>{value}</p>
  </div>
);

const PieChartCard = ({ title, data }) => (
  <div className="bg-white rounded-xl shadow-md p-6">
    <h2 className="text-lg font-semibold text-gray-700 mb-4">{title}</h2>
    <ResponsiveContainer width="100%" height={400}>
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
);
