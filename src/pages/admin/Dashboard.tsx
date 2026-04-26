import { motion } from 'framer-motion';
import {
  DollarSign,
  ShoppingBag,
  Clock,
  Users,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

const stats = [
  {
    label: 'Total Revenue',
    value: '$12,456',
    change: '+12.5%',
    positive: true,
    icon: DollarSign,
  },
  {
    label: 'Total Orders',
    value: '324',
    change: '+8.2%',
    positive: true,
    icon: ShoppingBag,
  },
  {
    label: 'Pending Orders',
    value: '12',
    change: '-3.1%',
    positive: true,
    icon: Clock,
  },
  {
    label: 'Customers Today',
    value: '89',
    change: '+15.3%',
    positive: true,
    icon: Users,
  },
];

const revenueData = [
  { name: 'Mon', revenue: 1200, orders: 45 },
  { name: 'Tue', revenue: 1800, orders: 62 },
  { name: 'Wed', revenue: 1400, orders: 48 },
  { name: 'Thu', revenue: 2200, orders: 78 },
  { name: 'Fri', revenue: 2800, orders: 95 },
  { name: 'Sat', revenue: 3200, orders: 110 },
  { name: 'Sun', revenue: 2600, orders: 88 },
];

const recentOrders = [
  { id: 'BNB-001', customer: 'Sarah M.', items: 3, total: 18.50, status: 'pending' },
  { id: 'BNB-002', customer: 'James W.', items: 2, total: 12.00, status: 'preparing' },
  { id: 'BNB-003', customer: 'Emma C.', items: 5, total: 32.50, status: 'delivered' },
  { id: 'BNB-004', customer: 'Mike R.', items: 1, total: 5.50, status: 'preparing' },
  { id: 'BNB-005', customer: 'Lisa K.', items: 4, total: 24.00, status: 'pending' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const AdminDashboard = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-display text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            className="bg-card rounded-xl p-6 shadow-card"
          >
            <div className="flex items-start justify-between">
              <div
                className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center"
              >
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div
                className={`flex items-center gap-1 text-sm font-medium ${
                  stat.positive ? 'text-sage' : 'text-destructive'
                }`}
              >
                {stat.positive ? (
                  <ArrowUpRight className="w-4 h-4" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" />
                )}
                {stat.change}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-xl p-6 shadow-card"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-lg font-semibold">Revenue Overview</h2>
            <div className="flex items-center gap-2 text-sm text-sage">
              <TrendingUp className="w-4 h-4" />
              <span>+24.5% this week</span>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(25, 65%, 35%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(25, 65%, 35%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(35, 20%, 85%)" />
                <XAxis dataKey="name" stroke="hsl(25, 20%, 45%)" fontSize={12} />
                <YAxis stroke="hsl(25, 20%, 45%)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(40, 25%, 95%)',
                    border: '1px solid hsl(35, 20%, 85%)',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="hsl(25, 65%, 35%)"
                  strokeWidth={2}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Orders Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-xl p-6 shadow-card"
        >
          <h2 className="font-display text-lg font-semibold mb-6">
            Orders Trend
          </h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(35, 20%, 85%)" />
                <XAxis dataKey="name" stroke="hsl(25, 20%, 45%)" fontSize={12} />
                <YAxis stroke="hsl(25, 20%, 45%)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(40, 25%, 95%)',
                    border: '1px solid hsl(35, 20%, 85%)',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="orders"
                  stroke="hsl(150, 25%, 45%)"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(150, 25%, 45%)', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Recent Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-card rounded-xl shadow-card overflow-hidden"
      >
        <div className="p-6 border-b border-border">
          <h2 className="font-display text-lg font-semibold">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">
                  Order ID
                </th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">
                  Customer
                </th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">
                  Items
                </th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">
                  Total
                </th>
                <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium">{order.id}</td>
                  <td className="px-6 py-4 text-sm">{order.customer}</td>
                  <td className="px-6 py-4 text-sm">{order.items} items</td>
                  <td className="px-6 py-4 text-sm font-medium">
                    ${order.total.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`badge-status ${
                        order.status === 'pending'
                          ? 'badge-pending'
                          : order.status === 'preparing'
                          ? 'badge-preparing'
                          : 'badge-delivered'
                      }`}
                    >
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
