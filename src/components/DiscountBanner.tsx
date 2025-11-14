import { motion } from 'framer-motion';
import { Percent } from 'lucide-react';

export const DiscountBanner = () => {
  return (
    <section className="py-4 bg-accent overflow-hidden">
      <motion.div
        animate={{ x: [0, -100 + '%'] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="flex gap-12 whitespace-nowrap"
      >
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center gap-3 text-accent-foreground font-semibold">
            <Percent className="h-5 w-5" />
            <span>SUMMER SALE - UP TO 50% OFF</span>
            <span className="text-2xl">•</span>
            <span>FREE SHIPPING ON ORDERS OVER $100</span>
            <span className="text-2xl">•</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
};