const express = require('express');
const dotenv = require('dotenv');
const registerRoutes = require('./routes/registerRoutes');
const proxyHandler = require('./proxy/proxyHandler');
const authMiddleware = require('./middleware/authMiddleware');

dotenv.config();

const app = express();
app.use(express.json());

// Routes for gateway itself
app.use('/', registerRoutes);

// For all other requests, attempt to forward to registered microservices
// Need to check auth for protected routes
app.use('*', authMiddleware, proxyHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Access Control Service running on port ${PORT}`);
});
