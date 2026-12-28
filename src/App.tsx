import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { LangProvider } from './context/LangContext';
import type { Lang } from './types/lang';
import TopBar from './components/TopBar';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Demo from './components/Demo';
import Testimonial from './components/Testimonial';
import Partners from './components/Partners';
import TrustBand from './components/TrustBand';
import Calculator from './components/Calculator';
import Pricing from './components/Pricing';
import ChannelsAndAddons from './components/ChannelsAndAddons';
import FAQ from './components/FAQ';
import FounderNote from './components/FounderNote';
import FinalCTA from './components/FinalCTA';
import Contact from './components/Contact';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import SofiaAgent from './components/sofia/SofiaAgent';

export default function App({ initialLang = 'es' }: { initialLang?: Lang }) {
  return (
    <LangProvider initialLang={initialLang}>
      <div className="min-h-screen font-body">
        <TopBar />
        <main>
          <Hero />
          <SofiaAgent />
          <PainPoints />
          <HowItWorks />
          <Features />
          <Demo />
          <Testimonial />
          <Partners />
          <TrustBand />
          <Calculator />
          <Pricing />
          <ChannelsAndAddons />
          <FAQ />
          <FounderNote />
          <FinalCTA />
          <Contact />
        </main>
        <FloatingWhatsApp />
        <Footer />
        <SpeedInsights />
      </div>
      <Analytics />
    </LangProvider>
  );
}
