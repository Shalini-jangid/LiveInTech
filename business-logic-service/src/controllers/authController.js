const jwt = require('jsonwebtoken');

exports.login = (req, res) => {
    const { username, password } = req.body;
    
    // Hardcoded user for task requirements
    if (username === 'admin' && password === 'admin') {
         const token = jwt.sign({ id: 1, username: 'admin' }, process.env.JWT_SECRET || 'supersecretkey', { expiresIn: '1h' });
         return res.status(200).json({ token });
    }
    
    res.status(401).json({ error: 'Invalid credentials' });
};
