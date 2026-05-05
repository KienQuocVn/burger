import Image from 'next/image'
import { Star } from 'lucide-react'

const reviews = [
  {
    id: 1,
    name: 'Robert William',
    comment:
      'I would be lost without restaurant. I would like to personally thank you for your outstanding product.',
  },
  {
    id: 2,
    name: 'Thomas Jooor',
    comment:
      'I made back the purchase price in just 48 hours. Restaurant is exactly what our business has been lacking.',
  },
  {
    id: 3,
    name: 'Charles Richard',
    comment:
      'Restaurant should be nominated for service of the year. I could probably go into sales for you.',
  },
]

export default function ReviewsSection() {
  return (
    <section id="reviews" className="bg-background py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#f7a61c]">
            Testimonials
          </p>
          <h2 className="mt-3 text-4xl font-extrabold text-[#21130f] md:text-5xl">
            Our Customers <span className="text-[#f7a61c]">Reviews</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#78675d]">
            Food is any substance consumed to provide nutritional support for an organism.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-[24px] border border-[#f0dfc8] bg-white p-6 shadow-[0_20px_50px_-40px_rgba(122,54,18,0.45)]"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-full">
                  <Image
                    src="/placeholder-user.jpg"
                    alt={review.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#21130f]">{review.name}</h3>
                  <div className="mt-2 flex items-center gap-1 text-[#f7a61c]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-5 text-sm leading-7 text-[#7b6c62]">{review.comment}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
