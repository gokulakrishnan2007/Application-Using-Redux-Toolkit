import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeProduct,
  selectTotalPrice,
} from "./redux/CartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);
  const totalPrice = useSelector(selectTotalPrice);

  return (
    <div className="cart-section">
      <h2>My Cart</h2>

      {cart.length === 0 ? (
        <h3>Your Cart is Empty</h3>
      ) : (
        cart.map((item) => (
          <div className="cart-card" key={item.id}>
            <img src={item.image} alt={item.title} />
            <div>
              <h3>{item.title}</h3>
              <p>Price: ₹{item.price}</p>

              <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                -
              </button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(increaseQuantity(item.id))}>
                +
              </button>
              <button onClick={() => dispatch(removeProduct(item.id))}>
                Remove
              </button>
            </div>
          </div>
        ))
      )}

      <h2>Total Price: ₹{totalPrice}</h2>
    </div>
  );
};

export default Cart;