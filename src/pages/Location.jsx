import { FaArrowLeft } from "react-icons/fa"; // FontAwesome
import { FiChevronDown, FiArrowRight } from "react-icons/fi"; // Feather
import { MdLocationPin } from "react-icons/md"; // Material Design
import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { SiFsecure } from "react-icons/si";
import toast from "react-hot-toast";

// ✅ Pickup Dropdown Component
const PickupDropdown = ({ pickup, setPickup }) => {
  const options = [
    { name: "Bagnan Library More", lat: 22.468715699099796, lng: 87.9737727285373 },
    { name: "Bagnan Station", lat: 22.462694712179122, lng: 87.96979743508322 },
    { name: "Bagnan Mankur More", lat: 22.466111108528736, lng: 87.95855434432468 },
  ];

  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-full">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between rounded-xl bg-white px-4 py-3 text-xl 
                   shadow-md ring-1 ring-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 
                   transition duration-150 ease-in-out"
      >
        <span>{pickup?.name || "Select Pickup"}</span>
        <FiChevronDown
          className={`h-5 w-5 transform transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute z-20 mt-2 w-full rounded-xl bg-white shadow-lg ring-1 ring-gray-200 max-h-60 overflow-y-auto">
          {options.map((opt, idx) => (
            <div
              key={idx}
              onClick={() => {
                setPickup(opt);
                setOpen(false);
              }}
              className="px-4 py-3 cursor-pointer hover:bg-blue-50 transition"
            >
              {opt.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ✅ Time Dropdown Component
const TimeDropdown = ({ selectedTime, setSelectedTime }) => {
  const options = [
    { time: "15 minutes" },
    { time: "30 minutes" },
    { time: "45 minutes" },
    { time: "60 minutes" }
  ];

  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-full">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between rounded-2xl border px-5 py-4 text-sm font-medium shadow-sm hover:bg-gray-50 active:bg-gray-100"
      >
        <span>{selectedTime || "Select Time"}</span>
        <FiChevronDown
          className={`h-5 w-5 transform transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute z-30 mt-2 w-full rounded-xl bg-white shadow-lg ring-1 ring-gray-200 max-h-60 overflow-y-auto">
          {options.map((opt, idx) => (
            <div
              key={idx}
              onClick={() => {
                setSelectedTime(opt.time);
                setOpen(false);
              }}
              className="px-4 py-3 cursor-pointer hover:bg-green-50 transition"
            >
              {opt.time}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const Location = () => {
  const { navigate, pickup, setPickup, drop, setDrop, selectedTime, setSelectedTime } = useAppContext();
  const [dropInput, setDropInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  // ✅ Predefined location array for suggestions
  const dropLocations = [
    { name: "khalore", lat: 22.455603, lng: 87.976142 },
    { name: "Antila", lat: 22.438855, lng: 87.973829 },
    { name: "bainan", lat: 22.510518, lng: 87.952284 },
    { name: "Mahishrekha", lat: 22.473399, lng: 88.014109 },
  ];

  const handleDropChange = (e) => {
    const value = e.target.value;
    setDropInput(value);

    if (!value.trim()) {
      setSuggestions([]);
    } else {
      const filtered = dropLocations.filter((loc) =>
        loc.name.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
    }
  };

  const handleSelectSuggestion = (loc) => {
    setDrop(loc); // Save full object
    setDropInput(loc.name); // Fill input with name
    setSuggestions([]); // Hide suggestions
  };

  const handleDropSearch = async () => {
    if (!drop || dropInput !== drop.name) {
      // drop object not set or input changed after selection
      toast.error("Please select a location from suggestions.");
      return;
    }
    // Valid selection, navigate to map
    navigate("/location/map");
  };


  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-3 border-b">
        <button
          onClick={() => navigate("/")}
          aria-label="Go back"
          className="flex items-center gap-2 rounded-lg p-2 hover:bg-gray-100 active:bg-gray-200"
        >
          <FaArrowLeft className="h-5 w-5" />
          <span className="sr-only">Back</span>
        </button>

        <h1 className="absolute left-1/2 -translate-x-1/2 text-lg font-semibold">
          Choose Location
        </h1>

        <button
          className="ml-auto inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm font-medium shadow-sm hover:bg-gray-50 active:bg-gray-100"
          aria-haspopup="menu"
          aria-expanded="false"
        >
          Safe
          <SiFsecure className="h-4 w-4 text-green-500" />
        </button>
      </header>

      {/* Locations card */}
      <section className="px-4 py-4">
        <div className="rounded-2xl border bg-gray-50">
          <div className="flex items-start gap-3 px-4 py-4">
            {/* timeline icons */}
            <div className="flex flex-col items-center">
              <span className="relative flex h-5 w-5 items-center justify-center">
                <span className="h-5 w-5 rounded-full bg-green-600/20" />
                <span className="absolute h-2.5 w-2.5 rounded-full bg-green-600" />
              </span>
              <span className="my-1 h-6 w-0.5 rounded-full border-l-2 border-dashed border-gray-300" />
              <span className="relative flex h-5 w-5 items-center justify-center">
                <span className="h-5 w-5 rounded-full bg-orange-600/20" />
                <span className="absolute h-2.5 w-2.5 rounded-full bg-orange-600" />
              </span>
            </div>

            {/* fields */}
            <div className="flex-1">
              {/* ✅ Pickup Dropdown */}
              <PickupDropdown pickup={pickup} setPickup={setPickup} />

              {/* ✅ Drop input with suggestions */}
              <div className="mt-3 relative">
                <div className="flex items-center rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-gray-200">
                  <input
                    placeholder="Drop location"
                    value={dropInput}
                    onChange={handleDropChange}
                    className="text-gray-500 text-xl w-full focus:outline-none"
                  />
                  {dropInput && (
                    <button
                      onClick={handleDropSearch}
                      className="ml-2 text-green-600 hover:text-green-800 transition"
                    >
                      <FiArrowRight className="h-7 w-7" />
                    </button>
                  )}
                </div>

                {/* Suggestions list */}
                {/* Suggestions list */}
                {suggestions.length > 0 && (
                  <ul className="absolute z-20 w-full mt-2 rounded-2xl border border-gray-200 bg-white shadow-xl overflow-hidden animate-fadeIn">
                    {suggestions.map((loc, idx) => (
                      <li
                        key={idx}
                        onClick={() => handleSelectSuggestion(loc)}
                        className="flex items-center gap-2 px-4 py-3 cursor-pointer text-gray-700 
                   hover:bg-gradient-to-r hover:from-green-50 hover:to-green-100 
                   hover:text-green-700 transition-all duration-200"
                      >
                        <MdLocationPin className="h-5 w-5 text-orange-500/50" />
                        <span className="font-medium">{loc.name}</span>
                      </li>
                    ))}
                  </ul>
                )}

              </div>
            </div>
          </div>
        </div>

        {/* actions */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate("/location/map")}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-sm font-medium shadow-sm hover:bg-gray-50 active:bg-gray-100"
          >
            <MdLocationPin className="h-5 w-5 text-red-600" />
            Select on map
          </button>

          {/* ✅ Time Dropdown */}
          <TimeDropdown selectedTime={selectedTime} setSelectedTime={setSelectedTime} />
        </div>
      </section>
    </div>
  );
};

export default Location;
