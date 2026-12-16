import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { ProductShowcaseSection } from './components/ProductShowcaseSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { TrialModal } from './components/TrialModal';
import { BillingCadence, PlanId } from './utils/saasLogic';
import { useScrollReveal } from './utils/useScrollReveal';

export default function App() {
  useScrollReveal();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'trial' | 'demo'>('trial');
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('professional');
  const [selectedCadence, setSelectedCadence] = useState<BillingCadence>('annual');

  const openTrialModal = (planId: PlanId = 'professional', cadence: BillingCadence = 'annual') => {
    setModalMode('trial');
    setSelectedPlan(planId);
    setSelectedCadence(cadence);
    setModalOpen(true);
  };

  const openDemoModal = () => {
    setModalMode('demo');
    setSelectedPlan('enterprise');
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenTrial={() => openTrialModal('professional', selectedCadence)} />

      <main className="flex-1">
        <HeroSection onStartTrial={() => openTrialModal('professional', selectedCadence)} />
        <FeaturesSection />
        <ProductShowcaseSection onOpenDemo={openDemoModal} />
        <PricingSection
          onSelectPlan={(planId, cadence) => openTrialModal(planId, cadence)}
        />
        <TestimonialsSection />
      </main>

      <FinalCtaAndFooter
        onStartTrial={() => openTrialModal('professional', selectedCadence)}
        onBookDemo={openDemoModal}
      />

      <TrialModal
        isOpen={modalOpen}
        initialPlan={selectedPlan}
        cadence={selectedCadence}
        mode={modalMode}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
