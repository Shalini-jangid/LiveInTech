# Comprehensive Guide: How It Works & Testing

This document breaks down the microservices architecture, how the code functions step-by-step, and how to verify all the system requirements.

---

## 1. How The System Works

The system is split into two independent services:

### A. Access Control Service (API Gateway)
- **Role:** The entry point for all client requests (from browsers, Postman, etc.).
- **Dynamic Registry:** Exposes a `POST /register` endpoint. Any active microservice tells the gateway: *"Hey, I am active at port 3001, and I handle these specific routes like `/login` and `/tasks`."* 
- **The Route Registry System:** In `src/services/routeRegistryService.js`, the gateway takes paths like `/tasks/:id` and translates them into matching Regular Expressions to detect when users attempt to hit them dynamically.
- **Middleware & Proxy:** In `src/middleware/authMiddleware.js`, it performs two crucial checks:
  1. Does the requested route exist in the registry? If not -> `404 Not Found`.
  2. Is it public? If not, it looks for the `Authorization: Bearer <token>` header. If missing/invalid -> `401 Unauthorized`.
- **The Proxy:** If all checks pass, `src/proxy/proxyHandler.js` takes over and forwards the exact request using `axios` directly to the Business Logic service, passing along the results seamlessly.

### B. Business Logic Service (Domain Microservice)
- **Role:** Handles data processing, MySQL database interactions, and business rules.
- **Initialization:** When it starts (`src/app.js`), it verifies the database table `tasks` exists using its custom pool connection.
- **Auto-Registration:** Once started via `npm start`, it utilizes `axios` in `src/services/registerService.js` to shoot a request to the Gateway on Port 3000 saying `"Please register my routes"`.
- **Endpoints:** Controls user login (generates JWT token) and full Task CRUD operations decoupled from the Gateway layer.

---

## 2. Step-By-Step Startup Flow

1. You start the **Access Control Service** on Port 3000. It wakes up and waits securely.
2. You start the **Business Logic Service**. 
3. The Business Logic connects to `MySQL` and creates the Schema if needed.
4. Business Logic successfully binds to Port 3001.
5. Business Logic executes an internal POST payload containing all active APIs `[/tasks, /login, /tasks/:id]` -> straight to Gateway's `/register`.
6. Whenever the frontend calls the Gateway (`http://localhost:3000/tasks`), the gateway validates the security and forwards it perfectly to `http://localhost:3001/tasks`.

---

## 3. How to Test The Code

Since `npm` requires terminal setup, run these steps in your machine environment:

### Step 1: Initialization
1. Ensure your local MySQL server is running properly on port 3306. Update `DB_PASSWORD` or `DB_USER` if necessary inside `business-logic-service/.env`.
2. Open **two independent terminal windows**.
3. **Terminal 1:** 
   ```bash
   cd microservices-task/access-control-service
   npm install
   npm start
   ```
4. **Terminal 2:** 
   ```bash
   cd microservices-task/business-logic-service
   npm install
   npm start
   ```
   *(Ensure Terminal 2 outputs "Successfully registered routes with API Gateway".)*

### Step 2: Testing Scenarios

You can use the below flow to test the system manually using any API client:

#### Test 1: Obtain a Token
- **Action:** Send a `POST` request to `http://localhost:3000/login` with JSON body:
  `{ "username": "admin", "password": "admin" }`
- **Expected Result:** A `200 OK` JSON response containing the `"token": "eyJh..."` string. Copy this Token.

#### Test 2: Unauthenticated Attempt (401 Unauthorized)
- **Action:** Send a `GET` request to `http://localhost:3000/tasks` without any Headers.
- **Expected Result:** The Gateway intercepts it. It refuses to proxy and immediately returns `401 Unauthorized: No token provided`.

#### Test 3: Authenticated Request
- **Action:** Send a `POST` request to `http://localhost:3000/tasks`.
  - Add Header `Authorization: Bearer <paste_token_here>`
  - Add JSON body: `{ "title": "Buy Groceries", "description": "Milk and Eggs" }`
- **Expected Result:** The Gateway validates the Token, proxies the request to Business Service which inserts it into MySQL, and responds with `201 Created` returning the new Task ID. 

#### Test 4: Accessing Unregistered Route (404 Not Found)
- **Action:** Send a `GET` request to `http://localhost:3000/random-endpoint`
- **Expected Result:** The Gateway checks its Registry, fails to match it against Business Logic arrays, and immediately throws `404 Route not found in registry.` This protects your internal architecture from leaking.
