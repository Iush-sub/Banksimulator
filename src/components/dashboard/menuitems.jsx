import React from 'react'
import { HandCoins } from 'lucide-react'

const menuitems = (props) => {
  return (
    <div>
      <div className='flex flex-col gap-3 mt-2'>
        <div className='flex gap-5 px-4  h-10 w-full align-middle items-center cursor-pointer text-[15px] '>
        <HandCoins size={20} />
        {props.name}
        </div></div>
    </div>
  )
}

export default menuitems
