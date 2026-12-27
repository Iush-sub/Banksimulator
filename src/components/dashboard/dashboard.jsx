import React from 'react'
import Menubar from './menubar'
import Welcomeflex from './welcomeflex'
import Expenseflex from './expenseflex'
import Balanceflex from './balanceflex'
import Transferhistory from './transferhistory'

const dashboard = () => {
  return (
    <div>
      <div className='flex gap-2 w-full '>
      <Menubar/>
      
        <div className='flex-1 w-min-0 scroll-auto'>
        <Welcomeflex />
        <div className='flex flex-row gap-5'>
          <div className='flex  w-100 h-80 bg-amber-400 mt-5'>
          <Expenseflex/>
          </div>
          <div className='flex-1 bg-amber-600 mt-5 '>
            <Balanceflex/>
          </div>

        </div>
        <div className='bg-amber-200  w-full mt-3 h-40'>
          <Transferhistory/>
        </div>
      </div>
      
      
        
        
      </div>
      
      
    </div>
      
      
      
    
  )
}

export default dashboard
