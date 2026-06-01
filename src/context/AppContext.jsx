import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();


export const AppContextProvider = ({ children }) => {


    const navigate = useNavigate()

      const [pickup,setPickup] = useState({ lat: 22.462694712179122, lng: 87.96979743508322 });
      
      const [drop, setDrop] = useState(null);
      
      const[time,setTime] = useState(0)
      
      const[km,setKm] = useState(0)

      const [phone, setPhone] = useState("");

      const [otp, setOtp] = useState("");

      const [fare,setFare] = useState()

      const [selectedTime, setSelectedTime] = useState("");

      const [loading,setLoading] = useState(false)

        

    const value = {navigate,pickup,setPickup,drop, setDrop,time,setTime,km,setKm,phone, setPhone,otp, setOtp,fare,setFare,selectedTime, setSelectedTime,loading,setLoading}

    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}

export const useAppContext = () => {
    return useContext(AppContext)
}