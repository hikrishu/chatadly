import React from 'react'
import Container from '@/components/layout/Container'
import FeatureCard from '@/components/features/FeatureCard'
import {QuoteIcon, User} from 'lucide-react'
import { useCards } from '@/hooks/useCards';
import FeatureCardSkeleton from '@/components/features/FeatureCardSkeleton';



export const testimonialsData = [
  {
    id: 1,
    title: "Jane Doe",
    description: "ChatAdly transformed the way we interact with AI—truly intuitive and powerful!",
    icon: User, // any icon or you can later replace with avatar component
  },
  {
    id: 2,
    title: "John Smith",
    description: "The insights from ChatAdly have helped us grow our brand presence effortlessly.",
    icon: User,
  },
  {
    id: 3,
    title: "Alice Johnson",
    description: "I love how easy it is to optimize AI engagement with ChatAdly!",
    icon: User,
  },
  {
    id: 4,
    title: "Jane Doe",
    description: "ChatAdly transformed the way we interact with AI—truly intuitive and powerful!",
    icon: User, // any icon or you can later replace with avatar component
  },
  {
    id: 5,
    title: "John Smith",
    description: "The insights from ChatAdly have helped us grow our brand presence effortlessly.",
    icon: User,
  },
  {
    id: 6,
    title: "Alice Johnson",
    description: "I love how easy it is to optimize AI engagement with ChatAdly!",
    icon: User,
  },
];

const Testimonials = () => {

    const {loading} = useCards()
  return (
    <section className='py-24 md:py-32 bg-muted overflow-hidden'>
        <Container>
            <div className='flex flex-col items-center justify-center space-y-12'>
                <div className='max-w-3xl space-y-6 text-center'>
                    <h2 className='text-2xl md:text-4xl lg:text-5xl font-bold tracking-tighter text-foreground'>Hear from our early users</h2>
                    <p className='text-base md:text-lg tracking-wider text-muted-foreground'>AI branding made simple and intelligent. Here’s what our users have to say about ChatAdly.</p>
                </div>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {
                    loading ?
                    [...Array(testimonialsData.length)].map((_, i)=> (
                        <FeatureCardSkeleton key={i}
                        className='space-y-2'
                        titleClass='w-1/2'
                        />
                    ))
                    :testimonialsData.map((testimonial)=>(
                        <FeatureCard key={testimonial.id} 
                        CardData={{...testimonial, icon:QuoteIcon}}
                        className="space-y-2 text-justify bg-card hover:scale-105 "
                         />
                    ))
                }
                </div>
            </div>
        </Container>
    </section>
  )
}

export default Testimonials
