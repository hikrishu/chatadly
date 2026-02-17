import React from 'react'
import {NavLink} from 'react-router-dom'
import Container from '@/components/layout/Container'
import {Button} from '@/components/ui/button'
import {Menu} from 'lucide-react'
import {lenis} from '@/lib/lenis'

const Header = () => {


  const scrollToSection = (id)=> {
    const section = document.querySelector(id)
    if(section){
      lenis.scrollTo(section, {
        duration: 1.2,
        easing: t=>t*t //ease-in
      })
      
    }
  }


  const linkClass = ({isActive})=> (
    isActive ? "text-foreground "
    : "text-muted-foreground hover:text-foreground transition-color"
  )

  return (
    <header className='pt-6 bg-muted/60 '>
        <Container>
          <div className='h-16 flex items-center justify-between border-b border-primary backdrop-blur-3xl'>
            <NavLink to='/'><h1 className='text-primary text-xl md:text-3xl font-bold tracking-tight'><span className='text-foreground'>Chat</span>Adly</h1></NavLink>
            <nav className='space-x-6 hidden md:inline-flex text-base font-medium'>
                <NavLink className={linkClass} to='/product'>Product</NavLink>
                <a
                href='#how-it-works'
                role='button'
                className="text-muted-foreground hover:text-foreground transition-colors"
                onClick={(e)=> {
                  e.preventDefault()
                  scrollToSection('#how-it-works')
                }}
                >How it works</a>
                <a
                href='#faq'
                role='button' 
                className="text-muted-foreground hover:text-foreground transition-colors"
                onClick={(e)=> {
                  e.preventDefault()
                  scrollToSection('#faq')

                }}
                >FAQ</a>
                <NavLink className={linkClass} to='/pricing'>Pricing</NavLink>
                <a className="text-muted-foreground hover:text-foreground transition-colors" href='#contact'>Contact</a>
            </nav>
            <Button size='sm' className=' hover:scale-105 transition-transform hidden md:block'>Get Early Access</Button>
            <Button variant='ghost' className='w-8 h-8 hover:scale-105 transition-transform md:hidden '>
              <Menu className='text-foreground font-medium' stroke-={5}/>
            </Button>

          </div>
        </Container>
    </header>
  )
}

export default Header
