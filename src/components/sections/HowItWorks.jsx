import React from 'react'
import Container from '@/components/layout/Container'
import GlassCard from '@/components/animations/GlassCard'

const steps = [
  { id: 1, title: 'Share your brand awareness', description: 'Show your brand to the right audience.' },
  { id: 2, title: 'AI presence analysis', description: 'Discover how your brand performs online' },
  { id: 3, title: 'AI optimization', description: 'Boost engagement with smart AI insights.' },
  { id: 4, title: 'Build long term trust', description: 'Turn interactions into lasting relationships.' },
]

const HowItWorks = () => {
  return (
    <section className='py-24 lg:32 bg-[#171D2E] relative overflow-hidden' id='how-it-works'>
        <Container>
            <div className='space-y-12'>
                <h3 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-white/90 text-center'>How it works?</h3>
                <div className="flex flex-col md:grid grid-cols-6 grid-rows-[120px_120px_120px_120px_180px_180px] gap-4">
                    <div className="col-span-2 row-span-2 rounded-2xl flex items-center justify-center">
                        <GlassCard
                        step={steps[0].id}
                        title={steps[0].title}
                        subtext={steps[0].description}
                        className='w-full h-full'
                        />
                    </div>
                    <div className="col-span-4 row-span-2 bg-primary/10 rounded-2xl flex items-center justify-center">
                        <GlassCard
                        step={steps[1].id}
                        title={steps[1].title}
                        subtext={steps[1].description}
                        className='w-full h-full'
                        />
                    </div>
                    <div className="col-span-3 row-span-3 bg-primary/10 rounded-2xl flex items-center justify-center">
                        <GlassCard
                        step={steps[2].id}
                        title={steps[2].title}
                        subtext={steps[2].description}
                        className='w-full h-full'
                        action = {<div className="absolute -inset-1 bg-gradient-to-r from-teal-400 via-cyan-300 to-purple-400 opacity-40 animate-gradient-glow rounded-2xl blur-2xl -z-20 pointer-events-none"></div>}
                        />
                        
                    </div>
                    <div className="col-span-3 row-span-2 bg-primary/80 py-6 text-4xl md:text-6xl  lg:text-8xl text-foreground rounded-2xl flex items-center justify-center">
                        ChatAdly
                    </div>
                    <div className="col-span-3 row-span-1 bg-primary/10 rounded-2xl flex items-center justify-center">
                        <GlassCard
                        step={steps[3].id}
                        title={steps[3].title}
                        subtext={steps[3].description}
                        className='w-full h-full'
                        />
                    </div>
                </div>

                

          

            </div>

        </Container>
    </section>
  )
}

export default HowItWorks
