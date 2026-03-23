# Microservices Architecture Task

This is an end-to-end example implementing:
1. **Access Control Service:** API Gateway and IAM validator
2. **Business Logic Service:** Example Domain-Driven Service featuring dynamic runtime route registration.

## Requirements
- Node.js
- MySQL

## Usage
1. Setup MySQL matching connection parameters in `business-logic-service/src/database/connection.js` or provide a `.env` file.
2. Run `npm install` inside both `access-control-service` and `business-logic-service`.
3. Start Gateway (`cd access-control-service && npm start`).
4. Start Business Module (`cd business-logic-service && npm start`).
5. Open Postman or API client. `POST http://localhost:3000/login` with `{"username":"admin", "password":"admin"}`
6. Request authenticated resources on `http://localhost:3000/tasks` using Bearer Auth!
