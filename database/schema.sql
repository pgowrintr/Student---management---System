-- Cloud Student Management System - MySQL Schema
-- Designed for Amazon RDS (MySQL 8.0)

CREATE DATABASE IF NOT EXISTS student_management;
USE student_management;

-- Students table (also used for Admin login via role column)
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    department VARCHAR(100),
    year INT,
    role ENUM('student', 'admin') DEFAULT 'student',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Resumes / Certificates table
CREATE TABLE IF NOT EXISTS resumes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    file_name VARCHAR(255) NOT NULL,
    file_type ENUM('resume', 'certificate') DEFAULT 'resume',
    s3_url VARCHAR(500) NOT NULL,
    uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

CREATE INDEX idx_students_email ON students(email);
CREATE INDEX idx_resumes_student_id ON resumes(student_id);

-- Default admin user (password: Admin@123 -> bcrypt hash, change after first login)
-- INSERT INTO students (name, email, password, role) VALUES
-- ('Admin', 'admin@college.edu', '$2a$10$replace_with_bcrypt_hash', 'admin');
