import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PaypalButton from "./Paypalbutton";
import { useDispatch, useSelector } from "react-redux";
import { createCheckOut } from "../../Redux/Slices/checkOutSlice";
import axios from "axios";

const Checkout = () => {

  const dispatch = useDispatch();
  const { cart, loading, error } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [checkoutId, setCheckoutId] = useState(null);
  const [shippingAddress, setShippingAddress] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    phone: "",
  });

  useEffect(() => {
    if (!cart || !cart.products || cart.products.length === 0) {
      navigate("/");
    }
  }, [cart, navigate]);

  // 🛒 Step 1: Create Checkout
  const handleCreateCheckOut = async (e) => {
    e.preventDefault();
    if (cart && cart.products.length > 0) {
      const res = await dispatch(
        createCheckOut({
          checkoutItems: cart.products,
          shippingAddress,
          paymentMethod: "Paypal",
          totalPrice: cart.totalPrice,
        })
      );

      if (res.payload && res.payload._id) {
        setCheckoutId(res.payload._id);
      }
    }
  };

  const handlePaymentSuccess = async (details) => {
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/checkout/update-items/${checkoutId}`,
        { paymentStatus: "paid", paymentDetails: details },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`
          }
        }
      );

      if (response.status === 200) {
        await handleFinalizeCheckout(checkoutId);
      } else {
        alert("Payment update failed!");
      }
    } catch (err) {
      console.error("Payment update failed:", err);
      alert("Payment update failed!");
    }
  };

  // Finalize checkout → create order
  const handleFinalizeCheckout = async (checkoutId) => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/checkout/${checkoutId}/finalize`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`
          }
        }
      );

      if (response.status === 200) {
        navigate("/order-confirmation");
      } else {
        alert("Order finalization failed!");
      }
    } catch (err) {
      console.error("Finalize checkout failed:", err);
      alert("Finalize checkout failed!");
    }
  };

  if (loading) return <p>Loading cart...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!cart || !cart.products || cart.products.length === 0) {
    return <p>Cart is empty</p>;
  }


  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto py-10 px-6 tracking-tighter">
      {/* Left side */}
      <div className="bg-white rounded-lg p-6">
        <h2 className="text-2xl uppercase mb-6">Checkout</h2>
        <form onSubmit={handleCreateCheckOut}>
          <h3 className="text-lg mb-4">Contact detail</h3>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Email:</label>
            <input
              type="text"
              value={user ? user.email : ""}
              className="border border-gray-700 w-full p-2"
              disabled
            />
          </div>

          {/* Shipping Address */}
          <h3 className="text-lg mb-4 font-semibold">Delivery</h3>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 mb-1">First Name</label>
              <input
                type="text"
                className="border p-2 w-full rounded"
                value={shippingAddress.firstName}
                onChange={(e) =>
                  setShippingAddress({
                    ...shippingAddress,
                    firstName: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Last Name</label>
              <input
                type="text"
                className="border p-2 w-full rounded"
                value={shippingAddress.lastName}
                onChange={(e) =>
                  setShippingAddress({
                    ...shippingAddress,
                    lastName: e.target.value,
                  })
                }
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Address</label>
            <input
              type="text"
              className="border p-2 w-full rounded"
              required
              value={shippingAddress.address}
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  address: e.target.value,
                })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 mb-1">City</label>
              <input
                type="text"
                className="border p-2 w-full rounded"
                value={shippingAddress.city}
                onChange={(e) =>
                  setShippingAddress({
                    ...shippingAddress,
                    city: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Postal Code</label>
              <input
                type="text"
                className="border p-2 w-full rounded"
                value={shippingAddress.postalCode}
                onChange={(e) =>
                  setShippingAddress({
                    ...shippingAddress,
                    postalCode: e.target.value,
                  })
                }
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Country</label>
            <input
              type="text"
              className="border p-2 w-full rounded"
              required
              value={shippingAddress.country}
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  country: e.target.value,
                })
              }
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Phone</label>
            <input
              type="tel"
              className="border p-2 w-full rounded"
              required
              value={shippingAddress.phone}
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  phone: e.target.value,
                })
              }
            />
          </div>

          {checkoutId ? (
            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-black text-white py-3 rounded ${loading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              {loading ? 'Processing...' : 'Continue to Payment'}
            </button>

          ) : (
            <div>
              <h3 className="text-lg mb-4">Pay with PayPal</h3>
              <PaypalButton
                amount={cart.totalPrice}
                onSuccess={handlePaymentSuccess}
                onError={() => alert("Payment failed! Try again.")}
              />
            </div>
          )}
        </form>
      </div>

      {/* Right side */}
      <div className="bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg mb-4">Order summary</h3>
        <div className="border-t py-4 mb-4">
          {cart.products.map((product, index) => (
            <div
              className="flex items-start justify-between py-2 border-b"
              key={index}
            >
              <div className="flex items-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-20 w-24 object-cover mr-4"
                />
                <div>
                  <h3 className="text-md">{product.name}</h3>
                  <p className="text-gray-500">Size: {product.size}</p>
                  <p className="text-gray-500">Color: {product.color}</p>
                </div>
              </div>
              <p className="text-md">${product.price}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center text-lg mb-4">
          <p>Subtotal</p>
          <p>${cart.totalPrice}</p>
        </div>
        <div className="flex justify-between text-lg">
          <p>Shipping</p>
          <p>FREE</p>
        </div>

        <div className="flex justify-between text-lg mt-2 border-t pt-4">
          <p>Total</p>
          <p>${cart.totalPrice}</p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
