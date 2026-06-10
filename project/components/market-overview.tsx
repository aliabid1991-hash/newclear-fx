'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Activity, BarChart3, AlertCircle } from 'lucide-react';

const marketData = [
  { pair: 'EUR/USD', bid: 1.0856, ask: 1.0858, change: 0.23 },
  { pair: 'GBP/USD', bid: 1.2691, ask: 1.2693, change: -0.35 },
  { pair: 'USD/JPY', bid: 154.82, ask: 154.84, change: 0.29 },
  { pair: 'AUD/USD', bid: 0.6623, ask: 0.6625, change: 0.27 },
  { pair: 'USD/CAD', bid: 1.3645, ask: 1.3647, change: -0.16 },
  { pair: 'USD/CHF', bid: 0.8934, ask: 0.8936, change: 0.17 },
];

const economicEvents = [
  { time: '14:30', event: 'US Non-Farm Payrolls', impact: 'High', pair: 'USD' },
  { time: '15:00', event: 'ISM Manufacturing PMI', impact: 'Medium', pair: 'USD' },
  { time: '16:15', event: 'Fed Chair Speech', impact: 'High', pair: 'USD' },
  { time: '19:00', event: 'ECB Decision', impact: 'High', pair: 'EUR' },
];

const generateSparkline = (trend: number) => {
  const points = [];
  let y = 50;
  for (let i = 0; i <= 6; i++) {
    y += (Math.random() - 0.5 + trend) * 8;
    y = Math.max(20, Math.min(80, y));
    points.push(`${(i / 6) * 100},${y}`);
  }
  return points.join(' ');
};

export function MarketOverview() {
  return (
    <section id="market" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium mb-4" style={{ borderColor: 'hsl(43 72% 52% / 0.25)', color: '#d4a843' }}>
            Live Markets
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Real-Time Market{' '}
            <span style={{ background: 'linear-gradient(135deg, #d4a843, #f0c040, #b8960c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Data & Analysis
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay ahead with live forex rates, market movements, and upcoming economic events.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass-card overflow-hidden" style={{ borderColor: 'hsl(43 72% 52% / 0.15)' }}>
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5" style={{ color: '#d4a843' }} />
                <h3 className="font-semibold">Forex Rates</h3>
              </div>
              <span className="flex items-center gap-1 text-xs text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                Live
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-xs text-muted-foreground border-b border-white/5">
                    <th className="text-left font-medium py-3 px-6">Pair</th>
                    <th className="text-right font-medium py-3 px-4">Bid</th>
                    <th className="text-right font-medium py-3 px-4">Ask</th>
                    <th className="text-right font-medium py-3 px-4">Change</th>
                    <th className="text-right font-medium py-3 px-4 hidden sm:table-cell">Chart</th>
                  </tr>
                </thead>
                <tbody>
                  {marketData.map((item, index) => (
                    <motion.tr
                      key={item.pair}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-3 px-6">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded" style={{ background: 'hsl(43 72% 52% / 0.1)' }}>
                            <BarChart3 className="h-3 w-3" style={{ color: '#d4a843' }} />
                          </div>
                          <span className="font-medium">{item.pair}</span>
                        </div>
                      </td>
                      <td className="text-right font-mono py-3 px-4 text-sm">{item.bid.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                      <td className="text-right font-mono py-3 px-4 text-sm">{item.ask.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                      <td className="text-right py-3 px-4">
                        <span className={`inline-flex items-center gap-1 text-sm ${item.change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {item.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                          {item.change >= 0 ? '+' : ''}{item.change}%
                        </span>
                      </td>
                      <td className="py-3 px-4 hidden sm:table-cell">
                        <svg viewBox="0 0 100 50" className="w-16 h-8 ml-auto">
                          <polyline
                            points={generateSparkline(item.change)}
                            fill="none"
                            stroke={item.change >= 0 ? '#34d399' : '#f87171'}
                            strokeWidth="1.5"
                          />
                        </svg>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass-card overflow-hidden" style={{ borderColor: 'hsl(43 72% 52% / 0.15)' }}>
            <div className="px-6 py-4 border-b border-white/10 flex items-center gap-2">
              <AlertCircle className="h-5 w-5" style={{ color: '#f0c040' }} />
              <h3 className="font-semibold">Economic Calendar</h3>
            </div>
            <div className="p-4 space-y-3 max-h-[360px] overflow-y-auto">
              {economicEvents.map((event, index) => (
                <motion.div
                  key={`${event.time}-${event.event}`}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-3 rounded-lg hover:bg-white/10 transition-colors"
                  style={{ background: 'hsl(222 30% 12%)' }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-sm font-medium">{event.event}</span>
                    <span className={`px-2 py-0.5 rounded text-xs ${event.impact === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {event.impact}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{event.time} GMT</span>
                    <span className="w-px h-3 bg-border" />
                    <span style={{ color: '#d4a843' }}>{event.pair}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
