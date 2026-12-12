import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { CinematicHero } from '@/components/home/CinematicHero';
import { ArchitecturalStorytelling } from '@/components/home/ArchitecturalStorytelling';
import { SpatialCategoryExplorer } from '@/components/home/SpatialCategoryExplorer';
import { FeaturedPropertiesSection } from '@/components/home/FeaturedPropertiesSection';
import { BrandTrustAndPerspectives } from '@/components/home/BrandTrustAndPerspectives';

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <CinematicHero />
      <ArchitecturalStorytelling />
      <FeaturedPropertiesSection />
      <SpatialCategoryExplorer />
      <BrandTrustAndPerspectives />
    </SmoothScrollProvider>
  );
}
