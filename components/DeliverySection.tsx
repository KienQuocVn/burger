import Image from 'next/image'
import { Button } from '@/components/ui/button'

export default function DeliverySection() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(110deg,#7e1012_0%,#a2141b_52%,#8b1013_100%)] py-16 text-white md:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(255,186,60,0.18),transparent_36%),radial-gradient(circle_at_left,rgba(255,255,255,0.08),transparent_28%)]" />
      <div className="absolute left-0 right-0 top-0 h-5 bg-background [clip-path:polygon(0_45%,4%_72%,9%_58%,14%_80%,19%_64%,24%_86%,29%_70%,34%_88%,39%_66%,44%_84%,49%_68%,54%_88%,59%_62%,64%_84%,69%_66%,74%_86%,79%_60%,84%_80%,89%_58%,94%_74%,100%_48%,100%_0,0_0)]" />
      <div className="absolute bottom-0 left-0 right-0 h-5 bg-background [clip-path:polygon(0_45%,4%_72%,9%_58%,14%_80%,19%_64%,24%_86%,29%_70%,34%_88%,39%_66%,44%_84%,49%_68%,54%_88%,59%_62%,64%_84%,69%_66%,74%_86%,79%_60%,84%_80%,89%_58%,94%_74%,100%_48%,100%_100%,0_100%)]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#f7a61c]">
            Crispy Burger
          </p>
          <h2 className="mt-3 text-4xl font-extrabold leading-tight md:text-5xl">
            The Foodie Have Excellent Of Quality Burgers!
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-white/78">
            The excellence in thoughts also served in tasty burgers. Cheese with hot
            sauces, crispy veggies and a custom roasted bun make it a burger you remember.
          </p>
          <Button className="mt-8 h-12 rounded-full bg-[#f7a61c] px-7 text-sm font-bold text-[#791312] hover:bg-[#ffb83f]">
            Order Now
          </Button>
        </div>

        <div className="relative mx-auto h-[280px] w-full max-w-[430px]">
          <div className="absolute left-5 top-2 z-10 flex h-20 w-20 flex-col items-center justify-center rounded-full bg-white text-[#ba2619] shadow-lg">
            <span className="text-xs font-semibold uppercase tracking-[0.18em]">Get Up To</span>
            <span className="text-2xl font-extrabold">50%</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em]">Off Now</span>
          </div>
          <Image
            src="/burger-hero.jpg"
            alt="Quality burger"
            fill
            className="object-contain drop-shadow-[0_28px_35px_rgba(47,8,7,0.4)]"
          />
        </div>
      </div>
    </section>
  )
}
