import React from 'react';
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';

const HeadersComponent = ({heading,path,paragraph, button}) => {

  return (
    <>
     {
       ( path === "dealers-page"||path === "contact-page") && <div className={`flex gap-y-2 flex-col items-center md:py-8 py-5 md:px-8 px-4 ${button&&'bg-[#E9E9EA]'}`}>
          <h1 className='text-[#303030] font-bold text-[30px]'>{heading}</h1>
          <p className='text-[#303030] text-[15px] md:px-25  text-center '>{paragraph}</p>
          {
            button && <button className='text-[#1e1e1e] text-shadow-xs bg-[#D09200] text-[14px] border-1 border-[#1e1e1e] md:px-8 rounded-sm py-2 px-4 flex items-center '>
              <span>Contact Us</span>
              <ArrowForwardOutlinedIcon sx={{ fontSize: '16px' }} />
            </button>
          }



        </div>
      }
    </>
  )
}

export default HeadersComponent