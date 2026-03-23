const axios = require('axios');

module.exports = async (req, res) => {
    // We saved this inside the auth middleware earlier
    const route = req.matchedRoute; 
    
    // Build the final destination URL (e.g. http://localhost:3001/tasks)
    const targetUrl = route.serviceUrl + req.originalUrl;
    
    try {
        // Send the exact same request forward to the Business Service using Axios
        const response = await axios({
            method: req.method,
            url: targetUrl,
            data: req.body, // Pass along any JSON body
            headers: {
                 'Authorization': req.headers['authorization'] // Keep the token
            },
            // Tell Axios not to crash if Business Server returns 400 or 500
            validateStatus: () => true 
        });

        // We got an answer back! Pass it exactly to the user.
        res.status(response.status).json(response.data);
        
    } catch (error) {
        console.log("Failed to talk to Business Service:", error.message);
        res.status(500).json({ message: "Error: Business Service is down!" });
    }
};
