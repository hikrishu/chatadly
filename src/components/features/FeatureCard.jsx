import React from 'react'
import {Card, CardHeader,CardTitle, CardContent} from '@/components/ui/card'

const FeatureCard = ({CardData, className}) => {
    const {title, description, icon:Icon} = CardData 
  return (
    <Card className={` p-6 space-y-6 bg-card/50 text-card-foreground shadow-2xl hover:shadow-3xl border border-border hover:border-primary/40 transition-all duration-300 rounded-2xl text-justify ${className} `}>
        <div className='text-primary flex justify-center'>
            {
            Icon && 
            <Icon size={32} aria-hidden='true' />
            }
        </div>
        <CardHeader>
            <CardTitle className='text-lg font-bold text-foreground'>{title}</CardTitle>
        </CardHeader>
        <CardContent>
            <p className='text-sm text-muted-foreground'>{description}</p>
        </CardContent>
    </Card>
  )
}

export default FeatureCard
