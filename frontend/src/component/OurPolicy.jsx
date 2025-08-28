import React from 'react'
import Title from './Title'
import { RiExchangeFundsLine } from "react-icons/ri";
import { TbRosetteDiscountCheckFilled } from "react-icons/tb";
import { BiSupport } from "react-icons/bi";

function OurPolicy() {
  return (
    <div className='
      w-full min-h-[70vh] flex flex-col items-center justify-start
      bg-gradient-to-l from-[#1E1B2C] to-[#3B2A55]  
      gap-12 py-16 px-5
    '>
      <div className='w-full max-w-6xl text-center'>
        <Title text1={"OUR"} text2={"POLICY"} />
        <p className='
          text-[#D8B4F8] text-base md:text-lg max-w-xl mx-auto mt-2 font-semibold
          leading-relaxed
        '>
          Customer-Friendly Policies – Committed to Your Satisfaction and Safety.
        </p>
      </div>

      <div className='
        w-full max-w-6xl flex flex-wrap justify-center gap-12
      '>
        {[{
          icon: <RiExchangeFundsLine className='w-16 h-16 text-[#A78BFA]' />,
          title: 'Easy Exchange Policy',
          desc: 'Exchange Made Easy – Quick, Simple, and Customer-Friendly Process.'
        },
        {
          icon: <TbRosetteDiscountCheckFilled className='w-16 h-16 text-[#A78BFA]' />,
          title: '7 Days Return Policy',
          desc: 'Shop with Confidence – 7 Days Easy Return Guarantee.'
        },
        {
          icon: <BiSupport className='w-16 h-16 text-[#A78BFA]' />,
          title: 'Best Customer Support',
          desc: 'Trusted Customer Support – Your Satisfaction Is Our Priority.'
        }].map(({ icon, title, desc }, index) => (
          <div key={index} className='
            w-80 flex flex-col items-center text-center gap-4
            bg-[#3B2A5533] backdrop-blur-md
            rounded-xl p-6 shadow-lg
            border border-[#9F7AEA]
            hover:bg-[#9F7AEA33] hover:text-white
            transition duration-300
          '>
            {icon}
            <p className='text-[#A78BFA] text-2xl font-semibold'>{title}</p>
            <p className='text-[#D8B4F8] text-sm font-medium leading-relaxed'>{desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default OurPolicy
