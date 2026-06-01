import React from "react";

const RideDetailsDialog = ({ isOpen, onClose, rideDetails }) => {
  if (!isOpen || !rideDetails) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-lg max-w-md w-full p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
          Ride Details
        </h2>

        <div className="space-y-2 text-gray-700">
          <p><span className="font-semibold">Phone:</span> {rideDetails.number}</p>
          <p><span className="font-semibold">Pickup:</span> {rideDetails.pickup}</p>
          <p><span className="font-semibold">Drop:</span> {rideDetails.drop}</p>
          <p><span className="font-semibold">Fare:</span> ₹{rideDetails.fare}</p>
          <p><span className="font-semibold">Distance:</span> {rideDetails.distance} km</p>
          <p><span className="font-semibold">Time:</span> {rideDetails.time}</p>
        </div>

        <div className="mt-6 flex justify-center">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-green-500 to-teal-500 text-white font-bold hover:opacity-90 transition"
          >
            Okay
          </button>
        </div>
      </div>
    </div>
  );
};

export default RideDetailsDialog;
