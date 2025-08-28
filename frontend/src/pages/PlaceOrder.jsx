
import React, { useContext, useState } from 'react'
import Title from '../component/Title'
import CartTotal from '../component/CartTotal'
import razorpay from '../assets/Razorpay.jpg'
import { shopDataContext } from '../context/ShopContext'
import { authDataContext } from '../context/authContext'
import axios from 'axios'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { userDataContext } from '../context/UserContext'
import { toast } from 'react-toastify'
import Loading from '../component/Loading'

function PlaceOrder() {
  const [method, setMethod] = useState('cod')
  const navigate = useNavigate()
  const location = useLocation()

  // 👇 Check user is logged in or not
  const { userData } = useContext(userDataContext)

  const { cartItem, setCartItem, getCartAmount, delivery_fee, products } =
    useContext(shopDataContext)
  const { serverUrl } = useContext(authDataContext)
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    pinCode: '',
    country: '',
    phone: ''
  })

  // 👇 If user not logged in → redirect to login
  if (!userData) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  const onChangeHandler = (e) => {
    const { name, value } = e.target
    setFormData((data) => ({ ...data, [name]: value }))
  }

  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Order Payment',
      description: 'Order Payment',
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => {
        const { data } = await axios.post(
          serverUrl + '/api/order/verifyrazorpay',
          response,
          { withCredentials: true }
        )
        if (data) {
          navigate('/order')
          setCartItem({})
        }
      }
    }
    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      let orderItems = []
      for (const itemId in cartItem) {
        for (const size in cartItem[itemId]) {
          if (cartItem[itemId][size] > 0) {
            const itemInfo = structuredClone(
              products.find((p) => p._id === itemId)
            )
            if (itemInfo) {
              itemInfo.size = size
              itemInfo.quantity = cartItem[itemId][size]
              orderItems.push(itemInfo)
            }
          }
        }
      }

      const orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee
      }

      if (method === 'cod') {
        const result = await axios.post(
          serverUrl + '/api/order/placeorder',
          orderData,
          { withCredentials: true }
        )
        if (result.data) {
          setCartItem({})
          toast.success('Order Placed')
          navigate('/order')
        } else {
          toast.error('Order Placement Failed')
        }
      } else if (method === 'razorpay') {
        const resultRazorpay = await axios.post(
          serverUrl + '/api/order/razorpay',
          orderData,
          { withCredentials: true }
        )
        if (resultRazorpay.data) {
          initPay(resultRazorpay.data)
          toast.success('Order Placed')
        }
      }
    } catch (error) {
      console.error(error)
      toast.error('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#2A064F] to-[#1A0B2E] flex flex-col md:flex-row items-start justify-center p-6 gap-20 mt-[70px]">
      {/* Left - Form */}
      <div className="lg:w-1/2 w-full mt-24 md:mt-10">
        <form
          onSubmit={onSubmitHandler}
          className="bg-[#ffffff0d] p-6 rounded-xl shadow-lg backdrop-blur-md border border-[#a64ac933]"
        >
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />

          <div className="flex gap-4 mt-4">
            <input
              name="firstName"
              required
              value={formData.firstName}
              onChange={onChangeHandler}
              placeholder="First name"
              className="w-1/2 px-4 py-3 bg-[#2e1d4c] text-white rounded-md placeholder:text-[#c8c1e6] shadow-inner"
            />
            <input
              name="lastName"
              required
              value={formData.lastName}
              onChange={onChangeHandler}
              placeholder="Last name"
              className="w-1/2 px-4 py-3 bg-[#2e1d4c] text-white rounded-md placeholder:text-[#c8c1e6] shadow-inner"
            />
          </div>

          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={onChangeHandler}
            placeholder="Email"
            className="w-full mt-4 px-4 py-3 bg-[#2e1d4c] text-white rounded-md placeholder:text-[#c8c1e6] shadow-inner"
          />

          <input
            name="street"
            required
            value={formData.street}
            onChange={onChangeHandler}
            placeholder="Street"
            className="w-full mt-4 px-4 py-3 bg-[#2e1d4c] text-white rounded-md placeholder:text-[#c8c1e6] shadow-inner"
          />

          <div className="flex gap-4 mt-4">
            <input
              name="city"
              required
              value={formData.city}
              onChange={onChangeHandler}
              placeholder="City"
              className="w-1/2 px-4 py-3 bg-[#2e1d4c] text-white rounded-md placeholder:text-[#c8c1e6] shadow-inner"
            />
            <input
              name="state"
              required
              value={formData.state}
              onChange={onChangeHandler}
              placeholder="State"
              className="w-1/2 px-4 py-3 bg-[#2e1d4c] text-white rounded-md placeholder:text-[#c8c1e6] shadow-inner"
            />
          </div>

          <div className="flex gap-4 mt-4">
            <input
              name="pinCode"
              required
              value={formData.pinCode}
              onChange={onChangeHandler}
              placeholder="Pincode"
              className="w-1/2 px-4 py-3 bg-[#2e1d4c] text-white rounded-md placeholder:text-[#c8c1e6] shadow-inner"
            />
            <input
              name="country"
              required
              value={formData.country}
              onChange={onChangeHandler}
              placeholder="Country"
              className="w-1/2 px-4 py-3 bg-[#2e1d4c] text-white rounded-md placeholder:text-[#c8c1e6] shadow-inner"
            />
          </div>

          <input
            name="phone"
            required
            value={formData.phone}
            onChange={onChangeHandler}
            placeholder="Phone"
            className="w-full mt-4 px-4 py-3 bg-[#2e1d4c] text-white rounded-md placeholder:text-[#c8c1e6] shadow-inner"
          />

          <div className="mt-6 text-right">
            <button
              type="submit"
              className="bg-[#a64ac9] hover:bg-[#c28fff] text-white px-6 py-3 rounded-lg text-sm font-semibold transition duration-300"
            >
              {loading ? <Loading /> : 'PLACE ORDER'}
            </button>
          </div>
        </form>
      </div>

      {/* Right - Cart & Payment */}
      <div className="lg:w-1/2 w-full">
        <div className="bg-[#ffffff0d] p-6 rounded-xl shadow-lg backdrop-blur-md border border-[#a64ac933]">
          <CartTotal />
          <div className="mt-6">
            <Title text1={'PAYMENT'} text2={'METHOD'} />
          </div>
          <div className="flex gap-6 mt-4">
            <button
              onClick={() => setMethod('razorpay')}
              className={`w-[150px] h-[50px] ${
                method === 'razorpay'
                  ? 'border-[3px] border-[#a64ac9]'
                  : ''
              } rounded-md`}
            >
              <img
                src={razorpay}
                alt="razorpay"
                className="w-full h-full object-cover rounded-md"
              />
            </button>
            <button
              onClick={() => setMethod('cod')}
              className={`w-[200px] h-[50px] font-semibold text-[#2a064f] bg-gradient-to-r from-[#f4e1ff] to-[#cdbdff] rounded-md ${
                method === 'cod' ? 'border-[3px] border-[#a64ac9]' : ''
              }`}
            >
              CASH ON DELIVERY
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PlaceOrder
