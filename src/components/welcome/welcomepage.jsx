import React from 'react'
import Navigation from './navigation'
import Welcometxt from './welcometxt'

const welcomepage = () => {
  return (
    <div className='flex flex-col gap-1.5'>
      <Navigation/>
      <Welcometxt/>
    </div>
  )
}

export default welcomepage
