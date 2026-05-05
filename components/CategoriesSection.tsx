import Image from 'next/image'
import { Beef, CupSoda, Pizza, UtensilsCrossed } from 'lucide-react'

const categories = [
  {
    id: 1,
    name: 'Maxican Pizza',
    icon: Pizza,
    image: '/pizza-category.jpg',
    description: 'Food is any substance consumed to provide nutritional support for an organism.',
  },
  {
    id: 2,
    name: 'Soft Drinks',
    icon: CupSoda,
    image: '/drink-category.jpg',
    description: 'Food is any substance consumed to provide nutritional support for an organism.',
  },
  {
    id: 3,
    name: 'French Fry',
    icon: UtensilsCrossed,
    image: '/menu-2.jpg',
    description: 'Food is any substance consumed to provide nutritional support for an organism.',
  },
  {
    id: 4,
    name: 'Burger Kinge',
    icon: Beef,
    image: '/menu-4.jpg',
    description: 'Food is any substance consumed to provide nutritional support for an organism.',
  },
]

export default function CategoriesSection() {
  return (
    <section className="bg-background py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon

            return (
              <article
                key={category.id}
                className="group overflow-hidden rounded-[28px] border border-[#f0dfc8] bg-white p-7 pb-0 text-center shadow-[0_24px_60px_-42px_rgba(122,54,18,0.45)] transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#fff4de] text-[#e5a11f]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-[#20120d]">{category.name}</h3>
                <p className="mx-auto mt-3 max-w-[220px] text-sm leading-6 text-[#867469]">
                  {category.description}
                </p>

                <div className="relative mt-10 h-36 overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 h-20 rounded-t-[120px] bg-[linear-gradient(180deg,#f8b034_0%,#f18c0f_100%)]" />
                  <div className="absolute inset-x-0 bottom-5 mx-auto h-28 w-28 overflow-hidden rounded-full border-[8px] border-white shadow-lg">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mx-auto mt-8 h-1.5 w-32 rounded-full bg-[#edc38a]/55">
          <div className="h-full w-16 rounded-full bg-[#f7a61c]" />
        </div>
      </div>
    </section>
  )
}
