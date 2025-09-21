// Modal.jsx
export default function Modal({ isOpen, onClose,children,closeWithoutPay }) {
    if(!isOpen) return null
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-80">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Summary</h2>
          <button  onClick={closeWithoutPay} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>
        <div>{children}</div>
        <button className="bg-amber-300 font-bold p-2 w-full mt-2" onClick={onClose}>Pay</button>
      </div>
    </div>
  );
}
