import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const  Card = ({cart,setCart,title,price,quantity}) => {

        const navigate= useNavigate();
    const [click,setClick]=useState(false);
    useEffect(() => {
    const exists = cart.some((c) => c.title === title);
    if (exists) {
      setClick(true);
    }
  }, [cart, title]);
    function handleClick(){
        if(click){
     
            navigate('/checkout')
            return;
        }

        setCart((prev)=>{
            return [...prev , {title,price,quantity}]
        })
        setClick(true)
    }
  return (
    <div className="border-2 border-[#d3d1d1] rounded-2xl shadow-md max-w-sm flex flex-col p-4 gap-4">
      <img
        src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Mobile"
        className="w-full h-48 object-cover rounded-lg"
      />

      <div className="flex flex-col gap-1">
        <h1 className="text-lg font-semibold break-words">
        {title?title:'Title'}
        </h1>
        <p className="text-gray-600 font-medium">${price?price:'price'}</p>
      </div>

      <button onClick={handleClick}className="bg-yellow-300 w-full rounded-xl p-2 font-bold hover:bg-yellow-400 transition" >
        {click?'Proceed to Checkout ' :'Add to cart' }
      </button>
    </div>
  );
};

export default Card;
