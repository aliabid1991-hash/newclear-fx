'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Roadmap', href: '#roadmap' },
  { name: 'Market', href: '#market' },
  { name: 'Signals', href: '#signals' },
  { name: 'Pricing', href: '#pricing' },
];

export function GlassNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn('fixed left-0 right-0 z-40 transition-all duration-300', scrolled ? 'top-8' : 'top-12')}>
      <nav className="mx-4 lg:mx-auto max-w-6xl">
        <div className={cn('glass rounded-2xl px-4 py-2 lg:px-6', scrolled && 'shadow-lg shadow-primary/10')}>
          <div className="flex items-center justify-between">
            <a href="#" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 flex-shrink-0">
                <Image
                  src="/gemini-2.5-flash-image_merge_NewClearFX_in_the_logo-0 copy.jpg"
                  alt="NewClear FX Logo"
                  fill
                  className="object-contain rounded-lg"
                  priority
                />
              </div>
              <div className="hidden sm:flex flex-col leading-tight">
                <span className="text-base font-bold tracking-wide gradient-text-silver" style={{
                  background: 'linear-gradient(135deg, #d4a843 0%, #f0c040 40%, #e8d5a3 60%, #b8960c 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  NewClear FX
                </span>
                <span className="text-[10px] text-muted-foreground tracking-widest uppercase">
                  Clear Vision. Stronger Trades.
                </span>
              </div>
            </a>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-primary/10"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <Button variant="ghost" size="sm" className="text-sm hover:text-primary hover:bg-primary/10">
                Log In
              </Button>
              <Button
                size="sm"
                className="text-sm font-semibold"
                style={{
                  background: 'linear-gradient(135deg, #b8860b, #d4a843, #f0c040)',
                  color: '#0a1020',
                }}
              >
                Get Started
              </Button>
            </div>

            <button className="lg:hidden p-2 text-foreground" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden mt-4 pt-4 border-t border-white/10"
              >
                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-primary/10"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </a>
                  ))}
                  <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-white/10">
                    <Button variant="ghost" size="sm" className="w-full">Log In</Button>
                    <Button size="sm" className="w-full font-semibold" style={{ background: 'linear-gradient(135deg, #b8860b, #d4a843, #f0c040)', color: '#0a1020' }}>
                      Get Started
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </header>
  );
}
