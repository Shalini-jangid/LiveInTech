const jwt = require('jsonwebtoken');
const routeRegistryService = require('../services/routeRegistryService');

module.exports = (req, res, next) => {
    // 1. Get the path the user wants (e.g., /tasks)
    let path = req.originalUrl.split('?')[0]; // Remove query like ?age=20
    
    // 2. Ask our registry if this path exists
    const matchedRoute = routeRegistryService.matchRoute(req.method, path);
    
    // 3. If it doesn't exist, block the request completely
    if (!matchedRoute) {
        return res.status(404).json({ message: "Error: Route not found locally" });
    }

    // Save it for the proxy handler to use later
    req.matchedRoute = matchedRoute;

    // 4. If the route is marked public (like /login), skip the security check
    if (matchedRoute.isPublic) {
        return next();
    }

    // 5. SECURE ROUTE CHECK: Look for the Authorization Header
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json({ message: "Error: No security token provided!" });
    }

    // The header looks like "Bearer eyJhbGci..."
    // We only want the second part (the token itself)
    const token = authHeader.split(' ')[1];

    try {
        // 6. Verify if the token is valid and created by us
        const secretKey = process.env.JWT_SECRET || 'supersecretkey';
        const decodedUser = jwt.verify(token, secretKey);
        
        req.user = decodedUser; // Save user data for later
        next(); // Move to the proxy
        
    } catch (err) {
        // Token was invalid or expired
        return res.status(401).json({ message: "Error: Token is invalid or expired!" });
    }
};
