
// import React, { useState } from "react";
// import { motion } from "framer-motion";

// export default function BookCard({ book }) {
//   const [wishlist, setWishlist] = useState(false);
//   const [previewOpen, setPreviewOpen] = useState(false);

//   return (
//     <>
//       {/* FLIP WRAPPER */}
//       <div className="flip-wrapper w-full max-w-[350px] min-h-[430px] perspective group cursor-pointer">

//         {/* INNER that flips */}
//         <div className="flip-inner relative w-full h-full duration-700 [transform-style:preserve-3d] group-hover:rotate-y-180">

//           {/* ---------------- FRONT SIDE ---------------- */}
//           <div className="absolute inset-0 backface-hidden">
//             <motion.div
//               className="
//                 relative w-full h-full
//                 bg-white/70 dark:bg-gray-800/80 backdrop-blur-md
//                 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.10)]
//                 transition duration-500
//               "
//               whileHover={{ scale: 1.03 }}
//             >
//               {/* Bestseller Ribbon */}
//               {book.bestseller && (
//                 <div className="absolute top-3 left-3 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow">
//                   ⭐ Bestseller
//                 </div>
//               )}

//               {/* Wishlist */}
//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setWishlist(!wishlist);
//                 }}
//                 className="absolute top-3 right-3 text-xl z-20"
//               >
//                 {wishlist ? "❤️" : "🤍"}
//               </button>

//               {/* Cover */}
//               <div className="overflow-hidden">
//                 <img
//                   src={book.cover}
//                   alt={book.title}
//                   className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-110"
//                 />
//               </div>

//               {/* Info */}
//               <div className="p-4 text-center space-y-2">
//                 <h2 className="text-lg font-semibold">{book.title}</h2>

//                 {/* Rating */}
//                 <div className="text-yellow-400 text-sm">
//                   {"⭐".repeat(book.rating)}
//                 </div>

//                 <p className="text-gray-600 text-sm dark:text-gray-400">
//                   {book.tagline}
//                 </p>

//                 {/* Price */}
//                 <div className="flex justify-center items-center gap-2">
//                   <span className="text-black font-bold dark:text-white">
//                     ${book.priceUSD.toFixed(2)}
//                   </span>

//                   {book.oldPrice && (
//                     <span className="line-through text-gray-400 text-sm">
//                       ${book.oldPrice.toFixed(2)}
//                     </span>
//                   )}
//                 </div>

//                 {/* Buttons */}
//                 <div className="flex justify-center gap-3 mt-2">
//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       alert("Redirecting to checkout…");
//                     }}
//                     className="
//                       px-4 py-2 rounded-full bg-black text-white 
//                       dark:bg-white dark:text-black
//                       text-sm shadow hover:opacity-80
//                     "
//                   >
//                     Buy Now
//                   </button>

//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       setPreviewOpen(true);
//                     }}
//                     className="
//                       px-4 py-2 rounded-full bg-gray-200 
//                       dark:bg-gray-700 text-sm
//                     "
//                   >
//                     Preview
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           </div>

//           {/* ---------------- BACK SIDE ---------------- */}
//           <div className="
//             absolute inset-0 rotate-y-180 backface-hidden 
//             bg-white dark:bg-gray-800 rounded-2xl shadow-xl 
//             p-6 flex flex-col justify-center items-center text-center
//           ">
//             <h2 className="text-xl font-bold mb-4">{book.title}</h2>

//             <img
//               src={book.cover}
//               alt={book.title}
//               className="w-40 rounded-xl shadow mb-4"
//             />

//             <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
//               {book.tagline}
//             </p>

//             <button
//               onClick={() => alert("Redirecting to checkout…")}
//               className="px-6 py-2 bg-black text-white dark:bg-white dark:text-black rounded-full"
//             >
//               Buy Now
//             </button>
//           </div>

//         </div>
//       </div>

//       {/* ---------------- POPUP PREVIEW ---------------- */}
//       {previewOpen && (
//         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[999]">
//           <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 max-w-md w-[90%] text-center shadow-xl">
//             <h2 className="text-xl font-bold mb-4">{book.title}</h2>
//             <img
//               src={book.cover}
//               alt={book.title}
//               className="w-full rounded-xl mb-4"
//             />
//             <p className="text-gray-600 dark:text-gray-300">{book.tagline}</p>

//             <button
//               onClick={() => setPreviewOpen(false)}
//               className="mt-6 px-6 py-2 bg-black text-white dark:bg-white dark:text-black rounded-full"
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }



import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";


export default function BookCard({ book }) {
    const [wishlist, setWishlist] = useState(false);
    const [previewOpen, setPreviewOpen] = useState(false);
    const navigate = useNavigate();  

    return (
        <>
            {/* WRAPPER WITH SOFT GLOW + DEPTH SHADOW */}
            <div className="relative">
                {/* Soft Glow Behind Card */}
                <div className="
          absolute -inset-3 
          blur-xl rounded-3xl opacity-70
        "></div>

                {/* APPLE-LIKE DEPTH SHADOW UNDER CARD */}
                <div className="
          absolute left-1/2 bottom-0 -translate-x-1/2
          w-40 h-6 bg-black/20 blur-xl rounded-full opacity-40
        "></div>

                {/* CARD */}
                <motion.div
                    className="
            group relative w-full max-w-[350px] min-h-[430px]
            bg-white/80 dark:bg-gray-800/80 backdrop-blur-md
            rounded-2xl overflow-hidden
            shadow-[0_12px_40px_rgba(0,0,0,0.15)]
            transition-all duration-500 
            cursor-pointer
          "

                    /* ✔ Mouse Tilt Effect */
                    whileHover={{ rotateX: 5, rotateY: -5, scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 180, damping: 15 }}
                >
                    {/* Bestseller Badge */}
                    {book.bestseller && (
                        <div className="absolute top-3 left-3 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow">
                            ⭐ Bestseller
                        </div>
                    )}

                    {/* Wishlist Button */}
                    <button
                        onClick={(e) => { e.stopPropagation(); setWishlist(!wishlist); }}
                        className="absolute top-3 right-3 text-xl z-20"
                    >
                        {wishlist ? "❤️" : "🤍"}
                    </button>

                    {/* ------- PAGE-TURN ANIMATION ON HOVER ------- */}
                    <div className="relative overflow-hidden">
                        <img
                            src={book.cover}
                            alt={book.title}
                            className="w-full aspect-[4/5] object-cover"
                        />

                        {/* Page Turn Layer */}
                        <div className="
              absolute inset-0 bg-white/40 origin-left
              transform transition-transform duration-700
              group-hover:rotate-y-[-40deg] group-hover:shadow-xl
              rounded-l-xl
            "></div>
                    </div>

                    {/* Card Info */}
                    <div className="p-4 text-center space-y-2">
                        <h2 className="text-lg font-semibold">{book.title}</h2>

                        <div className="text-yellow-400 text-sm">
                            {"⭐".repeat(book.rating)}
                        </div>

                        <p className="text-gray-600 text-sm dark:text-gray-400">
                            {book.tagline}
                        </p>

                        {/* Price */}
                        <div className="flex justify-center items-center gap-2">
                            <span className="text-black font-bold dark:text-white">
                                ${book.priceUSD.toFixed(2)}
                            </span>

                            {book.oldPrice && (
                                <span className="line-through text-gray-400 text-sm">
                                    ${book.oldPrice.toFixed(2)}
                                </span>
                            )}
                        </div>

                        {/* Buttons */}
                        <div className="flex justify-center gap-3 mt-2">
                            <button
                                onClick={() => navigate("/checkout", { state: { book } })}
                                className="
                  px-4 py-2 rounded-full bg-black text-white 
                  dark:bg-white dark:text-black
                  text-sm shadow hover:opacity-80
                "
                            >
                                Buy Now
                            </button>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setPreviewOpen(true);
                                }}
                                className="
                  px-4 py-2 rounded-full bg-gray-200 
                  dark:bg-gray-700 text-sm
                "
                            >
                                Preview
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* ---------------- POPUP PREVIEW ---------------- */}
            {previewOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[999]">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 max-w-md w-[90%] text-center shadow-xl">
                        <h2 className="text-xl font-bold mb-4">{book.title}</h2>
                        <img
                            src={book.cover}
                            alt={book.title}
                            className="w-full rounded-xl mb-4"
                        />
                        <p className="text-gray-600 dark:text-gray-300">{book.tagline}</p>

                        <button
                            onClick={() => setPreviewOpen(false)}
                            className="mt-6 px-6 py-2 bg-black text-white dark:bg-white dark:text-black rounded-full"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}



