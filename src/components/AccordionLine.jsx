import React from 'react'
import {Accordion, AccordionItem, AccordionContent, AccordionTrigger} from '@/components/ui/accordion'

const AccordionLine = ({item, index, className=''}) => {
  return (
    <Accordion type="single" collapsible className={ `${className} border-b-2 border-foreground last:border-b-0`}>
        <AccordionItem key={index} value={`item-${index}`} className="">
            <AccordionTrigger className="text-base md:text-lg font-semibold text-foreground px-6 py-4 cursor-pointer transition-colors duration-200 hover:bg-primary/30 ">
                {item.q}
            </AccordionTrigger>
            <AccordionContent className="px-6 py-4 font-semibold text-muted-foreground bg-primary/30 cursor-pointer">
                {item.a}
            </AccordionContent>

        </AccordionItem>
    </Accordion>
  )
}

export default AccordionLine
