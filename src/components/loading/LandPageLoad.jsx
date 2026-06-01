import React from 'react'

const LandPageLoad = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen w-screen space-y-10">
      
      {/* Header placeholder */}
      <div className="w-60 h-20 mb-5 bg-gray-300 rounded-2xl animate-pulse"></div>

      {/* Buttons row */}
      <div className="flex justify-center items-center gap-8">
        <div className="w-35 h-18 bg-gray-300 rounded-2xl animate-pulse"></div>
        <div className="w-35 h-18 bg-gray-300 rounded-2xl animate-pulse"></div>
      </div>

      {/* Content blocks */}
      <div className="space-y-5 mt-15">
        <div className="w-72 h-20 bg-gray-300 rounded-2xl animate-pulse"></div>
        <div className="w-72 h-20 bg-gray-300 rounded-2xl animate-pulse"></div>
        <div className="w-72 h-20 bg-gray-300 rounded-2xl animate-pulse"></div>
      </div>
    </div>
  )
}

export default LandPageLoad
