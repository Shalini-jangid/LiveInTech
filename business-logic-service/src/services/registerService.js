const axios = require('axios');

// This function runs automatically right after the server turns on
exports.registerRoutes = async (myRoutes) => {
    const gatewayServer = process.env.GATEWAY_URL || 'http://localhost:3000';
    const myOwnServer = process.env.SERVICE_URL || 'http://localhost:3001';
    
    try {
        console.log("Connecting to API Gateway...");
        
        // Push our routes to the gateway server
        await axios.post(gatewayServer + '/register', {
            serviceUrl: myOwnServer,
            routes: myRoutes
        });
        
        console.log("Great! API Gateway knows our routes now.");
        
    } catch (error) {
        console.log("Oops, could not connect to Gateway. Make sure it is running on Port 3000.");
    }
};
