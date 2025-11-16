import React from 'react'
import { Link } from "react-router-dom";


const listLink = ({to, className, list}) => {
  return (
    <Link to={to} className={`font-Anek font-semibold text-[24px] text-white px-2 hover:rounded-xl sm:hover:rounded-none sm:p-0 hover:bg-[#778DA9] sm:hover:bg-transparent sm:hover:text-[#778DA9] transition-all duration-300 cursor-pointer ${className}`}>{list}</Link>
  )
}

export default listLink
