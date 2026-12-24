import React from 'react'
import Navigation from './navigation'
import Welcometxt from './welcometxt'
import Joinus from './joinus'
import Footer from './footer'

const welcomepage = () => {
  return (
    <div className='bg-blue-300 h-screen relative gap-y-12'>
      <Navigation/>
      <Welcometxt/>
      <Joinus/>
      <Footer/>
      
    </div>
  )
}

export default welcomepage
