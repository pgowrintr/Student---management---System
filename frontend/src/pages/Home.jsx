import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="container text-center py-5">
      <h1 className="display-5 fw-bold mb-3">Cloud Student Management System</h1>
      <p className="lead text-muted mb-4">
        A full-stack, cloud-native application to manage student registrations, profiles,
        resumes and certificates — built with React, Node.js, MySQL and deployed on AWS.
      </p>
      <div className="d-flex justify-content-center gap-3">
        <Link to="/register" className="btn btn-primary btn-lg">Get Started</Link>
        <Link to="/login" className="btn btn-outline-primary btn-lg">Login</Link>
      </div>

      <div className="row mt-5">
        <div className="col-md-4">
          <div className="card p-4 h-100">
            <h5>📋 Student Module</h5>
            <p className="text-muted small">Register, manage profile, upload resumes & certificates.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-4 h-100">
            <h5>🛠️ Admin Module</h5>
            <p className="text-muted small">Search, manage, and generate reports on all students.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-4 h-100">
            <h5>☁️ Cloud Native</h5>
            <p className="text-muted small">Deployed on AWS with EC2, RDS, S3, Docker & Kubernetes.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
