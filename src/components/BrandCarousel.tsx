import { motion } from 'framer-motion';
import { brands } from '@/data/products';

export const BrandCarousel = () => {
  // Duplicate brands for seamless loop
  const duplicatedBrands = [...brands, ...brands];

  return (
    <section className="py-16 bg-secondary/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold text-foreground mb-2">Trusted by Leading Brands</h2>
          <p className="text-muted-foreground">Shop from the world's most iconic footwear brands</p>
        </motion.div>
      </div>

      <div className="relative">
        <motion.div
          animate={{ x: [0, -50 + '%'] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="flex gap-16 items-center"
        >
          {duplicatedBrands.map((brand, index) => (
            <div
              key={`${brand.name}-${index}`}
              className="shrink-0 grayscale hover:grayscale-0 transition-all duration-300 opacity-50 hover:opacity-100"
            >
              <div className="h-12 w-32 flex items-center justify-center">
                <span className="text-2xl font-bold tracking-wider text-foreground">
                  {brand.name}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};