import React from 'react'
import BlogCard from './BlogCard'

const BlogShelter = () => {
    return (
        <div className='flex w-full flex-col md:flex-row gap-x-5 gap-y-10 px-3'>
            <div className='md:w-[45%] w-full' >
                <img src="blogLong.png" alt="" className='w-full h-full object-cover rounded-xs' />
            </div>
            <div className='md:w-[55%] w-full flex flex-col md:gap-y-3 gap-y-6'>
                {
                    [1,2,3].map((item,index)=><BlogCard />)
                }
            </div>
        </div>
    )
}

export default BlogShelter