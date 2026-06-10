'use client';

import { MarketTicker } from '@/components/market-ticker';
import { GlassNavbar } from '@/components/glass-navbar';
import { HeroSection } from '@/components/hero-section';
import { TrustIndicators } from '@/components/trust-indicators';
import { ServicesSection } from '@/components/services-section';
import { TradingRoadmap } from '@/components/trading-roadmap';
import { MarketOverview } from '@/components/market-overview';
import { SignalsPreview } from '@/components/signals-preview';
import { TestimonialsSection } from '@/components/testimonials-section';
import { PricingSection } from '@/components/pricing-section';
import { FAQSection } from '@/components/faq-section';
import { CTASection } from '@/components/cta-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="relative">
      <MarketTicker />
      <GlassNavbar />
      <HeroSection />
      <TrustIndicators />
      <ServicesSection />
      <TradingRoadmap />
      <MarketOverview />
      <SignalsPreview />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  );
}
