'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play, Shield, Zap, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

const chartData = [
  { value: 1.0823 },
  { value: 1.0845 },
  { value: 1.0832 },
  { value: 1.0867 },
  { value: 1.0891 },
  { value: 1.0898 },
];

const GOLD_GRADIENT = 'linear-gradient(135deg, #b8860b, #d4a843, #f0c040)';

export function HeroSection() {
  const max = Math.max(...chartData.map(d => d.value));
  const min = Math.min(...chartData.map(d => d.value));
  const range = max - min;

  return (
    <section className="relative pt-40 pb-20 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[140px]" style={{ background: 'hsl(43 72% 52% / 0.12)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-[120px]" style={{ background: 'hsl(222 45% 14% / 0.6)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[160px]" style={{ background: 'hsl(43 72% 52% / 0.05)' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center lg:text-left">

            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="flex justify-center lg:justify-start mb-8">
              <div className="relative w-24 h-24 lg:w-28 lg:h-28">
                <Image
                  src="/gemini-2.5-flash-image_merge_NewClearFX_in_the_logo-0 copy.jpg"
                  alt="NewClear FX"
                  fill
                  className="object-contain rounded-2xl"
                  priority
                />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: '#d4a843' }} />
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: '#d4a843' }} />
              </span>
              <span className="text-sm font-medium">Live Market Analysis</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              Master the Markets with{' '}
              <span style={{
                background: 'linear-gradient(135deg, #d4a843 0%, #f0c040 40%, #e8d5a3 60%, #b8960c 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Professional
              </span>{' '}
              Signals
            </motion.h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="text-sm font-semibold tracking-[0.25em] uppercase mb-6" style={{ color: '#d4a843' }}>
              Clear Vision. Stronger Trades.
            </motion.p>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
              Join 15,000+ traders who use NewClear FX for institutional-grade forex signals, real-time market analysis, and expert education. Built by traders, for traders.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="group h-12 px-8 text-sm font-bold" style={{ background: GOLD_GRADIENT, color: '#0a1020' }}>
                Start Trading Free
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="group border-primary/30 hover:bg-primary/10 h-12 px-8">
                <Play className="mr-2 h-4 w-4 fill-current" style={{ color: '#d4a843' }} />
                Watch Demo
              </Button>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex items-center gap-6 mt-8 justify-center lg:justify-start flex-wrap">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4" style={{ color: '#d4a843' }} />
                256-bit Encrypted
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Zap className="h-4 w-4" style={{ color: '#f0c040' }} />
                Real-time Data
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="h-4 w-4 text-emerald-400" />
                87% Win Rate
              </div>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.6 }} className="relative">
            <div className="absolute inset-0 rounded-full blur-3xl" style={{ background: 'hsl(43 72% 52% / 0.12)' }} />
            <div className="relative glass-card p-4 lg:p-6" style={{ borderColor: 'hsl(43 72% 52% / 0.2)' }}>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1 rounded border" style={{ borderColor: '#d4a843', background: 'hsl(43 72% 52% / 0.1)' }}>
                  <span className="text-xs font-bold" style={{ color: '#d4a843' }}>FX</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">EUR/USD</p>
                      <p className="text-2xl font-bold font-mono">1.0898</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-emerald-400 font-medium">+0.0075</p>
                      <p className="text-sm text-emerald-400">+0.69%</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-48 relative overflow-hidden rounded-lg p-4" style={{ background: 'hsl(222 45% 6% / 0.6)' }}>
                <svg viewBox="0 0 200 100" className="w-full h-full">
                  <defs>
                    <linearGradient id="goldChartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#d4a843" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#d4a843" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d={`M 0 ${90 - ((chartData[0].value - min) / range) * 80} ${chartData.map((d, i) => `L ${(i / (chartData.length - 1)) * 200} ${90 - ((d.value - min) / range) * 80}`).join(' ')} L 200 90 L 0 90 Z`}
                    fill="url(#goldChartGrad)"
                  />
                  <path
                    d={chartData.map((d, i) => `${i === 0 ? 'M' : 'L'} ${(i / (chartData.length - 1)) * 200} ${90 - ((d.value - min) / range) * 80}`).join(' ')}
                    stroke="#d4a843"
                    strokeWidth="2"
                    fill="none"
                  />
                  {chartData.map((d, i) => (
                    <circle
                      key={i}
                      cx={(i / (chartData.length - 1)) * 200}
                      cy={90 - ((d.value - min) / range) * 80}
                      r={i === chartData.length - 1 ? '4' : '2'}
                      fill={i === chartData.length - 1 ? '#f0c040' : '#d4a843'}
                    />
                  ))}
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-4">
                {[['High', '1.0902'], ['Low', '1.0823'], ['Volume', '2.4M']].map(([label, val]) => (
                  <div key={label} className="text-center p-3 rounded-lg" style={{ background: 'hsl(43 72% 52% / 0.06)', border: '1px solid hsl(43 72% 52% / 0.15)' }}>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="font-mono text-sm font-medium">{val}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 mt-4">
                <Button className="flex-1 bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 border border-emerald-500/30">Buy</Button>
                <Button className="flex-1 bg-red-500/15 text-red-400 hover:bg-red-500/25 border border-red-500/30">Sell</Button>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>$ · € · £ · ¥</span>
                  <span className="flex items-center gap-1">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                    </span>
                    Markets open
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
