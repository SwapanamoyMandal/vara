export const saveRide = (rideDetails) => {
  try {
    // Step 1: localStorage se rides uthao
    let rides = localStorage.getItem("rides");

    // Step 2: Agar new user (rides = null) → empty array se start karo
    if (!rides) {
      rides = [];
    } else {
      rides = JSON.parse(rides);
    }

    // Step 3: New ride append
    rides.push(rideDetails);

    // Step 4: Wapas localStorage me save karo
    localStorage.setItem("rides", JSON.stringify(rides));

    console.log("Ride saved:", rideDetails);
  } catch (error) {
    console.error("Error saving ride:", error);
  }
};

export const getAllRides = () => {
  try {
    let rides = localStorage.getItem("rides");
    return rides ? JSON.parse(rides) : [];
  } catch (error) {
    console.error("Error fetching rides:", error);
    return [];
  }
};
