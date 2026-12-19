'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Eye } from 'lucide-react'
import { img } from '@/assets/assets'

const categories = [
  {
    number: '01',
    title: 'WHEY PROTEIN',
    subtitle: 'Build Strength. Recover Better.',
    image: img.section_1,
    href: '/shop?category=protein',
  },
  {
    number: '02',
    title: 'PRE WORKOUT',
    subtitle: 'Energy For Every Rep.',
    image: img.section_2,
    href: '/shop?category=pre-workout',
  },
  {
    number: '03',
    title: 'SPORTS NUTRITION',
    subtitle: 'Fuel Your Performance.',
    image: img.section_3,
    href: '/shop?category=sports-nutrition',
  },
]

const Category = () => {
  return (
    <section className="relative overflow-hidden bg-[#101010] px-6 py-24 md:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[4px] text-[#FF7518]"
            >
              <span className="h-[2px] w-8 bg-[#FF7518]" />
              Explore Our Range
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-heading text-4xl font-black uppercase leading-none text-white sm:text-5xl md:text-7xl"
            >
              FUEL YOUR
              <span className="block text-[#FF7518]">GOALS.</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-sm text-sm leading-7 text-white/45"
          >
            Find the right nutrition for your training, recovery, and everyday
            performance. Everything starts with the right fuel.
          </motion.p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {categories.map((category, index) => (
            <motion.div
              key={category.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
            >
              <Link
                href={category.href}
                className="group relative block h-[420px] overflow-hidden border border-white/10 bg-[#1a1a1a] sm:h-[480px]"
              >
                <div className="absolute inset-0">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover opacity-65 transition-all duration-700 group-hover:scale-110 group-hover:opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                </div>

                <div className="absolute left-6 top-6">
                  <span className="text-xs font-bold tracking-[3px] text-[#FF7518]">
                    / {category.number}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8">
                  <p className="mb-3 text-[10px] font-bold uppercase tracking-[2px] text-[#FF7518]">
                    Pro Fuel Collection
                  </p>

                  <h3 className="font-heading text-3xl font-black uppercase leading-none text-white sm:text-4xl">
                    {category.title}
                  </h3>

                  <p className="mt-3 text-sm text-white/55">
                    {category.subtitle}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-white/20 pt-5">
                    <span className="text-[10px] font-bold uppercase tracking-[2px] text-white">
                      Explore Category
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF7518] text-black transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#FFE0C2]">
                      <Eye size={19} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Category