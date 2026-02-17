import React from 'react'
import AccordionLine from '@/components/AccordionLine'
import Container from '@/components/layout/Container'

const faqs = [
  { q: "How do I get started?", a: "Sign up and follow the onboarding steps." },
  { q: "Is ChatAdly free?", a: "We offer both free and premium plans." },
  { q: "Can I integrate with other tools?", a: "Yes, integrations are available with popular tools." },
];

const FaqSection = () => {

  return (
    <section className='relative overflow-hidden py-12 md:py-24 bg-gradient-to-t from-primary to-muted/70' id='faq'>
        <Container>
            <div className='space-y-12'>
            <h3 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight text-center">
                Frequently Asked{" "}
                <span className="bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                    Questions
                </span>
            </h3>
                <div 
                className="max-w-3xl mx-auto 
                    rounded-2xl 
                    border border-border 
                    bg-background/60 
                    backdrop-blur-md 
                    shadow-xl 
                    overflow-hidden">
                    {faqs.map((item, index)=> (
                        <AccordionLine key={index} item={item} />
                    ))}
                </div>
            </div>
        </Container>
    </section>
  )
}

export default FaqSection
