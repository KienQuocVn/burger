import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import CategoriesSection from '@/components/CategoriesSection'
import PromoSection from '@/components/PromoSection'
import MenuGrid from '@/components/MenuGrid'
import DeliverySection from '@/components/DeliverySection'
import ConvenienceSection from '@/components/ConvenienceSection'
import ReviewsSection from '@/components/ReviewsSection'
import OffersSection from '@/components/OffersSection'
import BlogSection from '@/components/BlogSection'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Fresh - Delicious Burgers & Food Delivery',
  description: 'Order delicious burgers, pizzas, and more with fast delivery',
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Header />
      <HeroSection />
      <CategoriesSection />
      <PromoSection />
      <MenuGrid />
      <DeliverySection />
      <ConvenienceSection />
      <ReviewsSection />
      <OffersSection />
      <BlogSection />
      <Footer />
    </main>
  )
}
