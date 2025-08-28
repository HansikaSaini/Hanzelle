import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../../utils/Firebase';
import { IoEyeOutline, IoEye } from "react-icons/io5";
import { authDataContext } from '../context/authContext';
import { userDataContext } from '../context/UserContext';
import Logo from "../assets/logo.png";
import google from '../assets/google.png';
import Loading from '../component/Loading';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Login() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { serverUrl } = useContext(authDataContext);
  const { getCurrentUser } = useContext(userDataContext);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await axios.post(serverUrl + '/api/auth/login', { email, password }, { withCredentials: true });
      await getCurrentUser();
      toast.success("User Login Successful");
       setTimeout(() => navigate("/"), 1000);
    } catch (error) {
      if (error.response?.status === 400 || error.response?.status === 404) {
        toast.error("Invalid email or password");
      } else {
        toast.error("Login failed, please try again");
      }
    } finally {
      setLoading(false);
    }
  };

  const googlelogin = async () => { // by using firebase we will login through goggle sign in
    try {
      const response = await signInWithPopup(auth, provider);
      const user = response.user;
      const result = await axios.post(serverUrl + "/api/auth/googlelogin", { //server pe user ka data send kr rhe h
        name: user.displayName,
        email: user.email,
      }, { withCredentials: true });

      await getCurrentUser();
      if(result.data.exists){
      toast.success("Welcome back, " + user.displayName);
    } else {
      toast.success("New account created for " + user.displayName);
    }

       setTimeout(() => navigate("/"), 2000);
      // navigate("/");
    } catch (error) {
      toast.error("Google login failed");
    }
  };

  return (
    <div className='w-full h-screen bg-gradient-to-l from-[#3B2A55] to-[#7C3AED] text-white flex flex-col items-center'>
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Header */}
      <div className='w-full h-[80px] flex items-center px-8 gap-3 cursor-pointer' onClick={() => navigate("/")}>
        <img className='w-[40px]' src={Logo} alt="Logo" />
        <h1 className='text-2xl font-bold text-[#E9D5FF]'>Hanzelle</h1>
      </div>

      {/* Title */}
      <div className='text-center mb-6'>
        <h2 className='text-3xl font-semibold text-[#EDE9FE]'>Login Page</h2>
        <p className='text-lg text-[#D8B4FE] mt-2'>Welcome to Hanzelle , Place your order</p>
      </div>

      {/* Login Form Card */}
      <div className='max-w-[600px] w-[90%] h-[500px] bg-white/10 border border-[#C4B5FD] backdrop-blur-md rounded-xl shadow-lg flex items-center justify-center'>
        <form onSubmit={handleLogin} className='w-[90%] h-[90%] flex flex-col gap-6'>

          {/* Google Login */}
          <div
            className='w-full h-[50px] bg-[#8B5CF6] hover:bg-[#A78BFA] rounded-lg flex items-center justify-center gap-3 cursor-pointer transition-all'
            onClick={googlelogin}
          >
            <img src={google} alt="Google Login" className='w-[20px]' />
            <span className='text-white font-semibold'>Login with Google</span>
          </div>

          {/* Divider */}
          <div className='flex items-center gap-3 text-[#D8B4FE]'>
            <div className='flex-grow h-[1px] bg-[#E9D5FF55]' />
            <span>OR</span>
            <div className='flex-grow h-[1px] bg-[#E9D5FF55]' />
          </div>

          {/* Email + Password */}
          <div className='w-full flex flex-col gap-5'>
            <input
              type="text"
              className='w-full h-[50px] bg-transparent border-2 border-[#D8B4FE77] rounded-lg px-5 placeholder-[#E9D5FF99] text-[#F5F3FF] font-medium'
              placeholder='Email'
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className='relative'>
              <input
                type={show ? "text" : "password"}
                className='w-full h-[50px] bg-transparent border-2 border-[#D8B4FE77] rounded-lg px-5 placeholder-[#E9D5FF99] text-[#F5F3FF] font-medium'
                placeholder='Password'
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {show ? (
                <IoEye
                  className='absolute right-4 top-1/2 transform -translate-y-1/2 text-[#E9D5FF] w-6 h-6 cursor-pointer'
                  onClick={() => setShow(prev => !prev)}
                />
              ) : (
                <IoEyeOutline
                  className='absolute right-4 top-1/2 transform -translate-y-1/2 text-[#E9D5FF] w-6 h-6 cursor-pointer'
                  onClick={() => setShow(prev => !prev)}
                />
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className='w-full h-[50px] bg-[#C4B5FD] hover:bg-[#E9D5FF] rounded-lg text-[#3B2A55] font-semibold transition-all'
          >
            {loading ? <Loading /> : "Login"}
          </button>

          {/* Navigation */}
          <p className='text-center text-[#D8B4FE]'>
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className='text-[#EDE9FE] font-semibold cursor-pointer hover:underline'
            >
              Create New Account
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
