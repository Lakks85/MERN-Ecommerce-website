import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAdminProducts } from '../Redux/Slices/adminProductSlice'
import { fetchAllOrders } from '../Redux/Slices/adminOrderSlice'

const AdminHomePage = () => {
  // const order = [
  //   {
  //     _id: 23432,
  //     user: {
  //       name: "John",
  //     },
  //     totalPrice: 110,
  //     status: "Processing"
  //   },

  //   {
  //     _id: 3234,
  //     user: {
  //       name: "John",
  //     },
  //     totalPrice: 5643,
  //     status: "Processing"
  //   },

  //   {
  //     _id: 3487,
  //     user: {
  //       name: "John",
  //     },
  //     totalPrice: 110,
  //     status: "Processing"
  //   },

  //   {
  //     _id: 7675432,
  //     user: {
  //       name: "John",
  //     },
  //     totalPrice: 110,
  //     status: "Processing"
  //   },

  //   {
  //     _id: 2989832,
  //     user: {
  //       name: "John",
  //     },
  //     totalPrice: 110,
  //     status: "Processing"
  //   },
  // ]
  const dispatch = useDispatch()
  const { products, loading: productsLoading, error: productsError } = useSelector((state) => state.adminProducts)
  const { orders, totalOrders, totalSales, loading: ordersLoading, error: ordersError } =
    useSelector((state) => state.adminOrders)

  useEffect(() => {
    dispatch(fetchAdminProducts())
    dispatch(fetchAllOrders())
  }, [dispatch])

  return (
    <div className='max-w-7xl mx-auto p-6'>
      <h1 className='text-3xl font-bold mb-6'>Admin Dashboard</h1>
      {productsLoading || ordersLoading ? (
        <p>Loading....</p>
      ) : productsError ? (
        <p>Error fetching Products: {productsError}</p>
      ) : ordersError ? (
        <p>Error fetching Order: {ordersError}</p>
      ) : (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6' >
          <div className='p-4 shadow-lg rounded-lg'>
            <h2 className='text-xl font-semibold'>Revenue</h2>
            <p className='text-2xl'>{totalSales}</p>
          </div>

          <div className='p-4 shadow-lg rounded-lg'>
            <h2 className='text-xl font-semibold'>Total Orders</h2>
            <p className='text-2xl'>{totalOrders ?? 0}</p>
            <Link to="/admin/orders" className='text-blue-500 hover:underline'>
              Manage Orders
            </Link>
          </div>

          <div className='p-4 shadow-lg rounded-lg'>
            <h2 className='text-xl font-semibold'>Total Products</h2>
            <p className='text-2xl'>{products.length}</p>
            <Link to="/admin/products" className='text-blue-500 hover:underline'>
              Manage Products
            </Link>
          </div>
        </div>
      )}
      <div className='mt-6'>
        <h2 className='text-2xl font--bold mb-4'> Recent orders</h2>
        <div className='overflow-x-auto'></div>

        <table className='min-w-full text-left text-gray-500'>
          <thead className='bg-gray-100 text-xs uppercase text-gray-700'>
            <tr>
              <th className='py-3 px-4'> user_id</th>
              <th className='py-3 px-4'>User</th>
              <th className='py-3 px-4'>Total price</th>
              <th className='py-3 px-4'>status</th>
            </tr>
          </thead>

          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr key={order._id} className='border-b hover:bg-gray-50 cursor-pointer'>
                  <td className='p-4'>{order._id}</td>
                  <td className='p-4'>{order.user.name}</td>
                  <td className='p-4'>{order.totalPrice}</td>
                  <td className='p-4'>{order.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className='p-4 text-center text-gray-500'>
                  No recent order found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminHomePage
