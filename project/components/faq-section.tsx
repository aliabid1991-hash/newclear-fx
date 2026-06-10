'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { question: 'How do the trading signals work?', answer: 'Our analysts identify high-probability trade setups using technical and fundamental analysis. We send you the entry price, stop loss, take profit levels, and the reasoning behind each trade. You can choose to follow the signals or use them to validate your own analysis.' },
  { question: 'What markets do you cover?', answer: 'We primarily focus on major and minor forex pairs (EUR/USD, GBP/USD, USD/JPY, etc.), but also cover gold (XAU/USD), silver, major indices (S&P 500, NASDAQ, DAX), and select cryptocurrencies. Our Professional and Elite plans include the full range of markets.' },
  { question: 'Is this suitable for beginners?', answer: 'Absolutely. Our Starter plan is designed specifically for beginners. We provide educational resources, a structured learning path (the Roadmap), and a supportive community. The signals help you understand how professional traders think about the markets while you learn.' },
  { question: 'How accurate are your signals?', answer: 'Our historical win rate is approximately 87%, but this varies by market conditions. We focus on high reward-to-risk setups (typically 1:2 or better), meaning even with occasional losses, the overall portfolio can be profitable. We always recommend proper risk management of 1-2% per trade.' },
  { question: 'Can I cancel my subscription anytime?', answer: 'Yes, you can cancel your subscription at any time from your account settings. You will continue to have access until the end of your current billing period. No contracts, no hidden fees.' },
  { question: 'Do you offer a free trial?', answer: 'We offer a 7-day trial for all plans. You get full access to experience our service risk-free. If it is not for you, cancel before the trial ends and you will not be charged.' },
  { question: 'How quickly will I receive signals?', answer: 'Signals are delivered instantly via push notification, Telegram, and email. Our team monitors markets 24/5 during forex trading hours, so you can receive signals at any time.' },
  { question: 'What makes NewClear FX different from other signal services?', answer: 'Three things: transparency, education, and community. We publish our full track record (winners and losers). We teach you WHY we take each trade, not just WHEN. And our community of 15,000+ traders provides accountability and shared learning that accelerates your growth.' },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm font-medium mb-4" style={{ borderColor: 'hsl(43 72% 52% / 0.25)', color: '#d4a843' }}>
            FAQ
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Frequently Asked{' '}
            <span style={{ background: 'linear-gradient(135deg, #d4a843, #f0c040, #b8960c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Questions
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Everything you need to know about NewClear FX before getting started.</p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="border-b"
              style={{ borderColor: 'hsl(43 72% 52% / 0.15)' }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full py-6 flex items-center justify-between text-left"
              >
                <span className="font-medium pr-4">{faq.question}</span>
                <ChevronDown
                  className={`flex-shrink-0 h-5 w-5 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                  style={{ color: '#d4a843' }}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
