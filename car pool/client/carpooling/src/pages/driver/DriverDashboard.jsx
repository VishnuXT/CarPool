import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";
import "./DriverDashboard.css";

const DriverDashboard = () => {
  const { user } = useAuth();
  const [driverProfile, setDriverProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // NOTE: A more robust API call would likely include the user ID from the 'user' object:
        // const profileResponse = await api.get(`/drivers/${user.id}`);
        const profileResponse = await api.get(
          "http://localhost:5000/api/v1/drivers"
        );
        setDriverProfile(profileResponse.data.data.driverProfile);
      } catch (err) {
        setError(
          err.response?.data?.message || "Error fetching dashboard data"
        );
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  // Assuming driverProfile is available here
  const { tripsCompleted = 0, rating } = driverProfile || {};
  const avgRating = rating ? rating.toFixed(1) : "N/A";
  const approvalStatus = "Approved"; // Hardcoded for now, but should come from API

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-heading">👋 Welcome Back, {user?.name || 'Driver'}!</h1> 

      {/* --- STATS GRID --- */}
      <div className="stats-grid">
        <div className="stat-card stat-total-rides">
          <h3 className="stat-label">Total Rides</h3>
          <p className="stat-value">{tripsCompleted}</p>
        </div>
        <div className="stat-card stat-approval">
          <h3 className="stat-label">Approval Status</h3>
          <p>
            {/* The badge class logic would be applied based on the actual status */}
            <span 
              className={`badge ${approvalStatus === 'Approved' ? 'badge-approved' : 'badge-pending'}`}
            >
              {approvalStatus}
            </span>
          </p>
        </div>
        <div className="stat-card stat-rating">
          <h3 className="stat-label">Average Rating</h3>
          <p className="stat-value">
            {avgRating} <span className="star-icon">⭐️</span>
          </p>
        </div>
      </div>

      {/* --- QUICK ACTIONS --- */}
      <div className="section-main">
        <h2>Quick Actions</h2>
        <p className="section-description">Manage your rides and profile efficiently.</p>
        <div className="actions">
          <Link to="/driver/create-ride" className="btn-primary-ride">
            🚗 Post a New Ride
          </Link>
          <Link to="/my-rides" className="btn-secondary">
            🗓️ View My Rides
          </Link>
        </div>
      </div>

      {/* Placeholder for future sections like 'Recent Trips' or 'Earnings' */}
      <div className="section-main">
        <h2>Driver Profile</h2>
        <p className="section-description">Keep your information up-to-date.</p>
        <div className="actions">
          <Link to="/profile" className="btn-secondary">
            📝 Edit Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;