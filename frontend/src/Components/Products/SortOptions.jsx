import React from 'react'
import { useSearchParams } from 'react-router-dom'

const SortOptions = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const handleSortChange = (e) => {
    const sortBy = e.target.value
    searchParams.set("sortBy", sortBy)
    setSearchParams(searchParams)
  }
  return (
    <div className='mb-4 flex items-center justify-end'>
      <select id="sort" className='border p-2 rounded-md focus:outline-none'
      value={searchParams.get("sortBy") || ""}  onChange={handleSortChange}>
        <option value="">Default:</option>
        <option value="priceAsc">Price: low to high</option>
        <option value="priceDesc">Price: high to low</option>
        <option value="popularity">Popularity</option>
      </select>

    </div>
  )
}

export default SortOptions
