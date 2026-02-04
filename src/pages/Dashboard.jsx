import { useState, useEffect } from "react";
import { 
  Users, 
  Package, 
  ShoppingCart, 
  TrendingUp, 
  Activity,
  AlertCircle,
  CheckCircle,
  Clock
} from "lucide-react";
import { useAuth } from "../providers/AuthProvider";

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    users: { total: 0, active: 0, pending: 0 },
    products: { total: 0, active: 0, outOfStock: 0 },
    orders: { total: 0, pending: 0, completed: 0 },
    revenue: { total: 0, thisMonth: 0, growth: 0 }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - replace with actual API calls
    setTimeout(() => {
      setStats({
        users: { total: 1247, active: 1156, pending: 91 },
        products: { total: 3456, active: 3234, outOfStock: 222 },
        orders: { total: 8901, pending: 45, completed: 8856 },
        revenue: { total: 2456789, thisMonth: 234567, growth: 12.5 }
      });
      setLoading(false);
    }, 1000);
  }, []);

  const StatCard = ({ title, value, subtitle, icon: Icon, color = "blue" }) => {
    const colorClasses = {
      blue: "bg-blue-500 text-blue-600",
      green: "bg-green-500 text-green-600", 
      yellow: "bg-yellow-500 text-yellow-600",
      red: "bg-red-500 text-red-600"
    };

    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {title}
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {loading ? "..." : value}
            </p>
            {subtitle && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {subtitle}
              </p>
            )}
          </div>
          <div className={`p-3 rounded-full bg-opacity-10 ${colorClasses[color]}`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </div>
    );
  };

  const RecentActivity = () => {
    const activities = [
      { id: 1, type: "user", message: "New user registered", time: "2 minutes ago", icon: Users },
      { id: 2, type: "order", message: "Order #12345 completed", time: "5 minutes ago", icon: CheckCircle },
      { id: 3, type: "product", message: "Product inventory updated", time: "10 minutes ago", icon: Package },
      { id: 4, type: "alert", message: "Low stock alert for SKU-789", time: "15 minutes ago", icon: AlertCircle },
    ];

    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Recent Activity
        </h3>
        <div className="space-y-4">
          {activities.map((activity) => {
            const Icon = activity.icon;
            return (
              <div key={activity.id} className="flex items-center gap-3">
                <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full">
                  <Icon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900 dark:text-white">
                    {activity.message}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {activity.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Here's what's happening with your admin panel today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Users"
          value={stats.users.total.toLocaleString()}
          subtitle={`${stats.users.active} active, ${stats.users.pending} pending`}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Products"
          value={stats.products.total.toLocaleString()}
          subtitle={`${stats.products.outOfStock} out of stock`}
          icon={Package}
          color="green"
        />
        <StatCard
          title="Orders"
          value={stats.orders.total.toLocaleString()}
          subtitle={`${stats.orders.pending} pending`}
          icon={ShoppingCart}
          color="yellow"
        />
        <StatCard
          title="Revenue"
          value={`$${(stats.revenue.total / 1000000).toFixed(1)}M`}
          subtitle={`+${stats.revenue.growth}% this month`}
          icon={TrendingUp}
          color="green"
        />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentActivity />
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 text-left border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <Users className="w-6 h-6 text-blue-600 mb-2" />
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                Add User
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Create new user account
              </div>
            </button>
            
            <button className="p-4 text-left border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <Package className="w-6 h-6 text-green-600 mb-2" />
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                Add Product
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Create new product
              </div>
            </button>
            
            <button className="p-4 text-left border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <Activity className="w-6 h-6 text-purple-600 mb-2" />
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                View Reports
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Analytics & insights
              </div>
            </button>
            
            <button className="p-4 text-left border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <Clock className="w-6 h-6 text-orange-600 mb-2" />
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                Pending Approvals
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {stats.orders.pending} items waiting
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}