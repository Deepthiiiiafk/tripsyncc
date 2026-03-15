import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const isActive = (path) => location.pathname === path;

  // Common link style
  const navBtn = (path) => ({
    background: "transparent",
    color: isActive(path) ? "#ffcc00" : "#fff",
    border: "none",
    fontSize: "16px",
    cursor: "pointer",
    textDecoration: "none",
    whiteSpace: "nowrap",
    padding: "6px 12px",
    borderRadius: "10px",
    transition: "all 0.3s",
  });

  // Filled button style (Sign Up / Logout)
  const navBtnFilled = {
    background: "#ffcc00",
    color: "#333",
    padding: "6px 20px",
    borderRadius: "15px",
    border: "none",
    fontSize: "16px",
    fontWeight: 700,
    cursor: "pointer",
    textDecoration: "none",
    whiteSpace: "nowrap",
    transition: "all 0.3s",
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        padding: "10px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 1000,
        boxSizing: "border-box",
        background: "rgba(25, 23, 23, 0.85)",
        boxShadow: "0 2px 6px rgba(0,0,0,0.5)",
      }}
    >
      <h2 style={{ margin: 0, color: "#ffcc00", fontSize: "20px" }}>
        🚗 TripSync
      </h2>

      <nav style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        <Link to="/" style={navBtn("/")}>Home</Link>
        <Link to="/trips" style={navBtn("/trips")}>Trips</Link>

        {!isLoggedIn ? (
          <>
            <Link to="/login" style={navBtn("/login")}>Login</Link>
            <Link to="/signup" style={navBtnFilled}>Sign Up</Link>
          </>
        ) : (
          <button onClick={handleLogout} style={navBtnFilled}>
            Logout
          </button>
        )}
      </nav>
    </header>
  );
}
