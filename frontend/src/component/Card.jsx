
import React, { useContext } from 'react'
import { shopDataContext } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'

function Card({ name, image, id, price }) {
  let { currency } = useContext(shopDataContext)
  let navigate = useNavigate()

  return (
    <div
      className='
        w-[300px] max-w-[90%] h-[400px] 
        bg-[#FBE4FF]             
        rounded-lg
        border border-[#A64AC9]  
        flex flex-col items-start justify-start p-[10px] 
        cursor-pointer
        hover:scale-[103%] 
        hover:bg-[#E8D0F6]       
        transition-all duration-300
        shadow-md shadow-purple-300
      '
      onClick={() => navigate(`/productdetail/${id}`)}
    >
      <img
        src={image}
        alt={name}
        className='w-full h-[80%] rounded-sm object-cover border border-[#D4B2E6]'
      />
      <div
        className='
          text-[#924CA7]          
          text-[18px] py-[10px]
          font-semibold
          hover:text-[#FFB6C1]   
          transition-colors duration-300
          truncate
          w-full
        '
        title={name}
      >
        {name}
      </div>
      <div
        className='
          text-[#5E4B8B]          
          text-[14px]
          font-medium
          w-full
          hover:text-[#FFB6C1]
          transition-colors duration-300
        '
      >
        {currency} {price}
      </div>
    </div>
  )
}

export default Card
