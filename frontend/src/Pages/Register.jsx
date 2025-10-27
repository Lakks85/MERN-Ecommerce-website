import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { registerUser } from '../Redux/Slices/authSlice'
import { mergeCart } from '../Redux/Slices/cartSlice'
import loginImage from '../../src/assets/shopping2.png'

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const { user, guestId, loading, error } = useSelector((state) => state.auth)
  const { cart } = useSelector((state) => state.cart)

  const redirect = new URLSearchParams(location.search).get('redirect') || '/'
  const isCheckoutRedirect = redirect.includes('checkout')

  useEffect(() => {
    if (!user) return

    const handleRedirect = async () => {
      if (cart?.products.length > 0 && guestId) {
        await dispatch(mergeCart({ guestId, user }))
      }
      navigate(isCheckoutRedirect ? '/checkout' : '/')
    }

    handleRedirect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  const handleRegister = (e) => {
    e.preventDefault()
    dispatch(registerUser({ name, email, password }))
  }

  return (
    <div className='flex'>
      <div className='w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-12'>
        <form
          className='w-full max-w-md bg-white p-8 rounded-lg border shadow-lg'
          onSubmit={handleRegister}
        >
          <div className='flex justify-center mb-4'>
            <h2 className='text-xl font-medium'>Lakks</h2>
          </div>

          <h2 className='text-2xl font-bold text-center mb-4'>Create an Account</h2>
          <p className='text-center mb-4'>Sign up with your details to get started</p>

          <div className='mb-4'>
            <label className='block text-sm font-semibold mb-2'>Your Name</label>
            <input
              type='text'
              value={name}
              placeholder='Enter your name'
              onChange={(e) => setName(e.target.value)}
              className='w-full p-2 border rounded'
              required
            />
          </div>

          <div className='mb-4'>
            <label className='block text-sm font-semibold mb-2'>Email</label>
            <input
              type='email'
              value={email}
              placeholder='Enter your email'
              onChange={(e) => setEmail(e.target.value)}
              className='w-full p-2 border rounded'
              required
            />
          </div>

          <div className='mb-4'>
            <label className='block text-sm font-semibold mb-2'>Password</label>
            <input
              type='password'
              value={password}
              placeholder='Enter your password'
              onChange={(e) => setPassword(e.target.value)}
              className='w-full p-2 border rounded'
              required
            />
          </div>

          {error && <p className='text-red-500 text-sm mb-2'>{error}</p>}

          <button
            className='w-full bg-black text-white p-2 rounded hover:bg-gray-800 transition disabled:opacity-50'
            disabled={loading}
          >
            {loading ? 'Signing up...' : 'Sign up'}
          </button>

          <p className='mt-6 text-center text-sm'>
            Already have an account?{' '}
            <Link
              to={`/login?redirect=${encodeURIComponent(redirect)}`}
              className='text-blue-600'
            >
              Login
            </Link>
          </p>
        </form>
      </div>

      <div className='hidden md:block w-1/2 bg-gray-800 mt-2 mr-8 border'>
        <div className='h-full flex flex-col justify-center items-center'>
          <img
            src={loginImage}
            alt='Register visual'
            className='h-[500px] w-full object-cover'
          />
        </div>
      </div>
    </div>
  )
}

export default Register
