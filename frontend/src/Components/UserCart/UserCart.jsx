import React, { useContext, useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';

import Button from '../Buttons/Button';
import { Link } from 'react-router';
import { Context } from '../../StateManagement/ContextAPI';
import EmptyCart from './EmptyCart';
import ProductCard from '../../pages/ProductPage/ProductComponent/ProductCard';



const UserCart = ({ setClose, addToCart }) => {
    const { UserAddToCart } = useContext(Context);


   

    return (
        <div className="fixed top-0 right-0 bottom-0 md:w-[500px]   bg-[#F5F5F5] shadow-sm z-[9999] flex flex-col">
            {/* header stays at top */}
            <div className="flex-none flex justify-between items-center p-2 border-b border-gray-400">
                <h1 className="text-[#303030] font-medium text-[24px]">Cart</h1>
                <CloseIcon onClick={() => setClose(false)} className="cursor-pointer" />
            </div>

            {/* scrollable content */}


            {
                UserAddToCart?.length < 1 ? <EmptyCart /> : <div className='flex flex-col justify-between px-5 md:gap-15   md:h-[650px] w-screen md:w-auto h-screen'>
                    <div className="overflow-y-auto p-2 space-y-5 max-h-[500px] md:max-h-[550px] scrollbar-thin scrollbar-thumb-gray-400">
                        {UserAddToCart?.map((item, index) => (
                            <ProductCard productData={item} key={index} addToCart={addToCart} />
                        ))}
                    </div>

                    <div className='flex flex-col justify-between md:gap-3'>
                        <div className='flex border-t border-b border-gray-300 justify-between  p-3 text-[17px]'>
                            <p>Sub Total</p>
                            <span>Rs 15,000</span>
                        </div>

                        <div className='flex items-center justify-center gap-2 flex-col p-3'>
                            <p className='text-[#757575]'>Shipping Costs are calculated during checkout</p>
                            <Link to={'/checkout-page'} className='w-full' onClick={() => setClose(false)}>
                                <Button type={'button'} text={'Checkout'} width={'w-full'} color={'text-[#1E1E1E]'} />
                            </Link>
                        </div>

                    </div>
                </div>
            }

        </div>
    );
};

export default UserCart;