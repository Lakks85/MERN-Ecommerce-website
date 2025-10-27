import React from 'react'
import { Link } from 'react-router-dom'
import people  from "../../assets/people.png"

const FeatureCollection = () => {
  return (
    <section className='py-16 px-4 lg:px-0'>

      <div className='w-[90%] mx-auto flex flex-col-reverse lg:flex-row items-center bg-green-50 rounded-3xl'>

        <div className='lg:w-1/2 p-8 text-center lg:text-left'>
          <h2 className='text-lg font-semibold text-gray-700 mb-2'>Comfort and Style</h2>
          <h2 className='text-4xl lg:text-5xl font-bold mb-6'>
            Apparel made for your everyday life
          </h2>
          <p className='text-lg text-gray-600 mb-6'>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Labore adipisci perferendis consequuntur. Laborum dolores minus ipsam similique, iste tempore facere!
          </p>

          <Link to="/collection/all" className='bg-black text-white px-6 py-3 rounded-lg text-lg hover:bg-gray-800'>
            shop now
          </Link>
        </div>

        <div className='lg:w-1/2'>
    <img src={people} alt="" className='w-full h-full object-cover lg:rounded-br-3xl'/>
        </div>
      </div>
    </section>
  )
}

export default FeatureCollection
