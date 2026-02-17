import React, { useEffect, useState } from 'react'
import Container from '@/components/layout/Container'
import FeatureCard from '@/components/features/FeatureCard'
import { featureCardData } from '@/featureCardData'
import FeatureCardSkeleton from '@/components/features/FeatureCardSkeleton'

const Features = () => {

    //faking the loading
    const [loading, setLoading] = useState(true)

    useEffect(()=> {
        const timer = setTimeout(() => {
            setLoading(false)
            }, 800)

        return ()=>clearTimeout(timer)

    }, [])



  return (
    <section className='py-24 md:py-32  bg-muted overflow-hidden'>
        <Container>
            <div className='flex flex-col items-center space-y-24 z-10'>
                <div className='space-y-8 text-center  max-w-3xl'>
                    <h2 className='text-2xl md:text-4xl lg:text-5xl font-bold text-foreground'>Everything you need to dominate AI-driven discovery.</h2>
                    <p className='text-sm text-muted-foreground'>Optimize how your brand appears, interacts, and performs across AI systems.</p>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full'>
                    {
                        loading ?
                    
                        [...Array(featureCardData.length)].map((_, i)=> (
                            <FeatureCardSkeleton key={i}/>
                        ))    
                        :
                        featureCardData.map((data)=> (
                            <FeatureCard key={featureCardData.id} CardData={data} className='hover:scale-105' />
                        ))
                    }
                    
                    
                    
                    
                    
                
                </div>
            </div>
        </Container>
    </section>
  )
}

export default Features
