import Image from 'next/image'
import { Button } from '@/components/ui/button'

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[linear-gradient(110deg,#7d1112_0%,#a4161a_48%,#c84719_100%)] text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(255,178,42,0.24),transparent_32%)]" />
      <div className="absolute inset-y-0 right-0 hidden w-[38%] bg-[radial-gradient(circle_at_center,rgba(255,203,86,0.45),transparent_60%)] lg:block" />
      <div className="absolute left-[-120px] top-16 h-72 w-72 rounded-full border border-white/6" />
      <div className="absolute left-[-20px] top-24 h-48 w-48 rounded-full border border-white/6" />
      <div className="absolute right-10 top-28 hidden h-28 w-28 rounded-full border border-white/10 lg:block" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-20 pt-32 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:px-8 lg:pb-28 lg:pt-36">
        <div className="max-w-xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[#f7c36a]">
            Eat Sleep And
          </p>
          <h1 className="max-w-lg text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            Supper delicious Burger in town!
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-white/78 md:text-lg">
            Food is any substance consumed to provide nutritional support for an organism.
            Crispy, juicy and made to satisfy late-night cravings.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button className="h-12 rounded-full bg-[#f7a61c] px-7 text-sm font-bold text-[#791312] shadow-[0_14px_35px_-16px_rgba(247,166,28,0.9)] hover:bg-[#ffb83f]">
              Book Now
            </Button>
            <Button
              variant="outline"
              className="h-12 rounded-full border-white/25 bg-white/8 px-7 text-sm font-semibold text-white hover:bg-white/16 hover:text-white"
            >
              View Menu
            </Button>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-[520px] items-center justify-center">
          <div className="absolute inset-y-10 right-0 w-[78%] rounded-[48px] bg-[linear-gradient(180deg,rgba(255,182,53,0.95),rgba(243,131,11,0.98))] shadow-[0_25px_65px_-35px_rgba(64,17,2,0.9)]" />
          <div className="absolute left-6 top-10 hidden h-14 w-14 rounded-full border border-white/30 lg:block" />
          <div className="absolute bottom-6 left-0 hidden h-16 w-16 rounded-full border border-white/20 lg:block" />
          <div className="relative h-[320px] w-full sm:h-[380px] lg:h-[460px]">
            <Image
              src="/burger-hero.jpg"
              alt="Signature burger"
              fill
              loading="eager"
              className="object-contain drop-shadow-[0_30px_40px_rgba(61,11,10,0.45)]"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-6 bg-background [clip-path:polygon(0_45%,4%_72%,9%_58%,14%_80%,19%_64%,24%_86%,29%_70%,34%_88%,39%_66%,44%_84%,49%_68%,54%_88%,59%_62%,64%_84%,69%_66%,74%_86%,79%_60%,84%_80%,89%_58%,94%_74%,100%_48%,100%_100%,0_100%)]" />
    </section>
  )
}
