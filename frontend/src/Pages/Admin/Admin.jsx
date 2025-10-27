import React, { useState } from 'react'
import { FaBars } from "react-icons/fa"
import AdminSidebar from '../Admin/AdminSidebar'
import { Outlet } from 'react-router-dom'


const Admin = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  const SidebarToggle = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }
  return (
    <div className='min-h-full flex flex-col md:flex-row relative'>

      <div className='flex md:hidden p-4 bg-gray-900 text-white z-20'>
        <button className='cursor-pointer' onClick={SidebarToggle}>
          <FaBars size={24} />
        </button>
        <h1 className='ml-4 text-xl font-medium'>Admin DashBoard</h1>
      </div>
      {isSidebarOpen && (
        <div className='fixed inset-0 z-10 bg-black bg-opacity-50 md:hidden' onClick={SidebarToggle}>
        </div>
      )}

      <div className={`bg-gray-900 w-64 min-h-screen text-white absolute md:relative transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-300 md:transalte-x-0 md:static md:block z-20`}>
        <AdminSidebar />
      </div>

      <div className='flex-grow p-6 overflow-auto'>
        <Outlet />
      </div>
    </div>
  )
}

export default Admin
