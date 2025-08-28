
import React from 'react'
import { FaCircle } from "react-icons/fa";

function Hero({ heroData, heroCount, setHeroCount }) {
  return (
    <div className='w-[40%] h-[100%] relative'>
      <div className='absolute text-[#D8B4F8] font-semibold text-[22px] md:text-[42px] lg:text-[58px] md:left-[10%] md:top-[90px] lg:top-[130px] left-[10%] top-[10px]'>
        <p>{heroData.text1}</p>
        <p className='text-[#FBCFE8] font-bold'>{heroData.text2}</p>
      </div>

      <div className='absolute md:top-[400px] lg:top-[500px] top-[160px] left-[10%] flex items-center justify-center gap-[14px]'>
        {[0,1,2,3].map(i => (
          <FaCircle
            key={i}
            className={`w-[16px] h-[16px] cursor-pointer ${heroCount === i ? "fill-[#F472B6]" : "fill-white"}`}
            onClick={() => setHeroCount(i)}
          />
        ))}
      </div>
    </div>
  )
}

export default Hero
