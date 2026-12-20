'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShoppingBag,
  Minus,
  Plus,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Package,
  Heart,
  Zap,
} from 'lucide-react'
import { img } from '@/assets/assets'

const ProductDetails = () => {
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  const productImages = [img.p_5, img.p_4]

  const features = [
    {
      icon: Truck,
      title: 'FAST DELIVERY',
      description: 'Delivered to your doorstep',
    },
    {
      icon: ShieldCheck,
      title: 'QUALITY ASSURED',
      description: 'Carefully selected products',
    },
    {
      icon: RotateCcw,
      title: 'CUSTOMER SUPPORT',
      description: 'Here when you need us',
    },
  ]

  const benefits = [
    'Supports your daily protein intake',
    'Designed for active training routines',
    'A convenient addition to your fitness lifestyle',
  ]

  return (
    <section className="min-h-screen overflow-hidden bg-[#f2f0eb] px-5 pb-20 pt-32 text-[#171717] sm:px-8 lg:px-14">

      <div className="mx-auto max-w-[1400px]">

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-9 flex items-center justify-between border-b border-black/10 pb-5"
        >
          <Link
            href="/shop"
            className="group flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] text-gray-500 transition hover:text-[#e65f19]"
          >
            <ArrowLeft size={15} className="transition group-hover:-translate-x-1" />
            BACK TO SHOP
          </Link>

          <p className="text-[9px] font-bold tracking-[0.2em] text-gray-400">
            PRODUCT / DETAILS / 001
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="min-w-0"
          >
            <div className="relative overflow-hidden rounded-2xl bg-[#e9e6df]">

              <div className="absolute left-6 top-6 z-10 flex items-center gap-2 rounded-full bg-[#171717] px-4 py-2.5 text-[9px] font-bold tracking-[0.16em] text-white">
                <Zap size={12} className="text-[#e65f19]" />
                BEST SELLER
              </div>

              <button
                onClick={() => setIsFavorite(!isFavorite)}
                aria-label="Toggle wishlist"
                className="absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 backdrop-blur transition hover:bg-white"
              >
                <Heart
                  size={17}
                  className={isFavorite ? 'fill-[#e65f19] text-[#e65f19]' : 'text-[#171717]'}
                />
              </button>

              <div className="relative flex min-h-[360px] items-center justify-center p-8 sm:min-h-[550px] sm:p-12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage}
                    initial={{ opacity: 0, scale: 0.92, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    className="relative h-[300px] w-full sm:h-[440px]"
                  >
                    <Image
                      src={productImages[activeImage]}
                      alt="Whey Protein"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between">
                <p className="text-[9px] font-bold tracking-[0.2em] text-gray-500">
                  PREMIUM COLLECTION
                </p>

                <p className="text-[9px] font-bold tracking-[0.2em] text-gray-500">
                  0{activeImage + 1} / 0{productImages.length}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`group relative h-28 overflow-hidden rounded-xl border bg-[#e9e6df] transition-all sm:h-36 ${
                    activeImage === index
                      ? 'border-[#e65f19]'
                      : 'border-transparent hover:border-black/20'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`Whey Protein view ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, 300px"
                    className="object-contain p-3 transition duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>

            <div className="mt-8 hidden items-center justify-between border-t border-black/10 pt-5 sm:flex">
              <span className="text-[9px] font-bold tracking-[0.2em] text-gray-400">
                PERFORMANCE STARTS HERE
              </span>
              <span className="font-heading text-sm tracking-wider">
                TRAIN HARDER. RECOVER BETTER.
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col justify-center py-2 lg:py-6"
          >
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold tracking-[0.25em] text-[#e65f19]">
                MUSCLE RECOVERY / NUTRITION
              </p>

              <span className="flex items-center gap-1.5 text-[9px] font-bold tracking-widest text-green-700">
                <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
                IN STOCK
              </span>
            </div>

            <h1 className="mt-6 font-heading text-5xl leading-[0.95] tracking-tight sm:text-6xl lg:text-[76px]">
              WHEY
              <span className="mt-2 block text-[#e65f19]">
                PROTEIN.
              </span>
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 text-[#e65f19]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={13} fill="currentColor" />
                ))}
              </div>

              <span className="text-xs font-bold">4.9</span>

              <span className="text-xs text-gray-400">
                Based on 120 reviews
              </span>
            </div>

            <p className="mt-7 max-w-lg text-sm leading-8 text-gray-600">
              Take your training to the next level. Premium whey protein
              designed to complement your workout routine, support daily
              protein intake, and help you stay consistent with your goals.
            </p>

            <div className="mt-8 flex flex-wrap items-end gap-4 border-b border-black/10 pb-8">
              <div>
                <p className="mb-2 text-[9px] font-bold tracking-[0.2em] text-gray-400">
                  OUR PRICE
                </p>

                <p className="text-4xl font-bold tracking-tight">
                  ₹2,499
                </p>
              </div>

              <div className="pb-1">
                <p className="text-sm text-gray-400 line-through">
                  ₹2,999
                </p>
              </div>

              <span className="mb-1 rounded-md bg-[#e65f19]/10 px-3 py-2 text-[9px] font-bold tracking-widest text-[#e65f19]">
                SAVE 17%
              </span>
            </div>

            <div className="mt-8">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[10px] font-bold tracking-[0.2em]">
                  SELECT QUANTITY
                </p>

                <p className="text-[10px] text-gray-400">
                  Minimum order: 1
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <div className="flex h-12 items-center rounded-lg border border-black/15 bg-transparent">
                  <button
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-full w-11 items-center justify-center transition hover:text-[#e65f19]"
                  >
                    <Minus size={15} />
                  </button>

                  <span className="w-9 text-center text-sm font-bold tabular-nums">
                    {quantity}
                  </span>

                  <button
                    onClick={() => setQuantity((prev) => prev + 1)}
                    aria-label="Increase quantity"
                    className="flex h-full w-11 items-center justify-center transition hover:text-[#e65f19]"
                  >
                    <Plus size={15} />
                  </button>
                </div>

                <p className="text-xs text-gray-500">
                  Total:
                  <span className="ml-2 font-bold text-[#171717]">
                    ₹{(2499 * quantity).toLocaleString('en-IN')}
                  </span>
                </p>
              </div>
            </div>

            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="mt-7 flex w-full items-center justify-between rounded-lg bg-[#e65f19] px-6 py-5 text-white transition-colors duration-300 hover:bg-[#171717]"
            >
              <span className="flex items-center gap-3 text-[10px] font-bold tracking-[0.18em]">
                <ShoppingBag size={17} />
                ADD TO CART
              </span>

              <span className="flex items-center gap-3 text-sm font-bold">
                ₹{(2499 * quantity).toLocaleString('en-IN')}
                <ArrowUpRight size={17} />
              </span>
            </motion.button>

            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-black/10 pt-7 sm:grid-cols-3">
              {features.map((feature, index) => {
                const Icon = feature.icon

                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 + index * 0.1 }}
                    className="flex items-center gap-3 sm:block"
                  >
                    <Icon size={21} className="shrink-0 text-[#e65f19] sm:mb-3" />

                    <div>
                      <p className="text-[9px] font-bold tracking-widest">
                        {feature.title}
                      </p>
                      <p className="mt-1 text-[10px] text-gray-500">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-24 border-t border-black/10 pt-14 lg:mt-32"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

            <div>
              <p className="text-[10px] font-bold tracking-[0.25em] text-[#e65f19]">
                GET TO KNOW YOUR PRODUCT
              </p>

              <h2 className="mt-5 font-heading text-4xl leading-tight sm:text-5xl">
                MADE FOR
                <span className="block text-[#e65f19]">YOUR GOALS.</span>
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-gray-500">
                Every training session counts. Make your nutrition part of
                your routine and keep moving towards your next milestone.
              </p>
            </div>

            <div className="divide-y divide-black/10 border-y border-black/10">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-5 py-6"
                >
                  <span className="font-heading text-xl text-[#e65f19]">
                    0{index + 1}
                  </span>

                  <p className="flex-1 text-sm font-medium text-gray-700">
                    {benefit}
                  </p>

                  <Check size={18} className="shrink-0 text-[#e65f19]" />
                </div>
              ))}
            </div>

          </div>
        </motion.div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-7 sm:flex-row sm:items-center">
          <p className="text-[9px] font-bold tracking-[0.2em] text-gray-400">
            PERFORMANCE IS A LIFESTYLE.
          </p>

          <Link
            href="/shop"
            className="group flex items-center gap-2 text-[10px] font-bold tracking-[0.15em] transition hover:text-[#e65f19]"
          >
            EXPLORE MORE PRODUCTS
            <ArrowUpRight size={15} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

      </div>
    </section>
  )
}

export default ProductDetails