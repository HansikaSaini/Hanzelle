import React, { useContext, useEffect, useState } from 'react'
import Title from '../component/Title'
import { shopDataContext } from '../context/ShopContext'
import { authDataContext } from '../context/authContext'
import axios from 'axios'

function Order() {
  const [orderData, setOrderData] = useState([])
  const { currency } = useContext(shopDataContext)
  const { serverUrl } = useContext(authDataContext)

  const loadOrderData = async () => {
    try {
      const result = await axios.post(serverUrl + '/api/order/userorder', {}, { withCredentials: true })
      if (result.data) {
        const allOrdersItem = []
        result.data.forEach((order) => {
          order.items.forEach((item) => {
            item['status'] = order.status
            item['payment'] = order.payment
            item['paymentMethod'] = order.paymentMethod
            item['date'] = order.date
            allOrdersItem.push(item)
          })
        })
        setOrderData(allOrdersItem.reverse())
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    loadOrderData()
  }, [])

  return (
    <div className='w-full min-h-screen p-6 pb-[150px] bg-gradient-to-br from-[#2A064F] to-[#1A0B2E] overflow-x-hidden'>
      <div className='mt-[80px] text-center'>
        <Title text1="MY" text2="ORDER" />
      </div>

      <div className='mt-10 flex flex-col gap-6'>
        {
          orderData.map((item, index) => (
            <div key={index} className='w-full rounded-xl bg-[#5E4B8B33] backdrop-blur-md border border-[#A64AC9aa] p-4 relative shadow-md'>
              <div className='flex flex-col md:flex-row gap-6'>
                <img src={item.image1} alt={item.name} className='w-[120px] h-[120px] object-cover rounded-md shadow-md' />

                <div className='flex-1 text-white'>
                  <p className='text-xl font-semibold text-[#EAD7FF]'>{item.name}</p>

                  <div className='flex flex-wrap gap-4 mt-2 text-sm text-[#D1C9FF]'>
                    <p>Price: {currency} {item.price}</p>
                    <p>Quantity: {item.quantity}</p>
                    <p>Size: {item.size}</p>
                  </div>

                  <p className='mt-2 text-sm text-[#BBA5E8]'>
                    Date: <span className='text-[#E9E1FF]'>{new Date(item.date).toDateString()}</span>
                  </p>

                  <p className='text-sm text-[#C6B3FF] mt-1'>
                    Payment Method: <span className='text-[#F0E6FF]'>{item.paymentMethod}</span>
                  </p>
                </div>

                <div className='md:absolute md:right-[20px] md:top-[20px] mt-4 md:mt-0 flex items-center gap-2'>
                  <span className='w-3 h-3 rounded-full bg-green-500'></span>
                  <span className='text-sm text-[#C8FACC]'>{item.status}</span>
                </div>
              </div>

              <div className='mt-4 flex justify-end'>
                <button
                  onClick={loadOrderData}
                  className='bg-[#A64AC9] hover:bg-[#C28FFF] text-white px-4 py-2 rounded-md text-sm font-medium transition-colors'
                >
                  Track Order
                </button>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Order
