import React, { useContext, useState } from 'react'
import logo from '../assets/logo.png'
import { IoSearchCircleOutline, IoSearchCircleSharp } from "react-icons/io5";
import { FaCircleUser } from "react-icons/fa6";
import { MdOutlineShoppingCart, MdContacts } from "react-icons/md";
import { userDataContext } from '../context/UserContext';
import { useNavigate ,useLocation } from 'react-router-dom';
import { IoMdHome } from "react-icons/io";
import { HiOutlineCollection } from "react-icons/hi";
import axios from 'axios';
import { authDataContext } from '../context/authContext';
import { shopDataContext } from '../context/ShopContext';

function Nav() {
    let { getCurrentUser, userData } = useContext(userDataContext)
    let { serverUrl } = useContext(authDataContext)
    let { showSearch, setShowSearch, search, setSearch, getCartCount } = useContext(shopDataContext)
    let [showProfile, setShowProfile] = useState(false)
    let navigate = useNavigate()
     let location = useLocation() 

      if (location.pathname === "/login" || location.pathname === "/signup") {
        return null
    } 
    const handleLogout = async () => {
        try {
            const result = await axios.get(serverUrl + "/api/auth/logout", { withCredentials: true })
            console.log(result.data)
            await getCurrentUser()   // reset user data to null
            navigate("/login")       // redirect after logout
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div
          className='w-[100vw] h-[70px] z-10 fixed top-0 flex items-center justify-between px-[30px] shadow-md shadow-black'
          style={{
            background: 'linear-gradient(90deg, #8A2BE2 0%, #FF4081 100%)',
          }}
        >
            <div className='w-[20%] lg:w-[30%] flex items-center justify-start gap-[10px]'>
                <img src={logo} alt="logo" className='w-[30px]' />
                <h1 className='text-[25px] text-[#212121] font-sans font-bold'>Hanzelle</h1>
            </div>

            <div className='w-[50%] lg:w-[40%] hidden md:flex'>
                <ul className='flex items-center justify-center gap-[19px] text-[#212121]'>
                    {["HOME", "COLLECTIONS", "ABOUT", "CONTACT"].map((item, idx) => {
                      const paths = { HOME: "/", COLLECTIONS: "/collection", ABOUT: "/about", CONTACT: "/contact" }
                      return (
                        <li
                          key={idx}
                          className='text-[15px] cursor-pointer bg-[#FFC1E3] py-[10px] px-[20px] rounded-2xl font-semibold hover:bg-[#FF80AB] hover:text-white transition-colors duration-300'
                          onClick={() => navigate(paths[item])}
                        >
                          {item}
                        </li>
                      )
                    })}
                </ul>
            </div>

            <div className='w-[30%] flex items-center justify-end gap-[20px]'>
                {!showSearch && (
                  <IoSearchCircleOutline
                    className='w-[38px] h-[38px] text-[#212121] cursor-pointer'
                    onClick={() => { setShowSearch(prev => !prev); navigate("/collection") }}
                  />
                )}
                {showSearch && (
                  <IoSearchCircleSharp
                    className='w-[38px] h-[38px] text-[#212121] cursor-pointer'
                    onClick={() => setShowSearch(prev => !prev)}
                  />
                )}

                {!userData && (
                  <FaCircleUser
                    className='w-[29px] h-[29px] text-[#212121] cursor-pointer'
                    onClick={() => setShowProfile(prev => !prev)}
                  />
                )}

                {userData && (
                  <div
                    className='w-[30px] h-[30px] bg-[#FFC1E3] text-[#8A2BE2] rounded-full flex items-center justify-center cursor-pointer'
                    onClick={() => setShowProfile(prev => !prev)}
                  >
                    {userData?.name.slice(0, 1)}
                  </div>
                )}

                <MdOutlineShoppingCart
                  className='w-[30px] h-[30px] text-[#212121] cursor-pointer hidden md:block'
                  onClick={() => navigate("/cart")}
                />
                <p className='absolute w-[18px] h-[18px] flex items-center justify-center bg-[#FFC1E3] px-[5px] py-[2px] text-[#8A2BE2] rounded-full text-[9px] top-[10px] right-[23px] hidden md:block'>
                  {getCartCount()}
                </p>
            </div>

            {showSearch && (
                <div className='w-[100%] h-[80px] bg-[#FFC1E3] absolute top-[100%] left-0 right-0 flex items-center justify-center'>
                    <input
                        type="text"
                        className='lg:w-[50%] w-[80%] h-[60%] bg-[#8A2BE2] rounded-[30px] px-[50px] placeholder:text-white text-white text-[18px]'
                        placeholder='Search Here'
                        onChange={(e) => { setSearch(e.target.value) }}
                        value={search}
                    />
                </div>
            )}

            {showProfile && (
                <div
                    className='absolute w-[220px] h-[150px] bg-[#8A2BE2] top-[110%] right-[4%] border-[1px] border-[#aaa9a9] rounded-[10px] z-10'
                >
                    <ul className='w-[100%] h-[100%] flex items-start justify-around flex-col text-[17px] py-[10px] text-white'>
                        {!userData && (
                            <li
                                className='w-[100%] hover:bg-[#FFC1E3] hover:text-[#8A2BE2] px-[15px] py-[10px] cursor-pointer'
                                onClick={() => {
                                    navigate("/login");
                                    setShowProfile(false);
                                }}
                            >
                                Login
                            </li>
                        )}
                        {userData && (
                            <li
                                className='w-[100%] hover:bg-[#FFC1E3] hover:text-[#8A2BE2] px-[15px] py-[10px] cursor-pointer'
                                onClick={() => {
                                    handleLogout();
                                    setShowProfile(false);
                                }}
                            >
                                LogOut
                            </li>
                        )}
                        <li
                            className='w-[100%] hover:bg-[#FFC1E3] hover:text-[#8A2BE2] px-[15px] py-[10px] cursor-pointer'
                            onClick={() => {
                                navigate("/order");
                                setShowProfile(false);
                            }}
                        >
                            Orders
                        </li>
                        <li
                            className='w-[100%] hover:bg-[#FFC1E3] hover:text-[#8A2BE2] px-[15px] py-[10px] cursor-pointer'
                            onClick={() => {
                                navigate("/about");
                                setShowProfile(false);
                            }}
                        >
                            About
                        </li>
                    </ul>
                </div>
            )}

            <div className='w-[100vw] h-[90px] flex items-center justify-between px-[20px] text-[12px] fixed bottom-0 left-0 bg-[#8A2BE2] md:hidden'>
                <button className='text-[#212121] flex items-center justify-center flex-col gap-[2px]' onClick={() => navigate("/")}>
                    <IoMdHome className='w-[28px] h-[28px] text-[#212121] md:hidden' /> Home
                </button>
                <button className='text-[#212121] flex items-center justify-center flex-col gap-[2px]' onClick={() => navigate("collection")}>
                    <HiOutlineCollection className='w-[28px] h-[28px] text-[#212121] md:hidden' /> Collections
                </button>
                <button className='text-[#212121] flex items-center justify-center flex-col gap-[2px]' onClick={() => navigate("/contact")}>
                    <MdContacts className='w-[28px] h-[28px] text-[#212121] md:hidden' />Contact
                </button>
                <button className='text-[#212121] flex items-center justify-center flex-col gap-[2px]' onClick={() => navigate("/cart")}>
                    <MdOutlineShoppingCart className='w-[28px] h-[28px] text-[#212121] md:hidden' /> Cart
                </button>
                <p className='absolute w-[18px] h-[18px] flex items-center justify-center bg-[#FFC1E3] px-[5px] py-[2px] text-[#8A2BE2] font-semibold rounded-full text-[9px] top-[8px] right-[18px]'>{getCartCount()}</p>
            </div>
        </div>
    )
}

export default Nav
