
'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Search, ShoppingBag, ArrowUpRight } from 'lucide-react'

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Shop', href: '/shop' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

const Navbar = () => {
  return (
    <div className="fixed top-0 left-0 z-50 w-full px-4 pt-5 md:px-6">

      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto flex max-w-7xl items-center justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#101010]/85 px-5 py-4 shadow-2xl shadow-black/20 backdrop-blur-xl md:px-8 md:py-5"
      >

        <div className="pointer-events-none absolute -top-20 left-1/3 h-32 w-64 bg-[#FF7518]/10 blur-[70px]" />

        <motion.div whileHover={{ scale: 1.04 }} className="relative z-10">
          <Link href="/" className="flex flex-col">
            <h1 className="text-2xl font-heading font-bold tracking-tighter text-white">
              PRO<span className="text-[#FF7518]">FUEL.</span>
            </h1>
            <span className="text-[8px] tracking-[4px] text-[#FFE0C2]">
              BUILT FOR MORE
            </span>
          </Link>
        </motion.div>

        <div className="hidden items-center gap-9 md:flex">
          {navItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.12 }}
            >
              <Link
                href={item.href}
                className="group relative text-xs uppercase tracking-[2px] text-white/60 transition-colors duration-300 hover:text-white"
              >
                {item.name}
                <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-[#FF7518] transition-all duration-300 group-hover:w-full" />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 flex items-center gap-5">
          <motion.div whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}>
            <Link href="/search" className="text-white/70 transition-colors hover:text-[#FF7518]">
              <Search size={19} />
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}>
            <Link href="/cart" className="text-white/70 transition-colors hover:text-[#FF7518]">
              <ShoppingBag size={19} />
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="hidden sm:block">
            <Link
              href="/shop"
              className="group flex items-center gap-3 bg-[#FF7518] px-5 py-3 text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-[#FFE0C2]"
            >
              Explore Store
              <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>

      </motion.nav>
    </div>
  )
}

export default Navbar
