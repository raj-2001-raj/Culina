import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import ProductDemo from '@/components/ProductDemo';
import HowItWorks from '@/components/HowItWorks';
import ValidationHub from '@/components/ValidationHub';
import WearableIntegration from '@/components/WearableIntegration';
import KitchenSetup from '@/components/KitchenSetup';
import SmartOrder from '@/components/SmartOrder';
import ValuePropositions from '@/components/ValuePropositions';
import Pricing from '@/components/Pricing';
import Investors from '@/components/Investors';
import SaltTest from '@/components/SaltTest';
import Waitlist from '@/components/Waitlist';
import DownloadApp from '@/components/DownloadApp';
import Footer from '@/components/Footer';
import AIChatbot from '@/components/AIChatbot';

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <ValidationHub />
      <ProductDemo />
      <WearableIntegration />
      <KitchenSetup />
      <SmartOrder />
      <ValuePropositions />
      <Pricing />
      <DownloadApp />
      <SaltTest />
      <Investors />
      <Waitlist />
      <Footer />
      <AIChatbot />
    </main>
  );
}
