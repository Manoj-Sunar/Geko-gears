import React from 'react'

import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Link } from "react-router"
import CardImage from '../../../Components/commonComponent/Cards/CardImage';


const NewArrivals = () => {

    const data = [
        {
            img: "https://s3-alpha-sig.figma.com/img/186c/cb44/73b75d476a81cd1ae434a3eeddfc40d5?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ncNFdhMpQExB-o4xCShyf1jmBvusWEQncps9~DWCqNz-K5NvqnNE9EyWInbgoaHaYWiBGqOFbK8L~KVfDVy63RBaxI4D9vzZzFsO22yeEpD~aVf7ElEhM83GqGtSiPjrlVBEUwrEcX5Smrd4azeFE6R1BVkSXiMv7JxGsvsqp7Lutr-iL7JWs10ZfqTd-JdJZfuWQPLSpewGle1cLiGs60CNDp2dJeIJXvh9quP3EHRxy6IWigXqJ~9cGKEgwLy~euhaNNW6Ah7FTQkncDtV4ogZzXtPIZ3VzLZH10imvs-NCS3IS1fOikiK-IpGbsWMlp5VpRqjCK4JK~q32WR4xA__",
            icon: <ShoppingCartOutlinedIcon sx={{ fontSize: '20px' }} />,
            heading: "Tactical Jacket",
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
            discount: '10% off',
            status: "Best Selling",
            newArrive: "New",
            category: 'Pants'

        },
        {
            img: "https://s3-alpha-sig.figma.com/img/186c/cb44/73b75d476a81cd1ae434a3eeddfc40d5?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ncNFdhMpQExB-o4xCShyf1jmBvusWEQncps9~DWCqNz-K5NvqnNE9EyWInbgoaHaYWiBGqOFbK8L~KVfDVy63RBaxI4D9vzZzFsO22yeEpD~aVf7ElEhM83GqGtSiPjrlVBEUwrEcX5Smrd4azeFE6R1BVkSXiMv7JxGsvsqp7Lutr-iL7JWs10ZfqTd-JdJZfuWQPLSpewGle1cLiGs60CNDp2dJeIJXvh9quP3EHRxy6IWigXqJ~9cGKEgwLy~euhaNNW6Ah7FTQkncDtV4ogZzXtPIZ3VzLZH10imvs-NCS3IS1fOikiK-IpGbsWMlp5VpRqjCK4JK~q32WR4xA__",
            icon: <ShoppingCartOutlinedIcon sx={{ fontSize: '20px' }} />,
            heading: "Tactical Jacket",
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
            discount: '10% off',
            status: "Best Selling",
            newArrive: "New",
            category: 'Pants'

        },
        {
            img: "https://s3-alpha-sig.figma.com/img/186c/cb44/73b75d476a81cd1ae434a3eeddfc40d5?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ncNFdhMpQExB-o4xCShyf1jmBvusWEQncps9~DWCqNz-K5NvqnNE9EyWInbgoaHaYWiBGqOFbK8L~KVfDVy63RBaxI4D9vzZzFsO22yeEpD~aVf7ElEhM83GqGtSiPjrlVBEUwrEcX5Smrd4azeFE6R1BVkSXiMv7JxGsvsqp7Lutr-iL7JWs10ZfqTd-JdJZfuWQPLSpewGle1cLiGs60CNDp2dJeIJXvh9quP3EHRxy6IWigXqJ~9cGKEgwLy~euhaNNW6Ah7FTQkncDtV4ogZzXtPIZ3VzLZH10imvs-NCS3IS1fOikiK-IpGbsWMlp5VpRqjCK4JK~q32WR4xA__",
            icon: <ShoppingCartOutlinedIcon sx={{ fontSize: '20px' }} />,
            heading: "Tactical Jacket",
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
            discount: '',
            status: "Best Selling",
            newArrive: "",
            category: 'Pants'

        },
        {
            img: "https://s3-alpha-sig.figma.com/img/186c/cb44/73b75d476a81cd1ae434a3eeddfc40d5?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ncNFdhMpQExB-o4xCShyf1jmBvusWEQncps9~DWCqNz-K5NvqnNE9EyWInbgoaHaYWiBGqOFbK8L~KVfDVy63RBaxI4D9vzZzFsO22yeEpD~aVf7ElEhM83GqGtSiPjrlVBEUwrEcX5Smrd4azeFE6R1BVkSXiMv7JxGsvsqp7Lutr-iL7JWs10ZfqTd-JdJZfuWQPLSpewGle1cLiGs60CNDp2dJeIJXvh9quP3EHRxy6IWigXqJ~9cGKEgwLy~euhaNNW6Ah7FTQkncDtV4ogZzXtPIZ3VzLZH10imvs-NCS3IS1fOikiK-IpGbsWMlp5VpRqjCK4JK~q32WR4xA__",
            icon: <ShoppingCartOutlinedIcon sx={{ fontSize: '20px' }} />,
            heading: "Tactical Jacket",
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
            discount: '',
            status: "",
            newArrive: "",
            category: 'Pants'

        },

    ]

    return (
        <div className='md:py-15 py-8 p-2  md:p-25 bg-[#E9E9EA] flex flex-col gap-y-5'>
            <h1 className=' text-xl font-bold text-[#1E1E1E]'>New Arrivals</h1>
            <div className='grid md:grid-cols-4 grid-cols-2 gap-3'>

                {
                    data.map((item, index) => <Link to={`${item.category}/product-details/${index}`} key={index}><CardImage data={item} /></Link>)
                }
            </div>
        </div>
    )
}

export default NewArrivals