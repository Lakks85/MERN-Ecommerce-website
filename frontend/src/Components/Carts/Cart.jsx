import React from 'react'
import { RiDeleteBin3Line } from 'react-icons/ri'
import { useDispatch } from 'react-redux'
import { removeFromCart, updateCartItemQuantity } from '../../Redux/Slices/cartSlice'



const Cart = ({ cart, userId, guestId }) => {
  const dispatch = useDispatch()

  const handleAddToCart = (productId, delta, quantity, size, color) => {
    const newQuantity = quantity + delta
    if (newQuantity >= 1) {
      dispatch(updateCartItemQuantity({
        productId,
        quantity: newQuantity,
        userId,
        guestId,
        size,
        color
      }))
    }
  }

  const handleRemoveFromCart = (productId, size, color) => {
    dispatch(removeFromCart({ productId, guestId, userId, size, color }))
  }
  return (
    <div className='h-screen'>
      {cart.products.map((product, index) => (
        <div key={index} className='flex items-start justify-between py-4 border-b' >
          <div className='flex items-start'>
            <img src={product.image} alt={product.name} className='h-24 w-20 object-cover mr-4 rounded' />
            <div className=''>
              <h3>{product.name}</h3>
              <p className='text-gray-500 text-sm'>size: {product.size} | color: {product.color}</p>
              <div className='flex items-center mt-2'>

                <button className='border rounded px-2 text-xl font-medium'
                  onClick={() => handleAddToCart(product.productId, -1, product.quantity, product.color, product.size)}>
                  -
                </button>
                <span className='mx-2'>{product.quantity} </span>
                <button className='border rounded px-2 text-xl font-medium'
                  onClick={() => handleAddToCart(product.productId, 1, product.quantity, product.color, product.size)}
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className=''>
            <p>${product.price} </p>
            <button onClick={() => handleRemoveFromCart(product.productId, product.size, product.color)}>
              <RiDeleteBin3Line className='h-6 w-6 mt-2 text-red-700 cursor-pointer' />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Cart
