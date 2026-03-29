import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Home.css";

const Home = () => {
  const { isAuthenticated } = useAuth();
  const role = localStorage.getItem("role");

  return (
    <div className="home-wrapper">
      

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-overlay">
          <h1 className="hero-title">Go anywhere with <span>CarpoolConnect</span></h1>
          <p className="hero-subtext">Request a ride, hop in, and go.</p>

          {!isAuthenticated ? (
            <Link to="/rides" className="btn-primary">Find a Ride</Link>
          ) : role === "driver" ? (
            <Link to="/driver/create-ride" className="btn-primary">Offer a Ride</Link>
          ) : (
            <Link to="/rides" className="btn-primary">Find a Ride</Link>
          )}
        </div>
      </header>

      {/* Why Section */}
      <section className="why-section">
        <h2>Why CarpoolConnect?</h2>
        <p>
          CarpoolConnect is more than just a ride — it’s a community of people who care
          about saving money, protecting the environment, and connecting with others.
        </p>

        <div className="features-grid">
          {[
            {
              icon: "💰",
              title: "Save Money",
              text: "Share travel costs and save on fuel and parking."
            },
            {
              icon: "🌱",
              title: "Eco-Friendly",
              text: "Reduce your carbon footprint by sharing rides."
            },
            {
              icon: "🤝",
              title: "Community",
              text: "Meet new people and build connections along the way."
            }
          ].map((feature) => (
            <div className="feature-card" key={feature.title}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact Us</a>
        </div>
        <p>© 2025 CarpoolConnect. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
