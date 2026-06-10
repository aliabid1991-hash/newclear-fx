'use client';

import { motion } from 'framer-motion';
import { TrendingUp, BookOpen, Users, Bell, Video, FileText, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: TrendingUp,
    title: 'Live Trade Signals',
    description: 'Real-time entry and exit signals for major forex pairs, commodities, and indices.',
    features: ['87% historical accuracy', 'Risk/reward ratios included', 'Multiple timeframes'],
  },
  {
    icon: BookOpen,
    title: 'Trading Academy',
    description: 'Structured courses from beginner fundamentals to advanced institutional strategies.',
    features: ['50+ video lessons', 'Live trading sessions', 'Certificate program'],
  },
  {
    icon: Users,
    title: 'Elite Community',
    description: 'Connect with professional traders in our exclusive Discord.',
    features: ['24/7 active chat', 'Weekly Q&A sessions', 'Trade analysis channel'],
  },
  {
    icon: Bell,
    title: 'Market Alerts',
    description: 'Never miss a move with price alerts and breaking news sent to your device.',
    features: ['Custom price levels', 'Economic calendar sync', 'News sentiment alerts'],
  },
  {
    icon: Video,
    title: 'Live Analysis',
    description: 'Watch our analysts trade live in real-time markets.',
    features: ['Daily live sessions', 'Real trade walkthroughs', 'Q&A during trading'],
  },
  {
    icon: FileText,
    title: 'Weekly Research',
    description: 'In-depth market reports analyzing key pairs and macro trends.',
    features: ['Professional insights', 'Technical and fundamental', 'Actionable levels'],
  },
];

const GOLD_GRADIENT = 'linear-gradient(135deg, #b8860b, #d4a843, #f0c040)';

export function ServicesSection() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium mb-4" style={{ borderColor: 'hsl(43 72% 52% / 0.25)', color: '#d4a843' }}>
            What We Offer
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Everything You Need to{' '}
            <span style={{
              background: 'linear-gradient(135deg, #d4a843 0%, #f0c040 50%, #b8960c 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Trade Successfully
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From signals to education to community - all the tools professional traders use, now available to you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group glass-card p-6 hover:border-primary/40 transition-all duration-300"
              style={{ borderColor: 'hsl(43 72% 52% / 0.12)' }}
            >
              <div
                className="inline-flex p-3 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300"
                style={{ background: GOLD_GRADIENT }}
              >
                <service.icon className="h-6 w-6" style={{ color: '#0a1020' }} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-muted-foreground mb-4">{service.description}</p>
              <ul className="space-y-2 mb-4">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <div className="h-1.5 w-1.5 rounded-full" style={{ background: '#d4a843' }} />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <a href="#pricing" className="inline-flex items-center gap-1 text-sm font-medium transition-colors group/link" style={{ color: '#d4a843' }}>
                Learn more
                <ArrowRight className="h-3 w-3 group-hover/link:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
