import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ProductCard } from './ProductCard';
import { products } from '@/data/products';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';

export const ProductsSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'all') return products;
    if (activeFilter === 'popular') return products.filter(p => p.isPopular);
    return products.filter(p => p.category === activeFilter);
  }, [activeFilter]);

  const filters = [
    { value: 'all', label: 'All' },
    { value: 'popular', label: 'Popular' },
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'children', label: 'Children' },
  ];

  return (
    <section id="products" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Explore Our Latest Collection
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find your perfect pair from our extensive collection of premium footwear
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <Tabs value={activeFilter} onValueChange={setActiveFilter} className="w-full max-w-2xl">
            <TabsList className="grid w-full grid-cols-5 h-12 bg-secondary/50 rounded-2xl p-1">
              {filters.map((filter) => (
                <TabsTrigger
                  key={filter.value}
                  value={filter.value}
                  className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-medium"
                >
                  {filter.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </motion.div>

        {/* Results Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mt-8 text-muted-foreground"
        >
          Showing {filteredProducts.length} of {products.length} products
        </motion.div>
      </div>
    </section>
  );
};