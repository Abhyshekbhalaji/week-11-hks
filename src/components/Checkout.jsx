import { Link } from "react-router-dom";
import ItemContent from "./ItemContent"; // make sure you import this
import { useEffect, useState } from "react";
const Checkout = ({ cart, setCart }) => {
const [price,setPrice]=useState(0);
    function init(updated){
        setCart(updated);
        updatePrice(updated);

    }


    function updatePrice(update){
    let s=  update.reduce(
              (sum, item) => sum + (parseInt(item.price.replace(/\D/g, "")*item.quantity) || 0),
              0
            )
            setPrice(s);
    }

    function updateSum(cart){
        let s=0;

        for(let c of cart){
                s+=c.quantity;
        }
        return s;
    }

useEffect(()=>{
    updatePrice(cart)
    updateSum(cart);
},[cart])


  return (
    <>
      <div className="grid grid-cols-12 min-h-screen w-full">

        <div className="col-span-9">
          <div className=" w-[95%] mx-auto my-10 p-6 rounded-lg shadow-md">
            {/* Header */}
            <div className="border-b border-gray-200 pb-2 mb-4">
              <h1 className="text-2xl font-bold text-gray-900">
                Shopping Cart
              </h1>
            </div>

            {/* Cart Items */}
            <div className="flex flex-col gap-4">
              {cart.length === 0 ? (
                <p className="text-gray-700">Your cart is empty.</p>
              ) : (
                cart.map((c,index) => (
                  <ItemContent
                    title={c.title}
                    price={c.price}
                    key={index}
                    quantity={c.quantity}
                    onIncrease={() => {

                        
      const updated = [...cart];
    
      updated[index] = {
                        ...updated[index],
                        quantity: updated[index].quantity+1,
                      };
          init(updated);

    }}
    onDecrease={() => {
        const updated = [...cart];
                      if (updated[index].quantity > 1) {
                        updated[index] = {
                          ...updated[index],
                          quantity: updated[index].quantity - 1,
                        };
                        init(updated)
                      }
    }}
    onDelete={() => {
      const updated = cart.filter((_, i) => i !== index);
      init(updated)
    }}
                  />
                ))
              )}
            </div>
          </div>
        </div>

        {/* Summary Section */}
        <div className="bg-white col-span-3 p-6 shadow-lg mt-15">
          <div className="border-b border-gray-300 flex flex-col gap-4 ">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <p>Total items: {updateSum(cart)}</p>
          {/* Example: you can compute total price here */}
          <p>
            Total price:{" "}
            ₹
            {price}
          </p>
          </div>
        <div className="mt-4">
  <button className='w-full p-3 bg-yellow-400 font-bold text-gray-900 rounded-3xl hover:bg-yellow-500 transition-colors text-center cursor-pointer' disabled={cart.length===0}>
    Checkout
  </button>
</div>

          
        </div>
      </div>

      {/* Back button */}
      <div className="p-4">
        <Link
          to="/"
          className="text-blue-600 hover:underline font-semibold text-sm"
        >
          ← Go Back
        </Link>
      </div>
    </>
  );
};

export default Checkout;
