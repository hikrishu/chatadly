import React from 'react'
import Container from '@/components/layout/Container'
import {Button} from '@/components/ui/button'

const CTASection = () => {
  return (
    <section className='py-24 md:py-32 relative overflow-hidden bg-muted z-20'>
        <div className='w-full absolute -z-10 inset-0 left-0 right-0 border pointer-events-none'>
            <svg width="100%" height="130%" id="svg" viewBox="0 0 1340 490" xmlns="http://www.w3.org/2000/svg" 
                className=" transition duration-300 ease-in-out delay-150">
                <defs>
                    <linearGradient id="gradient" x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="5%" stop-color="#00c6be"></stop><stop offset="95%" stop-color="#d3fbd8"></stop>
                    </linearGradient>
                </defs>
                <path d="M 0,500 L 0,93 C 49.07271723122237,88.5572533136966 98.14543446244474,84.11450662739323 163,87 C 227.85456553755526,89.88549337260677 308.4909793814433,100.09922680412372 364,91 C 419.5090206185567,81.90077319587628 449.8906480117821,53.488586156111936 506,63 C 562.1093519882179,72.51141384388806 643.9464285714286,119.94642857142858 712,127 C 780.0535714285714,134.05357142857142 834.3236377025037,100.72569955817377 897,77 C 959.6763622974963,53.27430044182622 1030.7590206185566,39.15077319587628 1086,53 C 1141.2409793814434,66.84922680412372 1180.6402798232696,108.67120765832107 1237,120 C 1293.3597201767304,131.32879234167893 1366.6798600883653,112.16439617083947 1440,93 L 1440,500 L 0,500 Z" stroke="none" stroke-width="0" fill="url(#gradient)" fill-opacity="0.4" className="transition-all wave-1 duration-300 ease-in-out delay-150 path-0"></path>
                <defs><linearGradient id="gradient" x1="0%" y1="50%" x2="100%" y2="50%"><stop offset="5%" stop-color="#00c6be"></stop><stop offset="95%" stop-color="#d3fbd8"></stop></linearGradient></defs><path d="M 0,500 L 0,218 C 55.0659057437408,212.66163475699557 110.1318114874816,207.32326951399116 162,200 C 213.8681885125184,192.67673048600884 262.5386597938144,183.36855670103094 328,187 C 393.4613402061856,190.63144329896906 475.7135493372607,207.20250368188513 537,222 C 598.2864506627393,236.79749631811487 638.6071428571429,249.8214285714286 694,257 C 749.3928571428571,264.1785714285714 819.8578792341676,265.51178203240056 895,261 C 970.1421207658324,256.48821796759944 1049.9613402061857,246.1314432989691 1109,233 C 1168.0386597938143,219.8685567010309 1206.29675994109,203.96244477172314 1258,201 C 1309.70324005891,198.03755522827686 1374.851620029455,208.01877761413843 1440,218 L 1440,500 L 0,500 Z" stroke="none" stroke-width="0" fill="url(#gradient)" fill-opacity="0.53" className="transition-all wave-2 duration-300 ease-in-out delay-150 path-1"></path><defs><linearGradient id="gradient" x1="0%" y1="50%" x2="100%" y2="50%"><stop offset="5%" stop-color="#00c6be"></stop><stop offset="95%" stop-color="#d3fbd8"></stop></linearGradient></defs>
                <path d="M 0,500 L 0,343 C 66.45821060382916,340.18722385861565 132.91642120765832,337.37444771723125 184,345 C 235.08357879234168,352.62555228276875 270.7925257731959,370.6894329896907 332,369 C 393.2074742268041,367.3105670103093 479.91347569955815,345.8678203240059 556,343 C 632.0865243004419,340.1321796759941 697.5535714285714,355.8392857142857 746,367 C 794.4464285714286,378.1607142857143 825.8722385861562,384.7750368188512 874,379 C 922.1277614138438,373.2249631811488 986.9574742268042,355.0605670103093 1052,340 C 1117.0425257731958,324.9394329896907 1182.2978645066275,312.98269513991164 1247,314 C 1311.7021354933725,315.01730486008836 1375.851067746686,329.0086524300442 1440,343 L 1440,500 L 0,500 Z" stroke="none" stroke-width="0" fill="url(#gradient)" fill-opacity="1" className="transition-all wave-3 duration-300 ease-in-out delay-150 path-2"></path>
            </svg>
        </div>
        <Container>
            <div className='flex flex-col items-center justify-center text-center space-y-12 '>
                <h2 className='text-3xl md:text-4xl lg:text-5xl text-foreground font-bold tracking-tight'>Ready to build your AI presence with ChatAdly?</h2>
                <p className='max-w-2xl text-base md:text-lg text-primary-foreground'>Get early access to our platform and start optimizing your AI branding today. 
                    Be the first to see intelligent insights in action.</p>
                <div className='relative inline-block'>
                <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 via-green-200 to-teal-400 rounded-xl blur-xl opacity-70 animate-pulse"></div>
                <Button variant='outline' className='relative z-10 border-2 border-primary hover:bg-primary hover:text-background hover:scale-105 transition-all duration-300 shadow-2xl shadow-foreground cursor-pointer'>Get Early Access</Button>

                </div>
            </div>
        </Container>
    </section>
  )
}

export default CTASection
