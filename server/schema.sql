-- Users Table (Student, Faculty, Admin)
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL, -- Added password
    role VARCHAR(20) CHECK (role IN ('student', 'faculty', 'admin')),
    department VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Academic Records (CGPA, Attendance, etc.)
CREATE TABLE IF NOT EXISTS academic_records (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES users(id),
    current_cgpa DECIMAL(4, 2),
    total_credits INTEGER,
    attendance_percentage DECIMAL(5, 2),
    current_semester INTEGER,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Activities Table (Enhanced)
CREATE TABLE IF NOT EXISTS activities (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES users(id),
    title VARCHAR(200) NOT NULL,
    type VARCHAR(50) NOT NULL, -- Workshop, Course, Competition, Club, Volunteering, Hackathon, Intern, Research, Sports, Leadership
    organizer VARCHAR(150), -- New Field
    date_achieved DATE,
    duration VARCHAR(50), -- New Field (e.g., "2 weeks", "3 days")
    description TEXT,
    proof_url VARCHAR(255),
    credits_earned INTEGER DEFAULT 0, -- New Field
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'revision')), -- Added revision
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Verifications Table
CREATE TABLE IF NOT EXISTS verifications (
    id SERIAL PRIMARY KEY,
    activity_id INTEGER REFERENCES activities(id),
    faculty_id INTEGER REFERENCES users(id),
    comments TEXT,
    action_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Data
INSERT INTO users (name, email, password_hash, role, department) VALUES 
('Alice Student', 'alice@university.edu', 'mockhash123', 'student', 'Computer Science'),
('Dr. Bob Faculty', 'bob@university.edu', 'mockhash123', 'faculty', 'Computer Science'),
('Charlie Admin', 'admin@university.edu', 'mockhash123', 'admin', 'Administration')
ON CONFLICT (email) DO NOTHING;

INSERT INTO academic_records (student_id, current_cgpa, total_credits, attendance_percentage, current_semester) VALUES
(1, 8.7, 45, 92.5, 5);
