import React from 'react';
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';
import ImageWithText from '../../../Components/commonComponent/Cards/ImageWithText';



const ShopByCategory = () => {

    const data = [
        {
            img: '/shopByCategory/1.jpeg',
            heading: "Backpacks",
            button: 'Shop Now',
            icon: <ArrowForwardOutlinedIcon sx={{fontSize:'16px'}}/>
        },
        {
            img: '/shopByCategory/2.jpeg',
            heading: "Backpacks",
            button: 'Shop Now',
            icon: <ArrowForwardOutlinedIcon sx={{fontSize:'16px'}}/>
        },
        {
            img: '/shopByCategory/3.jpeg',
            heading: "Backpacks",
            button: 'Shop Now',
            icon: <ArrowForwardOutlinedIcon sx={{fontSize:'16px'}}/>
        },
    ]

    return (
        <div className='md:py-20 py-5 md:px-25 p-2 flex flex-col md:gap-y-4 gap-y-2'>
            <h1 className=' text-xl font-bold text-gray-800'>Shop By Category</h1>

            <div className='grid grid-cols-3 gap-3 '>
                {
                    data.map((item, index) => <ImageWithText key={index} data={item} />)
                }
            </div>


        </div>
    )
}

export default ShopByCategory