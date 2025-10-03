import React from 'react'

const ImageWithText = ({ data }) => {
    return (
        <div className=' relative md:h-[300px] h-[120px] shadow-sm rounded-md'>
            <img src={data.img} alt="" className='w-full h-full object-cover  rounded-md' />
            <div className='absolute inset-0 bg-black/40 rounded-md'></div>
            <div className='absolute bottom-2 left-2 flex flex-col gap-0'>
                <h1 className='font-bold text-[#F3F3F3] '>{data.heading}</h1>
                <div className=' text-gray-100 flex gap-x-1  items-center '>
                    <button className='text-[#F3F3F3] text-[14px] cursor-pointer'>{data.button}</button>
                    <p className='text-[#F3F3F3]'>{data.icon}</p>
                </div>
            </div>
        </div>
    )
}

export default ImageWithText