import React from 'react'

const HeroComponent = ({ heroImg, heading, description, height, path }) => {

  return (
    <div className='relative w-full h-[calc(100vh-100px)] overflow-hidden'>
      <img
        src={heroImg}
        alt=""
        className='w-full h-full object-cover'
      />

      {/* Optional: Overlay for better text contrast */}
      <div className='absolute inset-0 bg-black/40'></div>

      <div className='w-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-center z-10 px-4 flex flex-col gap-y-2'>
        <h1 className='md:text-5xl text-xl  font-bold'>{heading}</h1>
        <p className='text-md md:text-xl'>{description}</p>
        <div className='flex  w-full justify-center items-center md:gap-x-2 gap-x-3 md:mt-2'>
          <button className=' md:px-6 md:py-2 py-1 px-2  bg-white text-[#E5A000] cursor-pointer   rounded-sm md:text-[18px] '>Shop Now</button>
          <button className=' md:px-6  md:py-2 py-1 px-2 rounded-sm text-[#fff] bg-[#E5A000] cursor-pointer md:text-[18px] '>Explore Collections</button>
        </div>
      </div>






    </div>
  )
}

export default HeroComponent
