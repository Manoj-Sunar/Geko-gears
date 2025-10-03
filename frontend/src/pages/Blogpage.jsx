import React from 'react';
import { useLocation } from "react-router";
import BlogHero from '../Components/BlogPageComponent/BlogHero'
import BlogShelter from '../Components/BlogPageComponent/BlogShelter'
import LandingPage from '../Components/BlogPageComponent/LandingPage';
import SubFooter from '../Components/commonComponent/SubFooter';



const Blogpage = () => {
  const location = useLocation();
  const path = location.pathname;
  const pathSegments = path.split('/');
  const mainPath = pathSegments[1];


  return (
    <div className='md:mt-28 mt-36.5   flex flex-col  '>
      <div className='md:px-25 mb-15 flex flex-col gap-y-10'>
        <BlogHero />
        <BlogShelter />
      </div >
      <LandingPage/>
      <SubFooter path={mainPath} />
    </div>
  )
}

export default Blogpage