import React from 'react'

import { useLocation } from 'react-router'
import HeroComponent from "../../Components/commonComponent/HeroComponent";
import ShopByCategory from './HomePageComponent/ShopByCategory';
import NewArrivals from './HomePageComponent/NewArrivals';
import PopularGear from './HomePageComponent/PopularGear';
import AuthorizedDealers from './HomePageComponent/AuthorizedDealers';
import AdvantureStory from './HomePageComponent/AdvantureStory';
import FollowOutAdventure from './HomePageComponent/FollowOutAdventure';
import SubFooter from '../../Components/commonComponent/SubFooter';






const Home = () => {
  const location = useLocation();
  const path = location.pathname;
  const pathSegments = path.split('/');
  const mainPath = pathSegments[0];

  return (
    <div className='md:mt-28 flex flex-col gap-y-5 mt-30'>
      <HeroComponent heroImg={"https://s3-alpha-sig.figma.com/img/a522/a5f9/448e2ff458d3cb64d0cb674bebde20db?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=FB7Si7z3z9p3qYDJm8ukKJr8-kJT5nudxBVqlpUBuhKvigLL0cLPooKIUfAJfqaO05dVPEKW6TSwoB5H0LdyTuOwfidy40MpUNyQzx3BXguOBIsa9laDsTMXhXzld8tUO8u9Mufkx81aBu5i7G--otcij~1Xc~do7yuBgcGn3PtLb2yyvs23mLu38RUTqLzJqSvgHkVFFrfm3qbTlA8OfV8PC19iyA-Yf1aR~irD0V9ei1-d~~PQXbkqc0R4G4ANPEzSrCj4wpez406jra16TcnPnayaYKuD9TKD5xTZBle~5XXsVRiq~oUkhjmXhtmeYuIz9DyIsDd2m5FMCByr3g__"} heading={"Welcome To Gecko Gears"} description={"Premium Tactical and outdoor equipment for the most demanding environment"} />
      <ShopByCategory />
      <NewArrivals />
      <PopularGear />
      <AuthorizedDealers />
      <AdvantureStory />
      <FollowOutAdventure />
     <SubFooter path={mainPath} />
 
    </div>
  )
}

export default Home