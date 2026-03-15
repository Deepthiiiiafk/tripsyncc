import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function SeatBooking() {
  const navigate = useNavigate();
  const location = useLocation();

  const [trip, setTrip] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [bookedSeats, setBookedSeats] = useState([]);

  // ✅ Load trip safely
  useEffect(() => {
    if (!location.state || !location.state.trip) {
      navigate("/trips");
    } else {
      setTrip(location.state.trip);
    }
  }, [location.state, navigate]);

  // ✅ Load booked seats for this trip
  useEffect(() => {
    if (trip) {
      const stored = localStorage.getItem(`bookedSeats-${trip.id}`);
      setBookedSeats(stored ? JSON.parse(stored) : []);
    }
  }, [trip]);

  if (!trip) return null;

  const TOTAL_SEATS = trip.totalSeats;

  const confirmBooking = () => {
    if (!selectedSeat) {
      alert("Please select a seat");
      return;
    }

    const updatedBookedSeats = [...bookedSeats, selectedSeat];

    // Save booked seat
    localStorage.setItem(
      `bookedSeats-${trip.id}`,
      JSON.stringify(updatedBookedSeats)
    );

    // Tell Trips page to reduce seat count
    localStorage.setItem(
      "lastBookedTrip",
      JSON.stringify({ id: trip.id })
    );

    alert(
      `Seat ${selectedSeat} booked successfully in ${trip.vehicle} ✅`
    );

    navigate("/trips");
  };

  return (
    <div style={page}>
      <h2>Seat Booking</h2>

      {/* VEHICLE INFO */}
      <p><b>Vehicle:</b> {trip.vehicle}</p>
      <p><b>Driver:</b> {trip.driver}</p>
      <p><b>Price:</b> ₹{trip.price}</p>
      <p><b>Available Seats:</b> {trip.seats}</p>

      {/* THEATRE FRONT */}
      <div style={screen}>FRONT</div>

      {/* SEAT GRID */}
      <div
        style={{
          ...seatGrid,
          gridTemplateColumns:
            TOTAL_SEATS <= 4
              ? "repeat(2, 60px)"
              : TOTAL_SEATS <= 6
              ? "repeat(3, 60px)"
              : "repeat(4, 60px)",
        }}
      >
        {Array.from({ length: TOTAL_SEATS }).map((_, i) => {
          const seatNo = i + 1;
          const isBooked = bookedSeats.includes(seatNo);
          const isSelected = seatNo === selectedSeat;

          return (
            <div
              key={seatNo}
              style={{
                ...seat,
                background: isBooked
                  ? "#555"
                  : isSelected
                  ? "#4caf50"
                  : "#2196f3",
                cursor: isBooked ? "not-allowed" : "pointer",
              }}
              onClick={() => !isBooked && setSelectedSeat(seatNo)}
            >
              {seatNo}
            </div>
          );
        })}
      </div>

      {/* LEGEND */}
      <div style={legend}>
        <span><b style={{ color: "#2196f3" }}>■</b> Available</span>
        <span><b style={{ color: "#555" }}>■</b> Booked</span>
        <span><b style={{ color: "#4caf50" }}>■</b> Selected</span>
      </div>

      <button style={confirmBtn} onClick={confirmBooking}>
        Confirm Booking
      </button>
    </div>
  );
}

/* ================= STYLES ================= */

const page = {
  minHeight: "100vh",
  background: "#121212",
  color: "white",
  padding: "120px 40px",
  textAlign: "center",
  fontFamily: "Poppins, sans-serif",
};

const screen = {
  background: "#333",
  padding: "10px",
  margin: "20px auto",
  width: "200px",
  borderRadius: "10px",
};

const seatGrid = {
  display: "grid",
  gap: "15px",
  justifyContent: "center",
  margin: "30px 0",
};

const seat = {
  width: "60px",
  height: "60px",
  borderRadius: "10px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "700",
};

const legend = {
  display: "flex",
  justifyContent: "center",
  gap: "20px",
  marginBottom: "20px",
};

const confirmBtn = {
  padding: "12px 30px",
  background: "#ff9800",
  border: "none",
  borderRadius: "25px",
  fontWeight: "700",
};
