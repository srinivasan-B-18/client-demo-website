
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, ShoppingBag } from 'lucide-react'
import { img } from '@/assets/assets'

const products = [
  {
    id: '01',
    name: 'WHEY PROTEIN',
    category: 'Muscle Recovery',
    price: '₹2,499',
    oldPrice: '₹2,999',
    image: img.section_4,
    tag: 'BEST SELLER',
    href: '/shop',
  },
  {
    id: '02',
    name: 'PRE WORKOUT',
    category: 'Energy & Focus',
    price: '₹1,499',
    oldPrice: '₹1,799',
    image: img.section_6,
    tag: 'POPULAR',
    href: '/shop',
  },
  {
    id: '03',
    name: 'SPORTS NUTRITION',
    category: 'Daily Performance',
    price: '₹1,899',
    oldPrice: '₹2,299',
    image: img.section_9,
    tag: 'TOP PICK',
    href: '/shop',
  },
]

const BestSeller = () => {
  return (
    <section className="bg-[#101010] px-6 py-24 md:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-5 text-[10px] font-bold uppercase tracking-[4px] text-[#FF7518]"
            >
              / CUSTOMER FAVOURITES
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-heading text-5xl font-black uppercase leading-none text-white sm:text-6xl md:text-8xl"
            >
              BEST
              <span className="text-[#FF7518]"> SELLERS.</span>
            </motion.h2>
          </div>

          <Link
            href="/shop"
            className="group flex w-fit items-center gap-3 border-b border-white/20 pb-2 text-[10px] font-bold uppercase tracking-[2px] text-white transition-colors hover:border-[#FF7518] hover:text-[#FF7518]"
          >
            View All Products
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group"
            >
              <Link href={product.href} className="block">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#1b1b1b]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,117,24,0.12),transparent_65%)]" />

                  <span className="absolute left-5 top-5 z-10 border border-white/10 bg-black/50 px-3 py-2 text-[8px] font-bold tracking-[2px] text-[#FF7518] backdrop-blur-sm">
                    {product.tag}
                  </span>

                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain p-8 transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute bottom-5 right-5 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-[#FF7518] text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ShoppingBag size={18} />
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4 py-5">
                  <div>
                    <p className="mb-2 text-[9px] font-bold uppercase tracking-[2px] text-white/35">
                      {product.category}
                    </p>

                    <h3 className="font-heading text-xl font-black uppercase text-white transition-colors group-hover:text-[#FF7518]">
                      {product.name}
                    </h3>

                    <div className="mt-3 flex items-center gap-3">
                      <span className="text-sm font-bold text-white">
                        {product.price}
                      </span>
                      <span className="text-xs text-white/30 line-through">
                        {product.oldPrice}
                      </span>
                    </div>
                  </div>

                  <span className="mt-5 text-[10px] tracking-widest text-white/30">
                    / {product.id}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BestSeller
