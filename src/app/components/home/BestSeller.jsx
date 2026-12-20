
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
<<<<<<< HEAD
import { Eye, ShoppingBag, ShoppingCart, Zap } from 'lucide-react'
=======
import { ArrowUpRight, ShoppingBag } from 'lucide-react'
>>>>>>> 08be8b564f3b1ddf00c32400eccb809c8822689e
import { img } from '@/assets/assets'

const products = [
  {
    id: '01',
    name: 'WHEY PROTEIN',
<<<<<<< HEAD
    category: 'MUSCLE RECOVERY',
    description: 'Power your recovery. Build stronger.',
    price: '₹2,499',
    oldPrice: '₹2,999',
    image: img.p_5,
    tag: 'BEST SELLER',
=======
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
>>>>>>> 08be8b564f3b1ddf00c32400eccb809c8822689e
  },
  {
    id: '03',
    name: 'SPORTS NUTRITION',
<<<<<<< HEAD
    category: 'DAILY PERFORMANCE',
    description: 'Everyday nutrition. Maximum potential.',
    price: '₹1,899',
    oldPrice: '₹2,299',
    image: img.p_4,
    tag: 'TOP RATED',
  },
]

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const BestSeller = () => {
  return (
    <section className="overflow-hidden bg-[#f2f0eb] px-5 py-20 text-[#171717] sm:px-8 md:px-12 lg:px-20 lg:py-28">

      <div className="mx-auto max-w-[1400px]">

        <div className="mb-16 flex flex-col justify-between gap-8 border-b border-black/15 pb-10 md:flex-row md:items-end">

          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-6 flex items-center gap-3 text-[10px] font-bold tracking-[3px] text-[#e65f19]"
            >
              <span className="h-[2px] w-8 bg-[#e65f19]" />
              PERFORMANCE ESSENTIALS
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="font-heading text-5xl font-black uppercase leading-[0.85] tracking-tight sm:text-7xl lg:text-[100px]"
            >
              TRAIN.
              <br />
              <span className="text-[#e65f19]">RECOVER.</span>
              <br />
              REPEAT.
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-xs"
          >
            <p className="text-sm leading-7 text-black/55">
              Everything you need to take your fitness journey further.
              Discover our most loved performance essentials.
            </p>

            <Link
              href="/shop"
              className="group mt-7 inline-flex items-center gap-4 border-b border-black pb-3 text-[10px] font-bold tracking-[2px] transition-colors hover:border-[#e65f19] hover:text-[#e65f19]"
            >
              DISCOVER ALL PRODUCTS
              <ShoppingCart
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 md:gap-6">

          {products.map((product, index) => (
            <motion.div
              key={product.id}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: index * 0.18 }}
              whileHover={{ y: -6 }}
              className="rounded-xl border border-gray-300 p-2 transition-shadow duration-500 hover:shadow-xl md:p-4"
            >

              <div className="relative overflow-hidden rounded-md">

                <Image
                  src={product.image}
                  width={500}
                  height={500}
                  alt={product.name}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="mx-auto h-auto w-full max-w-[350px] rounded-md object-contain transition-transform duration-700 ease-out hover:scale-105"
                />

                <motion.div
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.15 }}
                  className="absolute right-2 top-2 bg-orange-500 p-2 text-[8px] font-medium text-white sm:text-[9px]"
                >
                  <p>{product.category}</p>
                </motion.div>

                <motion.a 
                  href={'/productInformation'}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={`View ${product.name}`}
                  className="absolute bottom-2 right-2 rounded-full bg-black p-2 text-white transition-colors hover:bg-orange-500"
                >
                  <Eye size={18} />
                </motion.a>

              </div>

              <div className="flex flex-col gap-4 p-3 sm:p-4">

                <div>
                  <h3 className="text-base font-semibold sm:text-lg">
                    {product.name}
                  </h3>

                  <p className="text-xs font-medium text-gray-600">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold tracking-wider sm:text-xl">
                    {product.price}
                  </p>
                </div>

                <div className="flex flex-col gap-2">

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    className="flex w-full items-center justify-center gap-3 border bg-transparent p-3 text-[10px] font-semibold uppercase transition-colors duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-white sm:text-xs"
                  >
                    <Zap size={17} />
                    Quick Order
                  </motion.button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    className="flex w-full items-center justify-center gap-3 bg-black p-3 text-[10px] font-semibold uppercase text-white transition-colors duration-300 hover:bg-orange-500 sm:text-xs"
                  >
                    <ShoppingBag size={17} />
                    Add To Cart
                  </motion.button>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-black/15 pt-6 sm:flex-row sm:items-center">
          <p className="text-[9px] font-bold tracking-[2px] text-black/40">
            ENGINEERED FOR YOUR NEXT LEVEL.
          </p>

          <p className="font-heading text-xs font-bold tracking-[2px]">
            NO EXCUSES. JUST RESULTS.
          </p>
        </div>

=======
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
>>>>>>> 08be8b564f3b1ddf00c32400eccb809c8822689e
      </div>
    </section>
  )
}

export default BestSeller
