import React from 'react'
import Profileflex from './profileflex'
import Info from './info'

const loginpage = () => {
  return (
    <div className='flex-col  flex justify-center align-middle items-center overflow-hidden'>
      <Info/>
      <Profileflex />
    </div>
  )
}

export default loginpage
