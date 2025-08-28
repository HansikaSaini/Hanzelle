
import React from 'react'

function Title({ text1, text2 }) {
  return (
    <div className='inline-flex gap-2 items-center text-center mb-3 text-[35px] md:text-[40px]'>
      <p className='text-[B4#D8F8]'>
        {text1}{' '}
        <span className='text-[#FBCFE8] hover:text-[#F9A8D4] transition-colors duration-300'>
          {text2}
        </span>
      </p>
    </div>
  )
}

export default Title
