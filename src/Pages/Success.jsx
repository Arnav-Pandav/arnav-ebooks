import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Success() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state || !state.book) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center">
        <p className="text-xl">No order found.</p>
      </div>
    );
  }

  const { book, orderId } = state;

  // Confetti animation
  useEffect(() => {
    const duration = 1500;
    const animationEnd = Date.now() + duration;
    
    (function frame() {
      const timeLeft = animationEnd - Date.now();

      // Random confetti pieces
      const particle = document.createElement("div");
      particle.className = "confetti";
      particle.style.left = Math.random() * 100 + "%";
      particle.style.top = "-10px";
      document.body.appendChild(particle);

      setTimeout(() => particle.remove(), 1500);

      if (timeLeft > 0) requestAnimationFrame(frame);
    })();
  }, []);

  return (
    <div className="min-h-screen px-6 py-20 text-center bg-white dark:bg-black">

      <h1 className="text-4xl font-bold mb-4 text-green-600">Payment Successful 🎉</h1>
      
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        Thank you for your purchase!
      </p>

      <div className="bg-white dark:bg-gray-900 shadow-xl rounded-2xl p-6 max-w-lg mx-auto">
        <h2 className="text-xl font-bold mb-2">{book.title}</h2>

        <img
          src={book.cover}
          alt={book.title}
          className="w-40 mx-auto rounded-xl mb-4"
        />

        <p className="text-gray-500 dark:text-gray-400">
          <strong>Order ID:</strong> {orderId}
        </p>

        {/* Download PDF placeholder */}
        <button
          className="mt-6 px-6 py-3 bg-black text-white dark:bg-white dark:text-black rounded-full shadow"
          onClick={() => alert("Download available soon!")}
        >
          📄 Download PDF (Coming Soon)
        </button>

        <br />

        <button
          className="mt-4 px-6 py-3 border rounded-full"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
