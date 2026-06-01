import React, { useEffect } from 'react'
import { useAppContext } from '../context/AppContext'

const BookOption = () => {
  const { time, setTime, km, setKm, navigate, fare, setFare } = useAppContext()

  useEffect(() => {
    setFare(Math.ceil(km * 10))
  }, [km])

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-2xl shadow-xl border border-gray-100">
      {/* Heading */}
      <h2 className="text-2xl font-bold text-gray-800 mb-4 tracking-tight">
        Booking Summary
      </h2>

      {/* Ride Details */}
      <div className="space-y-2 text-gray-700">
        <p>
          <span className="font-medium">Vehicle Type:</span>{' '}
          <span className="font-semibold text-green-600">Bike</span>
        </p>
        <p>
          <span className="font-medium">Distance:</span>{' '}
          <span className="font-semibold">{km} km</span>
        </p>
        <p>
          <span className="font-medium">Fare:</span>{' '}
          <span className="font-bold text-indigo-600">₹{fare}</span>
        </p>
        <p>
          <span className="font-medium">Estimated Time:</span>{' '}
          <span className="font-semibold">{time * 1.5} min</span>
        </p>
      </div>

      {/* Action Button */}
      <button
        onClick={() => km > 0 && navigate('location/map/numberverify')}
        className="mt-6 w-full px-5 py-3 text-lg font-semibold text-white 
                   rounded-xl bg-gradient-to-r from-green-400 via-green-500 to-green-600
                   shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
      >
        Book Now
      </button>
    </div>
  )
}

export default BookOption
