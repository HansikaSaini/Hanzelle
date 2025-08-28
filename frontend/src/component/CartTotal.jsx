import React, { useContext } from 'react'
import { shopDataContext } from '../context/ShopContext'
import Title from './Title'

function CartTotal() {
  const { currency, delivery_fee, getCartAmount } = useContext(shopDataContext)

  return (
    <div className='w-full lg:ml-[30px]'>
      <div className='text-xl py-[10px]'>
        <Title text1={'CART'} text2={'TOTALS'} />
      </div>

      <div
        className='
          flex flex-col gap-4 mt-4 text-lg 
          p-[30px] 
          bg-white/70              
          border-2 border-[#D8B4FE] 
          rounded-2xl
          shadow-md shadow-purple-200
          text-[#5B3C88]            
          font-medium
          backdrop-blur-md
        '
      >
        <div className='flex justify-between'>
          <p>Subtotal</p>
          <p>{currency} {getCartAmount()}.00</p>
        </div>   

        <hr className='border-[#E9D5FF]' />

        <div className='flex justify-between'>
          <p>Shipping Fee</p>
          <p>{currency} {delivery_fee}</p>
        </div>

        <hr className='border-[#E9D5FF]' />

        <div className='flex justify-between font-bold text-[#924CA7] text-xl'>
          <p>Total</p>
          <p>{currency} {getCartAmount() === 0 ? 0 : getCartAmount() + delivery_fee}</p>
        </div>
      </div>
    </div>
  )
}

export default CartTotal
