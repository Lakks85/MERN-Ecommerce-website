import React from 'react'
import shopping1 from "../../assets/shopping1.png"
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section className='relative'>
      <img src={shopping1} alt="" className='w-full h-[500px] md:h-[600px] lg:h-[600px] object-cover' />

      <div className='absolute inset-0  bg-black opacity-60 flex items-center justify-center'>
        <div className='text-center text-white p-6'>
          <h1 className='text-4xl md:text-9xl font-bold mb-4 tracking-tighter uppercase '> Vocation <br /> ready</h1>
          <p className='text-sm tracking-tighter md:text-lg mb-5'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
          <Link to="#" className='bg-white text-black px-6 py-2 rounded-sm text-lg hover:bg-gray-400'>
           Shop now
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
