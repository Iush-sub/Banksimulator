import React from 'react'

import { UserRound } from 'lucide-react'
const info = () => {
  return (
    <div className=' bg-green-800 w-30 h-30  rounded-full overflow-y-auto flex-wrap translate-y-15 '>
    <div className='flex w-30 h-30 justify-center'>
      <UserRound className='w-25 h-25 '/>
    </div>
    </div>
  )
}

export default info
