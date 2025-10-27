import React from 'react'
import { IoMdClose } from 'react-icons/io'
import { useNavigate } from "react-router-dom"
import Cart from '../Carts/Cart'
import { useSelector } from 'react-redux'

const Drawer = ({ drawerOpen, toggleDrawer }) => {
  const navigate = useNavigate()

  const { user, guestId } = useSelector((state) => state.auth)
  const { cart } = useSelector((state) => state.cart)
  const userId = user ? user._id : null

  const handleCheckOut = () => {
    toggleDrawer();
    if (!user) {
      navigate("/login?redirect=checkout")
    } else {
      navigate("/checkout")
    }
  }

  return (


    <div className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:w-[25rem] h-full bg-white shadow-lg transform transition-transform duration-600 flex flex-col z-50 ${drawerOpen ? "translate-x-0" : "translate-x-full"}`}>

      <div className='flex justify-end p-4'>
        <button onClick={toggleDrawer}>
          <IoMdClose className='h-6 w-6 text-red-600 cursor-pointer' />
        </button>
      </div>

      <div className='flow-grow p-4 overflow-y-auto'>
        <h2>Your Cart</h2>
        {cart && cart?.products?.length > 0 ?
          (<Cart cart={cart} userId={userId} guestId={guestId} />)
          : (<p>Your cart is Empty</p>)}

      </div>

      <div className='p-4 bg-white bottom-0 sticky shadow-2xl'>
        {cart && cart?.products?.length > 0 && (
          <>
            <button
              className='w-full bg-black text-white rounded-full py-2 hover:bg-gray-800 transition cursor-pointer'
              onClick={handleCheckOut}>
              checkout
            </button>
            <p className='text-sm tracking-tighter mt-2 text-gray-500 text-center'>Shipping, Taxes, and discount codes calculate at checkout. </p>
          </>
        )}

      </div>
    </div>

  )
}

export default Drawer
