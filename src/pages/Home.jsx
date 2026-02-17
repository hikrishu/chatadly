import React from 'react'
import Hero from '@/components/sections/Hero'
import Header from '@/components/layout/Header'
import Features from '@/components/sections/Features'
import CTASection from '@/components/sections/CTASection'
import Testimonials from '@/components/sections/Testimonials'
import Footer from '@/components/layout/Footer'
import FaqSection from '@/components/sections/FaqSection'
import HowItWorks from '@/components/sections/HowItWorks'
import Problem from '@/components/sections/Problem'


const Home = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Problem />
      <Features />
      <HowItWorks />
      <Testimonials />
      <CTASection />
      <FaqSection />
      <Footer />
      
    </div>
  )
}

export default Home
