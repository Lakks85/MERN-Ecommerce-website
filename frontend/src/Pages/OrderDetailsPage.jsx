import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from "react-redux";
import { fetchOrderDetails } from '../Redux/Slices/orderSlice';

const OrderDetailsPage = () => {
  const { id } = useParams;
  const dispatch = useDispatch()
  const { orderDetails, loading, error } = useSelector((state) => state.orders)


  useEffect(() => {
    dispatch(fetchOrderDetails(id))
  }, [dispatch, id])

  if (loading) return <p>loading...</p>
  if (error) return <p>Error:{error} </p>
  return (
    <div className=' max-w-7xl mx-auto p-4 sm:p-6'>
      <h2 className='text-2xl md: w-3xl font-bold'> Order Detail</h2>

      <div className=''>
        {!orderDetails ? (
          <p>No Order details found</p>
        ) : (
          <div className='p-4 sm:p-6 rounded-lg border'>
            <div className='flex flex-col sm:flex-row justify-between mb-8'>
              <div>
                <h3>orderID: # {orderDetails._id}</h3>
                <p>{new Date(orderDetails.createdAt).toLocaleDateString()} </p>
              </div>
              <div className='flex flex-col items-start sm:items-end mt-6 sm:mt-0'>
                <span className={`${orderDetails.isPaid ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"} px-3 py-1 rounded-full font font-medium mb-4`}>
                  {orderDetails.isPaid ? "Approved" : "Pending"}
                </span>

                <span className={`${orderDetails.isDelivered ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"} px-3 py-1 rounded-full font font-medium`}>
                  {orderDetails.isDelivered ? "Delivered" : "Pending delivery"}
                </span>
              </div>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-6'>
              <div>
                <h4 className='text-lg font-semibold mb-2'>Payment Info</h4>
                <p className=''>Payment method {orderDetails.paymentMethod}</p>
                <p className=''>Status {orderDetails.isPaid ? "Paid" : "Unpaid"}</p>
              </div>
              <div>
                <h4 className='text-lg font-semibold mb-2'>Shipping Info</h4>
                <p className=''>Shipping method {orderDetails.shippingMethod}</p>
                <p className=''>Status {`${orderDetails.shippingAddress.city} ${orderDetails.shippingAddress.country}`}</p>
              </div>
            </div>

            <div className='overflow-x-auto'>
              <h4 className='text-lg font-semibold mb-4'>Products</h4>
              <table className='min-w-full text gray-600 mb-4'>
                <thead className='bg bg-gray-100'>
                  <tr>
                    <th className='py-6'>Name</th>
                    <th className='py-6'>Unite Price</th>
                    <th className='py-6'>Quantity </th>
                    <th className='py-6'>Total</th>
                  </tr>
                </thead>

                <tbody>
                  {orderDetails.orderItems.map((item) => (
                    <tr key={item.productId} className='border-b'>
                      <td className='py-2 px-4 flex items-center'>
                        <img src={item.image} alt={item.name} className='h-12 w-12 rounded-lg object-cover mr-4' />
                        <Link to={`/product/${item.productId}`} className="text-blue-500 hover:underline">
                          {item.name}
                        </Link>
                      </td>

                      <td className='py-2 px-4'>{item.price} </td>
                      <td className='py-2 px-4'>{item.quantity} </td>
                      <td className='py-2 px-4'>{item.price * item.quantity} </td>

                    </tr>
                  ))}

                </tbody>
              </table>
            </div>
            <Link to="/my-orders" className='text-blue-500 hover:underline'>
              Back to my order
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default OrderDetailsPage
