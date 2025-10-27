import React from 'react'
import { IoLogoInstagram } from 'react-icons/io'
import { RiTwitterXLine } from 'react-icons/ri'
import { TbBrandMeta, TbFilePhone } from 'react-icons/tb'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className=' border-t py-4 '>

      <div className='max-w-[90%] mx-auto p-4 grid grid-cols-1  md:grid-cols-4 gap-8  '>
        {/* first------------------------------------- */}
        <div>
        <h1 className='mb-4 font-bold'>News Letter</h1>
        <p className='mb-4'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Harum, error!</p>
        <p className='mb-4'>Sign up and get 10% of your first order</p>
        <form className='flex'>
          <input type="email" placeholder='Ender Your Email' className='border w-full'  />
          <button className=' bg-amber-950 p-2 text-white cursor-pointer'>Subscribe</button>
        </form>
      </div>

        {/* second--------------------------------------------- */}
      <div className='p-4'>
        <h1 className='text-lg mb-4 font-bold'>Shop</h1>
        <ul className='space-y-2'>
          <li>
            <Link to = "#" className='hover:text-gray-700'>Men's Top</Link>
          </li>
          <li>
            <Link to="#" className='hover:text-gray-700'>woman's Top</Link>
          </li>
          <li>
            <Link to="#" className='hover:text-gray-700'>Men's bottom wear</Link>
          </li>
          <li>
            <Link to="#" className='hover:text-gray-700'>Women bottom wear</Link>
          </li>
        </ul>
      </div>

        {/* third---------------------------------------------------------------------- */}
      <div className='p-4'>
        <h1 className='text-lg mb-4 font-bold'>Support us</h1>
        <ul className='space-y-2'>
          <li>
            <Link to="#" className='hover:text-gray-700 '>Contact</Link>
          </li>
          <li>
            <Link to="#" className='hover:text-gray-700'>About us</Link>
          </li>
          <li>
            <Link to="#" className='hover:text-gray-700'>FAQ</Link>
          </li>
          <li>
            <Link to="#" className='hover:text-gray-700'>Features</Link>
          </li>
        </ul>
        </div>

        {/* fourth--------------------------------------------------------------------------------- */}
      <div className='p-4'>
        <h3 className='text-lg font-bold mt-4 mb-4'>Follow us</h3>
        <div className='flex items-center space-x-4 mb-4'>
          <a href="https://www.facebook.com" target='_blank' rel='noopener noreferrer' className=''>
            <TbBrandMeta className=' text-blue-700' /></a>

          <a href="https://www.facebook.com" target='_blank' rel='noopener noreferrer' className=''>
            <RiTwitterXLine className=' text-black-700' /></a>

          <a href="https://www.facebook.com" target='_blank' rel='noopener noreferrer' className=''>
            <IoLogoInstagram className='text-amber-600' /></a>
          </div>
        <p className=''>Call Us</p>
        <p className='flex items-center gap-1'>
          <TbFilePhone className='h-4 w-4 text-red-950' />
          +92 (432 456 876)
        </p>
        </div>
        </div>

      <div className='w-[90%] mx-auto mt-12 px-4 lg:px-0 border-t border-gray-400 pt-6'>
        <p className='text-center text-gray-400 text-sm tracking-tighter '>
          @ 2025, CompileTab, All Right Reserved.
       </p>
      </div>
  </footer>
  )
}

export default Footer
