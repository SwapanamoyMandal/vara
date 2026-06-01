import React from "react";

const VahicalBtn = ({ txt, handel, Icon }) => {
  return (
    <button
      onClick={handel}
      className="relative flex items-center gap-3 px-7 py-4 
                 font-semibold text-lg text-gray-600 rounded-2xl 
                 border border-green-500 
                 shadow-lg hover:shadow-xl hover:scale-105 
                 transition-all duration-300 ease-out"
    >
      {/* Dynamic Icon */}
      {Icon && <Icon className="w-6 h-6 text-green-600 relative z-10" />}

      {/* Text */}
      <span className="relative text-xl z-10">{txt}</span>

      {/* Glow effect */}
      <span className="absolute inset-0 rounded-2xl 
                       bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 
                       opacity-30 blur-xl"></span>
    </button>
  );
};

export default VahicalBtn;
