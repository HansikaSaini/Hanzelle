import React, { useContext, useEffect, useState } from 'react'
import Nav from '../component/Nav'
import Sidebar from '../component/Sidebar'
import { authDataContext } from '../context/AuthContext'
import axios from 'axios'
import { SiEbox } from "react-icons/si";

function Orders() {
  let [orders, setOrders] = useState([])
  let { serverUrl } = useContext(authDataContext)

  const fetchAllOrders = async () => {
    try {
      const result = await axios.post(serverUrl + '/api/order/list', {}, { withCredentials: true })
      setOrders(result.data.reverse())
    } catch (error) {
      console.log(error)
    }
  }

  const statusHandler = async (e, orderId) => {
    try {
      const result = await axios.post(serverUrl + '/api/order/status', { orderId, status: e.target.value }, { withCredentials: true })
      if (result.data) {
        await fetchAllOrders()
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchAllOrders()
  }, [])

  return (
    <div className='w-[99vw] min-h-[100vh] bg-gradient-to-l from-[#3B2A55] to-[#1A0E30] text-[#E0D5FF] text-[white]'>
      <Nav />
      <div className='w-full h-full flex items-center lg:justify-start justify-center'>
        <Sidebar />

        <div className='ml-[20%] w-[82%] mt-[70px] flex flex-col gap-[30px] overflow-x-hidden py-[50px]'>

          <h1 className='w-[400px] h-[50px] text-[28px] md:text-[40px] mb-[20px] text-[#B9A9FF] font-semibold'>All Orders List</h1>

          {orders.length === 0 && <p className='text-center text-gray-400'>No orders found.</p>}

          {orders.map((order, index) => (
            <div key={order._id || index} className='w-[90%] bg-slate-600 rounded-xl flex flex-col lg:flex-row lg:items-center items-start justify-between p-4 gap-6 md:gap-10'>
              <SiEbox className='w-[60px] h-[60px] text-black p-1 rounded-lg bg-white' />

              <div className='flex flex-col gap-1 text-[#56dbfc] text-base md:text-lg max-w-[40%]'>
                {order.items.map((item, i) => (
                  <p key={i} className='whitespace-nowrap'>
                    {item.name.toUpperCase()} * {item.quantity} <span>{item.size}</span>{i !== order.items.length - 1 ? ',' : ''}
                  </p>
                ))}
              </div>

              <div className='text-green-100 text-sm md:text-base max-w-[30%]'>
                <p>{order.address.firstName} {order.address.lastName}</p>
                <p>{order.address.street},</p>
                <p>{order.address.city}, {order.address.state}, {order.address.country} - {order.address.pinCode}</p>
                <p>{order.address.phone}</p>
              </div>

              <div className='text-green-100 text-sm md:text-base flex flex-col gap-1 min-w-[140px]'>
                <p>Items: {order.items.length}</p>
                <p>Method: {order.paymentMethod}</p>
                <p>Payment: {order.payment ? 'Done' : 'Pending'}</p>
                <p>Date: {new Date(order.date).toLocaleDateString()}</p>
                <p className='text-white text-xl font-semibold'>₹ {order.amount}</p>
              </div>

              <select
                value={order.status}
                className='px-3 py-2 bg-slate-500 rounded-lg border border-[#96eef3] text-black cursor-pointer'
                onChange={(e) => statusHandler(e, order._id)}
              >
                <option value="Order Placed">Order Placed</option>
                <option value="Packing">Packing</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          ))}

        </div>
      </div>
    </div>
  )
}

export default Orders
