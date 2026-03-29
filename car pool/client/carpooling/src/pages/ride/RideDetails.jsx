import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { format, parseISO, isBefore } from "date-fns";
import { toast } from "react-toastify";
import "./style.css";

const RideDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [ride, setRide] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isBooking, setIsBooking] = useState(false);

  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");

  // Check role from localStorage
  const isDriver = localStorage.getItem("role") === "driver";

  useEffect(() => {
    const fetchRide = async () => {
      try {
        const { data } = await api.get(`/rides/${id}`);
        setRide(data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Error fetching ride details");
      } finally {
        setLoading(false);
      }
    };

    fetchRide();
  }, [id]);

  const handleBookRide = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (!pickupLocation.trim() || !dropoffLocation.trim()) {
      toast.error("Please enter both pickup and dropoff locations.");
      return;
    }

    const rideDeparture = parseISO(ride.departureTime);
    const currentTime = new Date();

    if (isBefore(rideDeparture, currentTime)) {
      toast.error("This ride has already departed and cannot be booked.");
      return;
    }

    setIsBooking(true);
    try {
      await api.post(`/rides/${id}/book`, {
        pickupLocation,
        dropoffLocation,
      });
      toast.success("Ride booked successfully!");
      const { data } = await api.get(`/rides/${id}`);
      setRide(data.data);
      setPickupLocation("");
      setDropoffLocation("");
    } catch (error) {
      toast.error(error.response?.data?.message || "Booking failed");
    } finally {
      setIsBooking(false);
    }
  };

  if (loading)
    return <div className="ride-loading">Loading ride details...</div>;
  if (error) return <div className="ride-error">Error: {error}</div>;
  if (!ride) return <div className="ride-error">Ride not found</div>;

  const isPassenger = ride.passengers.some(
    (passenger) => passenger.user?._id === user?.id
  );

  const isRideInPast = isBefore(parseISO(ride.departureTime), new Date());

  return (
    <div className="ride-container">
      <div className="ride-card">
        <div className="ride-header">
          <div>
            <h1>
              {ride.startLocation} → {ride.endLocation}
            </h1>
            <p>{format(parseISO(ride.departureTime), "PPPPp")}</p>
          </div>
          <span className="seats-badge">
            {ride.availableSeats} seat{ride.availableSeats !== 1 ? "s" : ""}{" "}
            available
          </span>
        </div>

        <div className="ride-details">
          <div>
            <h2>Driver Information</h2>
            <div className="ride-info">
              <p>
                <strong>Name:</strong> {ride.driver?.user?.name}
              </p>

              <p>
                <strong>Phone Number:</strong> {ride.driver?.user?.phone}
              </p>
              <p>
                <strong>Car Model:</strong> {ride.driver?.carModel}
              </p>
              <p>
                <strong>Car Color:</strong> {ride.driver?.carColor}
              </p>
            </div>
          </div>
          <div>
            <h2>Ride Details</h2>
            <div className="ride-info">
              <p>
                <strong>Departure:</strong> {ride.startLocation}
              </p>
              <p>
                <strong>Destination:</strong> {ride.endLocation}
              </p>
              <p>
                <strong>Price per seat:</strong> ${ride.pricePerSeat}
              </p>
              <p>
                <strong>Status:</strong> {ride.status}
              </p>
            </div>
          </div>
        </div>

        {ride.passengers.length > 0 && (
          <div className="ride-passengers">
            <h2>Passengers</h2>
            {ride.passengers.map((passenger, index) => (
              <div key={index} className="ride-passenger">
                <div>
                  <p>{passenger.user?.name || "Unknown"}</p>
                  <p className="ride-subtext">
                    {passenger.pickupLocation} → {passenger.dropoffLocation}
                  </p>
                </div>
                <span className="ride-subtext">{passenger.status}</span>
              </div>
            ))}
          </div>
        )}

        <div className="ride-actions">
          {!isDriver &&
            !isPassenger &&
            ride.availableSeats > 0 &&
            !isRideInPast && (
              <>
                <div className="location-inputs">
                  <label>
                    Pickup Location:
                    <input
                      type="text"
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      placeholder="Enter pickup location"
                    />
                  </label>

                  <label>
                    Dropoff Location:
                    <input
                      type="text"
                      value={dropoffLocation}
                      onChange={(e) => setDropoffLocation(e.target.value)}
                      placeholder="Enter dropoff location"
                    />
                  </label>
                </div>
                <button
                  onClick={handleBookRide}
                  disabled={
                    isBooking ||
                    !pickupLocation.trim() ||
                    !dropoffLocation.trim()
                  }
                  className="book-btn"
                >
                  {isBooking ? "Booking..." : "Book This Ride"}
                </button>
              </>
            )}

          {isRideInPast && (
            <div className="booked-status">This ride has already departed.</div>
          )}

          {isPassenger && (
            <span className="booked-status">You're booked on this ride</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default RideDetails;
