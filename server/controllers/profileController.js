const { users, activities } = require('../utils/mockStore');

exports.getProfile = (req, res) => {
    const studentId = parseInt(req.params.id) || 1;

    // Find user in shared store
    const user = users.find(u => u.id === studentId);

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    res.json({
        ...user,
        cgpa: 8.7, // Mock academic data
        totalCredits: 45,
        attendance: 92.5,
        currentSemester: 5,
        semesters: [
            { id: 1, gpa: 8.5, credits: 20 },
            { id: 2, gpa: 8.6, credits: 22 },
        ]
    });
};

exports.getTimeline = (req, res) => {
    // Mock Timeline of Recent Activities
    res.json([
        { id: 1, title: 'Joined AI Club', date: '2026-01-20', type: 'Club' },
        { id: 2, title: 'Submitted Research Paper', date: '2026-01-15', type: 'Research' },
        { id: 3, title: 'Won Hackathon 2025', date: '2025-12-10', type: 'Hackathon' }
    ]);
};

exports.getNotifications = (req, res) => {
    res.json([
        { id: 1, message: 'Your "React Workshop" was approved!', isRead: false, date: '2026-01-25' },
        { id: 2, message: 'Please upload certificate for "Internship"', isRead: false, date: '2026-01-24' },
        { id: 3, message: 'New Hackathon event announced!', isRead: true, date: '2026-01-22' }
    ]);
};
