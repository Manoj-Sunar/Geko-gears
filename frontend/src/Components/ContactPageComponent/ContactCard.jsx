import React from 'react'


const ContactCard = ({data}) => {
  return (
    <div className='w-full  border border-gray-300 shadow-xs rounded-xs flex flex-col items-center justify-center gap-y-2 py-3 p-1 md:p-10'>
              <span className='w-[40px] h-[40px] p-1 flex items-center justify-center rounded-[50px] bg-[#F9C301] text-white'>
                {data.icon}
              </span>
              <div className='flex flex-col gap-y-1 items-center justify-center  text-[15px] p-1'>
                <h1 className='font-bold text-[16px] text-center'>{data.status}</h1>
                <p className='text-[#2D1D18] text-center'>{data.value1}</p>
                <p className='text-[#2D1D18] text-center'>{data.value2}</p>
              </div>
    </div>
  )
}

export default ContactCard