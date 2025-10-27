import React, { useState } from 'react'
import { HiMagnifyingGlass, HiMiniXMark } from "react-icons/hi2";
import { useNavigate } from "react-router-dom"
import { useDispatch } from 'react-redux'
import { fetchProductsByFilters, setFilters } from '../Redux/Slices/productSlice';

const Searchbar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSearchToggle = () => {
    setIsOpen(!isOpen)
  }

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setFilters({ search: searchTerm }))
    dispatch(fetchProductsByFilters({ search: searchTerm }))
    navigate(`/collections/all?search=${searchTerm}`)
    setIsOpen(false)
  }

  return (
    <div className={`flex items-center justify-center w-full transition-all duration-300 ${isOpen ? "absolute top-0 left-0 w-full bg-white h-24 z-50" : "w-auto"} `}>

      {isOpen ? (
        <form onSubmit={handleSearch} className=' relative flex items-center justify-center w-full'>
          <div className=' relative w-1/2'>
            <input type="text" className='bg-gray-100 px-4 py-2 pl-2 rounded-lg focus:outline-none w-full placeholder:text-gray6200 ' placeholder='Search' value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />

            <button className='absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800'>
              <HiMagnifyingGlass className="h-6 w-6 cursor-pointer" />
            </button>
          </div>
          <button type='button' className='absolute right-36 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-600 hover:text-gray-800' onClick={handleSearchToggle}>
            <HiMiniXMark className='h-7 w-7 text-red-800' />
          </button>
        </form>
      ) :
        (
          <button onClick={handleSearchToggle}>
            <HiMagnifyingGlass className='h-6 w-6 cursor-pointer' />
          </button>
        )
      }
    </div>
  )
}

export default Searchbar
