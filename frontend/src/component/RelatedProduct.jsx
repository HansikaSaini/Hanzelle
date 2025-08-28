import React, { useContext, useEffect, useState } from 'react'
import { shopDataContext } from '../context/ShopContext'
import Title from './Title'
import Card from './Card'

function RelatedProduct({ category, subCategory, currentProductId }) {
  let { products } = useContext(shopDataContext)
  let [related, setRelated] = useState([])

  useEffect(() => {
    if (products.length > 0) {
      let filtered = products
        .filter(item => category === item.category)
        .filter(item => subCategory === item.subCategory)
        .filter(item => currentProductId !== item._id)
      setRelated(filtered.slice(0, 4))
    }
  }, [products, category, subCategory, currentProductId])

  return (
    <div className='my-[80px] md:my-[40px] md:px-[60px] bg-gradient-to-r from-[#FBE4FF20] to-[#F9F5FF40] rounded-lg py-8 shadow-lg border border-[#A64AC9]'>
      <div className='ml-[20px] lg:ml-[80px]'>
        <Title text1={'RELATED'} text2={'PRODUCTS'} />
      </div>
      <div className='w-full mt-[30px] flex items-center justify-center flex-wrap gap-[50px]'>
        {related.length > 0 ? (
          related.map((item, index) => (
            <Card
              key={index}
              id={item._id}
              name={item.name}
              price={item.price}
              image={item.image1}
            />
          ))
        ) : (
          <p className='text-[#924CA7] font-medium text-lg'>No related products found.</p>
        )}
      </div>
    </div>
  )
}

export default RelatedProduct
