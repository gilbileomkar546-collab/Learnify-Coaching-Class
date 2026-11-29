CREATE DATABASE IF NOT EXISTS learnify_db;
USE learnify_db;

-- Hibernate creates and updates these tables from the matching JPA entities.
-- This reference schema lists the main entities and relationships for the project.

CREATE TABLE IF NOT EXISTS users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  role VARCHAR(20) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS courses (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(80),
  duration_months INT NOT NULL,
  fees DECIMAL(10,2) NOT NULL,
  total_seats INT NOT NULL,
  description VARCHAR(1000),
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS batches (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(80) NOT NULL,
  course_id BIGINT NOT NULL,
  faculty_id BIGINT,
  start_time VARCHAR(20) NOT NULL,
  end_time VARCHAR(20) NOT NULL,
  capacity INT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  CONSTRAINT fk_batch_course FOREIGN KEY (course_id) REFERENCES courses(id),
  CONSTRAINT fk_batch_faculty FOREIGN KEY (faculty_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS admissions (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  student_id BIGINT NOT NULL,
  course_id BIGINT NOT NULL,
  batch_id BIGINT,
  status VARCHAR(20) NOT NULL,
  applied_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  remarks VARCHAR(500),
  fee_status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
  CONSTRAINT fk_admission_student FOREIGN KEY (student_id) REFERENCES users(id),
  CONSTRAINT fk_admission_course FOREIGN KEY (course_id) REFERENCES courses(id),
  CONSTRAINT fk_admission_batch FOREIGN KEY (batch_id) REFERENCES batches(id)
);

CREATE TABLE IF NOT EXISTS attendance (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  batch_id BIGINT NOT NULL,
  student_id BIGINT NOT NULL,
  marked_by BIGINT NOT NULL,
  attendance_date DATE NOT NULL,
  present BOOLEAN NOT NULL,
  marked_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT uk_attendance_batch_student_date UNIQUE (batch_id, student_id, attendance_date),
  CONSTRAINT fk_attendance_batch FOREIGN KEY (batch_id) REFERENCES batches(id),
  CONSTRAINT fk_attendance_student FOREIGN KEY (student_id) REFERENCES users(id),
  CONSTRAINT fk_attendance_faculty FOREIGN KEY (marked_by) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS fee_records (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  student_id BIGINT NOT NULL,
  admission_id BIGINT,
  amount DECIMAL(10,2) NOT NULL,
  payment_mode VARCHAR(30) NOT NULL,
  reference_no VARCHAR(100),
  paid_on DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  remarks VARCHAR(500),
  CONSTRAINT fk_fee_student FOREIGN KEY (student_id) REFERENCES users(id),
  CONSTRAINT fk_fee_admission FOREIGN KEY (admission_id) REFERENCES admissions(id)
);
