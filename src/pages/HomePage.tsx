import { useNavigate } from 'react-router-dom';
import { AboutStudySection } from '../components/sections/AboutStudySection';
import { BenefitsPreviewSection } from '../components/sections/BenefitsPreviewSection';
import { ExpertsPreviewSection } from '../components/sections/ExpertsPreviewSection';
import { HeroSection } from '../components/sections/HeroSection';
import { JoinStudySection } from '../components/sections/JoinStudySection';

export function HomePage() {
  const navigate = useNavigate();

  return (
    <>
      <HeroSection onJoinStudy={() => navigate('/join')} />
      <AboutStudySection />
      <BenefitsPreviewSection />
      <ExpertsPreviewSection />
      <JoinStudySection />
    </>
  );
}
