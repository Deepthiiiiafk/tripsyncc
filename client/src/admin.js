import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem("userEmail") || "User";

  const [trips, setTrips] = useState(() => {
    const storedTrips = localStorage.getItem("trips");
    return storedTrips ? JSON.parse(storedTrips) : [];
  });

  const [newTrip, setNewTrip] = useState({
    from: "",
    to: "",
    date: "",
    time: "",
    vehicle: "",
    totalSeats: 4,
    seats: 4,
    price: 0,
    driver: userEmail,
    rating: 0,
  });

  useEffect(() => {
    localStorage.setItem("trips", JSON.stringify(trips));
  }, [trips]);

  const addTrip = () => {
    if (!newTrip.from || !newTrip.to || !newTrip.vehicle) {
      alert("Please fill all required fields");
      return;
    }

    const tripWithId = { ...newTrip, id: Date.now() };
    setTrips((prev) => [...prev, tripWithId]);
    setNewTrip({
      from: "",
      to: "",
      date: "",
      time: "",
      vehicle: "",
      totalSeats: 4,
      seats: 4,
      price: 0,
      driver: userEmail,
      rating: 0,
    });
    alert("Trip created successfully!");
    navigate("/trips"); // go back to Trips page after creating
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Poppins, sans-serif" }}>
      <h2>Create New Trip</h2>
      <input
        placeholder="From"
        value={newTrip.from}
        onChange={(e) => setNewTrip({ ...newTrip, from: e.target.value })}
      />
      <input
        placeholder="To"
        value={newTrip.to}
        onChange={(e) => setNewTrip({ ...newTrip, to: e.target.value })}
      />
      <input
        type="date"
        value={newTrip.date}
        onChange={(e) => setNewTrip({ ...newTrip, date: e.target.value })}
      />
      <input
        type="time"
        value={newTrip.time}
        onChange={(e) => setNewTrip({ ...newTrip, time: e.target.value })}
      />
      <input
        placeholder="Vehicle"
        value={newTrip.vehicle}
        onChange={(e) => setNewTrip({ ...newTrip, vehicle: e.target.value })}
      />
      <input
        type="number"
        placeholder="Total Seats"
        value={newTrip.totalSeats}
        onChange={(e) =>
          setNewTrip({
            ...newTrip,
            totalSeats: parseInt(e.target.value),
            seats: parseInt(e.target.value),
          })
        }
      />
      <input
        type="number"
        placeholder="Price"
        value={newTrip.price}
        onChange={(e) =>
          setNewTrip({ ...newTrip, price: parseInt(e.target.value) })
        }
      />
      <button onClick={addTrip} style={{ marginTop: "10px" }}>
        Create Trip
      </button>
    </div>
  );
}
