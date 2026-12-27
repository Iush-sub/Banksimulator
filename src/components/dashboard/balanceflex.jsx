import React from 'react'

const balanceflex = () => {
  return (
    <div>
      <div className='flex p-4 justify-center flex-col items-center align-middle gap-4'>
      <div className='text-3xl font-bold'>Balance</div>
      <div className='text-6xl align-middle items-center flex justify-center bg-amber-200 h-30 w-80 font-extrabold'>
        <h1>
          $ 9999999
        </h1>
      </div>
      <div className='flex flex-row bg-amber-950 h-15 mt-10 w-100 p-4 gap-5 justify-between'>
        <div>
          <button className='bg-amber-50 h-8 w-20 rounded hover:bg-gray-200'>Send</button>
        </div>
        <div>
          <button className='bg-amber-50 h-8 w-20 rounded hover:bg-gray-200'>Top Up</button>
        </div>
        <div>
          <button className='bg-amber-50 h-8 w-20 rounded hover:bg-gray-200'>More</button>
        </div>
      </div>
      </div>
    </div>
  )
}

export default balanceflex
