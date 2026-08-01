import React, { useEffect, useState } from 'react';
import { getStudents, deleteStudent, getReportSummary } from '../services/api';

export default function AdminDashboard() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [report, setReport] = useState(null);

  const loadStudents = async (q = '') => {
    const res = await getStudents({ search: q });
    setStudents(res.data.data);
  };

  const loadReport = async () => {
    const res = await getReportSummary();
    setReport(res.data);
  };

  useEffect(() => { loadStudents(); loadReport(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadStudents(search);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this student?')) return;
    await deleteStudent(id);
    loadStudents(search);
  };

  return (
    <div className="container py-4">
      <h3>Admin Dashboard 🛠️</h3>

      {report && (
        <div className="row my-4">
          <div className="col-md-3">
            <div className="card p-3 text-center">
              <h6 className="text-muted">Total Students</h6>
              <h2>{report.totalStudents}</h2>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSearch} className="d-flex gap-2 mb-3">
        <input className="form-control" placeholder="Search by name or email"
          value={search} onChange={(e) => setSearch(e.target.value)} />
        <button className="btn btn-primary">Search</button>
      </form>

      <div className="card p-3">
        <table className="table table-hover align-middle">
          <thead>
            <tr>
              <th>Name</th><th>Email</th><th>Department</th><th>Year</th><th>Phone</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.department || '-'}</td>
                <td>{s.year || '-'}</td>
                <td>{s.phone || '-'}</td>
                <td>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {students.length === 0 && (
              <tr><td colSpan="6" className="text-center text-muted">No students found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
