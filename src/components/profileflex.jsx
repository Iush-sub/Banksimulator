import React from 'react'

const profileflex = () => {
  return (
    <div className='flex h-110 w-110 bg-green-700 flex-wrap justify-center  align-middle overflow-hidden  rounded-3xl py-40'>
      <div className='flex h-20 w-full  items-center justify-center flex-col gap-4'>
      <input placeholder='Email Id' type='text'/>
      <input placeholder='Password' type='text'/></div>
    </div>
  )
}

export default profileflex
