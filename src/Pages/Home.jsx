import React from "react";
import Banner from "../Components/Banner";
import Category from "../Components/Category";
import Course from "../Components/Course";
import Shera from "../Components/Shera";

const Home = () => {
   return (
      <>
         <Banner />
         <div className="relative">
            <Category />
         </div>
         <Course />
         <Shera />
      </>
   );
};

export default Home;
