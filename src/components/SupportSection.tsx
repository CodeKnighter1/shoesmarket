import { motion } from 'framer-motion';
import { Truck, RotateCcw, Award } from 'lucide-react';
import { Card } from './ui/card';

export const SupportSection = () => {
  const features = [
    {
      icon: Truck,
      title: 'Fast & Free Shipping',
      description: 'Free delivery on all orders over $100',
    },
    {
      icon: RotateCcw,
      title: 'Easy Returns',
      description: '30-day hassle-free return policy',
    },
    {
      icon: Award,
      title: 'Top Quality Products',
      description: 'Authentic products from trusted brands',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 text-center hover:shadow-elevated transition-all duration-300 bg-card border-0 shadow-soft">
                  <div className="flex justify-center mb-4">
                    <div className="p-4 rounded-2xl bg-accent/10">
                      <Icon className="h-8 w-8 text-accent" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};