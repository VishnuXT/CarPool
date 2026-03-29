import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { format, parseISO } from 'date-fns';
import './RideList.css';

const RidesList = () => {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRides = async () => {
      try {
        const { data } = await api.get('/rides');
        setRides(data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Error fetching rides');
      } finally {
        setLoading(false);
      }
    };

    fetchRides();
  }, []);

  if (loading) return <div className="status-msg">Loading rides...</div>;
  if (error) return <div className="status-msg error">Error: {error}</div>;

  return (
    <div className="rides-page">
      <h1 className="page-title">Available Rides</h1>

      <div className="rides-list">
        {rides.length > 0 ? (
          rides.map((ride) => (
            <div key={ride._id} className="ride-card">
              <div className="ride-main">
                <div className="ride-route">
                  <h2 className="ride-locations">
                    {ride.startLocation} <span className="arrow">→</span> {ride.endLocation}
                  </h2>
                  <p className="ride-driver">
                    👤 {ride.driver?.user?.name} &nbsp; 🚗 {ride.driver?.carModel}
                  </p>
                </div>

                <div className="ride-info">
                  <div className="ride-date">
                    <p>{format(parseISO(ride.departureTime), 'MMMM do, yyyy')}</p>
                    <span className="ride-time">
                      {format(parseISO(ride.departureTime), 'p')}
                    </span>
                  </div>

                  <div className="ride-seats">
                    <p>💺 {ride.availableSeats} seat{ride.availableSeats > 1 ? 's' : ''} left</p>
                  </div>

                  <div className="ride-price">${ride.pricePerSeat}</div>

                  {/* ✅ Navigate to ride details page */}
                  <button
                    className="details-btn"
                    onClick={() => navigate(`/rides/${ride._id}`)}
                  >
                    View details →
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-rides-msg">
            <p>No rides available.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RidesList;
