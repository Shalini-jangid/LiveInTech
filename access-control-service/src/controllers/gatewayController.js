const routeRegistryService = require('../services/routeRegistryService');

exports.registerService = (req, res) => {
    const serviceUrl = req.body.serviceUrl;
    const routes = req.body.routes;
    
    // Quick safety check
    if (!serviceUrl || !routes) {
        return res.status(400).json({ message: "Missing serviceUrl or routes" });
    }

    // Tell the registry to save this data
    routeRegistryService.register(serviceUrl, routes);
    
    console.log("Success! Registered " + routes.length + " routes for " + serviceUrl);
    
    // Tell the Business Service it worked!
    res.json({ message: "Routes added to the Gateway successfully!" });
};
