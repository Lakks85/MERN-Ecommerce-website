import React from 'react'
import { HiOutlineCreditCard, HiShoppingBag } from "react-icons/hi"
import { HiArrowPathRoundedSquare } from "react-icons/hi2"

const Feature = () => {
  return (
    <div className='py-16 px-4'>
      <div className='max-w-[90%] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center'>

        <div className='flex flex-col items-center'>
          <div className='p-4 rounded-full mb-4'>
            <HiArrowPathRoundedSquare className='text-xl text-red-600'/>
          </div>
          <h4 className='mb-2 tracking-tighter text-green-600'>45 days return</h4>
          <p className='text-gray-600 text-sm tracking-tighter'>Money back guarantee</p>
        </div>

        <div className='flex flex-col items-center'>
          <div className='p-4 rounded-full mb-4'>
            <HiShoppingBag className='text-xl text-yellow-700' />
          </div>
          <h4 className='mb-2 tracking-tighter'>Free International Shipping</h4>
          <p className='text-gray-600 text-sm tracking-tighter'>on all orders over $100.00</p>
        </div>

        <div className='flex flex-col items-center'>
          <div className='p-4 rounded-full mb-4'>
            <HiOutlineCreditCard className='text-xl text-blue-600' />
          </div>
          <h4 className='mb-2 tracking-tighter'>Secure Checkout</h4>
          <p className=' text-sm tracking-tighter text-blue-600'>secure <span className='text-blue-700 font-bold'>100%</span></p>
        </div>
      </div>
    </div>
  )
}

export default Feature
