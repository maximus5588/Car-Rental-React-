import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookings } from './FormPage';

function BookingsPage() {
  const [bookingList, setBookingList] = useState(bookings);
  const [editIndex, setEditIndex] = useState(null);
  const [editForm, setEditForm] = useState({
    fullName: '',
    email: '',
    pickupDate: '',
    returnDate: '',
    carType: 'Sedan',
  });

  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/formPage');
  };

  const handleLogout = () => {
    navigate('/loginForm');
  };

  const handleDelete = (index) => {
    const updatedBookings = bookingList.filter((_, i) => i !== index);
    bookings.splice(0, bookings.length, ...updatedBookings);
    setBookingList(updatedBookings);
    if (editIndex === index) setEditIndex(null);
  };

  const handleDeleteAll = () => {
    if (window.confirm("Are you sure you want to delete all bookings?")) {
      bookings.splice(0, bookings.length); 
      setBookingList([]); 
      setEditIndex(null);
    }
  };

  const handleEditClick = (index) => {
    setEditIndex(index);
    setEditForm({ ...bookingList[index] });
  };

  const handleSave = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(editForm.email)) {
      alert('Please enter a valid email address.');
      return;
    }

    if (new Date(editForm.pickupDate) > new Date(editForm.returnDate)) {
      alert('Pickup date cannot be after return date.');
      return;
    }

    const updatedBookings = [...bookingList];
    updatedBookings[editIndex] = editForm;
    bookings.splice(0, bookings.length, ...updatedBookings);
    setBookingList(updatedBookings);
    setEditIndex(null);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundImage: 'url("/book.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        fontFamily: 'Segoe UI, sans-serif',
        color: 'white',
        padding: '20px',
      }}
    >
      <div className="d-flex justify-content-between mb-3">
        <button className="btn btn-secondary" onClick={handleBack}>
          &larr; Back to Form
        </button>
        <div>
          <button className="btn btn-danger me-2" onClick={handleDeleteAll}>
            Delete All
          </button>
          <button className="btn btn-outline-light" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <h2 className="text-center mb-4">My Bookings</h2>

      {bookingList.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-dark table-bordered table-striped">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Pickup Date</th>
                <th>Return Date</th>
                <th>Car Type</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookingList.map((booking, index) => (
                <tr key={index}>
                  {editIndex === index ? (
                    <>
                      <td>
                        <input
                          type="text"
                          name="fullName"
                          value={editForm.fullName}
                          onChange={(e) =>
                            setEditForm({ ...editForm, fullName: e.target.value })
                          }
                          className="form-control"
                        />
                      </td>
                      <td>
                        <input
                          type="email"
                          name="email"
                          value={editForm.email}
                          onChange={(e) =>
                            setEditForm({ ...editForm, email: e.target.value })
                          }
                          className="form-control"
                        />
                      </td>
                      <td>
                        <input
                          type="date"
                          name="pickupDate"
                          value={editForm.pickupDate}
                          onChange={(e) =>
                            setEditForm({ ...editForm, pickupDate: e.target.value })
                          }
                          className="form-control"
                        />
                      </td>
                      <td>
                        <input
                          type="date"
                          name="returnDate"
                          value={editForm.returnDate}
                          onChange={(e) =>
                            setEditForm({ ...editForm, returnDate: e.target.value })
                          }
                          className="form-control"
                        />
                      </td>
                      <td>
                        <select
                          name="carType"
                          value={editForm.carType}
                          onChange={(e) =>
                            setEditForm({ ...editForm, carType: e.target.value })
                          }
                          className="form-control"
                        >
                          <option value="Sedan">Sedan</option>
                          <option value="SUV">SUV</option>
                          <option value="Hatchback">Hatchback</option>
                          <option value="Convertible">Convertible</option>
                        </select>
                      </td>
                      <td>
                        <button className="btn btn-success btn-sm me-2" onClick={handleSave}>
                          Save
                        </button>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => setEditIndex(null)}
                        >
                          Cancel
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{booking.fullName}</td>
                      <td>{booking.email}</td>
                      <td>{booking.pickupDate}</td>
                      <td>{booking.returnDate}</td>
                      <td>{booking.carType}</td>
                      <td>
                        <button
                          className="btn btn-primary btn-sm me-2"
                          onClick={() => handleEditClick(index)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(index)}
                        >
                          Delete
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default BookingsPage;
