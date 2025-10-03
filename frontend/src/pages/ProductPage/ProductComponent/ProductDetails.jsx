import React, { useContext, useEffect, useState } from 'react'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { useLocation, useParams } from 'react-router';

import DetailsAboutProduct from './DetailsAboutProduct';
import ImageGrid from '../../../Components/commonComponent/ImageGrid';
import Description from '../../../Components/TabMenu/Description';
import Features from '../../../Components/TabMenu/Features';
import Specification from '../../../Components/TabMenu/Specification';
import DealersTab from '../../../Components/TabMenu/DealersTab';
import Reviews from '../../../Components/TabMenu/Reviews';
import { Context } from '../../../StateManagement/ContextAPI';
import CardImage from '../../../Components/commonComponent/Cards/CardImage';
import SubFooter from '../../../Components/commonComponent/SubFooter';




const ProductDetails = () => {

  const location = useLocation();
  const path = location.pathname;
  const pathSegments = path.split('/');
  const mainPath = pathSegments[1];

  const { productDetailsData } = useContext(Context);

  console.log(productDetailsData)


  const [tab, setTab] = useState({
    description: true,
    features: false,
    specification: false,
    Dealers: false,
    review: false,
  });



  const [imgChange, setImgChange] = useState(null);


  const CardData = [
    {
      productId: "1",
      img: "https://s3-alpha-sig.figma.com/img/186c/cb44/73b75d476a81cd1ae434a3eeddfc40d5?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=ncNFdhMpQExB-o4xCShyf1jmBvusWEQncps9~DWCqNz-K5NvqnNE9EyWInbgoaHaYWiBGqOFbK8L~KVfDVy63RBaxI4D9vzZzFsO22yeEpD~aVf7ElEhM83GqGtSiPjrlVBEUwrEcX5Smrd4azeFE6R1BVkSXiMv7JxGsvsqp7Lutr-iL7JWs10ZfqTd-JdJZfuWQPLSpewGle1cLiGs60CNDp2dJeIJXvh9quP3EHRxy6IWigXqJ~9cGKEgwLy~euhaNNW6Ah7FTQkncDtV4ogZzXtPIZ3VzLZH10imvs-NCS3IS1fOikiK-IpGbsWMlp5VpRqjCK4JK~q32WR4xA__",
      icon: <ShoppingCartOutlinedIcon sx={{ fontSize: '20px' }} />,
      heading: "Tactical Jacket",
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit,',
      discount: '10% off',
      status: "Best Selling",
      newArrive: "New"

    },

  ]


  useEffect(() => {
    setImgChange(productDetailsData?.productImage?.[0]);
  }, [productDetailsData])




  return (
    <>
      <div className='md:mt-28 md:px-35 md:py-20 flex flex-col md:gap-y-20 px-2 mt-30 py-10'>

        {/* image grid and product details */}

        <div className='flex flex-col md:flex-row gap-x-5 gap-y-8'>
          <ImageGrid data={productDetailsData?.productImage} setState={setImgChange} imgChange={imgChange} />
          <DetailsAboutProduct productDetailsData={productDetailsData} />
        </div>


        {/* Tabs */}

        <div className='md:flex md:flex-col  w-full mt-5'>
          <div className='flex items-center md:gap-x-10 flex-wrap  gap-5 w-full bg-[#F5F5F5]  text-[15px]'>
            <button className={`cursor-pointer px-3  ${tab.description ? 'bg-[#FCF6E6] text-[#E5A000] border-b-2 border-[#e5a000]' : 'text-[#1E1E1E]'}   p-3`} onClick={() => setTab({
              description: true,
              features: false,
              specification: false,
              Dealers: false,
              review: false,
            })}>Description</button>


            <button className={`cursor-pointer px-3  ${tab.features ? 'bg-[#FCF6E6] text-[#E5A000] border-b-2 border-[#e5a000]' : 'text-[#1E1E1E]'}   p-2`} onClick={() => setTab({
              description: false,
              features: true,
              specification: false,
              Dealers: false,
              review: false,
            })}>Features</button>


            <button className={`cursor-pointer px-3  ${tab.specification ? 'bg-[#FCF6E6] text-[#E5A000] border-b-2 border-[#e5a000]' : 'text-[#1E1E1E]'}   p-2`} onClick={() => setTab({
              description: false,
              features: false,
              specification: true,
              Dealers: false,
              review: false,
            })}>Specification</button>


            <button className={`cursor-pointer px-3  ${tab.Dealers ? 'bg-[#FCF6E6] text-[#E5A000] border-b-2 border-[#e5a000]' : 'text-[#1E1E1E]'}   p-2`} onClick={() => setTab({
              description: false,
              features: false,
              specification: false,
              Dealers: true,
              review: false,
            })}>Dealers</button>


            <button className={`cursor-pointer  px-3 ${tab.review ? 'bg-[#FCF6E6] text-[#E5A000] border-b-2 border-[#e5a000]' : 'text-[#1E1E1E]'}   p-2`} onClick={() => setTab({
              description: false,
              features: false,
              specification: false,
              Dealers: false,
              review: true,
            })}>Review</button>

          </div>

          <div className='mt-5 md:mt-1'>
            {
              tab.description && <Description />
            }
            {
              tab.features && <Features />
            }
            {
              tab.specification && <Specification />
            }
            {
              tab.Dealers && <DealersTab />
            }
            {
              tab.review && <Reviews />
            }

          </div>
        </div>


        {/* Similar product list */}
        <div className='w-full flex flex-col gap-y-2 mt-5 md:mt-1 py-4 md:p-1'>
          <h1 className='text-[#1E1E1E] font-medium text-lg capitalize'>You May Also Like</h1>
          <div className='grid md:grid-cols-4 grid-cols-1 w-full'>
            {
              CardData.map((item, index) => <CardImage data={item} key={index} />)
            }
          </div>
        </div>

      </div>

      <SubFooter path={mainPath} />
    </>
  )
}

export default ProductDetails