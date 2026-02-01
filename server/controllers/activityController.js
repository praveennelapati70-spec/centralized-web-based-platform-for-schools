const { activities } = require('../utils/mockStore');

exports.getStudentActivities = (req, res) => {
    // Return all activities (filtering can happen on frontend or here)
    res.json(activities);
};

exports.uploadActivity = (req, res) => {
    const { title, type, description, organizer, date, duration, credits, studentId } = req.body;
    const newActivity = {
        id: activities.length + 1,
        studentId: studentId ? parseInt(studentId) : 1, // Link to user
        title,
        type,
        organizer,
        description,
        status: 'pending',
        credits: credits || 0,
        duration,
        date: date || new Date().toISOString().split('T')[0]
    };
    activities.push(newActivity);
    res.status(201).json(newActivity);
};
