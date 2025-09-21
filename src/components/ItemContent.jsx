import React from "react";

const ItemContent = ({ title, price, image, quantity = 1, onIncrease, onDecrease, onDelete }) => {
  return (
    <div className="flex justify-between items-center border-b border-gray-200 py-4">
    
      <div className="flex items-center gap-4">
        <img
          src={image || "https://cdn.vectorstock.com/i/1000v/03/22/blank-image-placeholder-icon-in-black-vector-43160322.avif"}
          alt={title}
          className="w-20 h-20 object-cover rounded"
        />

        <div className="flex flex-col">
          <h1 className="font-semibold">{title || "Title"}</h1>
          <p className="text-sm text-green-500">In stock</p>

          
          <div className="flex items-center gap-2 mt-2">
            <button
              onClick={onDecrease}
              className="px-2 py-1 border rounded hover:bg-gray-100 cursor-pointer"
            >
              -
            </button>
            <input
              type="text"
             readOnly
              value={quantity}
              className="w-10 text-center border rounded"
            />
            <button
              onClick={onIncrease}
              className="px-2 py-1 border rounded hover:bg-gray-100 cursor-pointer"
            >
              +
            </button>
            <button
              onClick={onDelete}
              className="ml-4 text-red-500 hover:underline"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      <div className="font-bold">₹{price || "0"}</div>
    </div>
  );
};

export default ItemContent;
