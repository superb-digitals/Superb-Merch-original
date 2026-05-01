import { Hero } from '@/components/home/hero';
import { FeaturedProducts } from '@/components/home/featured-products';

export default function HomePage() {
  return (
    <div className="space-y-12">
      <Hero />
      <FeaturedProducts />
    </div>
  );
}
