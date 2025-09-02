import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { LuLineChart, LuBarChart2, LuPieChart } from 'react-icons/lu';

// Mock data for demonstration purposes
const salesData = [
  { name: 'Jan', 'Total Sales': 4000, 'Units Sold': 2400 },
  { name: 'Feb', 'Total Sales': 3000, 'Units Sold': 1398 },
  { name: 'Mar', 'Total Sales': 2000, 'Units Sold': 9800 },
  { name: 'Apr', 'Total Sales': 2780, 'Units Sold': 3908 },
  { name: 'May', 'Total Sales': 1890, 'Units Sold': 4800 },
  { name: 'Jun', 'Total Sales': 2390, 'Units Sold': 3800 },
  { name: 'Jul', 'Total Sales': 3490, 'Units Sold': 4300 },
];

const inventoryData = [
  { product: 'T-Shirts', stock: 150, reorderLevel: 50 },
  { product: 'Shoes', stock: 75, reorderLevel: 20 },
  { product: 'Jeans', stock: 250, reorderLevel: 100 },
  { product: 'Jackets', stock: 45, reorderLevel: 15 },
];

const pieData = [
  { name: 'Product A', value: 400 },
  { name: 'Product B', value: 300 },
  { name: 'Product C', value: 300 },
  { name: 'Product D', value: 200 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const DashboardCard = ({ title, children }) => (
  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 transition-transform transform hover:scale-105">
    <h3 className="text-xl font-semibold text-gray-800 mb-4">{title}</h3>
    <div className="h-64">
      {children}
    </div>
  </div>
);

const App = () => {
  const [data, setData] = useState(salesData);
  const [loading, setLoading] = useState(false);

  // Function to simulate fetching real data from an API
  const fetchData = async () => {
    setLoading(true);
    // In a real application, you would make a fetch call to your Django API here.
    // Example: const response = await fetch('/api/sales-data/');
    // For now, we use a simple timeout to simulate loading.
    setTimeout(() => {
      setData(salesData);
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="font-sans antialiased text-gray-900 bg-gray-50 min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-gray-900 text-white p-4 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold">E-CommV Dashboard</h1>
          <nav>
            <ul className="flex space-x-4">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Dashboard</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Products</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Analytics</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Reports</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2 leading-tight">
            Sales & Inventory Overview
          </h1>
          <p className="text-lg text-gray-500 mb-12">
            Real-time insights for sales, inventory, and business performance.
          </p>

          {loading ? (
            <div className="flex items-center justify-center h-96">
              <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Sales Performance Card */}
              <DashboardCard title="Monthly Sales Performance">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip contentStyle={{ borderRadius: '12px', borderColor: '#e5e7eb' }} />
                    <Legend />
                    <Line type="monotone" dataKey="Total Sales" stroke="#4c51bf" strokeWidth={2} activeDot={{ r: 8 }} />
                    <Line type="monotone" dataKey="Units Sold" stroke="#38a169" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </DashboardCard>

              {/* Product Mix Card */}
              <DashboardCard title="Product Sales Mix">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '12px', borderColor: '#e5e7eb' }} />
                  </PieChart>
                </ResponsiveContainer>
              </DashboardCard>

              {/* Inventory Status Card */}
              <DashboardCard title="Current Inventory Status">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={inventoryData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="product" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip contentStyle={{ borderRadius: '12px', borderColor: '#e5e7eb' }} />
                    <Legend />
                    <Bar dataKey="stock" fill="#8884d8" name="Current Stock" />
                    <Bar dataKey="reorderLevel" fill="#ef4444" name="Reorder Level" />
                  </BarChart>
                </ResponsiveContainer>
              </DashboardCard>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 p-4 text-center text-sm mt-8">
        <div className="max-w-7xl mx-auto">
          <p>&copy; {new Date().getFullYear()} E-CommV. All rights reserved. Built by <a href="https://veydaszn.github.io/veyda" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">Veydaszn</a>.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
