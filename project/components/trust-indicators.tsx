'use client';

import { motion } from 'framer-motion';

const stats = [
  { value: '87%', label: 'Win Rate', description: 'Average across all signals' },
  { value: '15K+', label: 'Active Traders', description: 'Growing community' },
  { value: '4.2M+', label: 'Signals Sent', description: 'Since 2019' },
  { value: '$127M', label: 'Profit Generated', description: 'For our members' },
];

const brands = ['Interactive Brokers', 'IG Markets', 'OANDA', 'FXCM', 'Pepperstone', 'City Index'];

export function TrustIndicators() {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Trusted by Thousands of Traders</h2>
          <p className="text-muted-foreground">Real results from real traders worldwide</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 text-center group hover:border-primary/40 transition-colors"
              style={{ borderColor: 'hsl(43 72% 52% / 0.15)' }}
            >
              <div
                className="text-3xl lg:text-4xl font-bold mb-2"
                style={{
                  background: 'linear-gradient(135deg, #d4a843 0%, #f0c040 40%, #e8d5a3 60%, #b8960c 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {stat.value}
              </div>
              <div className="font-medium mb-1">{stat.label}</div>
              <div className="text-sm text-muted-foreground">{stat.description}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-xl p-8"
          style={{ borderColor: 'hsl(43 72% 52% / 0.12)' }}
        >
          <p className="text-center text-sm text-muted-foreground mb-6">Used with trusted brokers worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">
            {brands.map((brand, index) => (
              <motion.div
                key={brand}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-base font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors cursor-default"
              >
                {brand}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
