import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { FaMapMarkerAlt, FaCalendarAlt, FaUsers, FaDollarSign, FaArrowRight, FaCar } from 'react-icons/fa';
// Import the custom CSS file
import './CreateRide.css';

// --- Validation Schema ---
const CreateRideSchema = Yup.object().shape({
  startLocation: Yup.string().required('Start location is required'),
  endLocation: Yup.string().required('Destination is required'),
  departureTime: Yup.date()
    .min(new Date(), 'Departure time must be in the future')
    .required('Departure time is required'),
  availableSeats: Yup.number()
    .min(1, 'At least 1 seat required')
    .max(8, 'Max 8 seats allowed')
    .required('Number of seats is required'),
  pricePerSeat: Yup.number()
    .min(0, 'Price cannot be negative')
    .required('Price per seat is required'),
});

// --- Custom Input Component (for better structure) ---
const FormField = ({ icon: Icon, label, name, type = 'text', ...props }) => (
  <div className="form-field-group">
    <label htmlFor={name} className="form-label">
      <Icon className="label-icon" />
      {label}
    </label>
    <div className="input-wrapper">
      <Field
        name={name}
        type={type}
        className="form-input"
        {...props}
      />
      <ErrorMessage name={name} component="div" className="error-message" />
    </div>
  </div>
);

// --- Main Component ---
const CreateRide = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (values) => {
    setIsSubmitting(true);
    try {
      const userId = localStorage.getItem('id');
      if (!userId) {
        toast.error("User ID not found. Please login again.");
        navigate('/login');
        return;
      }

      const payload = { 
        ...values, 
        driver: userId,
        availableSeats: Number(values.availableSeats),
        pricePerSeat: Number(values.pricePerSeat),
      };

      const { data } = await api.post('/rides', payload);
      toast.success('🎉 Ride created successfully! Ready to roll.');
      navigate(`/rides/${data.data._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create ride. Please check your details.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="ride-creator-page-container">
      <div className="ride-creator-content">
        <div className="form-card">
          
          <h1 className="form-title">
            <FaCar className="title-icon" />
            Offer a New Ride
          </h1>

          <Formik
            initialValues={{
              startLocation: '',
              endLocation: '',
              departureTime: '',
              availableSeats: 1,
              pricePerSeat: 5.00,
            }}
            validationSchema={CreateRideSchema}
            onSubmit={handleSubmit}
          >
            {() => (
              <Form className="form-layout">
                
                {/* --- Route Section --- */}
                <div className="form-section section-route">
                    <h2 className="section-title">
                        <FaMapMarkerAlt className="section-icon" /> Route Details
                    </h2>
                    <div className="grid-2-cols">
                        <FormField
                            name="startLocation"
                            label="Start Location"
                            icon={FaMapMarkerAlt}
                            placeholder="e.g., Downtown, City A"
                        />
                        <FormField
                            name="endLocation"
                            label="Destination"
                            icon={FaArrowRight}
                            placeholder="e.g., Airport, City B"
                        />
                    </div>
                </div>

                {/* --- Time & Seats Section --- */}
                <div className="form-section">
                    <h2 className="section-title">
                        <FaCalendarAlt className="section-icon" /> Availability & Capacity
                    </h2>
                    <div className="grid-2-cols">
                        <FormField
                            name="departureTime"
                            label="Departure Date & Time"
                            icon={FaCalendarAlt}
                            type="datetime-local"
                        />
                        <FormField
                            name="availableSeats"
                            label="Available Seats"
                            icon={FaUsers}
                            type="number"
                            min="1"
                        />
                    </div>
                </div>

                {/* --- Pricing Section --- */}
                <div className="form-section section-price">
                    <h2 className="section-title">
                        <FaDollarSign className="section-icon" /> Pricing
                    </h2>
                    <FormField
                        name="pricePerSeat"
                        label="Price per Seat (in local currency)"
                        icon={FaDollarSign}
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="e.g., 5.00"
                    />
                </div>

                {/* --- Action Buttons --- */}
                <div className="form-actions">
                  <button
                    type="button"
                    onClick={() => navigate('/driver')}
                    className="btn btn-cancel"
                    disabled={isSubmitting}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner"></span>
                        Creating Ride...
                      </>
                    ) : (
                      <>
                        <FaCar className="btn-icon" />
                        Create Ride
                      </>
                    )}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default CreateRide;