import React, { useEffect, useState } from 'react'
import VahicalBtn from '../components/VahicalBtn'
import { useAppContext } from '../context/AppContext'
import History from './History'
import LandPageLoad from '../components/loading/landPageLoad'
import { FaMotorcycle, FaCar } from "react-icons/fa";
import { MdElectricRickshaw } from "react-icons/md";

const Home = () => {
  const { navigate } = useAppContext()

  const [isloading, setIsloading] = useState(true)

  const handleBikeClick = () => {
    navigate('/location')
  }

  useEffect(() => {

    setIsloading(false)

    setTimeout(() => {
      setIsloading(true)
    }, 1000);

  }, [])



  return (
    <>
      {
        isloading ? <div className="flex flex-col items-center min-h-screen bg-gradient-to-b from-gray-100 via-gray-50 to-gray-200">
          {/* App Header */}
          <header className="mt-16 mb-12 text-center">
            <h1 className="text-6xl font-extrabold tracking-tight bg-gradient-to-r from-green-700 to-emerald-400 bg-clip-text text-transparent drop-shadow-lg">
              Vara
            </h1>
            <p className="text-gray-600 mt-3 text-lg">Your ride, simplified</p>
          </header>

          {/* Vehicle Options */}
          <main className="flex flex-col items-center w-full max-w-2xl px-6">
            <div className="flex justify-center gap-8 mb-14">
              <VahicalBtn txt="Toto" Icon={MdElectricRickshaw}/>
              <VahicalBtn txt="Bike" handel={handleBikeClick} Icon={FaMotorcycle}/>
            </div>

            {/* History */}
            <div className="w-full bg-white shadow-lg rounded-2xl p-3 border border-gray-100">
              <History />
            </div>
          </main>
        </div> : <LandPageLoad />
      }
    </>
  )
}

export default Home
