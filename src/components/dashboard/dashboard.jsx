import React from 'react'
import Menubar from './menubar'
import Welcomeflex from './welcomeflex'
import Expenseflex from './expenseflex'

const dashboard = () => {
  return (
    <div>
      <div className='flex gap-2 w-full'>
      <Menubar/>
      
        <div className='flex-1 w-min-0 '>
        <Welcomeflex />
        <div className='flex  w-80 h-60 bg-amber-400 mt-5'>
          <Expenseflex/>

        </div>
        
      </div>
      
      
        
        
      </div>
      
      
    </div>
      
      
      
    
  )
}

export default dashboard
