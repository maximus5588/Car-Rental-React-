import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from './Footer'; 
import Header from './Header'; 

let bookings = [];

function FormPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    pickupDate: '',
    returnDate: '',
    carType: 'Sedan',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address.');
      return;
    }

    if (new Date(formData.pickupDate) > new Date(formData.returnDate)) {
      alert('Pickup date cannot be after return date.');
      return;
    }

    bookings.push(formData);
    alert('Booking submitted successfully!');
    setFormData({
      fullName: '',
      email: '',
      pickupDate: '',
      returnDate: '',
      carType: 'Sedan',
    });
  };

  const handleViewBookings = () => {
    navigate('/bookings');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundImage: 'url("/Form.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        fontFamily: 'Segoe UI, sans-serif',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Header />

      {/* Middle section takes all available space and centers form */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '20px',
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            padding: '40px',
            borderRadius: '12px',
            boxShadow: '0 0 25px rgba(4, 88, 198, 0.78)',
            width: '100%',
            maxWidth: '500px',
          }}
        >
          <h2 className="text-center mb-4">Car Rental Form</h2>

          {['fullName', 'email', 'pickupDate', 'returnDate'].map((field, idx) => (
            <div className="form-group mb-3" key={idx}>
              <label>{field.replace(/([A-Z])/g, ' $1')}</label>
              <input
                type={field.includes('Date') ? 'date' : 'text'}
                name={field}
                className="form-control"
                value={formData[field]}
                onChange={handleChange}
                required
                style={{
                  backgroundColor: 'rgba(255,255,255,0.8)',
                  border: 'none',
                  borderRadius: '6px',
                }}
              />
            </div>
          ))}

          <div className="form-group mb-4">
            <label>Car Type</label>
            <select
              name="carType"
              className="form-control"
              value={formData.carType}
              onChange={handleChange}
              required
              style={{
                backgroundColor: 'rgba(255,255,255,0.8)',
                border: 'none',
                borderRadius: '6px',
              }}
            >
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Hatchback">Hatchback</option>
              <option value="Convertible">Convertible</option>
            </select>
          </div>

          <button type="submit" className="btn btn-success w-100 mb-3">
            Book Now
          </button>
          <button
            type="button"
            onClick={handleViewBookings}
            className="btn btn-info w-100"
          >
            View My Bookings
          </button>
        </form>
      </div>

      <Footer />
    </div>
  );
}

export { bookings };
export default FormPage;
