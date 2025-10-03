import React from 'react';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';

const CardImage = ({data}) => {
  return (
   
   
    <div className='relative  bg-white   border-gray-500 shadow-sm rounded-md'>
            <div className='w-full h-[200px]'>
                   <img src={data.img}  className='w-full h-full object-cover rounded-tl-md rounded-tr-md' />
            </div>
          <div className='flex flex-col py-3 shadow-xs border border-gray-100 rounded-br-md rounded-bl-md px-3 gap-y-3'>
              <div className='text-[14px]'>
                <span className='font-bold text-[#E5A000] text-xl'>Rs 2,999</span>
                <h1 className='text-[#221612] font-bold'>{data.heading}</h1>
                <p className='text-[#221612]'>{data.description}</p>
              </div>
             
                <button className=' w-full bg-[#e5a000]  shadow-sm rounded-sm flex gap-1 text-[14px] items-center justify-center p-1 px-5'>
                    <span className='text-[#1e1e1e] '>{data.icon}</span>
                  <span className='text-[#1e1e1e]'>Add</span>
                </button>
              
            </div>

            <button className='absolute top-1 left-1 flex justify-center  gap-y-1 flex-col'>
                 {data.newArrive&&<span className=' px-2 bg-[#fff]  text-[12px]  text-gray-800  rounded-sm shadow-xs'>{data.newArrive}</span>} 
                 {data.discount&&<span className=' text-[14px]   px-2 rounded-sm shadow-xs text-white bg-[#E5A000]'>{data.discount}</span>}
                 {data.status&&<span className=' text-[14px]   px-2 rounded-sm shadow-xs text-white bg-[#E5A000]'>{data.status}</span>}
            </button>
    </div>
   
  )
}

export default CardImage