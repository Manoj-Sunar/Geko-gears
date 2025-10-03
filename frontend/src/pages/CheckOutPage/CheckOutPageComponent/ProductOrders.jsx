import React, { useState } from 'react'
import ProductCard from '../../ProductPage/ProductComponent/ProductCard';
import ProductSubtotal from '../../ProductPage/ProductComponent/ProductSubtotal';


const ProductOrders = () => {
    const [count,setCount]=useState(1);
    const productData = [
        {
            id: 1,
            category: 'jacket',
            productName: "Heavy Down Jacket",
            productImage: "/productImages/jacket1.png",
            colors: ['#5A5A5A', '#FFE8A3', '#02542D', '#522504'],
            sizes: ['S', 'M', 'L', 'XL'],
            description: '',
            price: 'Rs 7500'
        },



        {
            id: 6,
            category: 'jacket',
            productName: "Heavy Down Jacket",
            productImage: "/productImages/pant1.png",
            productImageGallery: [],
            colors: ['#5A5A5A', '#FFE8A3', '#02542D', '#522504'],
            sizes: ['S', 'M', 'L', 'XL'],
            description: '',
            price: 'Rs 7500'
        },

        {
            id: 6,
            category: 'jacket',
            productName: "Heavy Down Jacket",
            productImage: "/productImages/pant1.png",
            productImageGallery: [],
            colors: ['#5A5A5A', '#FFE8A3', '#02542D', '#522504'],
            sizes: ['S', 'M', 'L', 'XL'],
            description: '',
            price: 'Rs 7500'
        },

        {
            id: 6,
            category: 'jacket',
            productName: "Heavy Down Jacket",
            productImage: "/productImages/pant1.png",
            productImageGallery: [],
            colors: ['#5A5A5A', '#FFE8A3', '#02542D', '#522504'],
            sizes: ['S', 'M', 'L', 'XL'],
            description: '',
            price: 'Rs 7500'
        },

        {
            id: 6,
            category: 'jacket',
            productName: "Heavy Down Jacket",
            productImage: "/productImages/pant1.png",
            productImageGallery: [],
            colors: ['#5A5A5A', '#FFE8A3', '#02542D', '#522504'],
            sizes: ['S', 'M', 'L', 'XL'],
            description: '',
            price: 'Rs 7500'
        },

        {
            id: 6,
            category: 'jacket',
            productName: "Heavy Down Jacket",
            productImage: "/productImages/pant1.png",
            productImageGallery: [],
            colors: ['#5A5A5A', '#FFE8A3', '#02542D', '#522504'],
            sizes: ['S', 'M', 'L', 'XL'],
            description: '',
            price: 'Rs 7500'
        },
    ]

  return (
    <div className='py-4 bg-[#f5f5f5] w-full shadow-xs h-[calc(100vh-100px)] flex flex-col'>
         <h1 className='text-2xl text-center font-bold text-[#303030] border-b-1 inset-1 md:border-gray-300 border-gray-400 md:py-2 py-4'>Your Orders</h1>
         <div className='flex-1 overflow-y-auto p-2 space-y-5'>
                {
                    productData.map((item,index)=><ProductCard key={index} productData={item} addToCart={true} counter={count} setCounter={setCount}/>)
                }
         </div>
         
         <ProductSubtotal/>
    </div>
  )
}

export default ProductOrders