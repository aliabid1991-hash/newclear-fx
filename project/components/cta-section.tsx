'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const benefits = ['7-day free trial', 'No credit card required', 'Cancel anytime'];

const GOLD_GRADIENT = 'linear-gradient(135deg, #b8860b, #d4a843, #f0c040)';

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, hsl(43 72% 52% / 0.08), transparent)' }} />
      <div className="absolute inset-0 bg-background/85" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Ready to Start Your{' '}
            <span style={{ background: 'linear-gradient(135deg, #d4a843, #f0c040, #b8960c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Trading Journey?
            </span>
          </h2>
          <p className="text-sm font-semibold tracking-[0.25em] uppercase mb-6" style={{ color: '#d4a843' }}>
            Clear Vision. Stronger Trades.
          </p>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join 15,000+ traders who have transformed their results with professional signals, education, and a supportive community.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button
              className="group inline-flex items-center justify-center gap-2 h-12 px-8 rounded-lg text-sm font-bold transition-opacity hover:opacity-90"
              style={{ background: GOLD_GRADIENT, color: '#0a1020' }}
            >
              Start Free Trial
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10 h-12 px-8">
              Schedule a Demo
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
