let registry = []; // This array stores all the connected routes

// 1. Save new routes here
exports.register = (serviceUrl, routes) => {
    // Remove old routes for this service first, so we don't have duplicates
    registry = registry.filter(route => route.serviceUrl !== serviceUrl);
    
    // Add the new routes to our list
    for (let route of routes) {
        registry.push({
            serviceUrl: serviceUrl,
            method: route.method.toUpperCase(),
            path: route.path,
            isPublic: route.isPublic || false
        });
    }
};

// 2. Find if a requested route exists in our list
exports.matchRoute = (requestMethod, requestPath) => {
    requestMethod = requestMethod.toUpperCase();
    
    for (let route of registry) {
         // Step A: Check if HTTP Method (GET/POST) is same
         if (route.method !== requestMethod) continue;
         
         // Step B: Break paths into pieces (e.g., "/tasks/5" -> ["", "tasks", "5"])
         const routePieces = route.path.split('/');
         const requestPieces = requestPath.split('/');
         
         // Step C: If length is different, it's not a match (e.g., "/tasks" vs "/tasks/5")
         if (routePieces.length !== requestPieces.length) continue;
         
         // Step D: Compare piece by piece
         let isMatch = true;
         for (let i = 0; i < routePieces.length; i++) {
             // If the route piece is a variable like ":id", it matches any number/text
             if (routePieces[i].startsWith(':')) {
                 continue; 
             }
             
             // If the words don't exactly match (like "tasks" !== "users")
             if (routePieces[i] !== requestPieces[i]) {
                 isMatch = false; 
                 break;
             }
         }
         
         // If everything matched perfectly, return this route!
         if (isMatch) return route;
    }
    
    return null; // Route not found
};
