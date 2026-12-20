import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setShowCart, selectTotalQuantity } from "./redux/CartSlice";

const Header = () => {
  const dispatch = useDispatch();
  const totalQuantity = useSelector(selectTotalQuantity);

  return (
    <div className="header">
      <h2>ShopZone</h2>
      <div className="header-buttons">
        <button onClick={() => dispatch(setShowCart(false))}>Home</button>
        <button onClick={() => dispatch(setShowCart(true))}>
          Cart ({totalQuantity})
        </button>
      </div>
    </div>
  );
};

export default Header;