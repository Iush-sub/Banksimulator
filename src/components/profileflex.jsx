import { UserRound } from 'lucide-react'
import React from 'react'

const profileflex = () => {
  return (
    <div className='flex h-110 w-110 bg-transparent border flex-wrap justify-center  align-middle overflow-hidden  rounded-3xl py-30'>
      <div className='flex w-full  items-center justify-center flex-col gap-4 mt-2'>
      
        <input placeholder='Email Id' type='text' className='w-70 align-middle flex justify-center gap-5 h-8 border rounded p-3' />
        <input placeholder='Password' type='text' className='w-70 justify-center flex gap-5 h-8 rounded border p-3'/>
        <button className='bg-amber-100 w-50 p-1 text-bold border rounded-2xl mt-6 hover:bg-gray-300 '>Login</button></div>
    </div>
  )
}

export default profileflex
