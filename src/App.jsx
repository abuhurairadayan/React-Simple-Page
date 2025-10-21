import React from 'react'
import Navbar from './components/Navbar'
import Cards from './components/Cards'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
      <Navbar/>
      <div className='appCards'>
      <Cards title="Aero Run Pro" desc="Lightweight running shoes for peak performance" image={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOm3iMfAbX0_S_hA2HJRkMgPMl_FFqVcrylw&s'}/>
      <Cards title="Cloudstride" desc="Maximum comfort for all-day walking" image={'https://www.wideshoes.co.uk/cdn/shop/files/FitvilleCloudStriderFrontAngle.jpg?v=1734609394'}/>
      <Cards title="Trail Blazer" desc="Rugged outdoor shoes for any terrain" image={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhGg0ASdmX3QPf0Sk8OVLdHz1MP79wag9EhQ&s'}/>
      <Cards title="Urban Walkers" desc="Minimalist design for city exploration" image={'https://m.media-amazon.com/images/I/71Rck3fzg1L._UF894,1000_QL80_.jpg'} />
      </div>
      <div className='appCards'>
      <Cards title="Classic Canvas" desc="Timeless style for everyday wear and walking" image={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8Yd2Wblqve5svpITarb9nNA-sUqmgmOgFVw&s'} />
      <Cards title="Cloudstride" desc="Maximum comfort for all-day walking" image={'https://toejointrelief.com/cdn/shop/files/Scf342c69a962420f873b0d26cafd0441w.webp?v=1732223293&width=1946'}/>
      <Cards title="Trail Blazer" desc="Rugged outdoor shoes for any terrain" image={'https://zone-ecotone.com/cdn/shop/files/621376-112A_1400x.jpg?v=1713475378'}/>
      <Cards title="Urban Walkers" desc="Minimalist design for city exploration" image={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsACqaIZb4OPp70lm-pikv8h87QXVB8HdDVg&s'}/>
      </div>

      <Footer/>
    </>
  )
}

export default App
