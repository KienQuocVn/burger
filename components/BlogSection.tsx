import Image from 'next/image'
import { ArrowRight, CalendarDays } from 'lucide-react'

const blogPosts = [
  {
    title: 'What Do You Think About Cheese Pizza Recipes?',
    image: '/menu-1.jpg',
  },
  {
    title: 'Making Chicken Strips With New Delicious Ingredients.',
    image: '/menu-6.jpg',
  },
  {
    title: 'Innovative Hot Chessyraw Pasta Make Greater Fact.',
    image: '/pasta-dish.jpg',
  },
]

export default function BlogSection() {
  return (
    <section id="blog" className="bg-background py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#f7a61c]">
            Latest Blog Posts
          </p>
          <h2 className="mt-3 text-4xl font-extrabold text-[#21130f] md:text-5xl">
            This Is All About <span className="text-[#f7a61c]">Foods</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#78675d]">
            Food is any substance consumed to provide nutritional support for an organism.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.title}
              className="overflow-hidden rounded-[26px] border border-[#f0dfc8] bg-white shadow-[0_22px_55px_-45px_rgba(122,54,18,0.45)]"
            >
              <div className="relative h-56">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm font-medium text-[#a1897a]">
                  <CalendarDays className="h-4 w-4 text-[#f7a61c]" />
                  25 Nov, 2025
                </div>
                <h3 className="mt-4 text-xl font-extrabold leading-snug text-[#21130f]">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#7b6c62]">
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.
                </p>
                <button className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[#791312]">
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
