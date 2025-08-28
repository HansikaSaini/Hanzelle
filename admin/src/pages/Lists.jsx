import React, { useContext, useEffect, useState } from 'react'
import Nav from '../component/Nav'
import Sidebar from '../component/Sidebar'
import { authDataContext } from '../context/AuthContext'
import axios from 'axios'

function Lists() {
  let [list ,setList] = useState([])
  let {serverUrl} = useContext(authDataContext)

  const fetchList = async () => {
    try {
      let result = await axios.get(serverUrl + "/api/product/list" )
      setList(result.data)
      console.log(result.data)
    } catch (error) {
      console.log(error)
    }
  }

  const removeList = async (id) => {
    try {
      let result = await axios.post(`${serverUrl}/api/product/remove/${id}`,{}, {withCredentials:true})
      if(result.data){
        fetchList()
      }
      else{
        console.log("Failed to remove Product")
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
   fetchList()
  },[])

  return (
    <div className='w-[100vw] min-h-[100vh] bg-gradient-to-l from-[#3B2A55] to-[#1A0E30] text-[#E0D5FF]'>
      <Nav/>
      <div className='w-[100%] h-[100%] flex items-start justify-start'>
        <Sidebar/>

        <div className='ml-[20%] w-[82%] mt-[70px] flex flex-col gap-[30px] overflow-x-hidden py-[50px] px-[20px]'>

          <div className='w-[400px] h-[50px] text-[28px] md:text-[40px] mb-[20px] text-[#B9A9FF] font-semibold'>All Listed Products</div>

          {
            list?.length > 0 ? (
              list.map((item,index)=>(
                <div 
                  key={index} 
                  className='w-[90%] md:h-[120px] h-[90px] bg-[#7C3AED33] rounded-xl flex items-center justify-start gap-[5px] md:gap-[30px] p-[10px] md:px-[30px]'
                >
                  <img src={item.image1} className='w-[30%] md:w-[120px] h-[90%] rounded-lg border border-[#B9A9FF]' alt="" />
                  <div className='w-[90%] h-[80%] flex flex-col items-start justify-center gap-[2px]'>
                    <div className='w-[100%] md:text-[20px] text-[15px] text-[#B9A9FF] font-semibold'>{item.name}</div>
                    <div className='md:text-[17px] text-[15px] text-[#C8E7FF]'>{item.category}</div>
                    <div className='md:text-[17px] text-[15px] text-[#C8E7FF]'>₹{item.price}</div>
                  </div>
                  <div className='w-[10%] h-[100%] flex items-center justify-center'>
                    <span 
                      className='w-[35px] h-[30%] flex items-center justify-center rounded-md cursor-pointer text-[#FF6B6B] hover:bg-[#FF6B6B] hover:text-[#1A0E30] transition-colors duration-300'
                      onClick={()=>removeList(item._id)}
                    >
                      X
                    </span>
                  </div>
                </div>
              ))
            )
            : (
              <div className='text-[#B9A9FF] text-lg'>No products available.</div>
            )
          }
        </div>
      </div>
    </div>
  )
}

export default Lists
