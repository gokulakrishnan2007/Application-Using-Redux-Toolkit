import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setShowCart, selectTotalQuantity } from "./redux/cartSlice";

const Banner = () => {
  return (
    <div className="banner">
   <img
  src="https://template.canva.com/EAHXZ1kBgvM/1/0/1600w-A4G5IJp-WMc.jpg"
  alt="Shopping Banner"
/>
    </div>
  )
}

export default Banner