import Link from 'next/link'
import { Clock3, Facebook, Instagram, MapPin, Phone, Twitter } from 'lucide-react'

const socialLinks = [
  { href: 'https://facebook.com', label: 'Facebook', icon: Facebook },
  { href: 'https://instagram.com', label: 'Instagram', icon: Instagram },
  { href: 'https://twitter.com', label: 'Twitter', icon: Twitter },
]

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden bg-white pt-20">
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-[radial-gradient(circle_at_10%_100%,rgba(247,166,28,0.18),transparent_18%),radial-gradient(circle_at_85%_100%,rgba(125,17,18,0.12),transparent_18%)]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-[#f1e3d1] pb-12 md:grid-cols-[1.1fr_1fr_1fr]">
          <div>
            <h3 className="text-3xl font-extrabold text-[#1f120d]">Fresh.</h3>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#77685f]">
              Restaurant important support in every bite to be food and drink needs of the day.
              Simple, warm and always ready with your favorites.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#fff1d6] text-[#f08d16] transition hover:bg-[#f7a61c] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                )
              })}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-extrabold text-[#1f120d]">Contact Info</h4>
            <div className="mt-5 space-y-4 text-sm text-[#77685f]">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-[#f08d16]" />
                <span>+088 123 654 987</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-[#f08d16]" />
                <span>214 New Street, New York, USA</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-extrabold text-[#1f120d]">Opening Hours</h4>
            <div className="mt-5 space-y-4 text-sm text-[#77685f]">
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 h-4 w-4 text-[#f08d16]" />
                <span>Monday - Friday: 09:00 - 22:00</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 h-4 w-4 text-[#f08d16]" />
                <span>Saturday - Sunday: 11:00 - 23:00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="py-6 text-center text-sm text-[#98877b]">
          © 2026 Fresh. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
