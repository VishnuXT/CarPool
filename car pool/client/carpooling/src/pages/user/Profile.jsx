import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import './Profile.css';

const ProfileSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email').required('Required'),
  phone: Yup.string().required('Phone number is required'),
});

const Profile = () => {
  const { user } = useAuth();
  const [driverProfile, setDriverProfile] = useState(null);
  const [initialValues, setInitialValues] = useState({
    name: '',
    email: '',
    phone: '',
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get('/auth/me');
        setInitialValues({
          name: data.data.user.name,
          email: data.data.user.email,
          phone: data.data.user.phone,
        });
        if (data.data.driverProfile) setDriverProfile(data.data.driverProfile);
      } catch {
        toast.error('Failed to fetch profile data');
      }
    };
    fetchProfile();
  }, [user]);

  const handleSubmit = async (values) => {
    try {
      await api.put(`/users/${user.id}`, values);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed');
    }
  };

  if (!initialValues.name) return <div className="loading">Loading...</div>;

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h1>My Profile</h1>

        <section className="profile-section">
          <h2>Personal Details</h2>

          <Formik
            initialValues={initialValues}
            validationSchema={ProfileSchema}
            onSubmit={handleSubmit}
            enableReinitialize
          >
            {({ isSubmitting }) => (
              <Form className="profile-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <Field name="name" type="text" className="input" />
                  <ErrorMessage name="name" component="div" className="error" />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <Field name="email" type="email" className="input" />
                  <ErrorMessage name="email" component="div" className="error" />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <Field name="phone" type="tel" className="input" />
                  <ErrorMessage name="phone" component="div" className="error" />
                </div>

                <button type="submit" disabled={isSubmitting} className="save-btn">
                  {isSubmitting ? 'Saving...' : 'Save Changes'}
                </button>
              </Form>
            )}
          </Formik>
        </section>

        {user?.role === 'driver' && (
          <section className="driver-section">
            <h2>Driver Information</h2>
            {driverProfile ? (
              <div className="driver-grid">
                <div>
                  <p className="label">License Number</p>
                  <p className="value">{driverProfile.licenseNumber}</p>
                </div>
                <div>
                  <p className="label">Car Model</p>
                  <p className="value">{driverProfile.carModel}</p>
                </div>
                <div>
                  <p className="label">Car Color</p>
                  <p className="value">{driverProfile.carColor}</p>
                </div>
                <div>
                  <p className="label">Plate Number</p>
                  <p className="value">{driverProfile.carPlateNumber}</p>
                </div>
                <div>
                  <p className="label">Seat Capacity</p>
                  <p className="value">{driverProfile.carCapacity}</p>
                </div>
                <div>
                  <p className="label">Approval Status</p>
                  <p className={`badge ${driverProfile.approved ? 'approved' : 'pending'}`}>
                    {driverProfile.approved ? 'Approved' : 'Pending Approval'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="no-driver">
                <p>No driver profile found</p>
                <button className="link-btn">Complete Driver Profile</button>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

export default Profile;
