'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  { name: 'Marcus Chen', role: 'Professional Trader', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face', content: 'NewClear FX transformed my trading. The signals are precise, and the education helped me understand why they work. Went from break-even to consistently profitable in 4 months.', rating: 5, profit: '+342 pips this month', location: 'Singapore' },
  { name: 'Sarah Williams', role: 'Part-time Trader', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face', content: 'As someone with a full-time job, I needed signals I could trust. NewClear FX delivers exactly that - clear entries, exits, and the community keeps me accountable.', rating: 5, profit: '+$12,400 in 3 months', location: 'London, UK' },
  { name: 'David Okonkwo', role: 'Forex Fund Manager', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face', content: 'The institutional-level analysis is what sets NewClear apart. I have been trading for 12 years and still learn something new from their research.', rating: 5, profit: '87% win rate', location: 'Lagos, Nigeria' },
  { name: 'Emma Laurent', role: 'Retail Trader', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face', content: 'Finally found a service that teaches, not just sends signals. The roadmap gave me structure, and now I make my own informed decisions. Worth every penny.', rating: 5, profit: '+156% account growth', location: 'Paris, France' },
];

export function TestimonialsSection() {
  const [[page, direction], setPage] = useState([0, 0]);
  const activeIndex = page % testimonials.length;

  const paginate = (newDirection: number) => setPage([page + newDirection, newDirection]);

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 40% at 50% 100%, hsl(43 72% 52% / 0.06), transparent)' }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium mb-4" style={{ borderColor: 'hsl(43 72% 52% / 0.25)', color: '#d4a843' }}>
            Community
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Hear From Our{' '}
            <span style={{ background: 'linear-gradient(135deg, #d4a843, #f0c040, #b8960c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Successful Traders
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real stories from real traders who transformed their trading with NewClear FX.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-0 right-0 top-0 bottom-0 flex items-center justify-between z-10 pointer-events-none lg:pointer-events-auto">
            <button onClick={() => paginate(-1)} className="p-2 rounded-full glass hover:bg-primary/10 transition-colors -translate-x-1/2" aria-label="Previous">
              <ChevronLeft className="h-5 w-5" style={{ color: '#d4a843' }} />
            </button>
            <button onClick={() => paginate(1)} className="p-2 rounded-full glass hover:bg-primary/10 transition-colors translate-x-1/2" aria-label="Next">
              <ChevronRight className="h-5 w-5" style={{ color: '#d4a843' }} />
            </button>
          </div>

          <div className="h-[400px] relative overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                initial={{ opacity: 0, x: direction * 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -100 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="absolute inset-0 px-8 lg:px-16"
              >
                <div className="glass-card p-8 h-full flex flex-col justify-around" style={{ borderColor: 'hsl(43 72% 52% / 0.18)' }}>
                  <Quote className="h-10 w-10 mb-4" style={{ color: 'hsl(43 72% 52% / 0.3)' }} />
                  <div className="flex-1">
                    <p className="text-lg lg:text-xl leading-relaxed mb-6">&ldquo;{testimonials[activeIndex].content}&rdquo;</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonials[activeIndex].image}
                        alt={testimonials[activeIndex].name}
                        className="w-14 h-14 rounded-full object-cover"
                        style={{ border: '2px solid hsl(43 72% 52% / 0.4)' }}
                      />
                      <div>
                        <p className="font-semibold">{testimonials[activeIndex].name}</p>
                        <p className="text-sm text-muted-foreground">{testimonials[activeIndex].role}</p>
                        <p className="text-xs text-muted-foreground">{testimonials[activeIndex].location}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-0.5 mb-1 justify-end">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" style={{ color: i < testimonials[activeIndex].rating ? '#f0c040' : 'hsl(222 25% 18%)' }} />
                        ))}
                      </div>
                      <p className="text-sm font-medium text-emerald-400">{testimonials[activeIndex].profit}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setPage([index, index > activeIndex ? 1 : -1])}
                className={`h-2 rounded-full transition-all ${index === activeIndex ? 'w-8' : 'w-2 bg-white/20 hover:bg-white/40'}`}
                style={index === activeIndex ? { background: 'linear-gradient(90deg, #b8860b, #f0c040)' } : {}}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
