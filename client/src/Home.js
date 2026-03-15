import { Link } from "react-router-dom";

export default function Home() {
  // If navBtn and navBtnFilled are not used, we can remove them to avoid warnings
  // const navBtn = { ... };
  // const navBtnFilled = { ... };

  return (
    <div
      style={{
        minHeight: "100%",
        width: "100%",
        backgroundImage: "url('/travelbg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
        color: "white",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* DARK OVERLAY */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
          zIndex: 1,
          pointerEvents: "none", // keeps overlay from blocking clicks
        }}
      />

      {/* HERO SECTION */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h1
          style={{
            fontSize: "58px",
            fontWeight: "800",
            marginBottom: "10px",
            textShadow: "0 4px 15px rgba(0,0,0,0.8)",
            maxWidth: "900px",
          }}
        >
          Smarter Ride-Sharing and Trip Planning
        </h1>

        <p
          style={{
            maxWidth: "650px",
            fontSize: "20px",
            marginBottom: "35px",
            opacity: 0.9,
          }}
        >
          Find rides, split costs, chat with co-travelers, plan itineraries,
          and track your carbon savings — all with TripSync.
        </p>

        {/* EXPLORE TRIPS NAVIGATION */}
        <Link
          to="/trips"
          style={{
            backgroundColor: "#ffcc00",
            color: "#333",
            padding: "14px 35px",
            fontSize: "20px",
            borderRadius: "30px",
            border: "none",
            cursor: "pointer",
            fontWeight: 700,
            textDecoration: "none",
            boxShadow: "0 4px 15px rgba(0,0,0,0.4)",
            transition: "transform 0.3s ease",
          }}
        >
          Explore Trips →
        </Link>
      </div>
    </div>
  );
}
