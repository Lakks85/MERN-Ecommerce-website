import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const FilterSidebar = () => {
  const [searchParams, setSearchParams] = useState("");

  const navigate = useNavigate()
  const [filters, setFilters] = useState({category: "",
    gender: "",
    color: "",
    size: [],
    materail: [],
    brand: [],
    minPrice: 0,
    maxPrice: 100
  })
  const [priceRange, setPriceRange] = useState([0,100])
  const categories = ["Top Wear", "Bottom wear"]
  const colors = [
    "Red",
    "Black",
    "Blue",
    "Green",
    "Yellow",
    "White"
  ]
  const genders = ["Men", "Women"]
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"]
  const materails = ["Cotton", "Wool", "Denim", "Polyster", "Silk", "Linen", "Viscose", "Fleece"]
  const brands = [
    "Urban Threads",
    "Modern Fit",
    "Street Style",
    "Beach Breeze",
    "Fashonista",
    "ChickStyle"
  ]

  useEffect(() => {
    const params = Object.fromEntries([...searchParams])
    setFilters({
      category: params.category || "",
      gender: params.gender || "",
      color: params.color || "",
      size: params.size ? params.size.split(",") : [],
      materail: params.materail ? params.materail.split(",") : [],
      brand: params.brand ? params.brand.split(",") : [],
      minPrice: params.minPrice || 0,
      maxPrice: params.maxPrice || 100

    })
    setPriceRange([0, params.maxPrice || 100])
  }, [searchParams])

  const handleFiltersChange = (e) => {
    const { name, value, checked, type } = e.target
    let newFilters = { ...filters }

    if (type === "checkbox") {
      if (checked) {
        newFilters[name] = [...(newFilters[name] || []), value]
      } else {
        newFilters[name] = newFilters[name] .filter((item) => item !== value)
      }
    } else {
      newFilters[name] = value

    }
    setFilters(newFilters)
updateURLParams(newFilters)
  }

  const updateURLParams = (newFilters) => {
    const params = new URLSearchParams();
    Object.keys(newFilters).forEach((key) => {
      if (Array.isArray(newFilters[key]) && newFilters[key].length > 0) {
        params.append(key,newFilters[key].join(","))
      } else if (newFilters[key]) {
        params.append(key,newFilters[key])
      }
    })

    setSearchParams(params)
    navigate(`?${params.toString()}`)
  }

  const handlePriceChange = (e) => {
    const newPrice = e.target.value
    setPriceRange([0, newPrice])
    const newFilters ={...filters,minPrice: 0, maxPrice:newPrice}
    setFilters(filters)
updateURLParams(newFilters)

  }
  return (
    <div className='p-4'>
      <h3 className='text-xl font-medium text-gray-800 mb-4'>Filter</h3>

      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-4'>category</label>
        {categories.map((category) => (
          <div key={category} className='flex items-center mb-1'>
            <input type="radio" name='category' value={category} onChange={handleFiltersChange} checked={filters.category === category}
           className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-500' />
            <span className='text-gray-700'>{category }</span>
         </div>
        ))}
      </div>

      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-4'>Gender</label>
        {genders.map((gender) => (
          <div key={gender} className='flex items-center mb-1'>
            <input type="radio" name='gender' value={gender} onChange={handleFiltersChange} checked={filters.gender === gender}
              className='mr-2 h-4 w-4 text-blue-500 focus:ring-blue-400 border-gray-500' />
            <span className='text-gray-700'>{gender}</span>
          </div>
        ))}
      </div>

      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-4'>Color</label>
        <div className='flex flex-wrap gap-2'>
          {colors.map((color) => (
            <button key={color} name='color' value={color} onClick={handleFiltersChange}
              className={`h-8 w-8 rounded-full border border-gray-500 cursor-pointer transition hover:scale-105 ${filters.color === color ? "ring-2 ring-blue-500" : ""}`}
            style={{backgroundColor:color.toLowerCase()}}></button>
         ))}
        </div>
      </div>

      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-4'>Color</label>
        {sizes.map((size) => (
          <div className='flex- items-center mb-1' key={size}>
            <input type="checkbox" name='size' value={size} onChange={handleFiltersChange} checked={filters.size.includes(size)}
              className='mr-2 h-4 w-4   text-blue-500 focus:ring-blue-500 border-gray-300' />
            <span className='text-gray-700'>{size} </span>
            </div>
        ))}
      </div>


      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-4'>Materails</label>
        {materails.map((materail) => (
          <div className='flex- items-center mb-1' key={materail}>
            <input type="checkbox" name='size' value={materail} onChange={handleFiltersChange} checked={filters.materail.includes(materail)}
              className='mr-2 h-4 w-4   text-blue-500 focus:ring-blue-500 border-gray-300' />
            <span className='text-gray-700'>{materail} </span>
          </div>
        ))}
      </div>

      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-4'>Brands</label>
        {brands.map((brand) => (
          <div className='flex items-center mb-2' key={brand}>
            <input type="checkbox" name='size' value={brand} onChange={handleFiltersChange} checked={filters.brand.includes(brand)}
              className='mr-2 h-4 w-4   text-blue-500 focus:ring-blue-500 border-gray-300' />
            <span className='text-gray-700'>{brand} </span>
          </div>
        ))}
      </div>

      <div className='mb-8'>
        <label className='block text-gray-600 font-medium mb-4'>Brands</label>
        <input type="range" name='priceRange' min={0} max={100} value={priceRange[1]} onChange={handlePriceChange}
          className='w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer' />
        <div className='flex justify-between text-gray-600 mt-2'>
          <span>$0 </span>
          <span>${priceRange [1] }</span>
        </div>
      </div>
    </div>
  )
}

export default FilterSidebar
