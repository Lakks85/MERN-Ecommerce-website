import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import login from "../../src/assets/login3.png"
import { loginUser } from "../Redux/Slices/authSlice"
import { useDispatch, useSelector } from "react-redux"
import { mergeCart } from '../Redux/Slices/cartSlice'

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const dispatch = useDispatch()

  const navigate = useNavigate()
  const location = useLocation()

  const { user, guestId } = useSelector((state) => state.auth)
  const { cart } = useSelector((state) => state.cart)

  const redirect = new URLSearchParams(location.search).get("redirect") || "/";
  const isCheckoutRedirect = redirect.includes("checkout")

  useEffect(() => {
    if (user) {
      if (cart?.products.length > 0 && guestId) {
        dispatch(mergeCart({ guestId, user })).then(() => {
          navigate(isCheckoutRedirect ? "/checkout" : "/")
        })
      } else {
        navigate(isCheckoutRedirect ? "/checkout" : "/")
      }
    }
  }, [user, guestId, cart, navigate, isCheckoutRedirect, dispatch])

  // useEffect(() => {
  //   if (!user) return;
  //   const handleRedirect = () => navigate(isCheckoutRedirect ? "/checkout" : "/");
  //   if (cart?.products.length > 0 && guestId) {
  //     dispatch(mergeCart({ guestId, user })).then(handleRedirect);
  //   } else {
  //     handleRedirect();
  //   }
  // }, [user])

  const handleLogin = (e) => {
    e.preventDefault()
    dispatch(loginUser({ email, password }))
  }
  return (
    <div className='flex'>
      <div className='w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-12'>
        <form className='w-full max-w-md bg-white p-8 rounded-lg border shadow-lg' onSubmit={handleLogin}>
          <div className='flex justify-center mb-4'>
            <h2 className='text-xl font-medium'>Lakks</h2>
          </div>
          <h2 className='text-2xl font-bold text-center mb-4'>
            Hey there!
          </h2>
          <p className='text-center mb-4'> Enter Your Email and Password to Login</p>

          <div className='mb-4'>
            <label className='block text-sm font-semibold mb-2'>Email</label>
            <input
              type="email"
              value={email}
              placeholder='Enter your email'
              onChange={(e) => setEmail(e.target.value)}
              className='w-full p-2 border rounded' />
          </div>

          <div className='mb-4'>
            <label className='block text-sm font-semibold mb-2'>Password</label>
            <input
              type="password"
              value={password}
              placeholder='Enter your email'
              onChange={(e) => setPassword(e.target.value)}
              className='w-full p-2 border rounded' />
          </div>
          <button className='w-full bg-black text-white p-2 rounded hover:bg-gray-800 cursor-pointer transition'>login</button>

          < p className='mt-6 text-center text-sm'>
            Dont't have an account? {" "}
            <Link to={`/register?redirect=${encodeURIComponent(redirect)}`} className='text-green-600'>
              Register
            </Link>
          </p>
        </form>

      </div>

      <div className='hidden md:block w-1/2 bg-gray-800 mt-2 mr-8 border'>
        <div className='h-full flex flex-col justify-center items-center'>
          <img src={login} alt="" className='h-[600px] w-full object-cover' />
        </div>
      </div>
    </div>
  )
}

export default Login
