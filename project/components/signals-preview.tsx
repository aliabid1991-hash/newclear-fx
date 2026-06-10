'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';

const signals = [
  { pair: 'EUR/USD', direction: 'long' as const, entry: 1.0825, stopLoss: 1.0785, takeProfit: 1.0895, risk: 40, reward: 70, status: 'active' as const, sentAt: '2 hours ago', analysis: 'Technical bounce from key support level with bullish divergence' },
  { pair: 'GBP/USD', direction: 'short' as const, entry: 1.2745, stopLoss: 1.2785, takeProfit: 1.2665, risk: 40, reward: 80, status: 'hit-target' as const, sentAt: '1 day ago', analysis: 'Double top formation at resistance with fundamental weakness' },
  { pair: 'XAU/USD', direction: 'long' as const, entry: 2318.50, stopLoss: 2295.00, takeProfit: 2358.00, risk: 23.50, reward: 39.50, status: 'stopped' as const, sentAt: '3 days ago', analysis: 'Safe-haven buying on geopolitical tensions' },
];

const metrics = [
  { label: 'This Month', value: '+428', suffix: ' pips', positive: true },
  { label: 'Win Rate', value: '87.5', suffix: '%', positive: true },
  { label: 'Active Signals', value: '3', suffix: '', positive: null },
  { label: 'Avg Hold', value: '18', suffix: ' hrs', positive: null },
];

export function SignalsPreview() {
  return (
    <section id="signals" className="py-24 relative">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 50%, hsl(43 72% 52% / 0.05), transparent)' }} />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium mb-4" style={{ borderColor: 'hsl(43 72% 52% / 0.25)', color: '#d4a843' }}>
            Signal Performance
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Real Results from{' '}
            <span style={{ background: 'linear-gradient(135deg, #d4a843, #f0c040, #b8960c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Real Signals
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Every signal we send is tracked and verified. See our complete track record.</p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-4 text-center"
              style={{ borderColor: 'hsl(43 72% 52% / 0.15)' }}
            >
              <p className="text-2xl font-bold font-mono">
                <span style={{ color: metric.positive === true ? '#10b981' : metric.positive === false ? '#f87171' : undefined }}>
                  {metric.positive === true && '+'}{metric.value}
                </span>
                <span className="text-muted-foreground">{metric.suffix}</span>
              </p>
              <p className="text-sm text-muted-foreground">{metric.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card overflow-hidden" style={{ borderColor: 'hsl(43 72% 52% / 0.18)' }}>
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <h3 className="font-semibold">Recent Signals</h3>
            <span className="text-xs px-2 py-1 rounded bg-emerald-500/20 text-emerald-400">Live Track Record</span>
          </div>

          <div className="divide-y divide-white/5">
            {signals.map((signal, index) => (
              <motion.div key={`${signal.pair}-${signal.sentAt}`} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="p-6 hover:bg-white/5 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <div className="flex items-center gap-4 lg:w-48">
                    <div className={`p-2 rounded-lg ${signal.direction === 'long' ? 'bg-emerald-500/20' : 'bg-red-500/20'}`}>
                      {signal.direction === 'long' ? <TrendingUp className="h-5 w-5 text-emerald-400" /> : <TrendingDown className="h-5 w-5 text-red-400" />}
                    </div>
                    <div>
                      <p className="font-semibold">{signal.pair}</p>
                      <p className="text-sm text-muted-foreground capitalize">{signal.direction}</p>
                    </div>
                  </div>

                  <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[['Entry', signal.entry.toLocaleString(), ''], ['Stop Loss', signal.stopLoss.toLocaleString(), 'text-red-400'], ['Take Profit', signal.takeProfit.toLocaleString(), 'text-emerald-400'], ['R:R Ratio', `1:${(signal.reward / signal.risk).toFixed(1)}`, '']].map(([label, val, cls]) => (
                      <div key={label as string}>
                        <p className="text-xs text-muted-foreground mb-1">{label}</p>
                        <p className={`font-mono text-sm ${cls}`}>{val}</p>
                      </div>
                    ))}
                  </div>

                  <div className="hidden lg:flex items-center gap-3">
                    <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm ${signal.status === 'active' ? '' : signal.status === 'hit-target' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}
                      style={signal.status === 'active' ? { background: 'hsl(43 72% 52% / 0.15)', color: '#d4a843' } : {}}
                    >
                      {signal.status === 'active' && (
                        <>
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: '#d4a843' }} />
                            <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: '#d4a843' }} />
                          </span>
                          Active
                        </>
                      )}
                      {signal.status === 'hit-target' && <><CheckCircle2 className="h-3 w-3" /> Target Hit</>}
                      {signal.status === 'stopped' && <><AlertTriangle className="h-3 w-3" /> Stopped Out</>}
                    </div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />{signal.sentAt}
                    </p>
                  </div>
                </div>

                <div className="mt-3 p-3 rounded-lg" style={{ background: 'hsl(222 30% 11%)' }}>
                  <p className="text-sm text-muted-foreground">
                    <span className="text-foreground font-medium">Analysis:</span> {signal.analysis}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="px-6 py-4 border-t border-white/10 text-center">
            <a href="#pricing" className="font-medium transition-colors" style={{ color: '#d4a843' }}>
              Get Access to All Signals
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
