import React, { useState } from 'react';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';

import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import CardImage from '../../../Components/commonComponent/Cards/CardImage';


const PopularGear = () => {
    const [viewAll, setViewAll] = useState(false);

    const data = [
        {
            img: "https://s3-alpha-sig.figma.com/img/186c/cb44/73b75d476a81cd1ae434a3eeddfc40d5?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ncNFdhMpQExB-o4xCShyf1jmBvusWEQncps9~DWCqNz-K5NvqnNE9EyWInbgoaHaYWiBGqOFbK8L~KVfDVy63RBaxI4D9vzZzFsO22yeEpD~aVf7ElEhM83GqGtSiPjrlVBEUwrEcX5Smrd4azeFE6R1BVkSXiMv7JxGsvsqp7Lutr-iL7JWs10ZfqTd-JdJZfuWQPLSpewGle1cLiGs60CNDp2dJeIJXvh9quP3EHRxy6IWigXqJ~9cGKEgwLy~euhaNNW6Ah7FTQkncDtV4ogZzXtPIZ3VzLZH10imvs-NCS3IS1fOikiK-IpGbsWMlp5VpRqjCK4JK~q32WR4xA__",
            icon: <ShoppingCartOutlinedIcon sx={{ fontSize: '20px' }} />,
            heading: "Tactical Jacket",
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
            discount: '10% off',
            status: "",
            newArrive: "New"
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/186c/cb44/73b75d476a81cd1ae434a3eeddfc40d5?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ncNFdhMpQExB-o4xCShyf1jmBvusWEQncps9~DWCqNz-K5NvqnNE9EyWInbgoaHaYWiBGqOFbK8L~KVfDVy63RBaxI4D9vzZzFsO22yeEpD~aVf7ElEhM83GqGtSiPjrlVBEUwrEcX5Smrd4azeFE6R1BVkSXiMv7JxGsvsqp7Lutr-iL7JWs10ZfqTd-JdJZfuWQPLSpewGle1cLiGs60CNDp2dJeIJXvh9quP3EHRxy6IWigXqJ~9cGKEgwLy~euhaNNW6Ah7FTQkncDtV4ogZzXtPIZ3VzLZH10imvs-NCS3IS1fOikiK-IpGbsWMlp5VpRqjCK4JK~q32WR4xA__",
            icon: <ShoppingCartOutlinedIcon sx={{ fontSize: '20px' }} />,
            heading: "Tactical Jacket",
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
            discount: '',
            status: "",
            newArrive: "New"
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/186c/cb44/73b75d476a81cd1ae434a3eeddfc40d5?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ncNFdhMpQExB-o4xCShyf1jmBvusWEQncps9~DWCqNz-K5NvqnNE9EyWInbgoaHaYWiBGqOFbK8L~KVfDVy63RBaxI4D9vzZzFsO22yeEpD~aVf7ElEhM83GqGtSiPjrlVBEUwrEcX5Smrd4azeFE6R1BVkSXiMv7JxGsvsqp7Lutr-iL7JWs10ZfqTd-JdJZfuWQPLSpewGle1cLiGs60CNDp2dJeIJXvh9quP3EHRxy6IWigXqJ~9cGKEgwLy~euhaNNW6Ah7FTQkncDtV4ogZzXtPIZ3VzLZH10imvs-NCS3IS1fOikiK-IpGbsWMlp5VpRqjCK4JK~q32WR4xA__",
            icon: <ShoppingCartOutlinedIcon sx={{ fontSize: '20px' }} />,
            heading: "Tactical Jacket",
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
            discount: '',
            status: "Best Selling",
            newArrive: ""
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/186c/cb44/73b75d476a81cd1ae434a3eeddfc40d5?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ncNFdhMpQExB-o4xCShyf1jmBvusWEQncps9~DWCqNz-K5NvqnNE9EyWInbgoaHaYWiBGqOFbK8L~KVfDVy63RBaxI4D9vzZzFsO22yeEpD~aVf7ElEhM83GqGtSiPjrlVBEUwrEcX5Smrd4azeFE6R1BVkSXiMv7JxGsvsqp7Lutr-iL7JWs10ZfqTd-JdJZfuWQPLSpewGle1cLiGs60CNDp2dJeIJXvh9quP3EHRxy6IWigXqJ~9cGKEgwLy~euhaNNW6Ah7FTQkncDtV4ogZzXtPIZ3VzLZH10imvs-NCS3IS1fOikiK-IpGbsWMlp5VpRqjCK4JK~q32WR4xA__",
            icon: <ShoppingCartOutlinedIcon sx={{ fontSize: '20px' }} />,
            heading: "Tactical Jacket",
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
            discount: '',
            status: "",
            newArrive: ""
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/186c/cb44/73b75d476a81cd1ae434a3eeddfc40d5?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ncNFdhMpQExB-o4xCShyf1jmBvusWEQncps9~DWCqNz-K5NvqnNE9EyWInbgoaHaYWiBGqOFbK8L~KVfDVy63RBaxI4D9vzZzFsO22yeEpD~aVf7ElEhM83GqGtSiPjrlVBEUwrEcX5Smrd4azeFE6R1BVkSXiMv7JxGsvsqp7Lutr-iL7JWs10ZfqTd-JdJZfuWQPLSpewGle1cLiGs60CNDp2dJeIJXvh9quP3EHRxy6IWigXqJ~9cGKEgwLy~euhaNNW6Ah7FTQkncDtV4ogZzXtPIZ3VzLZH10imvs-NCS3IS1fOikiK-IpGbsWMlp5VpRqjCK4JK~q32WR4xA__",
            icon: <ShoppingCartOutlinedIcon sx={{ fontSize: '20px' }} />,
            heading: "Tactical Jacket",
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
            discount: '',
            status: "",
            newArrive: ""
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/186c/cb44/73b75d476a81cd1ae434a3eeddfc40d5?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ncNFdhMpQExB-o4xCShyf1jmBvusWEQncps9~DWCqNz-K5NvqnNE9EyWInbgoaHaYWiBGqOFbK8L~KVfDVy63RBaxI4D9vzZzFsO22yeEpD~aVf7ElEhM83GqGtSiPjrlVBEUwrEcX5Smrd4azeFE6R1BVkSXiMv7JxGsvsqp7Lutr-iL7JWs10ZfqTd-JdJZfuWQPLSpewGle1cLiGs60CNDp2dJeIJXvh9quP3EHRxy6IWigXqJ~9cGKEgwLy~euhaNNW6Ah7FTQkncDtV4ogZzXtPIZ3VzLZH10imvs-NCS3IS1fOikiK-IpGbsWMlp5VpRqjCK4JK~q32WR4xA__",
            icon: <ShoppingCartOutlinedIcon sx={{ fontSize: '20px' }} />,
            heading: "Tactical Jacket",
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
            discount: '',
            status: "",
            newArrive: ""
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/186c/cb44/73b75d476a81cd1ae434a3eeddfc40d5?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ncNFdhMpQExB-o4xCShyf1jmBvusWEQncps9~DWCqNz-K5NvqnNE9EyWInbgoaHaYWiBGqOFbK8L~KVfDVy63RBaxI4D9vzZzFsO22yeEpD~aVf7ElEhM83GqGtSiPjrlVBEUwrEcX5Smrd4azeFE6R1BVkSXiMv7JxGsvsqp7Lutr-iL7JWs10ZfqTd-JdJZfuWQPLSpewGle1cLiGs60CNDp2dJeIJXvh9quP3EHRxy6IWigXqJ~9cGKEgwLy~euhaNNW6Ah7FTQkncDtV4ogZzXtPIZ3VzLZH10imvs-NCS3IS1fOikiK-IpGbsWMlp5VpRqjCK4JK~q32WR4xA__",
            icon: <ShoppingCartOutlinedIcon sx={{ fontSize: '20px' }} />,
            heading: "Tactical Jacket",
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
            discount: '',
            status: "",
            newArrive: ""
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/186c/cb44/73b75d476a81cd1ae434a3eeddfc40d5?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ncNFdhMpQExB-o4xCShyf1jmBvusWEQncps9~DWCqNz-K5NvqnNE9EyWInbgoaHaYWiBGqOFbK8L~KVfDVy63RBaxI4D9vzZzFsO22yeEpD~aVf7ElEhM83GqGtSiPjrlVBEUwrEcX5Smrd4azeFE6R1BVkSXiMv7JxGsvsqp7Lutr-iL7JWs10ZfqTd-JdJZfuWQPLSpewGle1cLiGs60CNDp2dJeIJXvh9quP3EHRxy6IWigXqJ~9cGKEgwLy~euhaNNW6Ah7FTQkncDtV4ogZzXtPIZ3VzLZH10imvs-NCS3IS1fOikiK-IpGbsWMlp5VpRqjCK4JK~q32WR4xA__",
            icon: <ShoppingCartOutlinedIcon sx={{ fontSize: '20px' }} />,
            heading: "Tactical Jacket",
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
            discount: '',
            status: "",
            newArrive: ""
        },
    ];

    const handleToggle = () => {
        setViewAll(!viewAll);
    };

    return (
        <div className="md:py-15 md:px-25 p-2 py-8 flex flex-col gap-y-5">
            <div className="flex items-center justify-between ">
                <h1 className="text-xl font-bold text-[#1E1E1E]">Most Popular Gear</h1>
                <button
                    onClick={handleToggle}
                    className="text-[14px] text-[#E5A000] cursor-pointer flex items-center"
                >
                    {viewAll ? "See less" : "View all"}
                    <KeyboardArrowRightIcon fontSize="small" />
                </button>
            </div>
            <div className="grid md:grid-cols-4 grid-cols-2 gap-3">
                {data.slice(0, viewAll ? data.length : 4).map((item, index) => (
                    <CardImage key={index} data={item} />
                ))}
            </div>
        </div>
    );
};

export default PopularGear;
