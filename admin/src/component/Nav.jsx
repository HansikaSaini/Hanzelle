import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import logo from "../assets/logo.png"
import axios from 'axios'
import { authDataContext } from '../context/AuthContext'
import { adminDataContext } from '../context/AdminContext'
import { toast } from 'react-toastify'

function Nav() {
  let navigate = useNavigate()
  let {serverUrl} = useContext(authDataContext)
  let {getAdmin} = useContext(adminDataContext)

  const logOut = async () => {
    try {
      const result = await axios.get(serverUrl + "/api/auth/logout", {withCredentials:true})
      console.log(result.data)
      toast.success("Logged Out Successfully")
      getAdmin()
      navigate("/login")
    } catch (error) {
      console.log(error)
      toast.error("Logout Failed")
    }
  }

  return (
    <div className='w-full h-[70px] fixed top-0 flex items-center justify-between px-8 shadow-lg shadow-black z-50'  style={{
            background: 'linear-gradient(90deg, #8A2BE2 0%, #FF4081 100%)',
          }}>
      <div className='flex items-center gap-3 cursor-pointer' onClick={() => navigate("/")}>
        <img src={logo} alt="Hanzelle Logo" className='w-8' />
        <h1 className='text-2xl font-semibold text-[black] font-sans select-none'>Hanzelle</h1>
      </div>
      <button
        onClick={logOut}
        className='text-sm bg-[#7C3AED] hover:bg-[#9350ff] transition-colors duration-300 cursor-pointer py-2 px-6 rounded-2xl text-white border border-[#B9A9FF]'
      >
        Log Out
      </button>
    </div>
  )
}

export default Nav
