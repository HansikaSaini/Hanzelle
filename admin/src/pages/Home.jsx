import React from 'react'
import Nav from '../component/Nav'
import Sidebar from '../component/Sidebar'
import { useState, useContext, useEffect } from 'react'
import { authDataContext } from '../context/AuthContext'
import axios from 'axios'

function Home() {
  const [totalProducts, setTotalProducts] = useState(0)
  const [totalOrders, setTotalOrders] = useState(0)

  const { serverUrl } = useContext(authDataContext)

  const fetchCounts = async () => {
    try {
      const products = await axios.get(`${serverUrl}/api/product/list`, {}, { withCredentials: true })
      setTotalProducts(products.data.length)

      const orders = await axios.post(`${serverUrl}/api/order/list`, {}, { withCredentials: true })
      setTotalOrders(orders.data.length)
    } catch (err) {
      console.error("Failed to fetch counts", err)
    }
  }

  useEffect(() => {
    fetchCounts()
  }, [])

  return (
    <div className='w-[100vw] h-[100vh] bg-gradient-to-l from-[#3B2A55] to-[#1A0E30] text-[#E0D5FF] relative'>
      <Nav />
      <Sidebar />

      <div className='w-[70vw] h-[100vh] absolute left-[25%] flex flex-col gap-[40px] py-[100px] px-[20px]'>
        <h1 className='text-[35px] font-bold text-[#B9A9FF]'>Hanzelle Admin Panel</h1>

        <div className='flex flex-col md:flex-row items-center justify-start gap-[50px]'>
          <div className='text-[#B9A9FF] w-[400px] max-w-[90%] h-[200px] bg-[#7C3AED33] flex flex-col items-center justify-center gap-[20px] rounded-lg shadow-md border border-[#B9A9FF] md:text-[25px] text-[20px]'>
            Total No. of Products : 
            <span className='px-[20px] py-[10px] bg-[#3B2A55] rounded-lg flex items-center justify-center border border-[#B9A9FF] text-white text-[28px] font-semibold'>
              {totalProducts}
            </span>
          </div>

          <div className='text-[#B9A9FF] w-[400px] max-w-[90%] h-[200px] bg-[#7C3AED33] flex flex-col items-center justify-center gap-[20px] rounded-lg shadow-md border border-[#B9A9FF] md:text-[25px] text-[20px]'>
            Total No. of Orders : 
            <span className='px-[20px] py-[10px] bg-[#3B2A55] rounded-lg flex items-center justify-center border border-[#B9A9FF] text-white text-[28px] font-semibold'>
              {totalOrders}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
