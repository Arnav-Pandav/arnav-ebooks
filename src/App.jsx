import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Home from "./Pages/Home.jsx";
import Checkout from "./Pages/Checkout.jsx";  // ✅ ADD THIS
import Success from "./Pages/Success.jsx";    // ✅ ADD THIS

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Checkout Page */}
        <Route path="/checkout" element={<Checkout />} />   {/* ✅ NEW */}

        {/* Success Page */}
        <Route path="/success" element={<Success />} />     {/* ✅ NEW */}

        {/* Fallback */}
        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center text-3xl">
              404 - Page Not Found
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
