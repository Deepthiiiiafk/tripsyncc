import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Trips() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const userEmail = localStorage.getItem("userEmail") || "User";

  /* ================= TRIPS DATA ================= */
  const [trips, setTrips] = useState(() => {
    const storedTrips = localStorage.getItem("trips");
    return storedTrips
      ? JSON.parse(storedTrips)
      : [
          {
            id: 1,
            from: "Chennai",
            to: "Bangalore",
            date: "20 Sep 2025",
            time: "7:30 AM",
            vehicle: "Sedan",
            totalSeats: 4,
            seats: 3,
            price: 600,
            driver: "Rahul",
            rating: 4.6,
          },
          {
            id: 2,
            from: "Hyderabad",
            to: "Vijayawada",
            date: "22 Sep 2025",
            time: "6:00 AM",
            vehicle: "Jeep",
            totalSeats: 6,
            seats: 0,
            price: 450,
            driver: "Anjali",
            rating: 4.4,
          },
          {
            id: 3,
            from: "Coimbatore",
            to: "Kochi",
            date: "25 Sep 2025",
            time: "8:15 AM",
            vehicle: "Van",
            totalSeats: 8,
            seats: 4,
            price: 550,
            driver: "Suresh",
            rating: 4.8,
          },
        ];
  });

  /* ================= SAVE TO LOCAL STORAGE ================= */
  useEffect(() => {
    localStorage.setItem("trips", JSON.stringify(trips));
  }, [trips]);

  /* ================= UPDATE SEATS AFTER BOOKING ================= */
  useEffect(() => {
    const bookedTrip = JSON.parse(localStorage.getItem("lastBookedTrip"));
    if (bookedTrip) {
      setTrips((prev) =>
        prev.map((t) =>
          t.id === bookedTrip.id && t.seats > 0
            ? { ...t, seats: t.seats - 1 }
            : t
        )
      );
      localStorage.removeItem("lastBookedTrip");
    }
  }, []);

  /* ================= CHAT STATES ================= */
  const [openChatTrip, setOpenChatTrip] = useState(null);
  const [chatMessage, setChatMessage] = useState("");
  const [chats, setChats] = useState({});
  const currentTrip = trips.find((t) => t.id === openChatTrip);

  /* ================= CREATE TRIP STATES ================= */
  const [showForm, setShowForm] = useState(false);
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

  /* ================= FUNCTIONS ================= */
  const handleBook = (trip) => {
    if (!isLoggedIn) {
      alert("Please login to book seat");
      navigate("/login");
      return;
    }

    navigate("/seat-booking", {
      state: { trip },
    });
  };

  const openChat = (tripId) => {
    if (!isLoggedIn) {
      alert("Please login to chat");
      navigate("/login");
      return;
    }
    setOpenChatTrip(tripId);
  };

  const sendMessage = () => {
    if (!chatMessage.trim()) return;

    setChats((prev) => ({
      ...prev,
      [openChatTrip]: [
        ...(prev[openChatTrip] || []),
        { user: userEmail, text: chatMessage },
      ],
    }));

    setChatMessage("");
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const addTrip = () => {
    if (!newTrip.from || !newTrip.to || !newTrip.vehicle) {
      alert("Please fill all required fields");
      return;
    }

    const tripWithId = { ...newTrip, id: Date.now() };
    setTrips((prev) => [...prev, tripWithId]);
    setShowForm(false);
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
  };

  /* ================= UI ================= */
  return (
    <div style={page}>
      <div style={overlay}>
        {/* HERO */}
        <div style={hero}>
          <div>
            <h1 style={heroTitle}>
              Enjoy Life Work Balance on Best Vacation
            </h1>
            <p style={heroText}>
              Smart carpooling • Save money • Travel greener 🌱
            </p>
          </div>

          <div style={statsPanel}>
            <Stat title="Active Trips" value="120+" />
            <Stat title="Happy Users" value="3.5K+" />
            <Stat title="CO₂ Saved" value="850 kg" />
          </div>
        </div>

        {/* CREATE TRIP BUTTON */}
        {isLoggedIn && (
          <button style={createBtn} onClick={() => setShowForm(true)}>
            + Create New Trip
          </button>
        )}

        {/* CREATE TRIP FORM MODAL */}
        {showForm && (
          <div style={formOverlay}>
            <h3>Create New Trip</h3>
            <input
              placeholder="From"
              value={newTrip.from}
              onChange={(e) => setNewTrip({ ...newTrip, from: e.target.value })}
              style={formInput}
            />
            <input
              placeholder="To"
              value={newTrip.to}
              onChange={(e) => setNewTrip({ ...newTrip, to: e.target.value })}
              style={formInput}
            />
            <input
              type="date"
              value={newTrip.date}
              onChange={(e) => setNewTrip({ ...newTrip, date: e.target.value })}
              style={formInput}
            />
            <input
              type="time"
              value={newTrip.time}
              onChange={(e) => setNewTrip({ ...newTrip, time: e.target.value })}
              style={formInput}
            />
            <input
              placeholder="Vehicle"
              value={newTrip.vehicle}
              onChange={(e) =>
                setNewTrip({ ...newTrip, vehicle: e.target.value })
              }
              style={formInput}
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
              style={formInput}
            />
            <input
              type="number"
              placeholder="Price"
              value={newTrip.price}
              onChange={(e) =>
                setNewTrip({ ...newTrip, price: parseInt(e.target.value) })
              }
              style={formInput}
            />
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={addTrip} style={formBtn}>
                Add Trip
              </button>
              <button
                onClick={() => setShowForm(false)}
                style={{ ...formBtn, background: "red" }}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* USER */}
        {isLoggedIn && (
          <p style={userText}>
            Logged in as {userEmail}
            <button onClick={logout} style={logoutBtn}>
              Logout
            </button>
          </p>
        )}

        {/* TRIPS */}
        <div style={grid}>
          {trips.map((t) => (
            <div key={t.id} style={card}>
              <h3>
                {t.from} → {t.to}
              </h3>
              <p>
                📅 {t.date} | 🕒 {t.time}
              </p>
              <p>🚗 Vehicle: {t.vehicle}</p>
              <p>
                👤 Driver: {t.driver} (⭐ {t.rating})
              </p>
              <p>
                💺 Seats: {t.seats} / {t.totalSeats}
              </p>
              <p>💰 ₹{t.price}</p>

              <button
                style={{
                  ...bookBtn,
                  background: t.seats === 0 ? "#444" : "#ff9800",
                }}
                disabled={t.seats === 0}
                onClick={() => handleBook(t)}
              >
                {t.seats === 0 ? "Fully Booked" : "Book Seat"}
              </button>

              <button style={chatBtn} onClick={() => openChat(t.id)}>
                Chat with Driver
              </button>

              {/* ✅ Only show delete if current user created the trip */}
              {t.driver === userEmail && (
                <button
                  style={{ ...formBtn, background: "red", marginTop: "5px" }}
                  onClick={() => {
                    if (
                      window.confirm(
                        "Are you sure you want to delete this trip?"
                      )
                    ) {
                      setTrips((prev) => prev.filter((trip) => trip.id !== t.id));
                    }
                  }}
                >
                  Delete Trip
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CHAT BOX */}
      {openChatTrip && (
        <div style={chatBox}>
          <h4>
            Trip Chat <br />
            <span style={{ fontSize: "12px", color: "#aaa" }}>
              Chatting with {currentTrip?.driver}
            </span>
          </h4>

          <div style={chatMessages}>
            {(chats[openChatTrip] || []).map((c, i) => (
              <p key={i}>
                <b>{c.user}:</b> {c.text}
              </p>
            ))}
          </div>

          <input
            value={chatMessage}
            onChange={(e) => setChatMessage(e.target.value)}
            placeholder="Type message..."
            style={chatInput}
          />

          <button onClick={sendMessage} style={sendBtn}>
            Send
          </button>
          <button onClick={() => setOpenChatTrip(null)} style={closeBtn}>
            Close
          </button>
        </div>
      )}
    </div>
  );
}

/* ================= SMALL COMPONENT ================= */
const Stat = ({ title, value }) => (
  <div style={statCard}>
    <h3>{value}</h3>
    <p>{title}</p>
  </div>
);

/* ================= STYLES ================= */
const page = {
  backgroundImage:
    "linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.75)), url('/travel-bg.jpg')",
  backgroundSize: "cover",
  minHeight: "100vh",
};

const overlay = {
  padding: "40px 30px",
  color: "white",
  fontFamily: "Poppins, sans-serif",
};

const hero = {
  display: "grid",
  gridTemplateColumns: "2fr 1fr",
  gap: "20px",
  marginBottom: "20px",
};

const heroTitle = { fontSize: "42px" };
const heroText = { color: "#ddd", margin: "15px 0" };
const statsPanel = { display: "grid", gap: "10px" };
const statCard = {
  background: "#1e1e1e",
  padding: "20px",
  borderRadius: "15px",
  textAlign: "center",
};

const createBtn = {
  padding: "16px 40px",
  fontSize: "18px",
  background: "#4caf50",
  color: "white",
  border: "none",
  borderRadius: "30px",
  fontWeight: "800",
  cursor: "pointer",
  marginTop: "5px",
};

const formOverlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.85)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
  color: "white",
  padding: "20px",
  zIndex: 100,
};

const formInput = {
  padding: "10px",
  width: "250px",
  borderRadius: "8px",
  border: "none",
};

const formBtn = {
  padding: "10px 20px",
  background: "#4caf50",
  color: "white",
  border: "none",
  borderRadius: "12px",
  fontWeight: "700",
  cursor: "pointer",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "25px",
};

const card = {
  background: "#1e1e1e",
  padding: "25px",
  borderRadius: "18px",
};

const bookBtn = {
  width: "100%",
  padding: "12px",
  marginTop: "12px",
  borderRadius: "25px",
  border: "none",
  fontWeight: "700",
};

const chatBtn = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "25px",
  border: "none",
  background: "#2196f3",
  color: "white",
  fontWeight: "700",
};

const userText = {
  textAlign: "right",
  color: "#ccc",
  marginBottom: "20px",
};

const logoutBtn = {
  marginLeft: "10px",
  background: "red",
  color: "white",
  border: "none",
  padding: "5px 12px",
  borderRadius: "12px",
};

const chatBox = {
  position: "fixed",
  bottom: "20px",
  right: "20px",
  width: "300px",
  background: "#1e1e1e",
  padding: "15px",
  borderRadius: "15px",
};

const chatMessages = {
  maxHeight: "150px",
  overflowY: "auto",
  marginBottom: "10px",
};

const chatInput = {
  width: "100%",
  padding: "8px",
  borderRadius: "10px",
  border: "none",
  marginBottom: "8px",
};

const sendBtn = {
  width: "100%",
  padding: "8px",
  background: "#4caf50",
  border: "none",
  borderRadius: "10px",
  color: "white",
};

const closeBtn = {
  width: "100%",
  padding: "6px",
  background: "red",
  border: "none",
  borderRadius: "10px",
  color: "white",
  marginTop: "6px",
};
