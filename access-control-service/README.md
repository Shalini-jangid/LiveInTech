# Access Control Service

API Gateway and Access Control layer for the microservices architecture.

## Overview
- **Dynamic Route Registration:** Exposes `POST /register` to allow microservices to register their routes dynamically.
- **Proxy and Routing:** Once a module runs on specific routes, the Gateway directs incoming HTTP requests exactly matching those regular expressions to the microservice.
- **JWT Authorization:** Validates JSON Web Tokens if a route is not explicitly public. Strips headers or enhances auth before proxying downstream.

## Getting Started
1. `npm install`
2. `npm start`
