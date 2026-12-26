import { HandCoins } from 'lucide-react'
import React from 'react'

const menubar = () => {
  return (
    <div className=' w-60 bg-red-400 h-screen py-4 px-3 flex-col gap-10 flex'>
      
      <div className='text-2xl font-bold flex flex-row gap-3'>
        <HandCoins className='translate-y-1'/>Bank simulator
      </div>
      <div className='  flex justify-center text-xl bg-gray-200 '>
        Main menu 
      </div>
      <div className='flex flex-col gap-3 mt-2'>
        <div className='flex gap-5 px-4  h-10 w-full align-middle items-center cursor-pointer'>
        <HandCoins/>
        Dashboard
        </div>
        <div className='flex gap-5 px-4  h-10 w-full align-middle items-center cursor-pointer'>
        <HandCoins/>
        Dashboard
        </div>
        <div className='flex gap-5 px-4  h-10 w-full align-middle items-center cursor-pointer'>
        <HandCoins/>
        Dashboard
        </div>
        <div className='flex gap-5 px-4  h-10 w-full align-middle items-center cursor-pointer'>
        <HandCoins/>
        Dashboard
        </div>
        <div className='flex gap-5 px-4  h-10 w-full align-middle items-center cursor-pointer'>
        <HandCoins/>
        Dashboard
        </div>
        <div className='flex gap-5 px-4  h-10 w-full align-middle items-center cursor-pointer'>
        <HandCoins/>
        Dashboard
        </div>

        
      </div>
      <div className='  flex flex-col justify-center  bg-gray-200 items-center gap-3'>
        Others 
        <div className='flex gap-5 px-4   w-full align-middle items-center cursor-pointer '>
        <HandCoins/>
        Dashboard
        </div>
        <div className='flex gap-5 px-4   w-full align-middle items-center cursor-pointer '>
        <HandCoins/>
        Dashboard
        </div>
      </div>
      
      

    </div>
    
  )
}

export default menubar
