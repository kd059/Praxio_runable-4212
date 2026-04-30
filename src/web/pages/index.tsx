import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import IndustriesBar from '../components/IndustriesBar';
import ProblemSection from '../components/ProblemSection';
import SolutionSection from '../components/SolutionSection';
import HowItWorks from '../components/HowItWorks';
import VerticalsSection from '../components/VerticalsSection';
import SecuritySection from '../components/SecuritySection';
import ChannelsSection from '../components/ChannelsSection';
import DemoSection from '../components/DemoSection';
import PilotSection from '../components/PilotSection';
import PricingSection from '../components/PricingSection';
import FAQSection from '../components/FAQSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';
import { useReveal } from '../hooks/useParallax';

export default function Home() {
  useReveal();

  return (
    <div className="min-h-screen" style={{ background: '#050a14' }}>
      <Navbar />
      <HeroSection />
      <IndustriesBar />
      <ProblemSection />
      <SolutionSection />
      <HowItWorks />
      <VerticalsSection />
      <SecuritySection />
      <ChannelsSection />
      <DemoSection />
      <PilotSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}
