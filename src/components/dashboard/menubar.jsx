import { HandCoins } from 'lucide-react'
import React from 'react'
import Menuitems from './menuitems'

const menubar = () => {

   var menu=[{
    id:1,
    name:'Dashboard'
  },
  {
    id:2,
    name:'not-dashboard'
  },
  {
    id:3,
    name:'another dashboard'
  }
  ]

  
  return (
    <div className=' w-60 bg-red-400 h-screen py-4 px-3 flex-col gap-2 flex '>
      
      <div className='text-2xl font-bold flex flex-row gap-3'>
        <HandCoins className='translate-y-1'/>Bank simulator
      </div>
      <div className='  flex px-4  bg-gray-200 text-[15px]'>
        Main menu 
      </div>
      <div className='flex flex-col gap-3 mt-2'>
        {
          menu.map(function(elem){
            return <Menuitems key={elem.id} name={elem.name}/>
          })
        }
        

      </div>
      <div className='flex px-4 mt-3 flex-col'>
        Others
        
      </div>
      <div className='flex gap-5 px-4  h-10 w-full  items-center cursor-pointer text-[15px] '>
        <HandCoins size={20} />
        Dashboard
        </div>
        <div className='flex gap-5 px-4  h-10 w-full  items-center cursor-pointer text-[15px] '>
        <HandCoins size={20} />
        Dashboard
        </div>
      

    </div>

  )
}

export default menubar

//mabe using props but need some of the required items 
