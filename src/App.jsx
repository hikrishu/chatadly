import {useEffect} from 'react'
import Home from '@/pages/Home'
import Product from '@/pages/Product'
import Pricing from '@/pages/Pricing'
import {Routes, Route} from 'react-router-dom'
import {lenis} from '@/lib/lenis'
import CursorFollower from '@/components/animations/CursorFollower'

const App = () => {

  document.documentElement.classList.add("dark");

  const handleMouseMove = (e) => {
  console.log(e.clientX, e.clientY);
  setMouse({ x: e.clientX - shapeSize / 2, y: e.clientY - shapeSize / 2 });
  };

  useEffect(() => {
    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => lenis.destroy() // cleanup on unmount
  }, [])

  return (
    <div>
      <CursorFollower size={30} color="rgba(204, 153, 0, 0.8)" />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/product' element={<Product />} />
        <Route path='/pricing' element={<Pricing />} />
      </Routes>
    </div>
  )
}

export default App
