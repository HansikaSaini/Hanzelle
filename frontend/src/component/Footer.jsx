import React from 'react'
import logo from "../assets/logo.png"

function Footer() {
  return (
    <div className='
      w-full md:h-[36vh] h-[21vh] mb-[77px] md:mb-0
      bg-gradient-to-r from-[#8A2BE2] via-[#C71585] to-[#FF1493]
      text-white
    '>
      <div className='
        w-full md:h-[30vh] h-[15vh] md:px-12 px-4
        flex flex-wrap items-center justify-between
      '>

        <div className='md:w-[30%] w-[100%] flex flex-col gap-2'>
          <div className='flex items-center gap-3 mt-4'>
            <img src={logo} alt="logo" className='md:w-10 md:h-10 w-8 h-8' />
            <p className='text-2xl font-semibold'>Hanzelle</p>
          </div>
          <p className='text-sm md:block hidden text-pink-200'>
            Hanzelle is your all-in-one online shopping destination, offering top-quality products, unbeatable deals, and fast delivery—all backed by trusted service designed to make your life easier every day.
          </p>
          <p className='text-sm md:hidden text-pink-200'>
            Fast. Easy. Reliable. Hanzelle Shopping
          </p>
        </div>

        <div className='md:w-[25%] w-[45%] mt-6 md:mt-0'>
          <p className='text-xl font-semibold mb-3'>COMPANY</p>
          <ul>
            <li className='cursor-pointer text-pink-300 hover:text-pink-100 mb-1'>Home</li>
            <li className='cursor-pointer text-pink-300 hover:text-pink-100 mb-1'>About us</li>
            <li className='cursor-pointer text-pink-300 hover:text-pink-100 mb-1'>Delivery</li>
            <li className='cursor-pointer text-pink-300 hover:text-pink-100 mb-1'>Privacy Policy</li>
          </ul>
        </div>

        <div className='md:w-[25%] w-[45%] mt-6 md:mt-0'>
          <p className='text-xl font-semibold mb-3'>GET IN TOUCH</p>
          <ul>
            <li className='mb-1'>+91-9876546510</li>
            <li className='mb-1'>contact@hanzelle.com</li>
            <li className='mb-1 md:block hidden'>+1-123-456-7890</li>
            <li className='mb-1 md:block hidden'>admin@hanzelle.com</li>
          </ul>
        </div>

      </div>

      <div className='w-full h-[1px] bg-pink-300 opacity-50'></div>

      <div className='
        w-full h-[5vh] flex items-center justify-center
        text-sm font-light text-pink-100
      '>
        © 2025 Hanzelle.com — All Rights Reserved
      </div>
    </div>
  )
}

export default Footer
