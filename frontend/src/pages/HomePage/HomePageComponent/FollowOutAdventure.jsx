import React from 'react';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import InstagramPostCard from '../../../Components/commonComponent/Cards/InstagramPostCard';



const FollowOutAdventure = () => {


    return (
        <div className="md:py-10 md:px-25 flex flex-col gap-y-5 px-2 py-10">
            <div className='flex items-center justify-between'>
                <div className='flex flex-col gap-y-1 '>
                    <h1 className='text-[#1E1E1E] font-bold'>Follow Our Adventures</h1>
                    <p className='text-[#757575] text-[15px]'>Follow us on Instagram</p>
                    <span className='text-[#1E1E1E] text-[15px] font-bold'>@gekogears</span>

                </div>
                <button className='text-[14px] text-[#E5A000] cursor-pointer'>
                    <span className='text-[15px]'>View All Post</span>
                    <KeyboardArrowRightIcon sx={{ fontSize: '18px' }} />
                </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 md:gap-3 md:p-4 ">
                {[1, 2, 3, 4].map((item, index) => (
                    <InstagramPostCard key={index} />
                ))}
            </div>


        </div>
    )
}

export default FollowOutAdventure