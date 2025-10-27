import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Toaster } from "sonner"
import User from './Components/Layout/User'
import Main from './Pages/Main'
import Login from './Pages/login'
import Register from './Pages/Register'
import Profile from './Pages/Profile'
import CollectionPage from './Pages/CollectionPage'
import ProductDetail from './Components/Products/ProductDetail'
import Checkout from './Components/Carts/Checkout'
import Myorder from './Pages/Myorder'
import OrderConfirmationPage from './Pages/OrderConfirmationPage'
import OrderDetailsPage from './Pages/OrderDetailsPage'
import Admin from './Pages/Admin/Admin'
import AdminHomePage from './Pages/AdminHomePage'
import UserManagement from './Pages/Admin/UserManagement'
import ProductsManagement from './Pages/Admin/ProductsManagement'
import Edit from "./Pages/Admin/Edit"
import OrderManagement from './Pages/Admin/OrderManagement'

import { Provider } from "react-redux";
import store from "./Redux/store"
import ProtectRoute from './Components/Home/ProtectRoute'

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          {/* This is for User  Layout */}

          <Route path='/' element={<User />}>
            <Route index element={<Main />} />
            <Route path='login' element={<Login />} />
            <Route path='register' element={<Register />} />
            <Route path='profile' element={<Profile />} />
            <Route path='collections/:collection' element={<CollectionPage />} />
            <Route path='product/:id' element={<ProductDetail />} />
            <Route path='checkout' element={<Checkout />} />
            <Route path='order-confirmation' element={<OrderConfirmationPage />} />
            <Route path='order/:id' element={<OrderDetailsPage />} />
            <Route path='my-orders' element={<Myorder />} />
          </Route>
          {/* This is for Admin */}
          <Route path="/admin" element={
            <ProtectRoute role="admin">
              <Admin />
            </ProtectRoute>
          }>
            <Route index element={<AdminHomePage />} />
            <Route path="users" element={<UserManagement />} />
            <Route path='products' element={<ProductsManagement />} />
            <Route path='products/:id/edit' element={<Edit />} />
            <Route path='orders' element={<OrderManagement />} />
          </Route>
        </Routes>
        <Toaster position="top-right" />
      </BrowserRouter>
    </Provider>
  )
}

export default App
