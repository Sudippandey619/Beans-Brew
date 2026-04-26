import { motion } from 'framer-motion';
import {
  Shield,
  Users,
  Settings,
  Activity,
  Server,
  Database,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const platformStats = [
  { label: 'Total Users', value: '12,456', icon: Users, change: '+15%' },
  { label: 'Active Admins', value: '8', icon: Shield, change: '+2' },
  { label: 'Server Uptime', value: '99.9%', icon: Server, change: 'Healthy' },
  { label: 'Database Size', value: '2.4 GB', icon: Database, change: '+120 MB' },
];

const activityData = [
  { date: 'Week 1', orders: 450, revenue: 8500 },
  { date: 'Week 2', orders: 520, revenue: 9800 },
  { date: 'Week 3', orders: 480, revenue: 9200 },
  { date: 'Week 4', orders: 620, revenue: 12400 },
];

const categoryData = [
  { name: 'Hot Drinks', value: 45, color: 'hsl(25, 65%, 35%)' },
  { name: 'Cold Drinks', value: 30, color: 'hsl(150, 25%, 45%)' },
  { name: 'Snacks', value: 25, color: 'hsl(30, 70%, 50%)' },
];

const adminActivity = [
  {
    admin: 'John Doe',
    action: 'Updated product pricing',
    time: '5 minutes ago',
    type: 'edit',
  },
  {
    admin: 'Sarah Admin',
    action: 'Processed order #BNB-456',
    time: '15 minutes ago',
    type: 'order',
  },
  {
    admin: 'Mike Manager',
    action: 'Added new product',
    time: '1 hour ago',
    type: 'create',
  },
  {
    admin: 'John Doe',
    action: 'Modified system settings',
    time: '2 hours ago',
    type: 'settings',
  },
];

const SuperAdminDashboard = () => {
  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Shield className="w-8 h-8 text-primary" />
          <h1 className="font-display text-3xl font-bold">Super Admin Dashboard</h1>
        </div>
        <p className="text-muted-foreground">
          Complete system oversight and platform analytics
        </p>
      </div>

      {/* Platform Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {platformStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card rounded-xl p-6 shadow-card"
          >
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <span className="text-sm font-medium text-sage">{stat.change}</span>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Platform Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-xl p-6 shadow-card"
        >
          <h2 className="font-display text-lg font-semibold mb-6">
            Platform Activity
          </h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(35, 20%, 85%)" />
                <XAxis dataKey="date" stroke="hsl(25, 20%, 45%)" fontSize={12} />
                <YAxis stroke="hsl(25, 20%, 45%)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(40, 25%, 95%)',
                    border: '1px solid hsl(35, 20%, 85%)',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="orders" fill="hsl(25, 65%, 35%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Category Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card rounded-xl p-6 shadow-card"
        >
          <h2 className="font-display text-lg font-semibold mb-6">
            Sales by Category
          </h2>
          <div className="h-[300px] flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(40, 25%, 95%)',
                    border: '1px solid hsl(35, 20%, 85%)',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3">
              {categoryData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm">{item.name}</span>
                  <span className="text-sm font-semibold ml-auto">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Admin Activity Log */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-card rounded-xl shadow-card"
      >
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">
            Admin Activity Summary
          </h2>
          <Activity className="w-5 h-5 text-muted-foreground" />
        </div>
        <div className="divide-y divide-border">
          {adminActivity.map((activity, index) => (
            <div
              key={index}
              className="p-4 flex items-center gap-4 hover:bg-muted/30 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                {activity.admin
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <div className="flex-1">
                <p className="font-medium">{activity.admin}</p>
                <p className="text-sm text-muted-foreground">{activity.action}</p>
              </div>
              <span className="text-xs text-muted-foreground">{activity.time}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-card rounded-xl p-6 shadow-card border-l-4 border-primary"
        >
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">Manage Admins</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Add, edit, or remove admin accounts and permissions
          </p>
          <a href="/admin/admins" className="text-primary text-sm font-medium hover:underline">
            Go to Admin Management →
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-card rounded-xl p-6 shadow-card border-l-4 border-sage"
        >
          <div className="flex items-center gap-3 mb-2">
            <Settings className="w-5 h-5 text-sage" />
            <h3 className="font-semibold">System Settings</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Configure payment, tax, and delivery settings
          </p>
          <a href="/admin/settings" className="text-sage text-sm font-medium hover:underline">
            Go to Settings →
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-card rounded-xl p-6 shadow-card border-l-4 border-caramel"
        >
          <div className="flex items-center gap-3 mb-2">
            <AlertTriangle className="w-5 h-5 text-caramel" />
            <h3 className="font-semibold">Audit Logs</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            View login history and action logs
          </p>
          <a href="/admin/logs" className="text-caramel text-sm font-medium hover:underline">
            View Logs →
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
