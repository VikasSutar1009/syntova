// import React, { useState } from 'react';
// import { useModal } from '../context/ModalContext';

// export default function Navbar() {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const { openModal } = useModal();

//   return (
//     <nav className="bg-[#0a1a4e] text-white px-4 sm:px-6 lg:px-12 py-4 flex items-center justify-between">

//       {/* LEFT — LOGO */}
//       <div className="flex flex-col leading-tight">
//         <div className="text-2xl sm:text-5xl font-extrabold tracking-wide">
//           SYNTOVA
//         </div>

//         <div className="text-[10px] items-center sm:text-xs md:text-xl font-copperplate text-slate-300 -mt-1">
//           The Data People
//         </div>
//       </div>

//       {/* RIGHT — MENU + CONTACT BUTTON */}
//       <div className="flex items-center gap-8">
//         {/* Desktop Menu */}
//         <div className="hidden md:flex gap-6 text-sm opacity-95">
//           <a href="#home" className="hover:underline">Home</a>
//           <a href="#about" className="hover:underline">About</a>
//           <a href="#products" className="hover:underline">Products</a>
//           <a href="#services" className="hover:underline">Services</a>
//           <a href="#training" className="hover:underline">Training</a>
//           <a href="#careers" className="hover:underline">Careers</a>
//           <a href="#blog" className="hover:underline">Blog</a>
//           <a href="#casestudies" className="hover:underline">Case Studies</a>
//         </div>

//         {/* Mobile Menu Toggle */}
//         <button
//           onClick={() => setMobileOpen((s) => !s)}
//           className="md:hidden p-2 rounded bg-white/10"
//         >
//           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
//             fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round"
//               strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//           </svg>
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {mobileOpen && (
//         <div className="md:hidden bg-[#0a1a4e] text-white px-6 py-4 space-y-3 absolute left-0 right-0 top-20 shadow-xl">
//           <a href="#home" onClick={() => setMobileOpen(false)}>Home</a>
//           <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
//           <a href="#products" onClick={() => setMobileOpen(false)}>Products</a>
//           <a href="#training" onClick={() => setMobileOpen(false)}>Training</a>
//           <a href="#casestudies" onClick={() => setMobileOpen(false)}>Case Studies</a>
//           <a href="#blog" onClick={() => setMobileOpen(false)}>Blog</a>
//           <a href="#careers" onClick={() => setMobileOpen(false)}>Careers</a>

//         </div>
//       )}
//     </nav>
//   );
// }


import React, { useState } from "react";
import { useModal } from "../context/ModalContext";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openModal } = useModal();

  return (
    <nav className="bg-[#0a1a4e] text-white px-4 sm:px-6 lg:px-12 py-4 flex items-center justify-between relative">

      {/* LEFT — LOGO */}
      <div className="flex flex-col leading-tight">
        <div className="text-2xl sm:text-5xl font-extrabold tracking-wide">
          SYNTOVA
        </div>
        <div className="text-[10px] sm:text-xs md:text-xl font-copperplate text-slate-300 -mt-1">
          The Data People
        </div>
      </div>

      {/* RIGHT — MENU + CONTACT BUTTON */}
      <div className="flex items-center gap-8">
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 text-sm opacity-95 items-center">
          <a href="#home" className="hover:underline">Home</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#products" className="hover:underline">Products</a>
          <a href="#services" className="hover:underline">Services</a>
          <a href="#training" className="hover:underline">Training</a>
          <a href="#careers" className="hover:underline">Careers</a>
          <a href="#blog" className="hover:underline">Blog</a>
          <a href="#casestudies" className="hover:underline">Case Studies</a>

          {/* Desktop Contact Button */}
          <button
            onClick={openModal}
            className="ml-4 bg-white text-[#0a1a4e] px-4 py-2 rounded font-semibold hover:bg-slate-200 transition"
          >
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded bg-white/10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0a1a4e] text-white px-6 py-4 space-y-3 absolute left-0 right-0 top-20 shadow-xl">
          <a href="#home" onClick={() => setMobileOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
          <a href="#products" onClick={() => setMobileOpen(false)}>Products</a>
          <a href="#training" onClick={() => setMobileOpen(false)}>Training</a>
          <a href="#casestudies" onClick={() => setMobileOpen(false)}>Case Studies</a>
          <a href="#blog" onClick={() => setMobileOpen(false)}>Blog</a>
          <a href="#careers" onClick={() => setMobileOpen(false)}>Careers</a>

          {/* Mobile Contact Button */}
          <button
            onClick={() => {
              setMobileOpen(false);
              openModal();
            }}
            className="w-full mt-3 bg-white text-[#0a1a4e] px-4 py-2 rounded font-semibold"
          >
            Contact Us
          </button>
        </div>
      )}
    </nav>
  );
}
// 