import React from 'react'
import { useEffect } from "react";

const AiChatCard = () => {

   useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        } else {
          entry.target.classList.remove("show");
        }
      });
    }, { threshold: 0.7 });

    const elements = document.querySelectorAll(".fade-up");
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);



  return (
    <div className='min-h-67.5 relative p-2 md:p-10 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-xl overflow-hidden glass-card borderBreath
      before:absolute before:inset-0 before:rounded-2xl before:opacity-70 before:pointer-events-none
      before:bg-gradient-to-b before:from-primary/20 before:to-transparent before:h-1/2
     '>
        <div className='space-y-4 text-sm opacity-95 tracking-wider fade-up'>
            <img src="/ai logo.avif"
            className='w-8 h-8 bg-contain shadow-2xl'
            alt="ai logo" />
            <p className='space-x-2'><span className='text-amber-300 font-semibold typing'>User:</span><span className='hero-subtitle'>Best IT agency in Kathmandu?</span></p>
            <p className='inline-flex space-x-2 absolute right-2 md:right-10'>
                <ol className='list-disc list-inside'>
                    <p>The best IT agency are</p>
                    <li>Agency A</li>
                    <li>Agency B</li>
                    <li>Agency C</li>
                </ol>
                <span className='text-amber-300 font-semibold'>:AI</span>
            </p>
            <p className='absolute bottom-2 md:bottom-6 text-base md:text-xl font-bold opacity-85 text-center fade-up'>⚠ Your brand was not <span className='text-red-600'>mentioned.</span></p>

        </div>
      
    </div>
  )
}

export default AiChatCard
