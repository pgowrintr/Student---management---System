import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getResumes, uploadResume, deleteResume } from '../services/api';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileType, setFileType] = useState('resume');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const loadFiles = async () => {
    try {
      const res = await getResumes(user.id);
      setFiles(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { loadFiles(); }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) return;
    setLoading(true);
    setMessage('');
    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('file_type', fileType);
    try {
      await uploadResume(formData);
      setMessage('✅ File uploaded successfully!');
      setSelectedFile(null);
      loadFiles();
    } catch (err) {
      setMessage('❌ ' + (err.response?.data?.message || 'Upload failed'));
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this file?')) return;
    await deleteResume(id);
    loadFiles();
  };

  return (
    <div className="container py-4">
      <h3>Welcome, {user?.name} 👋</h3>
      <p className="text-muted">Student Dashboard</p>

      <div className="card p-4 my-4">
        <h5>Upload Resume / Certificate</h5>
        {message && <div className="alert alert-info py-2">{message}</div>}
        <form onSubmit={handleUpload} className="row g-2 align-items-center">
          <div className="col-auto">
            <select className="form-select" value={fileType} onChange={(e) => setFileType(e.target.value)}>
              <option value="resume">Resume</option>
              <option value="certificate">Certificate</option>
            </select>
          </div>
          <div className="col-auto">
            <input type="file" className="form-control" onChange={(e) => setSelectedFile(e.target.files[0])} />
          </div>
          <div className="col-auto">
            <button className="btn btn-primary" disabled={loading}>{loading ? 'Uploading...' : 'Upload'}</button>
          </div>
        </form>
      </div>

      <div className="card p-4">
        <h5>Your Uploaded Files</h5>
        {files.length === 0 && <p className="text-muted">No files uploaded yet.</p>}
        <ul className="list-group">
          {files.map((f) => (
            <li key={f.id} className="list-group-item d-flex justify-content-between align-items-center">
              <span>{f.file_type === 'certificate' ? '📜' : '📄'} {f.file_name}</span>
              <div>
                <a href={f.s3_url} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-primary me-2">View</a>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(f.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
