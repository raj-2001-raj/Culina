import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PageViewTracker from '@/components/PageViewTracker';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import ProductDemo from '@/components/ProductDemo';
import WearableIntegration from '@/components/WearableIntegration';
import KitchenSetup from '@/components/KitchenSetup';
import SmartOrder from '@/components/SmartOrder';
import Waitlist from '@/components/Waitlist';
import DownloadApp from '@/components/DownloadApp';
import Footer from '@/components/Footer';
import AIChatbot from '@/components/AIChatbot';

export default function Home() {
  return (
    <main className="relative">
      <PageViewTracker />
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <ProductDemo />
      <WearableIntegration />
      <KitchenSetup />
      <SmartOrder />
      <DownloadApp />
      <Waitlist />
      <Footer />
      <AIChatbot />
    </main>
  );
}
