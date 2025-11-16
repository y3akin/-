import React, { useState } from "react";
import Container from "./Layouts/Container";
import Flex from "./Layouts/Flex";
import Image from "./Layouts/Image";
import Logo from "../assets/Image/logo.png";
import Listitems from "./Layouts/Listitems";
import Button from "./Layouts/Button";
import { TiThMenuOutline } from "react-icons/ti";
import { Link } from "react-router-dom";

const Header = () => {
   let [menuShow, setMenuShow] = useState(false);
   let handleToggleMenu = () => {
      setMenuShow(!menuShow);
   };

   let handleScrollToCourse = () => {
      let courseSection = document.getElementById("course");
      if (courseSection) {
         courseSection.scrollIntoView({ behavior: "smooth" });
      }
   };

   return (
      <header className="bg-primary py-[15px]">
         <nav>
            <Container>
               <Flex className={"items-center justify-between"}>
                  <Image
                     src={Logo}
                     alt={"Logo_image"}
                     className="w-[120px] sm:w-auto"
                  />
                  <ul
                     className={`${
                        menuShow
                           ? "w-full h-[200px] flex flex-col gap-3 px-3 absolute bg-[#0d1b2af8] top-[68px] left-0 rounded-b-2xl"
                           : "hidden"
                     } sm:flex sm:gap-[25px]`}>
                     <li><Link to="/" className={`font-Anek font-semibold text-[24px] text-white px-2 hover:rounded-xl sm:hover:rounded-none sm:p-0 hover:bg-[#778DA9] sm:hover:bg-transparent sm:hover:text-[#778DA9] transition-all duration-300 cursor-pointer`}>হোম</Link></li>
                     <Listitems
                        onClick={handleScrollToCourse}
                        list={"আমাদের কোর্সসমহ"}
                        className=" border-b sm:border-0"
                     />
                     <li>
                        <Link
                           to="/contact"
                           className={`font-Anek font-semibold text-[24px] text-white px-2 hover:rounded-xl sm:hover:rounded-none sm:p-0 hover:bg-[#778DA9] sm:hover:bg-transparent sm:hover:text-[#778DA9] transition-all duration-300 cursor-pointer`}>
                           যোগাযোগ
                        </Link>
                     </li>
                     <Listitems
                        list={"ক্যারিয়ার গাইডলাইন"}
                        className=" border-b sm:border-0"
                     />
                  </ul>
                  <div className="flex items-center gap-3.5">
                     <Button
                        onClick={handleScrollToCourse}
                        btn={"কোর্স দেখুন"}
                        className={"bg-[#415A77]"}
                     />
                     <TiThMenuOutline
                        onClick={handleToggleMenu}
                        className="md:hidden text-3xl text-white"
                     />
                  </div>
               </Flex>
            </Container>
         </nav>
      </header>
   );
};

export default Header;
