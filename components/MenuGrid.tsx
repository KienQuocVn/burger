import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ShoppingBag } from 'lucide-react'

const filters = ['Pizza', 'Burger', 'Chicken']

const menuItems = [
  {
    id: 1,
    name: 'Fried Chicken Unlimited',
    price: '$4.50',
    image: '/menu-1.jpg',
  },
  {
    id: 2,
    name: 'Burger King Whopper',
    price: '$3.50',
    image: '/menu-5.jpg',
  },
  {
    id: 3,
    name: 'White Castle Pizza',
    price: '$5.00',
    image: '/menu-2.jpg',
  },
  {
    id: 4,
    name: 'Bell Burrito Supreme',
    price: '$3.80',
    image: '/menu-3.jpg',
  },
  {
    id: 5,
    name: 'Kung Pao Chicken BBQ',
    price: '$6.20',
    image: '/menu-4.jpg',
  },
  {
    id: 6,
    name: "Wendy's Chicken",
    price: '$5.20',
    image: '/menu-6.jpg',
  },
]

export default function MenuGrid() {
  return (
    <section id="menu" className="bg-background py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#f7a61c]">
            Popular Dishes
          </p>
          <h2 className="mt-3 text-4xl font-extrabold text-[#221410] md:text-5xl">
            Choose Your Best Meal
          </h2>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full bg-[#f7a61c] px-4 py-2 text-sm font-bold text-[#791312]">
              All
            </span>
            {filters.map((filter) => (
              <span
                key={filter}
                className="rounded-full border border-[#ead8c2] bg-white px-4 py-2 text-sm font-medium text-[#725f52]"
              >
                {filter}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {menuItems.map((item) => (
            <article
              key={item.id}
              className="rounded-[28px] border border-[#f0dfc8] bg-white p-6 shadow-[0_20px_55px_-40px_rgba(122,54,18,0.45)]"
            >
              <div className="relative mx-auto h-52 w-52 overflow-hidden rounded-full bg-[#fff4de]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="mx-auto mt-4 flex w-fit items-center gap-1 rounded-full border border-[#f0dfc8] bg-white px-3 py-1 text-[#f7a61c] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#f7a61c]" />
                <span className="h-2 w-2 rounded-full bg-[#f7a61c]" />
                <span className="h-2 w-2 rounded-full bg-[#f7a61c]" />
              </div>

              <h3 className="mt-5 text-center text-xl font-extrabold text-[#251510]">
                {item.name}
              </h3>
              <div className="mt-5 flex items-center justify-between gap-4">
                <span className="text-lg font-bold text-[#f08d16]">{item.price}</span>
                <Button className="h-10 rounded-full bg-[#f7a61c] px-5 text-xs font-bold uppercase tracking-[0.18em] text-[#791312] hover:bg-[#ffb83f]">
                  <ShoppingBag className="h-4 w-4" />
                  Order Now
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
