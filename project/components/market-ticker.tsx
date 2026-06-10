'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const tickerData = [
  { symbol: 'EUR/USD', price: 1.0856, change: 0.21 },
  { symbol: 'GBP/USD', price: 1.2691, change: -0.35 },
  { symbol: 'USD/JPY', price: 154.82, change: 0.29 },
  { symbol: 'XAU/USD', price: 2342.50, change: 0.53 },
  { symbol: 'BTC/USD', price: 67842, change: -1.81 },
  { symbol: 'ETH/USD', price: 3542.18, change: 1.30 },
  { symbol: 'AUD/USD', price: 0.6623, change: 0.27 },
  { symbol: 'USD/CAD', price: 1.3645, change: -0.16 },
  { symbol: 'XAG/USD', price: 27.84, change: -1.14 },
  { symbol: 'USD/CHF', price: 0.8934, change: 0.17 },
];

export function MarketTicker() {
  const [items, setItems] = useState(tickerData);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prev => prev.map(item => ({
        ...item,
        price: item.price * (1 + (Math.random() - 0.5) * 0.001),
        change: item.change + (Math.random() - 0.5) * 0.08,
      })));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const renderItem = (data: typeof items, offset = 0) => (
    <div className="flex gap-8 animate-ticker" style={{ animationDelay: `${offset}s` }}>
      {data.map((item, idx) => (
        <motion.div
          key={`${item.symbol}-${idx}`}
          className="flex items-center gap-3 whitespace-nowrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span className="text-sm font-semibold" style={{ color: '#d4a843' }}>{item.symbol}</span>
          <span className="text-sm font-mono text-muted-foreground">
            {item.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <span className={`flex items-center gap-0.5 text-sm font-medium ${item.change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {item.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}%
          </span>
          <div className="w-px h-4" style={{ background: 'hsl(43 72% 52% / 0.3)' }} />
        </motion.div>
      ))}
    </div>
  );

  return (
    <div className="fixed top-0 left-0 right-0 z-50 overflow-hidden" style={{ background: 'hsl(222 45% 5% / 0.97)', borderBottom: '1px solid hsl(43 72% 52% / 0.2)' }}>
      <div className="py-2 flex" style={{ backdropFilter: 'blur(12px)' }}>
        {renderItem(items)}
        {renderItem(items, 35)}
      </div>
    </div>
  );
}
