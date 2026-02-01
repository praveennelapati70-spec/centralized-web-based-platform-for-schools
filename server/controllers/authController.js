const { users } = require('../utils/mockStore');

// Mock In-Memory User Store (synced with schema seeds essentially)
// In real app, query DB


exports.register = (req, res) => {
    const { name, email, password, department, role } = req.body;
    // Simple mock registration
    if (users.find(u => u.email === email)) {
        return res.status(400).json({ message: 'User already exists' });
    }
    const newUser = {
        id: users.length + 1,
        name,
        email,
        password, // In real app, hash this!
        role: role || 'student',
        department,
        location: 'Campus',
        skills: []
    };
    users.push(newUser);
    res.status(201).json({ message: 'User registered successfully', user: newUser });
};

exports.login = (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Return simple user object (In real app, return JWT)
    res.json({
        message: 'Login successful',
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            department: user.department
        }
    });
};
