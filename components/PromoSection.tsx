import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

const features = [
  'Delicious & Healthy Foods',
  'Specific Family And Kids Zone',
  'Music & Other Facilities',
  'Fastest Food Home Delivery',
]

export default function PromoSection() {
  return (
    <section id="about" className="bg-white py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div className="relative">
          <div className="absolute left-2 top-3 flex h-24 w-24 rotate-[-10deg] flex-col items-center justify-center rounded-full bg-[#ef4032] text-white shadow-[0_20px_40px_-22px_rgba(239,64,50,0.9)]">
            <span className="text-3xl font-extrabold">50%</span>
            <span className="text-xs font-bold uppercase tracking-[0.2em]">Off Now</span>
          </div>
          <div className="relative mx-auto h-[330px] max-w-[460px]">
            <div className="absolute bottom-4 left-0 h-[250px] w-[250px] overflow-hidden rounded-full bg-[#fff1d6] shadow-[0_28px_55px_-35px_rgba(120,61,10,0.45)]">
              <Image
                src="/burger-hero.jpg"
                alt="Burger combo"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute right-6 top-7 h-44 w-36 overflow-hidden rounded-[28px] border-8 border-white bg-white shadow-[0_24px_55px_-30px_rgba(120,61,10,0.35)]">
              <Image
                src="/drink-category.jpg"
                alt="Cold drinks"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-10 right-0 h-20 w-28 rounded-[24px] bg-[#f7a61c] shadow-[0_18px_40px_-24px_rgba(247,166,28,0.95)]" />
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#f7a61c]">
            About Our Food
          </p>
          <h2 className="mt-3 max-w-xl text-4xl font-extrabold leading-tight text-[#21130f] md:text-5xl">
            Caferio Burgers, and Best Pizzas in Town!
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#75655b]">
            We put burgers and pizzas on the menu and have never looked back. Discover
            world class flavors, tempting fries and cool drinks packed into one perfect meal.
          </p>

          <div className="mt-8 space-y-4">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3 text-[#2a1b16]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fff1d6] text-[#f7a61c]">
                  <Check className="h-4 w-4" />
                </span>
                <span className="font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <Button className="mt-8 h-12 rounded-full bg-[#f7a61c] px-7 text-sm font-bold text-[#791312] hover:bg-[#ffb83f]">
            Read More
          </Button>
        </div>
      </div>
    </section>
  )
}
