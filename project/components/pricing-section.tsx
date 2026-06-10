'use client';

import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const plans = [
  {
    name: 'Starter',
    price: 47,
    description: 'Perfect for beginners exploring forex trading',
    features: ['3 major pair signals weekly', 'Basic market analysis', 'Community access', 'Monthly trading webinars', 'Email newsletter'],
    popular: false,
  },
  {
    name: 'Professional',
    price: 147,
    description: 'For serious traders ready to level up',
    features: ['Daily signals (all major pairs)', 'Advanced technical analysis', 'Full course library access', 'Live trading sessions (3x/week)', 'Priority Telegram alerts', 'Weekly market reports', 'Private Discord channel'],
    popular: true,
  },
  {
    name: 'Elite',
    price: 297,
    description: 'Complete institutional-grade trading solution',
    features: ['Everything in Professional', 'Real-time trade alerts', '1-on-1 mentorship (monthly)', 'Custom trading plan', 'Institutional analysis', 'VIP events access', 'Phone support', 'Risk management toolkit'],
    popular: false,
  },
];

const GOLD_GRADIENT = 'linear-gradient(135deg, #b8860b, #d4a843, #f0c040)';

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium mb-4" style={{ borderColor: 'hsl(43 72% 52% / 0.25)', color: '#d4a843' }}>
            Pricing
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Choose Your{' '}
            <span style={{ background: 'linear-gradient(135deg, #d4a843, #f0c040, #b8960c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Trading Journey
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Flexible plans designed for every stage of your trading career.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative glass-card p-6 ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
              style={{ borderColor: plan.popular ? 'hsl(43 72% 52% / 0.5)' : 'hsl(43 72% 52% / 0.12)', boxShadow: plan.popular ? '0 0 40px hsl(43 72% 52% / 0.15)' : 'none' }}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold" style={{ background: GOLD_GRADIENT, color: '#0a1020' }}>
                    <Star className="h-3 w-3 fill-current" />
                    Most Popular
                  </span>
                </div>
              )}

              <div
                className="rounded-lg p-4 mb-6 -mx-6 -mt-6"
                style={{ background: plan.popular ? 'linear-gradient(135deg, hsl(43 72% 52% / 0.15), hsl(43 90% 62% / 0.08))' : 'hsl(222 30% 11%)' }}
              >
                <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold" style={plan.popular ? { background: 'linear-gradient(135deg, #d4a843, #f0c040)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' } : {}}>
                    ${plan.price}
                  </span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Billed monthly. Cancel anytime.</p>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="mt-0.5 flex-shrink-0 p-0.5 rounded-full" style={{ background: plan.popular ? 'hsl(43 72% 52% / 0.2)' : 'hsl(222 25% 18%)' }}>
                      <Check className="h-3 w-3 text-emerald-400" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {plan.popular ? (
                <button
                  className="w-full py-2.5 px-4 rounded-lg text-sm font-bold transition-opacity hover:opacity-90"
                  style={{ background: GOLD_GRADIENT, color: '#0a1020' }}
                >
                  Start {plan.name} Trial
                </button>
              ) : (
                <Button
                  className="w-full"
                  variant="secondary"
                  style={{ background: 'hsl(222 25% 14%)', border: '1px solid hsl(43 72% 52% / 0.2)' }}
                >
                  Start {plan.name} Trial
                </Button>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-xl p-6 text-center" style={{ borderColor: 'hsl(43 72% 52% / 0.12)' }}>
          <p className="text-muted-foreground">
            Need a custom enterprise solution?{' '}
            <a href="#" className="font-medium transition-colors" style={{ color: '#d4a843' }}>Contact our team</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
