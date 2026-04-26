import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Instagram, Facebook, Twitter, MapPin, Phone, Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribing(true);
    const { error } = await supabase.from('newsletter_subscribers').insert({ email: email.trim() } as any);
    setSubscribing(false);
    if (error) {
      toast({ title: 'Already subscribed', description: 'This email is already on our list.', variant: 'destructive' });
    } else {
      toast({ title: 'Subscribed!', description: 'Thanks for joining our newsletter.' });
      setEmail('');
    }
  };

  return (
    <footer className="bg-espresso text-cream">
      <div className="container-main section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="w-8 h-8 text-caramel" />
              <span className="font-display text-2xl font-bold">Brew & Bean</span>
            </div>
            <p className="text-cream/70 leading-relaxed">
              Crafting exceptional coffee experiences since 2018. Every cup tells a story.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-cream/70 hover:text-caramel transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-cream/70 hover:text-caramel transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-cream/70 hover:text-caramel transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/menu" className="text-cream/70 hover:text-caramel transition-colors">
                  Our Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-cream/70 hover:text-caramel transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-cream/70 hover:text-caramel transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-cream/70 hover:text-caramel transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Hours</h4>
            <ul className="space-y-3 text-cream/70">
              <li>Monday - Friday: 7am - 8pm</li>
              <li>Saturday: 8am - 9pm</li>
              <li>Sunday: 8am - 6pm</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-cream/70">
                <MapPin className="w-5 h-5 text-caramel" />
                Thamel, Kathmandu, Nepal
              </li>
              <li className="flex items-center gap-3 text-cream/70">
                <Phone className="w-5 h-5 text-caramel" />
                +977 98XXXXXXXX
              </li>
              <li className="flex items-center gap-3 text-cream/70">
                <Mail className="w-5 h-5 text-caramel" />
                hello@dailybrew.com
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-cream/20 mt-12 pt-8">
          <div className="max-w-md mx-auto text-center">
            <h4 className="font-display text-lg font-semibold mb-2">Stay in the Loop</h4>
            <p className="text-cream/70 text-sm mb-4">Subscribe for exclusive deals, new menu items, and coffee tips.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-cream/10 border-cream/20 text-cream placeholder:text-cream/40 focus-visible:ring-caramel"
              />
              <Button type="submit" disabled={subscribing} className="bg-caramel hover:bg-caramel/90 text-espresso shrink-0">
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-cream/20 mt-8 pt-8 text-center text-cream/50 text-sm">
          <p>&copy; 2024 Brew & Bean. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
