import React from 'react'

const welcomeflex = () => {
  return (
    <div className='flex justify-between flex-row w-full px-4 py-2 gap-2 bg-amber-200 h-20'>
      <div className=''>
        <h1 className='text-3xl'>Welocme to Bank Simulator</h1>
        <span>Hi User, Welcome Back </span>
      </div>
      
      
      <div className='flex gap-10 '>
        <div>notification</div>
        <div>logo</div>
      </div>
      
    </div>
  )
}

export default welcomeflex
