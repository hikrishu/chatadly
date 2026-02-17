import {useRef, useEffect} from 'react'
import Container from '@/components/layout/Container'
import {Button} from '@/components/ui/button'
import AIGlowDashboard from '@/components/animations/AIGlowDashboard'
import ParticleField from '@/components/animations/ParticleField'
import {lenis} from '@/lib/lenis'


const Hero = () => {

    const bgRef = useRef()

  useEffect(() => {
    const onScroll = (e) => {
      const scroll = e.scroll

      // Parallax background
        if (bgRef.current) {
            bgRef.current.style.transform = `translateY(${scroll * 0.2}px)`
        }
        }

        lenis.on("scroll", onScroll)
        return () => lenis.off("scroll", onScroll)
    }, [])






  return (
    <section className='py-24 md:py-32 border-b overflow-hidden'
    style={{
    background: `linear-gradient(135deg, 
      hsl(225 30% 15%) 0%, 
      hsl(177 100% 39%) 70%, 
      hsl(129 84% 98%) 100%)`
  }}
    >
   
        <ParticleField />
        
        <Container>
            <div className='lg:h-[60vh] flex flex-col md:flex-row items-center justify-center gap-8 relative z-10' ref={bgRef}>
                <div className='w-full md:w-3/5 flex flex-col items-center md:items-start space-y-16 hero-content'>
                    <div className='space-y-6 text-center md:text-left'>
                        <h1 className='text-foreground text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold tracking-tighter hero-title' >Build your AI presence with ChatAdly.</h1>
                        <p className='text-muted/70 text-base md:text-xl tracking-tight font-semibold hero-subtitle' >Turn your AI presence into a powerful brand with optimized engagement and intelligent insights.</p>
                    </div>
                    <Button
                    className='hover:scale-105 transition-transform duration-300 ease-out hero-button'
                    >
                        Get Early Access</Button>
                </div>
                <div className='w-full relative md:w-2/5'>
                    <AIGlowDashboard />
                </div>
            </div>
        </Container>
    </section>
  )
}

export default Hero
