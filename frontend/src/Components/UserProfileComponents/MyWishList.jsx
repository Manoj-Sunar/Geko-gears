import React, { useContext} from 'react'

import { SelectSizesFunction } from '../../UtitlityFunctions/SelectSizes';
import { Context } from '../../StateManagement/ContextAPI';
import ProductCard from '../../pages/ProductPage/ProductComponent/ProductCard';

const MyWishList = () => {

    const { selectSizes, setSelectedSizes } = useContext(Context);

    const HandleSelectSize = (productId, size) => {
        SelectSizesFunction(productId, size, setSelectedSizes);
    }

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

    ]



    return (
        <div className='border border-gray-200 rounded-md shadow-sm p-10 flex flex-col gap-y-5 md:w-fit '>
            <h1 className='text-xl font-medium text-[#1e1e1e]'>My Wishlist</h1>
            <div className='flex'>
                {
                    productData.map((item, index) => <div key={index}>
                        <ProductCard productData={item} borderColor={'border-[#B2B2B2]'} selectSize={selectSizes[index] || []} onSizeSelect={(size) => HandleSelectSize(index, size)} />
                    </div>)
                }

            </div>
        </div>
    )
}

export default MyWishList