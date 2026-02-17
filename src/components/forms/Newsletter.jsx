import React from 'react'
import {useForm} from 'react-hook-form'
import {Button} from '@/components/ui/button'

const Newsletter = () => {

    const {register, reset, handleSubmit, formState:{errors}} = useForm()

    const onSubmit = (data)=> {
      console.log(data)
      reset()
    }
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className='flex flex-col space-y-6'>
            <div className='flex flex-col'>
              <input
            type='email'
            placeholder='Enter your email'
            className='h-24 px-3 py-1 text-accent-foreground bg-accent border-2 border-border focus:border-none focus:outline-none focus:ring-2 focus:ring-primary/70'
            {...register("email",{
              required: "Email is required.",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email address"
              }

            })} />
            <p className='text-red-300 text-sm'>{errors.email?.message}</p>
            </div>
            <Button
            type='submit'
            className='text-foreground' 
            size='lg'>Subscribe</Button>
        </div>
    </form>
  )
}

export default Newsletter
