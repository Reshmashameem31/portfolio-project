import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='flex justify-evenly z-50 w-full bg-sky-950 p-2 top-0 left-0 fixed  font-mono font-semibold text-lg md:text-xl '>
          <Link to='/' className='hover:text-blue-500 '>Home</Link>
          <Link to='/about' className='hover:text-blue-500'>About</Link>
              <Link to='/projects' className='hover:text-blue-500'>Projects</Link>
                  <Link to='/contact' className='hover:text-blue-500'>Contact</Link>
   
    </div>
  )
}

export default Navbar