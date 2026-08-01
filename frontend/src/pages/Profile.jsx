import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateStudent } from '../services/api';

export default function Profile() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '', phone: '', department: '', year: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await updateStudent(user.id, form);
      const token = localStorage.getItem('token');
      login({ ...user, name: res.data.data.name }, token);
      setMessage('✅ Profile updated successfully!');
    } catch (err) {
      setMessage('❌ ' + (err.response?.data?.message || 'Update failed'));
    }
  };

  return (
    <div className="container py-4">
      <div className="card p-4 mx-auto" style={{ maxWidth: 500 }}>
        <h4 className="mb-3">My Profile</h4>
        {message && <div className="alert alert-info py-2">{message}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input name="name" className="form-control" value={form.name} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">Phone</label>
            <input name="phone" className="form-control" value={form.phone} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">Department</label>
            <input name="department" className="form-control" value={form.department} onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label className="form-label">Year</label>
            <input type="number" name="year" className="form-control" value={form.year} onChange={handleChange} />
          </div>
          <button className="btn btn-primary w-100">Update Profile</button>
        </form>
      </div>
    </div>
  );
}
