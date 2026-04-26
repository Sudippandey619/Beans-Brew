import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Coffee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-coffee.jpg';

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Artisanal coffee"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="container-main relative z-10 px-4 md:px-8 py-32">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-2 text-caramel mb-6"
          >
            <Coffee className="w-5 h-5" />
            <span className="text-sm font-medium uppercase tracking-wider">
              Artisanal Coffee Experience
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-5xl md:text-7xl font-bold text-cream leading-tight mb-6"
          >
            Where Every Cup
            <br />
            <span className="text-caramel">Tells a Story</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-cream/80 text-lg md:text-xl leading-relaxed mb-8 max-w-lg"
          >
            Discover our carefully curated selection of single-origin beans,
            expertly roasted to bring out the unique flavors in every cup.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <Link to="/menu">
              <Button size="xl" variant="hero" className="group">
                Order Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/about">
              <Button size="xl" variant="heroOutline">
                Our Story
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-20 right-20 hidden lg:block"
      >
        <div className="w-24 h-24 rounded-full bg-caramel/20 backdrop-blur-sm" />
      </motion.div>
    </section>
  );
};
