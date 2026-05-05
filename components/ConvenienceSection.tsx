import { Bike, Package, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ConvenienceSection() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#f7a61c]">
            Fast Delivery
          </p>
          <h2 className="mt-3 text-4xl font-extrabold leading-tight text-[#21130f] md:text-5xl">
            A Moments Of Delivered On Right Time & Place
          </h2>
          <p className="mt-5 text-base leading-7 text-[#75655b]">
            We understand the importance and your favorite dinner will be hot and fresh.
            Track every order in real time and enjoy a smooth pickup or delivery experience.
          </p>
          <Button className="mt-8 h-12 rounded-full bg-[#f7a61c] px-7 text-sm font-bold text-[#791312] hover:bg-[#ffb83f]">
            Read More
          </Button>
        </div>

        <div className="relative mx-auto flex min-h-[320px] w-full max-w-[520px] items-center justify-center">
          <div className="absolute h-64 w-64 rounded-full bg-[#fff0d7]" />
          <div className="absolute right-12 top-8 flex h-16 w-16 items-center justify-center rounded-[20px] bg-[#f7a61c] text-white shadow-lg">
            <Package className="h-8 w-8" />
          </div>
          <div className="absolute left-12 top-16 flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-[#f7a61c] text-[#f7a61c]">
            <Sparkles className="h-6 w-6" />
          </div>
          <div className="absolute bottom-10 left-10 h-8 w-20 rounded-full bg-[#f1dfc7]" />
          <div className="relative z-10 text-[#7d1112]">
            <Bike className="h-56 w-56 stroke-[1.4]" />
          </div>
        </div>
      </div>
    </section>
  )
}
