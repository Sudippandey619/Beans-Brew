import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, MapPin, Plus, Trash2, Save } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Navigate } from 'react-router-dom';

const Profile = () => {
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [fullName, setFullName] = useState('');
  const [addresses, setAddresses] = useState<string[]>([]);
  const [newAddress, setNewAddress] = useState('');
  const [saving, setSaving] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchProfile = async () => {
      const { data } = await supabase
        .from('profiles')
        .select('full_name')
        .eq('id', user.id)
        .single();
      if (data) setFullName(data.full_name || '');
      setLoadingProfile(false);
    };
    fetchProfile();
  }, [user]);

  const handleSaveName = async () => {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase
      .from('profiles')
      .update({ full_name: fullName })
      .eq('id', user.id);
    setSaving(false);
    toast(error
      ? { title: 'Error', description: error.message, variant: 'destructive' }
      : { title: 'Profile updated!' }
    );
  };

  const addAddress = () => {
    if (newAddress.trim()) {
      setAddresses([...addresses, newAddress.trim()]);
      setNewAddress('');
      toast({ title: 'Address added', description: 'Saved locally for this session.' });
    }
  };

  const removeAddress = (index: number) => {
    setAddresses(addresses.filter((_, i) => i !== index));
  };

  if (authLoading || loadingProfile) {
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
        <div className="container-main px-4 md:px-8 max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="font-display text-3xl font-bold mb-8 flex items-center gap-3">
              <User className="w-8 h-8 text-primary" />
              My Profile
            </h1>

            {/* Profile Info */}
            <div className="bg-card rounded-xl p-6 shadow-card mb-6">
              <h2 className="font-display text-lg font-semibold mb-4">Personal Information</h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" value={user.email || ''} disabled className="bg-muted" />
                </div>
                <div>
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your name" />
                </div>
                <Button onClick={handleSaveName} disabled={saving}>
                  <Save className="w-4 h-4 mr-2" />
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </div>

            {/* Addresses */}
            <div className="bg-card rounded-xl p-6 shadow-card">
              <h2 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                Saved Addresses
              </h2>

              {addresses.length === 0 && (
                <p className="text-muted-foreground text-sm mb-4">No saved addresses yet.</p>
              )}

              <div className="space-y-3 mb-4">
                {addresses.map((addr, i) => (
                  <div key={i} className="flex items-center justify-between bg-muted rounded-lg p-3">
                    <span className="text-sm">{addr}</span>
                    <Button variant="ghost" size="icon" onClick={() => removeAddress(i)}>
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <Input value={newAddress} onChange={(e) => setNewAddress(e.target.value)} placeholder="Enter new address" onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addAddress())} />
                <Button onClick={addAddress} variant="outline">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
