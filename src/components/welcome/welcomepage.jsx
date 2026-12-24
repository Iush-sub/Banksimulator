import React from 'react'
import Navigation from './navigation'
import Welcometxt from './welcometxt'
import Joinus from './joinus'
import Footer from './footer'

const welcomepage = () => {
  return (
    <div className=' h-screen relative gap-y-12
    bg-[url(https://images.unsplash.com/photo-1669951584605-4deba095a87f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D)]
    bg-cover
    '>
      <Navigation/>
      <Welcometxt/>
      <Joinus/>
      <Footer/>
      
    </div>
  )
}

export default welcomepage
