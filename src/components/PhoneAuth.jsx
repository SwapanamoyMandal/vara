// src/PhoneAuth.js
import React, { useState, useEffect } from "react";
import { auth, RecaptchaVerifier, signInWithPhoneNumber } from "./firebase";
import { useAppContext } from "../context/AppContext";
import emailjs from "@emailjs/browser";
import { saveRide } from "./rideStorage";
import toast from "react-hot-toast";
import Nloading from "./loading/Nloading";
import RideDetailsDialog from "./loading/RideDetailsDialog";

const PhoneAuth = () => {
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [resendTimer, setResendTimer] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [lastRide, setLastRide] = useState(null);

  const {
    phone,
    setPhone,
    otp,
    setOtp,
    pickup,
    drop,
    time,
    km,
    fare,
    navigate,
    selectedTime,
    setSelectedTime,
    loading,
    setLoading,
  } = useAppContext();

  // Countdown for resend OTP
  useEffect(() => {
    let timer;
    if (resendTimer > 0) {
      timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendTimer]);

  // Send ride details to rider (email + save)
  const sendRideDetails = async () => {
    const ensure = (value, name) => {
      if (value === undefined || value === null) {
        throw new Error(`${name} is required but got ${value}`);
      }
      return value;
    };

    try {
      const safePhone = ensure(phone, "phone");
      const safeSelectedTime = ensure(selectedTime || "now", "selectedTime");
      const safeOtp = ensure(otp, "otp");
      const safePickup = ensure(pickup, "pickup");
      const safeDrop = ensure(drop, "drop");
      const safeFare = ensure(fare, "fare");
      const safeKm = ensure(km, "km");
      const rideTime = ensure(time, "time");

      const getAddress = async (lat, lon) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
          );
          const data = await res.json();
          return data.display_name || `${lat}, ${lon}`;
        } catch (err) {
          console.error("Error fetching drop address:", err);
          return `${lat}, ${lon}`;
        }
      };

      const dropAddress = await getAddress(
        safeDrop.lat,
        safeDrop.lon || safeDrop.lng
      );

      const templateParams = {
        user_number: safePhone,
        delay: safeSelectedTime,
        otp: safeOtp,
        pickup:
          safePickup?.name ??
          (() => {
            throw new Error("pickup.name is missing");
          })(),
        drop: dropAddress,
        fare: safeFare,
        time: rideTime,
        distance: safeKm,
      };

      const rideDetails = {
        number: safePhone,
        pickup: safePickup?.name,
        drop: dropAddress,
        fare: safeFare,
        distance: safeKm,
        time: new Date().toLocaleString(),
      };

      await emailjs.send(
        "service_0f1df2a",
        "template_2v1k74k",
        templateParams,
        "ZJabGkbRpBhG05IN3"
      );

      saveRide(rideDetails);
      toast.success("Ride details sent & saved!");
      setLastRide(rideDetails);
      setDialogOpen(true); // ✅ open modal
    } catch (error) {
      console.error("Error sending ride details:", error.message);
      toast.error("Failed to send ride details");
    }
  };

  // Setup reCAPTCHA
  const setUpRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "invisible",
          callback: () => console.log("Recaptcha verified"),
        }
      );
    }
  };

  // Send OTP
  const sendOTP = async () => {
    setLoading(true);
    setUpRecaptcha();
    try {
      const result = await signInWithPhoneNumber(
        auth,
        phone,
        window.recaptchaVerifier
      );
      setConfirmationResult(result);
      toast.success("OTP sent successfully!");
      setResendTimer(30); // 30 sec before resend enabled
    } catch (err) {
      console.error(err);
      toast.error("Failed to send OTP: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const verifyOTP = async () => {
    if (!confirmationResult) {
      toast.error("Please request an OTP first");
      return;
    }
    setLoading(true);
    try {
      await confirmationResult.confirm(otp);
      toast.success("Phone verified!");
      await sendRideDetails();
    } catch (err) {
      console.error(err);
      toast.error("Invalid OTP. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 backdrop-blur-sm">
          <Nloading />
        </div>
      )}

      {/* Main Card */}
      <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-6 mt-10 relative z-10">
        <h2 className="text-2xl font-extrabold text-center mb-6 text-gray-800">
          Phone Authentication
        </h2>

        {/* Phone Input */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Phone Number</label>
          <input
            type="text"
            placeholder="+91XXXXXXXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div id="recaptcha-container" className="mb-4"></div>

        {/* Send OTP Button */}
        <button
          onClick={sendOTP}
          disabled={!phone || resendTimer > 0}
          className={`w-full ${
            resendTimer > 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-500 to-purple-500"
          } text-white font-bold py-2 rounded-lg mb-6 hover:opacity-90 transition`}
        >
          {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : "Send OTP"}
        </button>

        {/* OTP Input */}
        {confirmationResult && (
          <>
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Enter OTP</label>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>

            <button
              onClick={verifyOTP}
              className="w-full bg-gradient-to-r from-green-400 to-teal-500 text-white font-bold py-2 rounded-lg hover:opacity-90 transition"
            >
              Verify OTP
            </button>
          </>
        )}
      </div>

      {/* Ride Details Modal */}
      <RideDetailsDialog
        isOpen={dialogOpen}
        rideDetails={lastRide}
        onClose={() => {
          setDialogOpen(false);
          navigate("/"); // ✅ navigate after user clicks OK
        }}
      />
    </div>
  );
};

export default PhoneAuth;
