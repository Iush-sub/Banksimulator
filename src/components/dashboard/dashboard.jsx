import React from 'react'
import Menubar from './menubar'
import Welcomeflex from './welcomeflex'
const dashboard = () => {
  return (
    <div>
      <div className='flex gap-2'>
      <Menubar/>
      <Welcomeflex/>
      </div>
      
      
      
    </div>
  )
}

export default dashboard
