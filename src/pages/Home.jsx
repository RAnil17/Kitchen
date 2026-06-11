import KitchenVisualizer from '../components/visualizer/KitchenVisualizer';
import FeaturedCategories from '../components/sections/FeaturedCategories';
import BestSellers from '../components/sections/BestSellers';
import PriceTransparency from '../components/sections/PriceTransparency';
import BrandShowcase from '../components/sections/BrandShowcase';
import KitchenPackages from '../components/sections/KitchenPackages';
import ProjectGallery from '../components/sections/ProjectGallery';
import KitchenBuilder from '../components/sections/KitchenBuilder';
import ConsultationCTA from '../components/sections/ConsultationCTA';

export default function Home() {
  return (
    <>
      {/* SEO */}
      <title>Om Shree Kitchens — Premium Kitchen Appliances | Interactive Showroom</title>

      {/* Section 1: Interactive Kitchen Visualizer Hero */}
      <KitchenVisualizer />

      {/* Section 2: Featured Categories */}
      <FeaturedCategories />

      {/* Section 3: Best Sellers */}
      <BestSellers />

      {/* Section 4: Price Transparency */}
      <PriceTransparency />

      {/* Section 5: Brand Showcase */}
      <BrandShowcase />

      {/* Section 6: Kitchen Packages */}
      <KitchenPackages />

      {/* Section 7: Real Project Gallery */}
      <ProjectGallery />

      {/* Section 8: Build My Kitchen */}
      <KitchenBuilder />

      {/* Section 9: Consultation CTA */}
      <ConsultationCTA />
    </>
  );
}
