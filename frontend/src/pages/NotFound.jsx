import React from 'react'
import { useNavigate } from 'react-router-dom'

function NotFound() {
  let navigate = useNavigate()

  return (
    <div className='w-[100vw] h-[100vh] bg-gradient-to-l from-[#2A064F] to-[#1A0B2E] flex flex-col items-center justify-center gap-[20px] text-white text-center'>
      <h1 className='md:text-[70px] text-[40px] font-bold tracking-wider drop-shadow-lg'>
        404 Page Not Found
      </h1>

      <button
        className='bg-gradient-to-r from-[#D8B4F8] to-[#A64AC9] hover:from-[#A64AC9] hover:to-[#D8B4F8] text-black font-semibold px-[25px] py-[12px] rounded-xl text-[18px] shadow-md transition duration-300'
        onClick={() => navigate("/login")}
      >
        Go to Login
      </button>
    </div>
  )
}

export default NotFound
