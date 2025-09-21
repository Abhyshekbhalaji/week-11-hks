import React from "react";
import { ShareIcon } from "./ShareIcon";
import { Ellipsis } from "./Ellipsis";
import GridIcon from "./GridIcon";
import MenuIcon from "./MenuIcon";
import Card from "./Card";
import { items } from "../Items";
import ListContent from "./ListContent";
import { useSelector, useDispatch } from "react-redux";
import { removeFromList, addToList,replaceList } from "../store/listSlice";

export const Hero = () => {
  const dispatch = useDispatch();
  const list = useSelector((state) => state.list.items);
  const cart = useSelector((state) => state.cart.items);

  // Remove item from wishlist
  const handleDelete = (index) => {
    const newList = list.filter((_, i) => i !== index);
    dispatch(replaceList(newList)); // Replace list with updated array
  };

  return (
    <div className="grid grid-cols-12 grid-rows-10 h-screen">
      {/* Sidebar */}
      <div className="col-span-3 row-start-1 row-end-12 border-r border-[#b7b7b7]">
        <div className="p-4">
          <h1 className="font-bold text-2xl">Your Wish List</h1>
          <p className="text-gray-500 text-[12px]">Default List</p>
        </div>
        {list.map((l, i) => (
          <ListContent content={l} key={i} onClick={() => handleDelete(i)} />
        ))}
      </div>

      {/* Top Bar */}
      <div className="col-span-9">
        <div className="flex justify-between items-center border-b border-[#b7b7b7] pt-4">
          <div className="ml-4">
            <h1 className="font-bold text-2xl">Your Wish List</h1>
            <p className="text-gray-500 text-[12px] mb-2">Public</p>
          </div>
          <div className="flex items-center gap-2 mr-4">
            <ShareIcon />
            <p className="text-blue-700 text-[14px] font-semibold">
              Send list to others
            </p>
            <Ellipsis className="w-6 h-6 cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="col-span-9 row-start-2 row-end-12 grid grid-rows-12 p-4">
        <div className="col-span-12 flex justify-between items-center mb-4">
          <div className="flex items-center gap-4">
            <GridIcon />
            <MenuIcon />
          </div>
          <div className="flex gap-2 p-4">
            <input
              type="text"
              placeholder="Search here"
              className="w-40 h-8 text-[12px] outline-0 border border-[#b7b7b7] rounded"
            />
            <button className="cursor-pointer text-[12px] px-2 border border-[#b7b7b7] rounded">
              Filter & Sort
            </button>
          </div>
        </div>

        <div className="col-span-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
         {items.map((content, index) => (
    <Card
      key={index}
      title={content.title}
      price={content.price}
      quantity={content.quantity || 1} // default 1
    />
  ))}
        </div>
      </div>
    </div>
  );
};
