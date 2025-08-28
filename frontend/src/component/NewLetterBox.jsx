
import React from 'react'

function NewLetterBox() {
    const handleSubmit = (e) => {
        e.preventDefault()
        // yahan subscription logic add kar sakti ho
    }
    
    return (
        <div className='w-full h-[40vh] bg-gradient-to-l from-[#2E0854] to-[#8B5CF6] flex flex-col items-center justify-center gap-4 px-5'>
            <p className='md:text-3xl text-xl text-[#F9A8D4] font-semibold text-center'>Subscribe now & get 20% off</p>
            <p className='md:text-lg text-sm text-[#D8B4F8] text-center max-w-xl font-semibold'>
                Subscribe now and enjoy exclusive savings, special deals, and early access to new collections.
            </p>
            <form onSubmit={handleSubmit} className='w-full max-w-3xl flex gap-4 mt-4'>
                <input 
                    type="email" 
                    placeholder='Enter Your Email' 
                    className='flex-grow px-5 py-3 rounded-lg shadow-md border border-[#A64AC9] placeholder:text-[#C4B5FD] focus:outline-none focus:ring-2 focus:ring-[#F472B6] bg-[#FBE4FF] text-[#4B0082]' 
                    required 
                />
                <button 
                    type='submit' 
                    className='bg-[#A64AC9] hover:bg-[#F472B6] text-white px-8 py-3 rounded-lg shadow-md transition-colors duration-300'
                >
                    Subscribe
                </button>
            </form>
        </div>
    )
}

export default NewLetterBox
