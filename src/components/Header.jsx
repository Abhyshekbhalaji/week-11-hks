import React from "react";
import { CartIcon } from "./CartIcon";

export const Header = ({ cart }) => {
  return (
    <div className="bg-[#131921] p-4 text-white flex justify-between items-center">
   
      <h1 className="text-3xl font-bold text-amber-50 ml-[30px]">
        amazon.in
      </h1>


      <div className="flex gap-4 mr-[30px] items-center">
        <p>Hello, User</p>

        <div className="relative cursor-pointer">
          <CartIcon />
        
          <div className="w-5 h-5 bg-orange-400 rounded-full flex items-center justify-center absolute -top-2 -right-2">
            <p className="text-[12px] text-black font-bold">{cart.length}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
