import { HandCoins } from 'lucide-react'
import React from 'react'

const menubar = () => {
  return (
    <div className='flex w-60 bg-red-400 h-screen py-4 px-3 flex-col gap-10'>
      
      <div className='text-2xl font-bold flex flex-row gap-3'>
        <HandCoins className='translate-y-1'/>Bank simulator
      </div>
      <div className='  flex justify-center text-xl bg-gray-200 '>
        Main menu 
      </div>
      <div className='flex flex-col gap-3 mt-5'>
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
    </div>
  )
}

export default menubar
