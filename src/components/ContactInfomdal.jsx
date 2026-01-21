import React from "react";
import { useModal } from "../context/ModalContext";

export default function ContactInfoModal() {
  const { isOpen, closeModal } = useModal();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      
      {/* Modal Box */}
      <div className="bg-white w-[90%] max-w-sm rounded-xl shadow-2xl p-6 relative">
        
        {/* Close Button */}
        <button
          onClick={closeModal}
          className="absolute top-3 right-3 text-gray-500 hover:text-black text-lg"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-[#0a1a4e] mb-4 text-center">
          Contact
        </h2>

        <div className="space-y-4 text-center">
          <div>
            <p className="text-gray-500 text-sm">Email</p>
            <p className="text-lg font-semibold text-[#0a1a4e]">
              ceo@syntova.in
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Phone</p>
            <p className="text-lg font-semibold text-[#0a1a4e]">
              +91 7620133996
            </p>
          </div>
        </div>

        <button
          onClick={closeModal}
          className="w-full mt-6 bg-[#0a1a4e] text-white py-2 rounded font-semibold hover:bg-[#132b80] transition"
        >
          Close
        </button>
      </div>
    </div>
  );
}
