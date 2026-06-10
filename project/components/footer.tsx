'use client';

import { motion } from 'framer-motion';
import { Youtube, Instagram, Linkedin, Twitter } from 'lucide-react';
import Image from 'next/image';

const footerLinks = {
  product: [
    { label: 'Signals', href: '#signals' },
    { label: 'Education', href: '#services' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Roadmap', href: '#roadmap' },
  ],
  company: [
    { label: 'About Us', href: '#' },
    { label: 'Our Team', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Risk Disclosure', href: '#' },
    { label: 'Refund Policy', href: '#' },
  ],
  support: [
    { label: 'Help Center', href: '#' },
    { label: 'Contact Us', href: '#' },
    { label: 'Live Chat', href: '#' },
    { label: 'FAQ', href: '#faq' },
  ],
};

const socials = [
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

export function Footer() {
  return (
    <footer className="relative pt-24 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2">
            <motion.a href="#" className="flex items-center gap-3 group mb-5" whileHover={{ scale: 1.02 }}>
              <div className="relative w-14 h-14 flex-shrink-0">
                <Image
                  src="/gemini-2.5-flash-image_merge_NewClearFX_in_the_logo-0 copy.jpg"
                  alt="NewClear FX"
                  fill
                  className="object-contain rounded-xl"
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-base font-bold tracking-wide" style={{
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
            </motion.a>
            <p className="text-sm text-muted-foreground mb-4 max-w-xs">
              Professional forex signals, education, and community for traders worldwide. $ · € · £ · ¥
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} className="p-2 rounded-lg glass hover:bg-primary/10 transition-colors" aria-label={label}>
                  <Icon className="h-4 w-4 text-muted-foreground hover:text-primary" />
                </a>
              ))}
            </div>
          </div>

          {(['product', 'company', 'legal', 'support'] as const).map((section) => (
            <div key={section}>
              <h4 className="font-semibold mb-4 capitalize" style={{ color: '#d4a843' }}>{section}</h4>
              <ul className="space-y-2">
                {footerLinks[section].map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="h-px mb-8" style={{ background: 'linear-gradient(90deg, transparent, hsl(43 72% 52% / 0.3), transparent)' }} />

        <div className="glass rounded-lg p-6 mb-8" style={{ borderColor: 'hsl(43 72% 52% / 0.15)' }}>
          <div className="flex items-start gap-4">
            <svg className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#d4a843' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <p className="text-xs text-muted-foreground">
              <strong className="text-foreground">Risk Warning:</strong> Trading forex and other leveraged products carries a high level of risk and may not be suitable for all investors. Leverage can work both to your advantage and disadvantage. There is a possibility that you may sustain a loss in excess of your initial investment. You should not invest money that you cannot afford to lose. Past performance is not indicative of future results. NewClear FX provides educational resources and signals to help you make informed decisions, but all trading decisions remain yours.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>{new Date().getFullYear()} NewClear FX. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
