import React, { useState } from 'react'
import { Link } from "react-router-dom"
import { HiOutlineUser, HiOutlineShoppingBag } from "react-icons/hi";
import { HiBars3BottomRight } from "react-icons/hi2";
import Drawer from '../Layout/Drawer';
import Searchbar from '../../Searchbar/Searchbar';
import { IoMdClose } from 'react-icons/io';
import { useSelector } from 'react-redux';

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);

  const { user } = useSelector((state) => state.auth)

  const { cart } = useSelector((state) => state.cart)
  const cartItemCount = cart?.products?.reduce((total, product) => total + product.quantity, 0) || 0;

  const toggleNavDrawer = () => {
    setNavDrawerOpen(!navDrawerOpen)
  }


  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen)
  }
  return (
    <>

      <nav className='w-[90%] mx-auto flex justify-between items-center py-4 px-6'>

        {/* logo */}
        <div className=''>
          <Link to="/" className='text-2xl font-medium text-blue-600 text-3xl flex'>
            Lakks<p className='text-red-500'>Store</p>
          </Link>
        </div>
        {/* menu */}
        <div className='hidden md:flex space-x-6'>
          <Link to="/collections/all?gender=Men" className=' text-gray-700 hover:text-black text-sm font-medium uppercase'>
            Men
          </Link>

          <Link to="/collections/all?gender=Women" className=' text-gray-700 hover:text-black text-sm font-medium uppercase'>
            Women
          </Link>

          <Link to="/collections/all?category=Top Wear" className=' text-gray-700 hover:text-black text-sm font-medium uppercase'>
            Top Wear
          </Link>

          <Link to="/collections/all?category=Bottom Wear" className=' text-gray-700 hover:text-black text-sm font-medium uppercase'>
            Bottom wear
          </Link>
        </div>

        {/* right side for icons */}


        <div className='flex items-center space-x-4'>
          {user && user.role === "admin" && (
            <Link to="/admin" className=' flex items-center justify-center px-4 py-1 bg-black text-white rounded cursor-pointer'>
              Admin
            </Link>
          )}

          <Link to="/profile" className="hover:text-black">
            <HiOutlineUser className="h-5 w-5 text-gray-700" />
          </Link>

          <button className='relative hover:text-black cursor-pointer' onClick={toggleDrawer}>
            <HiOutlineShoppingBag className='h-6 w-6 text-gray-700' />

            {cartItemCount > 0 && (
              <span className='absolute -top-1 bg-red-600 text-white text-xs rounded-full px-2 py-0.5'>
                {cartItemCount}
              </span>)}
          </button>

          <div className='overflow-hidden'>
            <Searchbar />
          </div>

          <button className='md:hidden cursor-pointer' onClick={toggleNavDrawer}>
            <HiBars3BottomRight />
          </button>

        </div>
      </nav>
      <Drawer drawerOpen={drawerOpen} toggleDrawer={toggleDrawer} />

      <div className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:w-1/3 h-full bg-white shadow-lg transform transition-transform duration-300 z-50
       ${navDrawerOpen ? "translate-x-0" : "translate-x-full"}`}>

        <div className='flex justify-end  p-4'>
          <button onClick={toggleNavDrawer} >
            <IoMdClose className='h-6 w-6 text-red-500' />
          </button>
        </div>

        <div className='p-4'>
          <h2 className='mb-8'>Menu</h2>
          <nav className='space-y-4'>
            <Link to="/collections/all?gender=Men" onClick={toggleNavDrawer} className="block text-gray-500 hover:text-black">Men</Link>
            <Link to="/collections/all?gender=Woman" onClick={toggleNavDrawer} className="block text-gray-500 hover:text-black">women</Link>
            <Link to="/collections/all?category=Top Wear" onClick={toggleNavDrawer} className="block text-gray-500 hover:text-black">top wear</Link>
            <Link to="/collections/all?category=Bottom Wear" onClick={toggleNavDrawer} className="block text-gray-500 hover:text-black">bottom wear</Link>
          </nav>
        </div>
      </div>
    </>
  )
}

export default Navbar
