import { EyeOff, UserRound } from 'lucide-react'
import React from 'react'
import {Lock} from 'lucide-react'
import {Eye} from 'lucide-react'






const profileflex = () => {
  const [Show ,Setshow]= React.useState(true)

  const TogglePassword=()=>
  {
    
    Setshow(!Show)
  }
  return (
    <div className='flex h-110 w-110 bg-transparent border flex-wrap justify-center  align-middle   rounded-3xl py-30 backdrop-blur z-0'>
      <div className='flex w-full  items-center justify-center flex-col gap-4 mt-2 '>
        <div className='flex flex-row gap-2 -translate-x-2/40'><UserRound className='h-8'/>   
          <input placeholder='Email Id' type='text' className='w-70 align-middle flex justify-center gap-5 h-8 border rounded p-3' />
              
        </div >
        < div className='flex flex-row gap-2'> <Lock className='h-8'/>
          <input placeholder='Password' type={Show?'password':Text} className='w-70 justify-center flex gap-5 h-8 rounded border p-3' />
          <div className='cursor-pointer'>
          {
            Show ? <EyeOff onClick={TogglePassword}/> : <Eye onClick={TogglePassword}/>
          }</div>
        </div>
        
        <div className='flex -translate-x-20 gap-2'>
          <input type='checkbox' className='cursor-pointer'/><span className='text-gray-400 '>Remember me.</span>
        </div>
        <button className='bg-white w-50 p-1 text-bold border rounded-2xl mt-2 hover:bg-gray-300 cursor-pointer'>Login</button>
        <div className=' flex flex-col justify-center items-center'>
          or<br></br>
          <p className=' hover:text-gray-700 flex justify-center align-middle'><a href='new page'>Sign up</a></p>

        </div>
        
        </div>
        
    </div>
  )
}

export default profileflex
