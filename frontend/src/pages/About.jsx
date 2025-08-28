import React from 'react'
import Title from '../component/Title'
import about from '../assets/about.png'
import NewLetterBox from '../component/NewLetterBox'

function About() {
  return (
    <div className='
      w-[99vw] min-h-[100vh] flex flex-col items-center justify-center 
      bg-gradient-to-l from-[#1E1B2C] to-[#3B2A55]  /* Dark purple gradient */
      gap-[50px] pt-[80px]
    '>
      <Title text1={'ABOUT'} text2={'US'} />

      <div className='
        w-full flex flex-col lg:flex-row items-center justify-center gap-8 
        px-6 lg:px-20
      '>
        {/* Image */}
        <div className='lg:w-1/2 w-full flex justify-center'>
          <img 
            src={about} 
            alt="About Us" 
            className='
              lg:w-[65%] w-[80%] rounded-md 
              shadow-lg shadow-[#7C3AED] /* Purple shadow */
            ' 
          />
        </div>

        {/* Text content */}
        <div className='
          lg:w-1/2 w-4/5 flex flex-col gap-6 
          text-[#D8B4F8] /* Light lavender text */
          '
        >
          <p className='text-sm md:text-base leading-relaxed'>
            Hanzelle born for smart, seamless shopping—created to deliver quality products, trending styles, and everyday essentials in one place. With reliable service, fast delivery, and great value, OneCart makes your online shopping experience simple, satisfying, and stress-free.
          </p>
          <p className='text-sm md:text-base leading-relaxed'>
            Modern shoppers—combining style, convenience, and affordability. Whether it’s fashion, essentials, or trends, we bring everything you need to one trusted platform with fast delivery, easy returns, and a customer-first shopping experience you’ll love.
          </p>
          <p className='
            text-lg font-bold mt-4 
            text-[#C084FC] /* Bright lavender/purple heading */
          '>
            Our Mission
          </p>
          <p className='text-sm md:text-base leading-relaxed'>
            Our mission is to redefine online shopping by delivering quality, affordability, and convenience. Hanzelle connects customers with trusted products and brands, offering a seamless, customer-focused experience that saves time, adds value, and fits every lifestyle and need.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className='
        w-full flex flex-col items-center justify-center gap-6 px-6 lg:px-20
      '>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
        <div className='
          w-full flex flex-col lg:flex-row items-center justify-center gap-8 py-10
        '>
          {[{
            title: 'Quality Assurance',
            desc: 'We guarantee quality through strict checks, reliable sourcing, and a commitment to customer satisfaction always.',
          }, {
            title: 'Convenience',
            desc: 'Shop easily with fast delivery, simple navigation, secure checkout, and everything you need in one place.',
          }, {
            title: 'Exceptional Customer Service',
            desc: 'Our dedicated support team ensures quick responses, helpful solutions, and a smooth shopping experience every time.',
          }].map(({title, desc}, idx) => (
            <div key={idx} className='
              lg:w-1/3 w-11/12 h-[250px] border border-[#9F7AEA] 
              bg-[#3B2A5533] 
              backdrop-blur-md
              p-6 flex flex-col justify-center items-center text-center 
              text-[#E9D5FF] 
              rounded-md shadow-lg shadow-[#9F7AEA88] 
              transition duration-300 hover:bg-[#9F7AEA33] hover:text-white
            '>
              <b className='
                text-xl font-semibold mb-4
                text-[#A78BFA] /* Bright purple title */
              '>{title}</b>
              <p className='text-base leading-relaxed'>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <NewLetterBox />
    </div>
  )
}

export default About
