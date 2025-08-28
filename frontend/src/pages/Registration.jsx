import React, { useState, useContext } from 'react';
import Logo from "../assets/logo.png";
import { useNavigate } from 'react-router-dom';
import google from '../assets/google.png';
import { IoEyeOutline, IoEye } from "react-icons/io5";
import { authDataContext } from '../context/authContext';
import axios from 'axios';
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../../utils/Firebase';
import { userDataContext } from '../context/UserContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Loading from '../component/Loading';

function Registration() {
  const [show, setShow] = useState(false);
  const { serverUrl } = useContext(authDataContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { getCurrentUser } = useContext(userDataContext);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    setLoading(true);
    e.preventDefault();
    try {
      const result = await axios.post(serverUrl + '/api/auth/registration', {
        name,
        email,
        password
      }, { withCredentials: true });

    await  getCurrentUser();
      
      toast.success("User Registration Successful");
     setTimeout(() => navigate("/"), 1000);
      
      console.log(result.data);
      setLoading(false);

    } catch (error) {
      console.log(error);
      if (error.response?.status === 400) {
        toast.error(error.response.data.message || "Email already exists");
      } else {
          console.log("Error Response:", error.response?.data);
  console.log("Status:", error.response?.status);
  toast.error(error.response?.data?.message || "User Registration Failed");
  setLoading(false);

        toast.error("User Registration Failed");
      }
      setLoading(false);
    }
  };

  const googleSignup = async () => {
    try {
      const response = await signInWithPopup(auth, provider);
      const user = response.user;
      const name = user.displayName;
      const email = user.email;

      const result = await axios.post(serverUrl + "/api/auth/googlelogin", { name, email }, { withCredentials: true });
      console.log(result.data);
    await  getCurrentUser();
      if(result.data.exists){
      toast.success("Welcome back, 👋 " + user.displayName);
    } else {
      toast.success("New account created for " + user.displayName);
    }
    setTimeout(() => navigate("/"), 1000);

      // navigate("/");
      // toast.success("User Registration Successful");

    } catch (error) {
      console.log(error);
      toast.error("Google Registration Failed");
    }
  };

  return (
    <div className='w-[100vw] h-[100vh] bg-gradient-to-br from-[#3B2A55] to-[#7C3AED] text-white flex flex-col items-center justify-start'>

      {/* ✅ Toast Container */}
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Header */}
      <div className='w-[100%] h-[80px] flex items-center justify-start px-[30px] gap-[10px] cursor-pointer' onClick={() => navigate("/")}>
        <img className='w-[40px]' src={Logo} alt="logo" />
        <h1 className='text-[22px] font-sans font-bold'>Hanzelle</h1>
      </div>

      {/* Title */}
      <div className='w-[100%] h-[100px] flex items-center justify-center flex-col gap-[10px]'>
        <span className='text-[28px] font-bold'>Registration Page</span>
        <span className='text-[16px] text-gray-100'>Welcome to Hanzelle, Place your order</span>
      </div>

      {/* Form Card */}
      <div className='max-w-[600px] w-[90%] h-[500px] bg-white/10 border-[1px] border-white/20 backdrop-blur-2xl rounded-lg shadow-lg flex items-center justify-center'>
        <form onSubmit={handleSignup} className='w-[90%] h-[90%] flex flex-col items-center justify-start gap-[20px]'>

          {/* Google Signup */}
          <div className='w-[90%] h-[50px] bg-[#8B5CF6] rounded-lg flex items-center justify-center gap-[10px] py-[20px] cursor-pointer hover:opacity-90 transition' onClick={googleSignup}>
            <img src={google} alt="" className='w-[20px]' /> <span className="font-semibold">Register with Google</span>
          </div>

          {/* OR divider */}
          <div className='w-[100%] h-[20px] flex items-center justify-center gap-[10px]'>
            <div className='w-[40%] h-[1px] bg-white/30'></div> OR <div className='w-[40%] h-[1px] bg-white/30'></div>
          </div>

          {/* Inputs */}
          <div className='w-[90%] h-[400px] flex flex-col items-center justify-center gap-[15px] relative'>
            <input
              type="text"
              className='w-[100%] h-[50px] border-[2px] border-white/30 rounded-lg shadow-lg bg-transparent placeholder-white px-[20px] font-semibold focus:outline-none'
              placeholder='UserName'
              required
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
            <input
              type="text"
              className='w-[100%] h-[50px] border-[2px] border-white/30 rounded-lg shadow-lg bg-transparent placeholder-white px-[20px] font-semibold focus:outline-none'
              placeholder='Email'
              required
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
            <div className="w-full relative">
              <input
                type={show ? "text" : "password"}
                className='w-[100%] h-[50px] border-[2px] border-white/30 rounded-lg shadow-lg bg-transparent placeholder-white px-[20px] font-semibold focus:outline-none'
                placeholder='Password'
                required
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />
              {!show && <IoEyeOutline className='w-[22px] h-[22px] cursor-pointer absolute right-[15px] top-[14px]' onClick={() => setShow(prev => !prev)} />}
              {show && <IoEye className='w-[22px] h-[22px] cursor-pointer absolute right-[15px] top-[14px]' onClick={() => setShow(prev => !prev)} />}
            </div>

            {/* Submit button */}
            <button className='w-[100%] h-[50px] bg-[#8B5CF6] rounded-lg flex items-center justify-center mt-[20px] text-[17px] font-semibold hover:opacity-90 transition'>
              {loading ? <Loading /> : "Create Account"}
            </button>

            {/* Footer */}
            <p className='flex gap-[10px] text-gray-100'>
              Already have an account?
              <span className='text-yellow-300 text-[17px] font-semibold cursor-pointer hover:underline' onClick={() => navigate("/login")}>Login</span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Registration;
