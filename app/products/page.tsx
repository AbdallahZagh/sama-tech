import ProductsHero from '../components/sections/products/ProductsHero';
import CTA from '../components/layout/CTA';
import ProductsSection from '../components/sections/products/ProductsSection';

export default function ProductsPage() {
  return (
    <main className="bg-[#EFF4FF] min-h-screen pb-24 px-6 lg:px-12">
      
      <ProductsHero />

      <ProductsSection/>

      <CTA/>

    </main>
  );
}