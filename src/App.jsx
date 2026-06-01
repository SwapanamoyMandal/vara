import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Location from "./pages/Location"
import Map from "./pages/Map"
import { Toaster } from "react-hot-toast";
import NumberVerify from "./pages/NumberVerify";
import History from "./pages/History"


function App() {

  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/location" element={<Location />} />
        <Route path="/location/map" element={<Map />} />
        <Route path="location/map/numberverify" element={<NumberVerify />} />
      </Routes>
    </>
  )
}

export default App
