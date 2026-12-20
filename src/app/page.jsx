import React from 'react'
import Banner from '@/app/components/home/Banner'
import Category from '@/app/components/home/Category'
<<<<<<< HEAD
import Priority from '@/app/components/home/Priority'
import BestSeller from '@/app/components/home/BestSeller'
import WhyChooseUs from '@/app/components/home/WhyChooseUs'

=======
import Priority from './components/home/Priority'
import BestSeller from './components/home/BestSeller'
import WhyChooseUs from './components/home/WhyChooseUs'
>>>>>>> 08be8b564f3b1ddf00c32400eccb809c8822689e

const page = () => {
  return (
    <div>
      <Banner/>
      <Category/>
      <Priority/>
      <BestSeller/>
      <WhyChooseUs/>
    </div>
  )
}

export default page