import React from 'react'
import {Card, CardHeader, CardContent} from '@/components/ui/card'
import {Skeleton} from '@/components/ui/skeleton'

const FeatureCardSkeleton = ({className="", iconClass="", titleClass=""}) => {
  return (
    <Card className={` p-6 space-y-6 shadow-2xl border border-border rounded-2xl text-justify animate-skeleton ${className}`}>
        <div className='flex justify-center'>
            <Skeleton className={`h-10 w-10 bg-accent ${iconClass}`} />
        </div>
        <CardHeader>
            <Skeleton className={`h-6 w-full bg-muted-foreground/10 ${titleClass}`} />
        </CardHeader>
        <CardContent className='space-y-2'>
            <Skeleton className='h-4 w-full bg-muted-foreground/10' />
            <Skeleton className='h-4 w-full bg-muted-foreground/10' />
            <Skeleton className='h-4 w-5/6 bg-muted-foreground/10' />
        </CardContent>
    </Card>
  )
}

export default FeatureCardSkeleton
