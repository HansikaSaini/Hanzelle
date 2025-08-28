import React, { useContext, useState } from 'react'
import logo from '../assets/logo.png'
import { IoEyeOutline } from "react-icons/io5";
import { IoEye } from "react-icons/io5";
import axios from 'axios'
import { authDataContext } from '../context/AuthContext';
import { adminDataContext } from '../context/AdminContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function Login() {
  let [show,setShow] = useState(false)
  let [email,setEmail] = useState("")
  let [password,setPassword] = useState("")
  let {serverUrl} = useContext(authDataContext)
  let {adminData , getAdmin} = useContext(adminDataContext)
  let navigate = useNavigate()
  const [loading,setLoading] = useState(false)

  const AdminLogin = async (e) => {
    setLoading(true)
    e.preventDefault()
    try {
      const result = await axios.post(serverUrl + '/api/auth/adminlogin',{email , password} , {withCredentials:true})
      console.log(result.data)
      toast.success("AdminLogin Successfully")
      getAdmin()
      navigate("/")
      setLoading(false)
    } catch (error) {
      console.log(error)
      toast.error("AdminLogin Failed")
      setLoading(false)
    }
  }

  return (
    <div className='w-[100vw] h-[100vh] bg-gradient-to-l from-[#3B2A55] to-[#1A0E30] text-[#E0D5FF] flex flex-col items-center justify-start'>
      <div className='w-[100%] h-[80px] flex items-center justify-start px-[30px] gap-[10px] cursor-pointer'>
        <img className='w-[40px]' src={logo} alt="logo" />
        <h1 className='text-[22px] font-sans font-semibold'>Hanzelle</h1>
      </div>

      <div className='w-[100%] h-[100px] flex items-center justify-center flex-col gap-[10px]'>
        <span className='text-[25px] font-semibold text-[#B9A9FF]'>Login Page</span>
        <span className='text-[16px] text-[#C8E7FF]'>Welcome to Hanzelle, Apply to Admin Login</span>
      </div>

      <div className='max-w-[600px] w-[90%] h-[400px] bg-[#7C3AED33] border-[1px] border-[#B9A9FF55] backdrop-blur-md rounded-lg shadow-lg flex items-center justify-center'>
        <form action="" onSubmit={AdminLogin} className='w-[90%] h-[90%] flex flex-col items-center justify-start gap-[20px]'>

          <div className='w-[90%] h-[400px] flex flex-col items-center justify-center gap-[15px] relative'>
            <input
              type="text"
              className='w-full h-[50px] border-2 border-[#B9A9FF55] rounded-lg bg-transparent placeholder-[#D1C4FF] px-[20px] font-semibold text-[#E0D5FF] focus:outline-none focus:border-[#9676FF]'
              placeholder='Email'
              required
              onChange={(e)=>setEmail(e.target.value)}
              value={email}
            />
            <input
              type={show ? "text" : "password"}
              className='w-full h-[50px] border-2 border-[#B9A9FF55] rounded-lg bg-transparent placeholder-[#D1C4FF] px-[20px] font-semibold text-[#E0D5FF] focus:outline-none focus:border-[#9676FF]'
              placeholder='Password'
              required
              onChange={(e)=>setPassword(e.target.value)}
              value={password}
            />
            {!show && <IoEyeOutline className='w-[20px] h-[20px] cursor-pointer absolute right-[5%] bottom-[50%] text-[#B9A9FF]' onClick={()=>setShow(true)} />}
            {show && <IoEye className='w-[20px] h-[20px] cursor-pointer absolute right-[5%] bottom-[50%] text-[#B9A9FF]' onClick={()=>setShow(false)} />}
            
            <button
              className='w-full h-[50px] bg-[#9676FF] rounded-lg flex items-center justify-center mt-[20px] text-[17px] font-semibold text-[#1A0E30] hover:bg-[#B9A9FF] transition-colors duration-300'
              disabled={loading}
            >
              {loading ? "Loading..." : "Login"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login
