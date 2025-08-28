import React from 'react'
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaRegListAlt } from "react-icons/fa";
import { SiTicktick } from "react-icons/si";
import { useNavigate } from 'react-router-dom';

function Sidebar() {
  let navigate = useNavigate();
  return (
    <div className='w-[18%] min-h-[100vh] border-r border-[#B9A9FF66] py-[60px] fixed left-0 top-0 bg-gradient-to-b from-[#3B2A55] to-[#1A0E30]'>
      <div className='flex flex-col gap-4 pt-[40px] pl-[15%] text-[15px] text-[#B9A9FF]'>
        
        <div 
          className='flex items-center justify-center md:justify-start gap-3 border border-[#B9A9FF66] border-r-0 px-3 py-2 rounded-md cursor-pointer hover:bg-[#7C3AED] hover:text-white transition-colors duration-300'
          onClick={() => navigate('/add')}
        >
          <IoIosAddCircleOutline className='w-[20px] h-[20px]'/>
          <p className='hidden md:block'>Add Items</p>
        </div>

        <div
          className='flex items-center justify-center md:justify-start gap-3 border border-[#B9A9FF66] border-r-0 px-3 py-2 rounded-md cursor-pointer hover:bg-[#7C3AED] hover:text-white transition-colors duration-300'
          onClick={() => navigate('/lists')}
        >
          <FaRegListAlt className='w-[20px] h-[20px]'/>
          <p className='hidden md:block'>List Items</p>
        </div>

        <div
          className='flex items-center justify-center md:justify-start gap-3 border border-[#B9A9FF66] border-r-0 px-3 py-2 rounded-md cursor-pointer hover:bg-[#7C3AED] hover:text-white transition-colors duration-300'
          onClick={() => navigate('/orders')}
        >
          <SiTicktick className='w-[20px] h-[20px]'/>
          <p className='hidden md:block'>View Orders</p>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
