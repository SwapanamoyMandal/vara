import React, { useEffect, useState } from "react";
import { getAllRides } from "../components/rideStorage";

const RideHistory = () => {
  const [rides, setRides] = useState([]);

  useEffect(() => {
    const data = getAllRides();
    setRides([...data].reverse()); // reverse copy banayi taki original array mutate na ho
  }, []);

  return (
    <div className="p-2 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Ride History</h2>

      {rides.length === 0 ? (
        <p className="text-gray-500 text-center italic">No rides found</p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rides.map((ride, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-5 border border-gray-100"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm text-gray-400">
                  #{rides.length - index} • {ride.time}
                </span>
                <span className="px-2 py-1 text-xs font-semibold text-white bg-green-500 rounded-lg">
                  Booked
                </span>
              </div>

              <div className="space-y-2 text-gray-700">
                <p>
                  <span className="font-semibold">Rider Number:</span>{" "}
                  {ride.number}
                </p>
                <p>
                  <span className="font-semibold">OTP:</span> {ride.otp}
                </p>
                <p>
                  <span className="font-semibold">Fare:</span>{" "}
                  <span className="text-green-600 font-bold">₹{ride.fare}</span>
                </p>
                <p>
                  <span className="font-semibold">Distance:</span>{" "}
                  {ride.distance} km
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RideHistory;
