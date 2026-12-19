
'use client'

import { motion } from 'framer-motion'
import {
  ShieldCheck,
  BadgeCheck,
  PackageCheck,
  Headphones,
  ArrowUpRight,
} from 'lucide-react'

const benefits = [
  {
    number: '01',
    title: 'QUALITY PRODUCTS',
    description: 'Carefully selected nutrition essentials.',
    icon: ShieldCheck,
  },
  {
    number: '02',
    title: 'GENUINE SELECTION',
    description: 'A focus on authentic products and brands.',
    icon: BadgeCheck,
  },
  {
    number: '03',
    title: 'SECURE DELIVERY',
    description: 'A smooth and reliable ordering experience.',
    icon: PackageCheck,
  },
  {
    number: '04',
    title: 'CUSTOMER SUPPORT',
    description: 'Help when you need it, throughout your journey.',
    icon: Headphones,
  },
]

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden bg-[#171717] px-6 py-24 md:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">

          <div className="flex flex-col justify-between">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-7 text-[10px] font-bold uppercase tracking-[4px] text-[#FF7518]"
              >
                / WHY PRO FUEL
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="font-heading text-5xl font-black uppercase leading-[0.88] tracking-tight text-white sm:text-7xl lg:text-[90px]"
              >
                MORE THAN
                <span className="block text-[#FF7518]">NUTRITION.</span>
                BUILT FOR
                <span className="block">PROGRESS.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mt-8 max-w-md text-sm leading-8 text-white/45"
              >
                Your fitness journey deserves the right support. From product
                selection to delivery, Pro Fuel focuses on making your
                nutrition shopping experience simple and reliable.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 flex items-center gap-4"
            >
              <span className="h-[1px] w-12 bg-[#FF7518]" />
              <span className="text-[10px] font-bold uppercase tracking-[3px] text-white/50">
                Fuel Your Ambition
              </span>
            </motion.div>
          </div>

          <div className="flex flex-col justify-center">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon

              return (
                <motion.div
                  key={benefit.number}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className="group flex items-center gap-5 border-b border-white/10 py-7 first:border-t"
                >
                  <span className="text-[10px] font-bold tracking-widest text-[#FF7518]">
                    {benefit.number}
                  </span>

                  <div className="flex-1">
                    <h3 className="font-heading text-lg font-bold uppercase tracking-wide text-white transition-colors duration-300 group-hover:text-[#FF7518] sm:text-xl">
                      {benefit.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-white/40 sm:text-sm">
                      {benefit.description}
                    </p>
                  </div>

                  <Icon
                    size={22}
                    strokeWidth={1.4}
                    className="text-white/30 transition-all duration-300 group-hover:scale-110 group-hover:text-[#FF7518]"
                  />

                  <ArrowUpRight
                    size={16}
                    className="text-white/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#FF7518]"
                  />
                </motion.div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
