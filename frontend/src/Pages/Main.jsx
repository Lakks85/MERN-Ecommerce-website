import React, { useEffect, useState } from 'react'
import Hero from '../Components/Layout/Hero'
import GenderCollection from '../Components/Products/GenderCollection'
import NewCollection from '../Components/Products/NewCollection'
import ProductDetail from '../Components/Products/ProductDetail'
import ProductGrid from '../Components/Products/ProductGrid'

import TopWomen from '../Components/Products/TopWomen'
import FeatureCollection from '../Components/Products/FeatureCollection'
import Feature from '../Components/Products/Feature'
import { useDispatch, useSelector } from "react-redux"
import { fetchProductsByFilters } from '../Redux/Slices/productSlice'
import axios from 'axios'

const Main = () => {
  const dispatch = useDispatch()

  const { products, error, loading } = useSelector((state) => state.products)
  const [best, setBest] = useState(null)

  useEffect(() => {
    dispatch(fetchProductsByFilters({
      gender: "Men",
      category: "Top Wear",
      limit: 4
    }))

    const fetchBestSeller = async () => {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/products/best-seller`)
        setBest(data.best);
      } catch (error) {
        console.error(error)
      }
    }
    fetchBestSeller()
  }, [dispatch])

  return (
    <div>
      <Hero />
      <GenderCollection />
      <NewCollection />

      <h1 className='text-center text-3xl font-bold mt-15'>Best Seller</h1>
      {best ? (
        <ProductDetail productId={best._id} />
      ) : error ? (
        <p className='text-center text-red-500'>Failed to load best seller.</p>
      ) : (
        <p className='text-center text-gray-500'>Loading best seller products...</p>
      )}



      <div className='w-[90%] mx-auto'>
        <h2 className="text-center font-bold text-2xl ">Top Wear for woman</h2>
        <ProductGrid products={products} loading={loading} error={error} />
      </div>
      <FeatureCollection />
      <Feature />
    </div>
  )
}

export default Main
