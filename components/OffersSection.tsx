import Image from 'next/image'

const offerCards = [
  {
    title: '50% Off Now!',
    subtitle: 'Discount For Delicious Tasty Burgers!',
    image: '/menu-4.jpg',
    className: 'md:row-span-2',
    tone: 'from-[#f7a61c]/90 via-[#f2b631]/65 to-transparent',
  },
  {
    title: 'Delicious Pizza',
    subtitle: 'Get your fresh slice today.',
    image: '/pizza-category.jpg',
    className: '',
    tone: 'from-[#c0391a]/85 via-[#8f1615]/50 to-transparent',
  },
  {
    title: 'American Burger',
    subtitle: 'Hot, melty and packed with flavor.',
    image: '/burger-hero.jpg',
    className: '',
    tone: 'from-[#1f8f66]/85 via-[#17604d]/45 to-transparent',
  },
]

export default function OffersSection() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <article className="group relative min-h-[320px] overflow-hidden rounded-[30px]">
          <Image
            src={offerCards[0].image}
            alt={offerCards[0].title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(247,166,28,0.92),rgba(247,166,28,0.45),transparent)]" />
          <div className="relative z-10 flex h-full max-w-sm flex-col justify-end p-8 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#7d1112]">
              Crispy Deals
            </p>
            <h3 className="mt-3 text-4xl font-extrabold leading-tight text-[#fff6e8]">
              {offerCards[0].title}
            </h3>
            <p className="mt-3 text-base leading-7 text-white/90">{offerCards[0].subtitle}</p>
          </div>
        </article>

        <div className="grid gap-6">
          {offerCards.slice(1).map((offer) => (
            <article
              key={offer.title}
              className="group relative min-h-[147px] overflow-hidden rounded-[30px]"
            >
              <Image
                src={offer.image}
                alt={offer.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className={`absolute inset-0 bg-gradient-to-r ${offer.tone}`} />
              <div className="relative z-10 flex h-full max-w-[230px] flex-col justify-end p-6 text-white">
                <h3 className="text-2xl font-extrabold leading-tight">{offer.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/88">{offer.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
