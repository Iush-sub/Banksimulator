import React from 'react'
import Navigation from './navigation'
import Welcometxt from './welcometxt'
import Joinus from './joinus'

const welcomepage = () => {
  return (
    <div className='bg-blue-300 h-screen relative'>
      <Navigation/>
      <Welcometxt/>
      <Joinus/>
      
    </div>
  )
}

export default welcomepage
