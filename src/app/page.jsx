
import React from 'react'
import Banner from '@/app/components/home/Banner'
import Category from '@/app/components/home/Category'
import Priority from '@/app/components/home/Priority'
import BestSeller from '@/app/components/home/BestSeller'
import WhyChooseUs from '@/app/components/home/WhyChooseUs'

const page = () => {
  return (
    <div>
      <Banner />
      <Category />
      <Priority />
      <BestSeller />
      <WhyChooseUs />
    </div>
  )
}

export default page