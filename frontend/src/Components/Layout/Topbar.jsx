import React from 'react'
import { TbBrandMeta } from "react-icons/tb"
import { IoLogoInstagram } from "react-icons/io";
import { RiTwitterXFill } from "react-icons/ri";

const Topbar = () => {
  return (
    <div className='bg-blue-500 text-white'>
      <div className='w-[90%] mx-auto flex justify-between items-center  p-2 ' >
        <div className='hidden md:flex items-center space-x-2'>
          <a href='#' className='hover:text-green-300'>
            <TbBrandMeta className='h-4 w-4' />
          </a>
          <a href='#' className='hover:text-green-300'>
            <RiTwitterXFill className='h-4 w-4' />
          </a>
          <a href='#' className='hover:text-green-300'>
            <IoLogoInstagram className='h-4 w-4' />
          </a>
        </div>

        <div className='text-sm text-center flex-grow '>
          <span> Lorem ipsum dolor sit amet consectetur adipisicing elit.</span>
        </div>

        <div className='text-sm hidden md:block animate-bounce'>
          <a href='#' className='hover:text-green-300'>
            <span className='text-red-800'> ph: +92 (234 544 675)</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default Topbar
