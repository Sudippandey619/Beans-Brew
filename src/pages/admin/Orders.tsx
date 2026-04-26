import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Eye, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const orders = [
  {
    id: 'BNB-001',
    customer: 'Sarah Mitchell',
    email: 'sarah@example.com',
    items: [
      { name: 'Cappuccino', qty: 2, price: 9.00 },
      { name: 'Croissant', qty: 1, price: 4.00 },
    ],
    total: 13.00,
    status: 'pending',
    date: '2024-01-15 09:30',
    deliveryType: 'pickup',
  },
  {
    id: 'BNB-002',
    customer: 'James Wilson',
    email: 'james@example.com',
    items: [
      { name: 'Cold Brew', qty: 1, price: 5.00 },
      { name: 'Matcha Latte', qty: 1, price: 5.50 },
    ],
    total: 10.50,
    status: 'preparing',
    date: '2024-01-15 09:45',
    deliveryType: 'delivery',
  },
  {
    id: 'BNB-003',
    customer: 'Emma Chen',
    email: 'emma@example.com',
    items: [
      { name: 'Espresso', qty: 2, price: 6.00 },
    ],
    total: 6.00,
    status: 'delivered',
    date: '2024-01-15 08:15',
    deliveryType: 'pickup',
  },
  {
    id: 'BNB-004',
    customer: 'Mike Roberts',
    email: 'mike@example.com',
    items: [
      { name: 'Iced Oat Latte', qty: 3, price: 16.50 },
      { name: 'Croissant', qty: 2, price: 8.00 },
    ],
    total: 24.50,
    status: 'preparing',
    date: '2024-01-15 10:00',
    deliveryType: 'delivery',
  },
];

const AdminOrders = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<typeof orders[0] | null>(null);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateStatus = (orderId: string, newStatus: string) => {
    console.log(`Updating order ${orderId} to ${newStatus}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Orders</h1>
        <p className="text-muted-foreground mt-1">
          Manage and track all customer orders
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'pending', 'preparing', 'delivered'].map((status) => (
            <Button
              key={status}
              variant={statusFilter === status ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter(status)}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-xl shadow-card overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">
                  Order ID
                </th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">
                  Customer
                </th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">
                  Date
                </th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">
                  Type
                </th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">
                  Total
                </th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">
                  Status
                </th>
                <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredOrders.map((order, index) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-muted/30 transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-medium">{order.id}</td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium">{order.customer}</p>
                      <p className="text-xs text-muted-foreground">{order.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {order.date}
                  </td>
                  <td className="px-6 py-4 text-sm capitalize">{order.deliveryType}</td>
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
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setSelectedOrder(order)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => updateStatus(order.id, 'preparing')}
                          >
                            Mark as Preparing
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => updateStatus(order.id, 'delivered')}
                          >
                            Mark as Delivered
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Cancel Order
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Order Details Modal */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              Order Details
            </DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-lg">{selectedOrder.id}</p>
                  <p className="text-sm text-muted-foreground">{selectedOrder.date}</p>
                </div>
                <span
                  className={`badge-status ${
                    selectedOrder.status === 'pending'
                      ? 'badge-pending'
                      : selectedOrder.status === 'preparing'
                      ? 'badge-preparing'
                      : 'badge-delivered'
                  }`}
                >
                  {selectedOrder.status.charAt(0).toUpperCase() +
                    selectedOrder.status.slice(1)}
                </span>
              </div>

              <div className="border border-border rounded-lg p-4">
                <h4 className="font-medium mb-2">Customer</h4>
                <p className="text-sm">{selectedOrder.customer}</p>
                <p className="text-sm text-muted-foreground">{selectedOrder.email}</p>
                <p className="text-sm text-muted-foreground capitalize mt-1">
                  {selectedOrder.deliveryType}
                </p>
              </div>

              <div className="border border-border rounded-lg p-4">
                <h4 className="font-medium mb-3">Items</h4>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span>
                        {item.qty}x {item.name}
                      </span>
                      <span className="font-medium">${item.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border mt-3 pt-3 flex justify-between font-semibold">
                  <span>Total</span>
                  <span>${selectedOrder.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1">
                  Print Receipt
                </Button>
                <Button className="flex-1">Update Status</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminOrders;
