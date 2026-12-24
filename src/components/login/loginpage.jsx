import React from 'react'
import Profileflex from './profileflex'
import Info from './info'

const loginpage = () => {
  return (
    <div className='flex-col  flex justify-center align-middle items-center h-screen bg-[url(https://images.unsplash.com/photo-1669951584605-4deba095a87f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D)] bg-cover  -z-1'>
      <Info/>
      <Profileflex />
    </div>
  )
}

export default loginpage
