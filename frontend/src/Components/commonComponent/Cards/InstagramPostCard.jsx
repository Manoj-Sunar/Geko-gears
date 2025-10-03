import React from 'react';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';
import MoreVertOutlinedIcon from '@mui/icons-material/MoreVertOutlined';

const InstagramPostCard = () => {
  return (
    <div className="flex flex-col gap-y-3 p-2 bg-white w-full">
      {/* Header */}
      <div className="flex md:items-center flex-col md:flex-row gap-2 md:justify-between">
        <div className="flex items-center gap-x-3 p-1">
          <div className="md:w-11 md:h-11 w-8 h-8 md:p-2 p-1 sm:w-12 sm:h-12 rounded-full bg-gray-300 overflow-hidden ">
            <img
              src="/logo/logo.png"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col text-sm truncate max-w-[100px] sm:max-w-[130px]">
            <h1 className="font-semibold text-gray-900">gekogears</h1>
            <span className="text-gray-500 text-xs truncate">
              Yellow_ColdPlay Original Audio...
            </span>
          </div>
        </div>
        <div className="flex items-center gap-x-2 hidden md:block">
          <button className="border border-gray-300 rounded px-2 py-0.5 text-xs text-gray-800 hover:bg-gray-100">
            Follow
          </button>
          <MoreVertOutlinedIcon className="text-gray-600" fontSize="small" />
        </div>
      </div>

      {/* Post Image */}
      <div className="w-full aspect-square bg-gray-100 ">
        <img
          src="/shopByCategory/2.jpeg"
          alt="Post"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Action Buttons and Description */}
      <div className="flex flex-col gap-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-x-3">
            <FavoriteBorderIcon fontSize="medium" className="text-gray-700" />
            <ChatBubbleOutlineOutlinedIcon fontSize="medium" className="text-gray-700" />
            <SendOutlinedIcon fontSize="medium" className="text-gray-700" />
          </div>
          <BookmarkBorderOutlinedIcon fontSize="medium" className="text-gray-700" />
        </div>

        <p className="text-sm text-gray-800 leading-snug">
          <span className="font-semibold text-gray-900">gekogears</span>{' '}
          Discover the must-have equipment for conquering the Himalayan trails comfortably and safely.
        </p>
        <span className="text-xs text-gray-500">4 hours ago</span>
      </div>
    </div>
  );
};

export default InstagramPostCard;
