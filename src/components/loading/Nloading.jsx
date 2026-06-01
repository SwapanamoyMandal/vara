import React from "react";

const Nloading = ({ size = 40, color = "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" }) => {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <div
        className={`animate-spin rounded-full ${color}`}
        style={{
          width: size,
          height: size,
          borderWidth: size / 8,
          borderTopColor: "transparent",
        }}
      />
    </div>
  );
};

export default Nloading;
