import React from 'react'
import Container from '@/components/layout/Container'
import Newsletter from '@/components/forms/Newsletter'
import {Linkedin, Twitter, Github, Youtube, Instagram, Facebook } from 'lucide-react'

const Footer = () => {
  return (
    <section className=' relative pb-4  md:pb-6 bg-muted/60 overflow-hidden' id='contact'>
        {/* Grid Background */}
        <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
            backgroundImage: `
                linear-gradient(to right, rgba(0,198,190,0.2) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(0,198,190,0.2) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px"
        }}
        />

        <div className="h-2 bg-gradient-to-r from-[#00c6be] via-[#d3fbd8] to-[#00c6be]" />
  
        <Container className='z-10 relative '>
            <div className='space-y-16 pt-24'>
                <div className='flex flex-col lg:flex-row gap-16 md:gap-24 '>
                    <div className='flex flex-col items-center md:items-start  lg:w-1/2 space-y-6'>
                        <div className='space-y-2'>
                            <h1 className='text-5xl font-bold text-primary tracking-wider md:tracking-tight'>
                                <span className='text-foreground'>Chat</span>Adly
                            </h1>
                            <p className='text-sm md:text-base text-center md:text-start text-muted-foreground tracking-wider'>Advertise in AI World.</p>
                        </div>
                        <div className='flex gap-6'>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition-colors duration-200"
                            >
                                <Linkedin size={20} />
                            </a>
                            <a
                                href="https://x.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition-colors duration-200"
                            >
                                <Twitter size={20} />
                            </a>
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition-colors duration-200"
                            >
                                <Github size={20} />
                            </a>
                            
                        </div>
                        <div className='w-full xl:max-w-2/3'>
                            <Newsletter />
                        </div>
                    </div>
                    <div className=' w-full lg:w-1/2 mx-auto text-center md:text-left grid md:grid-cols-2  lg:grid-cols-2 gap-12 cursor-pointer'>
                        <div className='space-y-4 '>
                            <p className='font-semibold text-foreground'>Product</p>
                            <ul className='space-y-2 text-muted-foreground'>
                                <li>
                                    <a className="relative group hover:text-primary transition-colors duration-300">
                                        AI Optimization
                                    </a>
                                    
                                </li>
                                <li>
                                    <a className="hover:text-primary transition-colors duration-300">
                                        AI Prompts
                                    </a>
                                </li>
                                <li>
                                    <a className="hover:text-primary transition-colors duration-300">
                                        AI Analytics
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className='space-y-4 '>
                            <p className='font-semibold text-foreground'>Company</p>
                            <ul className='space-y-2 text-muted-foreground'>
                                <li>
                                    <a className="hover:text-primary transition-colors duration-300">
                                        About
                                    </a>
                                </li>
                                <li>
                                    <a className="hover:text-primary transition-colors duration-300">
                                        Carrers
                                    </a>
                                </li>
                                <li>
                                    <a className="hover:text-primary transition-colors duration-300">
                                        Contact
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className='space-y-4 '>
                            <p className=' font-semibold text-foreground'>Legal</p>
                            <ul className='space-y-2 text-muted-foreground'>
                                <li>
                                    <a className="hover:text-primary transition-colors duration-300">
                                        Privacy
                                    </a>
                                </li>
                                <li>
                                    <a className="hover:text-primary transition-colors duration-300">
                                        Terms
                                    </a>
                                </li>
                            </ul>
                        </div>
                        
                    </div>
                </div>
                <div>
                    <p className='text-foreground font-semibold text-base md:text-lg tracking-tight text-center'>© 2026 ChatAdly. All rights reserved.</p>
                </div>
            </div>
        </Container>
        



        
    </section>
  )
}

export default Footer
