import { CoinsIcon } from 'lucide-react'
import React from 'react'

const expenseflex = () => {
  return (
    <div className='flex py-4 px-2 justify-between flex-col items-center align-middle w-full mb-6'>
      <div className='flex flex-row justify-between w-full '>
        <div className='flex flex-col text-2xl font-bold'>
          Expense Tally
        </div>
        <div className='flex flex-col'>
          <a><CoinsIcon/></a>
        </div>
      </div>
      <div><img src='https://media.istockphoto.com/id/1134093684/photo/going-down-bar-chart-on-blue-background.jpg?s=1024x1024&w=is&k=20&c=bNSihETnEBFS8zWqqgjJDr_h7cGT-i0hgTE0EHOigCU=' className='flex h-50 w-50 object-full'/>
        
      </div>

      </div>
    
  )
}

export default expenseflex
