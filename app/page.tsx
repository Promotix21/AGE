import { BackgroundEffects } from '../components/background';
import { HeroSection } from '../components/hero';
import { ProblemSection } from '../components/problem';
import { FeaturesSection } from '../components/features';
import { StatsSection } from '../components/stats';
import { AdaptiveLoopSection } from '../components/loop';
import { ModulesSection } from '../components/modules';
import { StatusSection } from '../components/status';
import { CtaSection } from '../components/cta';

export default function AgeLandingPage() {
  return (
    <main className="relative min-h-screen">
      <BackgroundEffects />
      
      <div className="relative z-10 flex flex-col">
        <HeroSection />
        <ProblemSection />
        <FeaturesSection />
        <StatsSection />
        <AdaptiveLoopSection />
        <ModulesSection />
        <StatusSection />
        <CtaSection />
      </div>
    </main>
  );
}
