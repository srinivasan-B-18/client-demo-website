
'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const priorities = [
  {
    number: '01',
    title: 'QUALITY',
    description: 'Only quality nutrition. Nothing less.',
  },
  {
    number: '02',
    title: 'PERFORMANCE',
    description: 'Made to support every level of progress.',
  },
  {
    number: '03',
    title: 'CONSISTENCY',
    description: 'The right fuel for the work you put in.',
  },
]

const Priority = () => {
  return (
    <section className="relative overflow-hidden bg-[#101010] px-6 py-24 md:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6 text-[10px] font-bold uppercase tracking-[4px] text-[#FF7518]"
            >
              / THE PRO FUEL STANDARD
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="font-heading text-5xl font-black uppercase leading-[0.88] tracking-tight text-white sm:text-7xl md:text-8xl lg:text-[110px]"
            >
              MADE TO
              <span className="block text-[#FF7518]">PERFORM.</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-[280px] pb-2 text-sm leading-7 text-white/40"
          >
            Better nutrition choices.
            <br />
            Stronger training sessions.
            <br />
            Progress without compromise.
          </motion.p>
        </div>

        <div className="mt-20 border-t border-white/10">
          {priorities.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group flex flex-col gap-4 border-b border-white/10 py-7 transition-colors duration-300 hover:bg-white/[0.02] sm:flex-row sm:items-center sm:gap-8"
            >
              <span className="w-12 text-[11px] font-bold tracking-widest text-[#FF7518]">
                {item.number}
              </span>

              <h3 className="flex-1 font-heading text-2xl font-black uppercase tracking-wide text-white transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#FF7518] sm:text-3xl md:text-4xl">
                {item.title}
              </h3>

              <p className="text-xs leading-6 text-white/40 sm:w-64 sm:text-sm">
                {item.description}
              </p>

              <ArrowUpRight
                size={20}
                className="hidden text-[#FF7518] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:block"
              />
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-between">
          <span className="text-[9px] font-bold uppercase tracking-[3px] text-white/25">
            PRO FUEL — SPORTS NUTRITION
          </span>

          <span className="text-[9px] font-bold uppercase tracking-[3px] text-[#FF7518]">
            PUSH BEYOND LIMITS.
          </span>
        </div>

      </div>
    </section>
  )
}

export default Priority
