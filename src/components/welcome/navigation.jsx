import React from 'react'

const navigation = () => {
  return (
    <div>
      <div className='h-14 w-full bg-transparent backdrop-blur-xl px-5 py-4 flex justify-between '>
        <div className='cursor-pointer font-bold text-xl'>
          Bank Simulator
        </div>
        <div className='flex gap-7 px-7 text-10xs'>
          <a href='#home'>Home</a> 
          <a href='#about'>About</a> 
          <a href='#service'>Service</a>
          <a href='#contact'>Contact</a>
        </div>
      </div>
    </div>
  )
}

export default navigation
