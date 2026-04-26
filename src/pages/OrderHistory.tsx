import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, Clock, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Navigate } from 'react-router-dom';
import { format } from 'date-fns';

interface OrderRow {
  id: string;
  items: any;
  total: number;
  status: string;
  delivery_type: string;
  created_at: string;
}

const statusConfig: Record<string, { icon: React.ReactNode; color: string }> = {
  pending: { icon: <Clock className="w-4 h-4" />, color: 'bg-yellow-100 text-yellow-800' },
  preparing: { icon: <Loader2 className="w-4 h-4 animate-spin" />, color: 'bg-blue-100 text-blue-800' },
  delivered: { icon: <CheckCircle className="w-4 h-4" />, color: 'bg-green-100 text-green-800' },
  cancelled: { icon: <XCircle className="w-4 h-4" />, color: 'bg-red-100 text-red-800' },
};

const OrderHistory = () => {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchOrders = async () => {
      const { data } = await supabase
        .from('orders')
        .select('id, items, total, status, delivery_type, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      setOrders((data as OrderRow[]) || []);
      setLoading(false);
    };
    fetchOrders();
  }, [user]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-16">
        <div className="container-main px-4 md:px-8 max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="font-display text-3xl font-bold mb-8 flex items-center gap-3">
              <Package className="w-8 h-8 text-primary" />
              Order History
            </h1>

            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-12 bg-card rounded-xl shadow-card">
                <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h2 className="font-display text-xl font-semibold mb-2">No orders yet</h2>
                <p className="text-muted-foreground">Your order history will appear here once you place an order.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order, idx) => {
                  const items = Array.isArray(order.items) ? order.items : [];
                  const cfg = statusConfig[order.status] || statusConfig.pending;
                  return (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="bg-card rounded-xl p-5 shadow-card"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <span className="text-xs text-muted-foreground">
                            {format(new Date(order.created_at), 'MMM d, yyyy · h:mm a')}
                          </span>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            #{order.id.slice(0, 8).toUpperCase()}
                          </p>
                        </div>
                        <Badge variant="secondary" className={`${cfg.color} flex items-center gap-1`}>
                          {cfg.icon}
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </Badge>
                      </div>
                      <div className="space-y-1 mb-3">
                        {items.map((item: any, i: number) => (
                          <div key={i} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">
                              {item.quantity}x {item.name}{item.selectedSize ? ` (${item.selectedSize})` : ''}
                            </span>
                            <span>${((item.price || 0) * (item.quantity || 1)).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between items-center border-t border-border pt-3">
                        <Badge variant="outline" className="text-xs capitalize">{order.delivery_type}</Badge>
                        <span className="font-semibold text-primary">${order.total.toFixed(2)}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OrderHistory;
