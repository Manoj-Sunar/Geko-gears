import React from 'react';
import Sizes from '../../../Components/Buttons/Sizes';
import Colors from '../../../Components/Buttons/Colors';
import CounterBtn from '../../../Components/Buttons/CounterBtn';

const ProductCard = ({ productData, addToCart, counter, setCounter, borderColor }) => {
  return (
    <div
      className={`group ${addToCart
          ? 'flex items-center flex-col md:flex-row gap-x-5 gap-y-3 py-3 px-5 bg-white rounded-lg shadow-sm'
          : `border ${borderColor || 'border-gray-200'} p-4 w-full shadow-xs flex  flex-col justify-between items-center bg-white h-120`
        }`}
    >
      <div className={`${addToCart ? 'w-[180px]' : 'w-full h-[300px]'}  overflow-hidden rounded-md`}>
        <img
          src={productData.productImage?.[0]}
          alt={productData?.productTitle}
          className="w-full h-full object-contain rounded-md transition-transform duration-400 ease-in-out group-hover:scale-110"
        />
      </div>

      {/* Product Info */}
      <div className={`${addToCart ? '' : 'gap-y-5'} w-full flex flex-col justify-center`}>
        {/* Title and Price */}
        <div className="flex justify-between items-center mt-2">
          <h1
            className={`${addToCart ? 'text-[14px] font-semibold' : 'text-[16px] font-medium'
              } text-[#1E1E1E] truncate max-w-[70%]`}
            title={productData?.productTitle}
          >
            {addToCart ? productData?.productTitle?.slice(0, 30) : productData?.productTitle}
          </h1>
          <span
            className={`${addToCart ? 'text-[16px] font-semibold' : 'text-[18px] font-bold'
              } text-[#E5A000] whitespace-nowrap`}
          >
            Rs {productData?.price}
          </span>
        </div>

        {/* Sizes */}
        <div className={`${addToCart ? 'gap-y-3' : 'gap-y-5'} flex flex-col`}>
          <div className="flex flex-col items-start gap-1">
            <span className="text-[14px] text-[#1E1E1E] font-medium">Sizes</span>
            <div className="flex items-center flex-wrap gap-2">
              {productData?.sizes?.map((item, index) => (
                <Sizes sizes={item} key={index} productId={productData?.id} />
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="flex items-center gap-3 flex-wrap">
            {productData?.colors?.map((item, index) => (
              <Colors
                colors={item}
                key={index}
                width={addToCart ? 'w-[15px]' : 'w-[20px]'}
                height={addToCart ? 'h-[15px]' : 'h-[20px]'}
                productId={productData?.id}
              />
            ))}
          </div>

          {/* Counter (only in cart) */}
          {addToCart && <CounterBtn counter={counter} setCounter={setCounter} />}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
