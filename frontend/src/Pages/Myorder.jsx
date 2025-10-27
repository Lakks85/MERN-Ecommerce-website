import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux";
import { fetchUserOrders } from '../Redux/Slices/orderSlice';
const Myorder = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { orders, loading, error } = useSelector((state) => state.orders)

  useState(() => {
    dispatch(fetchUserOrders())
  }, [dispatch])

  if (loading) return <p>Loading</p>
  if (error) return <p>Error: {error}</p>

  // useEffect(() => {
  //   setTimeout(() => {
  //     const mockOrder = [
  //       {
  //         _id: "#12345",
  //         createAt: new Date(),
  //         shippingAddress: { city: "NewYork", country: "USA" },
  //         orderItems: [
  //           {
  //             name: "Product 1",
  //             image: "https://picsum.photos/500/500?random=1"
  //           }
  //         ],
  //         totalPrice: 100,
  //         isPaid: true,
  //       },

  //       {
  //         _id: "#34579",
  //         createAt: new Date(),
  //         shippingAddress: { city: "NewYork", country: "USA" },
  //         orderItems: [
  //           {
  //             name: "Product 2",
  //             image: "https://picsum.photos/500/500?random=2"
  //           }
  //         ],
  //         totalPrice: 100,
  //         isPaid: true,
  //       },
  //     ]
  //     setOrder(mockOrder)
  //   }, 1000)
  // }, [])

  const handleRowClick = (orderId) => {
    navigate(`/order/${orderId}`)
  }
  return (
    <div className='max-w-7xl mx-auto p-4 sm:p-6'>
      <h2 className='text-xl sm:text2xl font-bold mb-6'> My Orders</h2>
      <div className='relative shadow-md sm:rounded-lg overflow-hidden'>
        <table className='min-w-full text-left text-gray-500'>
          <thead className='bg-gray-100 text-sm uppercase text-gray-700'>
            <tr className=''>
              <th className='py-2 px-4 sm:py-3'>Image</th>
              <th className='py-2 px-4 sm:py-3'>Order</th>
              <th className='py-2 px-4 sm:py-3'>created</th>
              <th className='py-2 px-4 sm:py-3'>shipping Address</th>
              <th className='py-2 px-4 sm:py-3'>items</th>
              <th className='py-2 px-4 sm:py-3'>price</th>
              <th className='py-2 px-4 sm:py-3'>status</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr key={order._id} onClick={() => handleRowClick(order._id)} className='border-b hover:border-gray-50 cursor-pointer'>
                  <td className='py-2 px-2 sm:p-4 sm:px-4'>
                    <img src={order.orderItems[0].image} alt={order.orderItems[0].image} className='w-10 h-10 sm:w-12 object-cover rounded-lg' />
                  </td>

                  <td className='py-2 px-2 sm:px-4 font-medium text-gray-900 whitespace-nowrap'>
                    {order._id}
                  </td>

                  <td className='py-2 px-2 sm:py-4 sm:px-6'>
                    {new Date(order.createAt).toLocaleDateString()} {" "}
                    {new Date(order.createAt).toLocaleTimeString()}
                  </td>

                  <td className='py-2 px-2 sm:py-4 sm:px-2'>
                    {order.shippingAddress ? `${order.shippingAddress.city}, ${order.shippingAddress.country}` : ""}
                  </td>

                  <td className='py-2 px-6 sm:py-2 sm:px-2'>
                    {order.orderItems.length}
                  </td>

                  <td className='py-2 px-4 sm:py-2 sm:px-2'>
                    {order.totalPrice}
                  </td>

                  <td>
                    <span className={`${order.isPaid ? "px-6 bg-green-100 text-green-700" : "bg-red-100 text-red-700"} px-2 py-1 rounded-full text-xs sm:text-sm font-medium`}>

                      {order.isPaid ? "Paid" : "Pending"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className='py-4 px-4 text-center text-gray-500'>
                  You have no order
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Myorder
