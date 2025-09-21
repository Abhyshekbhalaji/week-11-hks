import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToTheCart } from "../store/cartSlice";
import { toggleItem } from "../store/listSlice";
import { useNavigate } from "react-router-dom";
import HeartIcon from "./HeartIcon";

const Card = ({ title, price, quantity }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cart = useSelector((state) => state.cart.items);
  const list = useSelector((state) => state.list.items);

  const inCart = cart.some((c) => c.title === title);
  const liked = list.some((l) => l.title === title);

  const handleClick = () => {
    if (!inCart) {
      dispatch(addToTheCart({ title, price, quantity: quantity || 1  }));
    } else {
      navigate("/checkout");
    }
  };

  const handleClicked = () => {
    dispatch(toggleItem({ title, price, quantity }));
  };

  return (
    <div className="border-2 border-[#d3d1d1] rounded-2xl shadow-md max-w-sm flex flex-col p-4 gap-4">
      <img
        src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Mobile"
        className="w-full h-48 object-cover rounded-lg"
      />
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-1">
          <h1 className="text-lg font-semibold break-words">{title}</h1>
          <p className="text-gray-600 font-medium">${price}</p>
        </div>

        <HeartIcon liked={liked} onClick={handleClicked} />
      </div>

      <button
        onClick={handleClick}
        className="bg-yellow-300 w-full rounded-xl p-2 font-bold hover:bg-yellow-400 transition"
      >
        {inCart ? "Proceed to Checkout" : "Add to cart"}
      </button>
    </div>
  );
};

export default Card;
