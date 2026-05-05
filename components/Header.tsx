'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const links = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About Us' },
    { href: '#menu', label: 'Shop' },
    { href: '#blog', label: 'Blog' },
    { href: '#contact', label: 'Contact Us' },
  ]

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-20 items-center justify-between gap-6 py-5 text-white">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-extrabold tracking-tight">
              Fresh
            </Link>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/80 transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              aria-label="Cart"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#f7a61c] text-[#7d1712] transition hover:bg-[#ffb83f]"
            >
              <ShoppingBag className="h-4 w-4" />
            </button>
          </div>

          <button
            className="text-white lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <nav className="rounded-[28px] border border-white/15 bg-[#7f120f]/95 px-5 py-4 text-white shadow-2xl backdrop-blur lg:hidden">
            <div className="flex flex-col gap-3">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-3 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3">
              <button className="flex h-10 flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 text-sm font-semibold">
                <Search className="h-4 w-4" />
                Search
              </button>
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f7a61c] text-[#7d1712]">
                <ShoppingBag className="h-4 w-4" />
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
