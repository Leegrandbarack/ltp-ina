import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { HeroSection } from '@/components/home/HeroSection';
import { AboutPreview } from '@/components/home/AboutPreview';
import { FilieresPreview } from '@/components/home/FilieresPreview';
import { NewsSection } from '@/components/home/NewsSection';

const Index = () => {
  const ref = useScrollAnimation();

  return (
    <div ref={ref}>
      <HeroSection />
      <AboutPreview />
      <FilieresPreview />
      <NewsSection />
    </div>
  );
};

export default Index;
