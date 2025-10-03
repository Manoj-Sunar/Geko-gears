import React from 'react';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';

const DealersCard = ({ width, path }) => {
  return (
    <>
      {
        path !== "dealers-page" && <div className={` border border-gray-400 bg-white md:py-3 md:px-5 p-3  shadow-sm rounded-md`} style={width ? { width } : {}}>
          <div className='text-[15px] pb-8 flex flex-col gap-y-1'>
            <h1 className='text-gray-900 font-bold'>Kathmandau</h1>
            <p>Gecko Gears Flagship Store</p>
            <p className='text-[#757575]'>Thamel, Kathmandu,44600</p>
          </div>
          <div className='flex justify-end items-end '>
            <button className='flex  items-center justify-center cursor-pointer text-[#E5A000]'>
              <span className='text-[15px]'>View More Details</span>
              <KeyboardArrowRightIcon sx={{ fontSize: '20px' }} />
            </button>
          </div>

        </div>
      }


      {
        path === "dealers-page" && <div className={` border border-gray-400 bg-white md:py-2 md:px-5  p-3   flex flex-col gap-y-3 shadow-sm rounded-md`}>
          <div className='text-[15px] flex flex-col gap-y-1'>
            <h1 className='text-gray-900 font-bold text-[16px]'>Gecko Gears Flagship Store</h1>
            <p className='text-[#757575]'>Thamel, Kathmandu,44600</p>
          </div>
          <div className='flex flex-col gap-y-3 text-[#1E1E1E]'>
            <div className='flex items-center gap-x-2'>
              <LocationOnOutlinedIcon sx={{ fontSize: '16px' }} />
              <span className='text-[15px] text-[#1E1E1E]'>Thamel Kathmandu, 44600</span>
            </div>
            <div className='flex items-center gap-x-2'>
              <LocalPhoneOutlinedIcon sx={{ fontSize: '16px' }} />
              <span className='text-[15px] text-[#1E1E1E]'>Thamel Kathmandu, 44600</span>
            </div>
            <div className='flex items-center gap-x-2'>
              <EmailOutlinedIcon sx={{ fontSize: '16px' }} />
              <span className='text-[15px] text-[#1E1E1E]'>thamel@gekogears.com</span>
            </div>
          </div>

        </div>
      }


    </>
  )
}

export default DealersCard