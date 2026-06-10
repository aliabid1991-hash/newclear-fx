'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Circle, ArrowRight } from 'lucide-react';

const roadmapPhases = [
  {
    phase: 'Phase 1',
    title: 'Foundations',
    duration: 'Weeks 1-4',
    description: 'Build a rock-solid trading foundation with market fundamentals.',
    topics: ['Market structure and terminology', 'Reading charts and candlesticks', 'Risk management essentials', 'Trading psychology basics'],
    status: 'completed' as const,
  },
  {
    phase: 'Phase 2',
    title: 'Technical Mastery',
    duration: 'Weeks 5-8',
    description: 'Master technical analysis with proven institutional strategies.',
    topics: ['Support and resistance dynamics', 'Chart patterns recognition', 'Fibonacci and pivot points', 'Multi-timeframe analysis'],
    status: 'current' as const,
  },
  {
    phase: 'Phase 3',
    title: 'Strategy Implementation',
    duration: 'Weeks 9-12',
    description: 'Develop and refine your own trading strategy with live practice.',
    topics: ['Building a trading plan', 'Entry and exit strategies', 'Backtesting and optimization', 'Live trading practice'],
    status: 'upcoming' as const,
  },
  {
    phase: 'Phase 4',
    title: 'Professional Trading',
    duration: 'Weeks 13-16',
    description: 'Elevate to professional-level trading with advanced techniques.',
    topics: ['Advanced order types', 'Portfolio risk management', 'Consistency development', 'Scaling strategies'],
    status: 'upcoming' as const,
  },
];

export function TradingRoadmap() {
  return (
    <section id="roadmap" className="py-24 relative overflow-hidden">
      <div className="absolute left-1/2 top-0 bottom-0 w-px" style={{ background: 'linear-gradient(to bottom, transparent, hsl(43 72% 52% / 0.3), transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium mb-4" style={{ borderColor: 'hsl(43 72% 52% / 0.25)', color: '#d4a843' }}>
            Your Journey
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            The Roadmap to{' '}
            <span style={{ background: 'linear-gradient(135deg, #d4a843, #f0c040, #b8960c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Trading Excellence
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A structured 16-week program from complete beginner to confident, consistent trader.
          </p>
        </motion.div>

        <div className="relative">
          {roadmapPhases.map((phase, index) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex items-start gap-8 mb-12 last:mb-0 ${index % 2 === 0 ? 'flex-row mr-auto' : 'flex-row-reverse ml-auto'} lg:w-1/2 lg:pr-12`}
            >
              <div className="flex-1 hidden lg:block" />
              <div
                className={`absolute top-0 bottom-0 my-auto h-fit w-10 h-10 rounded-full border-4 border-background flex items-center justify-center z-10 ${
                  index % 2 === 0 ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'
                }`}
              >
                <div
                  className="w-full h-full rounded-full flex items-center justify-center"
                  style={{
                    background: phase.status === 'completed'
                      ? 'linear-gradient(135deg, #b8860b, #d4a843)'
                      : phase.status === 'current'
                      ? 'linear-gradient(135deg, #d4a843, #f0c040)'
                      : 'hsl(222 30% 14%)',
                    border: phase.status === 'upcoming' ? '1px solid hsl(43 72% 52% / 0.2)' : 'none',
                  }}
                >
                  {phase.status === 'completed' ? (
                    <CheckCircle2 className="h-5 w-5" style={{ color: '#0a1020' }} />
                  ) : phase.status === 'current' ? (
                    <ArrowRight className="h-4 w-4" style={{ color: '#0a1020' }} />
                  ) : (
                    <Circle className="h-3 w-3 text-muted-foreground" />
                  )}
                </div>
              </div>

              <div className="glass-card p-6 flex-1 lg:max-w-md" style={{ borderColor: phase.status === 'completed' ? 'hsl(43 72% 52% / 0.3)' : phase.status === 'current' ? 'hsl(43 90% 62% / 0.3)' : 'hsl(43 72% 52% / 0.1)' }}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-2 py-1 rounded text-xs font-medium" style={{ background: 'hsl(43 72% 52% / 0.15)', color: '#d4a843' }}>
                    {phase.phase}
                  </span>
                  <span className="text-sm text-muted-foreground">{phase.duration}</span>
                  {phase.status === 'current' && (
                    <span className="ml-auto flex items-center gap-1 text-xs" style={{ color: '#d4a843' }}>
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: '#d4a843' }} />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5" style={{ background: '#d4a843' }} />
                      </span>
                      In Progress
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-2">{phase.title}</h3>
                <p className="text-muted-foreground mb-4">{phase.description}</p>
                <ul className="grid grid-cols-1 gap-2">
                  {phase.topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full" style={{ background: '#d4a843' }} />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
