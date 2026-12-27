import { CoinsIcon } from 'lucide-react'
import React from 'react'

const expenseflex = () => {
  return (
      <div className='flex flex-row justify-between w-full py-3 px-3'>
      <div className='flex flex-col'>
      Expense Tally
      </div>
      <div className='flex flex-col'>
      <a><CoinsIcon/></a>
      </div></div>
    
  )
}

export default expenseflex
