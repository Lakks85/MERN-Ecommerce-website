import React from 'react'
import man3 from "../../assets/men3.png"
import woman1 from "../../assets/women4.png"
import { Link } from 'react-router-dom'

const GenderCollection = () => {
  return (
    <section className='py-16 px-4 lg:px-0'>
      <div className='w-[80%] mx-auto flex flex-col md:flex-row gap-6'>

        <div className='relative'>
          <img src={man3} alt="Men's Collection" className=' w-[700px] h-[500px] object-cover' />
          <div className='absolute bottom-2 left-6 bg-blue-500 text-white opacity-90 p-2 rounded'>
            <h2 className='text-2xl font-bold mb-1'>
              Man's Collection
            </h2>
            <Link to="" className='text-white underline'>
              shop now
            </Link>
          </div>
        </div>

        <div className='relative'>
          <img src={woman1} alt="Men's Collection" className=' w-[600px] h-[500px] object-cover' />
          <div className='absolute bottom-2 left-6 bg-blue-500 text-white opacity-90 p-2 rounded'>
            <h2 className='text-2xl font-bold mb-1'>
              Woman,s Collection
            </h2>
            <Link to="" className='text-white underline'>
              shop now
            </Link>
          </div>
        </div>
      </div>

    </section>
  )
}

export default GenderCollection
