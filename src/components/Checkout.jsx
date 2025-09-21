import { Link } from "react-router-dom";
import ItemContent from "./ItemContent"; 
import { clearCart, removeFromCart, updateQuantity } from "../store/cartSlice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Modal from "./Modal";
import toast, { Toaster } from 'react-hot-toast';

const Checkout = () => {
  const [price, setPrice] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);

  const openModal = () => setIsOpen(true);
  const closeWithoutPay = () => setIsOpen(false);

  // Calculate total price whenever cart changes
  useEffect(() => {
    const totalPrice = cart.reduce((sum, item) => {
      const priceNum = parseInt(item.price.replace(/\D/g, "")) || 0;
      return sum + priceNum * item.quantity;
    }, 0);
    setPrice(totalPrice);
  }, [cart]);

  const totalItems = () => cart.reduce((sum, item) => sum + item.quantity, 0);

  const onClose = () => {
    setIsOpen(false);
    dispatch(clearCart());
    toast.success('Order placed successfully', { duration: 2000 });
  };

  return (
    <>
      <Toaster />
      <div className="grid grid-cols-12 min-h-screen w-full">
        <div className="col-span-9">
          <div className="w-[95%] mx-auto my-10 p-6 rounded-lg shadow-md">
            <div className="border-b border-gray-200 pb-2 mb-4">
              <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
            </div>

            <div className="flex flex-col gap-4">
              {cart.length === 0 ? (
                <p className="text-gray-700">Your cart is empty.</p>
              ) : (
                cart.map((c, index) => (
                  <ItemContent
                    key={index}
                    title={c.title}
                    price={c.price}
                    quantity={c.quantity}
                    onIncrease={() =>
                      dispatch(updateQuantity({ index, quantity: c.quantity + 1 }))
                    }
                    onDecrease={() => {
                      if (c.quantity > 1)
                        dispatch(updateQuantity({ index, quantity: c.quantity - 1 }));
                    }}
                    onDelete={() => dispatch(removeFromCart(index))}
                  />
                ))
              )}
            </div>
          </div>
        </div>

        <div className="bg-white col-span-3 p-6 shadow-lg mt-15">
          <div className="border-b border-gray-300 flex flex-col gap-4">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            <p>Total items: {totalItems()}</p>
            <p className="font-bold">Total price: ₹{price}</p>
          </div>

          {isOpen && (
            <Modal
              isOpen={isOpen}
              onClose={onClose}
              title="Checkout Summary"
              closeWithoutPay={closeWithoutPay}
            >
              <p className="text-gray-700">You are about to pay ₹{price}</p>
            </Modal>
          )}

          <div className="mt-4">
            <button
              className="w-full p-3 bg-yellow-400 font-bold text-gray-900 rounded-3xl hover:bg-yellow-500 transition-colors text-center cursor-pointer"
              disabled={cart.length === 0}
              onClick={openModal}
            >
              Checkout
            </button>
          </div>
        </div>

        <div className="col-span-10 flex justify-center mt-4">
          <Link to="/" className="text-blue-600 hover:underline font-semibold text-sm">
            ← Go Back
          </Link>
        </div>
      </div>
    </>
  );
};

export default Checkout;
