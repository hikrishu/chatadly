import React from 'react'
import Container from '@/components/layout/Container'
import AiChatCard from '@/components/AiChatCard'
const Problem = () => {
  return (
    <section className='py-12 md:py-24 bg-[linear-gradient(to_right,#171D2E_0%,#144752_60%,transparent_90%)]
'>
        <Container>
            <div className='flex flex-col items-center justify-center space-y-6 md:space-y-12'>
                <h1 className='text-2xl md:text-4xl lg:text-5xl font-bold tracking-wide text-primary max-w-3xl text-center'>The Way People Discover Brand Has Changed.</h1>
                <div className='w-full lg:w-3/5 px-0 sm:px-10'>
                    <AiChatCard />

                </div>
            </div>
        </Container>
    </section>
  )
}

export default Problem
