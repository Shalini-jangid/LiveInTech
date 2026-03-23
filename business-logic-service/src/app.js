const express = require('express');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const registerService = require('./services/registerService');

dotenv.config();

const app = express();
app.use(express.json()); // Allow us to read JSON formats

// Connect our URL Routes to our code
app.use('/', authRoutes);
app.use('/', taskRoutes);

// This is our simple Map of Routes we tell the Gateway about!
const routesIKnow = [
    { method: 'POST', path: '/login', isPublic: true }, // Login needs to be public!
    { method: 'POST', path: '/tasks', isPublic: false }, // Creating task requires login!
    { method: 'GET', path: '/tasks', isPublic: false },
    { method: 'GET', path: '/tasks/:id', isPublic: false },
    { method: 'PUT', path: '/tasks/:id', isPublic: false },
    { method: 'DELETE', path: '/tasks/:id', isPublic: false }
];

const PORT = process.env.PORT || 3001;

// Turn the Server On!
app.listen(PORT, async () => {
    console.log("==========================================");
    console.log("Business Logic Microservice is LIVE!");
    console.log("Port: " + PORT);
    console.log("==========================================");
    
    // Right after turning on, tell Gateway what we can do!
    await registerService.registerRoutes(routesIKnow);
});
