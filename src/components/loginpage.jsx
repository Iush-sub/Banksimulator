import React from 'react'
import Profileflex from './profileflex'
import Info from './info'

const loginpage = () => {
  return (
    <div className='flex-col  flex justify-center align-middle items-center h-screen bg-green-600'>
      <Info/>
      <Profileflex />
    </div>
  )
}

export default loginpage
