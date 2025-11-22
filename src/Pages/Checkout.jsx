import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Checkout() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state || !state.book) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center">
        <p className="text-xl">No book selected.</p>
      </div>
    );
  }

  const book = state.book;

  // Generate a random order ID
  const orderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="min-h-screen px-6 py-20 flex flex-col items-center bg-white dark:bg-black text-gray-900 dark:text-gray-100">

      <h1 className="text-4xl font-bold mb-8">Checkout 🛒</h1>

      {/* Summary Card */}
      <div className="w-full max-w-lg bg-white dark:bg-gray-900 shadow-xl rounded-2xl p-6 space-y-6">

        {/* Book Info */}
        <div className="flex gap-6 items-center">
          <img
            src={book.cover}
            alt={book.title}
            className="w-28 h-36 rounded-xl object-cover"
          />

          <div>
            <h2 className="text-xl font-bold">{book.title}</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              {book.tagline}
            </p>

            <div className="flex items-center gap-2 mt-3">
              <span className="text-2xl font-bold">${book.priceUSD}</span>

              {book.oldPrice && (
                <span className="line-through text-gray-400 text-sm">
                  ${book.oldPrice}
                </span>
              )}
            </div>
          </div>
        </div>

        <hr className="border-gray-300 dark:border-gray-700" />

        {/* Order ID */}
        <div className="text-gray-600 dark:text-gray-400">
          <span className="font-semibold">Order ID:</span> {orderId}
        </div>

        {/* Total */}
        <div className="flex justify-between text-lg">
          <span>Total:</span>
          <span className="font-bold">${book.priceUSD}</span>
        </div>

        {/* Confirm Button */}
        <button
          onClick={() => navigate("/success", { state: { book, orderId } })}
          className="w-full py-3 bg-black text-white dark:bg-white dark:text-black rounded-full text-lg shadow hover:opacity-90"
        >
          Confirm Payment
        </button>
      </div>
    </div>
  );
}
