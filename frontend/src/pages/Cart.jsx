import React, { useContext, useEffect, useState } from 'react'
import Title from '../component/Title'
import { shopDataContext } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'
import { RiDeleteBin6Line } from "react-icons/ri";
import CartTotal from '../component/CartTotal';
import { userDataContext } from '../context/UserContext' 
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function Cart() {
  const { products, currency, cartItem, updateQuantity } = useContext(shopDataContext)
    const { userData } = useContext(userDataContext)
  const [cartData, setCartData] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const tempData = [];
    for (const items in cartItem) {
      for (const item in cartItem[items]) {
        if (cartItem[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItem[items][item],
          });
        }
      }
    }
    setCartData(tempData);
  }, [cartItem]);

  return (
    <div className='w-[99vw] min-h-[100vh] p-[20px] overflow-hidden bg-gradient-to-l from-[#3B2A55] to-[#7C3AED]'>
      <div className='h-[8%] w-[100%] text-center mt-[80px]'>
        <Title text1={'YOUR'} text2={'CART'} />
      </div>

      <div className='w-[100%] h-[92%] flex flex-wrap gap-[20px]'>
        {
          cartData.map((item, index) => {
            const productData = products.find((product) => product._id === item._id);

            return (
              <div key={index} className='w-[100%] border-t border-b border-[#B9A9FF] rounded-lg'>
                <div className='w-[100%] flex items-start gap-6 bg-[#5D4BD927] py-[10px] px-[20px] rounded-2xl relative'>
                  <img className='w-[100px] h-[100px] rounded-md border border-[#B9A9FF]' src={productData.image1} alt={productData.name} />
                  <div className='flex flex-col justify-center gap-[10px]'>
                    <p className='md:text-[25px] text-[20px] text-[#D1C9FF]'>{productData.name}</p>
                    <div className='flex items-center gap-[20px]'>
                      <p className='text-[20px] text-[#B9A9FF]'>{currency} {productData.price}</p>
                      <p className='w-[40px] h-[40px] text-[16px] text-[#E6E1FF] bg-[#7C3AED99] rounded-md flex items-center justify-center border border-[#B9A9FF] mt-[5px]'>
                        {item.size}
                      </p>
                    </div>
                  </div>

                  <input
                    type="number"
                    min={1}
                    defaultValue={item.quantity}
                    className='md:max-w-20 max-w-10 md:px-2 md:py-2 py-[5px] px-[10px] text-white text-[18px] font-semibold bg-[#7C3AEDcc] absolute md:top-[40%] top-[46%] left-[75%] md:left-[50%] border border-[#B9A9FF] rounded-md'
                    onChange={(e) =>
                      (e.target.value === ' ' || e.target.value === '0') ? null : updateQuantity(item._id, item.size, Number(e.target.value))
                    }
                  />

                  <RiDeleteBin6Line
                    className='text-[#B9A9FF] w-[25px] h-[25px] absolute top-[50%] md:top-[40%] md:right-[5%] right-1 cursor-pointer hover:text-[#D1C9FF] transition-colors duration-300'
                    onClick={() => updateQuantity(item._id, item.size, 0)}
                  />
                </div>
              </div>
            )
          })
        }
      </div>

      <div className='flex justify-start items-end my-20'>
        <div className='w-full sm:w-[450px]'>
          <CartTotal />
          <button
    className='text-[18px] hover:bg-[#5D3FD3] cursor-pointer bg-[#7C3AEDcc] py-[10px] px-[50px] rounded-2xl text-white flex items-center justify-center gap-[20px] border border-[#B9A9FF] ml-[30px] mt-[20px] transition-colors duration-300'
    onClick={() => {
      if (cartData.length > 0) {
        if (userData) {
          navigate("/placeorder");
        } else {
          navigate("/login", { state: { from: "/placeorder" } });
        }
      } else {
        toast.error("Your cart is empty!");
      }
    }}
  >
    PROCEED TO CHECKOUT
  </button>
        </div>
      </div>
    </div>
  )
}

export default Cart
