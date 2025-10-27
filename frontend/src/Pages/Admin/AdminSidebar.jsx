import React from 'react'
import { FaBoxOpen, FaClipboardList, FaSignInAlt, FaStore, FaUser } from 'react-icons/fa'
import { useDispatch } from 'react-redux'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { logout } from '../../Redux/Slices/authSlice'
import { clearCart } from '../../Redux/Slices/cartSlice'


const AdminSidebar = () => {
  const dispatch = useDispatch()

  const navigate = useNavigate()
  const handleLogout = () => {
    dispatch(logout())
    dispatch(clearCart())
    navigate("/")
  }

  return (
    <div className='p-6'>
      <div className='mb-6'>
        <Link to="/" className="text-2xl font-medium">
          LakkStore
        </Link>
      </div>

      <h2 className='text-center text-xl font-medium mb-6'>
        Admin dashboard
      </h2>

      <nav className='flex flex-col space-y-2'>
        <NavLink to="/admin/users" className={({ isActive }) => isActive ? "bg-gray-700 text-white py-3 px-4 rounded flex items-center space-x-2" : "text-gray-300 hover:bg-gray-700 py-3 px-4 flex items-center space-x-2"}>
          <FaBoxOpen />
          <span>User</span>
        </NavLink>

        <NavLink to="/admin/products" className={({ isActive }) => isActive ? "bg-gray-700 text-white py-3 px-4 rounded flex items-center space-x-2" : "text-gray-300 hover:bg-gray-700 py-3 px-4 flex items-center space-x-2"}>
          <FaUser />
          <span>Products</span>
        </NavLink>

        <NavLink to="/admin/orders" className={({ isActive }) => isActive ? "bg-gray-700 text-white py-3 px-4 rounded flex items-center space-x-2" : "text-gray-300 hover:bg-gray-700 py-3 px-4 flex items-center space-x-2"}>
          <FaClipboardList />
          <span>Orders</span>
        </NavLink>

        <NavLink to="/" className={({ isActive }) => isActive ? "bg-gray-700 text-white py-3 px-4 rounded flex items-center space-x-2" : "text-gray-300 hover:bg-gray-700 py-3 px-4 flex items-center space-x-2"}>
          <FaStore />
          <span>Shop</span>
        </NavLink>
      </nav>

      <div className='mt-6'>
        <button onClick={handleLogout} className='w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded flex items-center justify-center space-x-2 cursor-pointer'>
          <FaSignInAlt />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )
}

export default AdminSidebar
