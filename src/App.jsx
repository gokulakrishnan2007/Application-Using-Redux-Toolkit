import React from "react";
import { useSelector } from "react-redux";
import Header from "./assets/component/Header";
import Banner from "./assets/component/Banner";
import ProductList from "./assets/component/ProductList";
import Cart from "./assets/component/Card";
import "./App.css";

const App = () => {
  const showCart = useSelector((state) => state.cart.showCart);

  return (
    <div>
      <Header />
      {showCart ? (
        <Cart />
      ) : (
        <>
          <Banner />
          <ProductList />
        </>
      )}
    </div>
  );
};

export default App;