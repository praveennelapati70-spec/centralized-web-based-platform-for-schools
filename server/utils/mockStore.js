// Shared in-memory store
const users = [
    { id: 1, name: 'Alice Student', email: 'alice@university.edu', password: 'password', role: 'student', department: 'Computer Science', location: 'New York, USA', skills: ['Python', 'React'] },
    { id: 2, name: 'Dr. Bob Faculty', email: 'bob@university.edu', password: 'password', role: 'faculty', department: 'Computer Science', location: 'New York, USA', skills: ['Data Science'] }
];

const activities = [
    { id: 1, studentId: 1, title: 'Intl Conf on AI', type: 'Conference', date: '2025-12-01', status: 'approved', description: 'Presented paper on ML' },
    { id: 2, studentId: 1, title: 'React Workshop', type: 'Certification', date: '2026-01-10', status: 'pending', description: 'Completed Advanced React' }
];

module.exports = { users, activities };
