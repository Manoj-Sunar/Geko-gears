import React, { useEffect, useRef, useState } from 'react'

const ImageGrid = ({ data, setState, imgChange }) => {

    const containerRef = useRef(null);
    const imageRef = useRef(null);
    const [zoomStyle, setZoomStyle] = useState({});

    useEffect(() => {
        setState(data?.productImage?.[0]);
    }, []);

    const handleMouseMove = (e) => {
        const container = containerRef.current;
        const image = imageRef.current;
        const rect = container.getBoundingClientRect();

        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        setZoomStyle({
            transformOrigin: `${x}% ${y}%`,
            transform: 'scale(2)',
        });
    };

    const handleMouseLeave = () => {
        setZoomStyle({
            transform: 'scale(1)',
            transformOrigin: 'center',
        });
    };


    useEffect(() => {
        setState(data?.productImage?.[0]);
    }, []);


    return (

        <div className='flex flex-col gap-y-2'>
            {/* Zoomable Image */}
            <div
                ref={containerRef}
                className='md:w-[450px] md:h-[480px] overflow-hidden relative border border-gray-200 rounded-xs shadow-xs p-3'
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                <img
                    ref={imageRef}
                    src={imgChange}
                    alt=""
                    className='w-full h-full object-contain transition-all duration-5'
                    style={zoomStyle}
                />
            </div>

            {/* Thumbnail Images */}
            <div className='md:w-[450px] flex gap-x-1 items-center h-[100px] object-cover'>
                {
                    data?.map((item, index) => (
                        <img
                            key={index}
                            src={item}
                            alt=""
                            className='w-[24.3%] h-full object-contain p-2 shadow-xs rounded-xs border border-gray-200 cursor-pointer'
                            onClick={() => setState(item)}
                        />
                    ))
                }
            </div>
        </div>

    )
}

export default ImageGrid