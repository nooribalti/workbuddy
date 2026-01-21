import { ShareablePlansHero } from '@/app/components/ShareablePlansHero';
import { HowItWorks } from '@/app/components/HowItWorks';
import { PricingPlans } from '@/app/components/PricingPlans';
import { Benefits } from '@/app/components/Benefits';
import { Testimonials } from '@/app/components/Testimonials';
import { FAQ } from '@/app/components/FAQ';
import { CTA } from '@/app/components/CTA';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        <ShareablePlansHero />
        <HowItWorks />
        <PricingPlans />
        <Benefits />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
    </div>
  );
}