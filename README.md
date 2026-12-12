# 🛒 eKart - Microservices-Based E-Commerce Platform

eKart is a full-stack e-commerce application built using a microservices architecture. The project demonstrates service decomposition, API Gateway routing, JWT-based authentication, inter-service communication, fault tolerance, and a modern React frontend.

## 🚀 Features

### Customer Features
- User Registration & Login
- JWT-based Authentication & Authorization
- Browse Products
- View Product Details
- Add Products to Cart
- Manage Shopping Cart
- Place Orders
- View Order History
- Manage Payment Cards

### System Features
- API Gateway Routing
- Secure Token Validation
- Service Isolation
- Centralized Configuration
- Exception Handling
- Logging and Monitoring Support
- Circuit Breaker Implementation for Payment Service

---

## 🏗️ Architecture

```
Frontend (React + TypeScript)
            |
            ▼
      API Gateway
            |
 -------------------------------------------------
 |            |            |          |          |
 ▼            ▼            ▼          ▼          ▼
ProductMS  CustomerMS  CartMS   PaymentMS   Config Server
```

### Microservices

| Service | Responsibility |
|----------|---------------|
| ProductMS | Product catalogue management |
| CustomerMS | Customer registration, login and orders |
| CustomerCartMS | Cart management |
| PaymentMS | Card management and payment processing |
| EkartGateway | Routing and JWT authentication |
| Config Server | Centralized configuration management |

---

## 🛠️ Technology Stack

### Backend
- Java
- Spring Boot
- Spring Cloud Gateway
- Spring Data JPA
- Spring Validation
- Spring AOP
- JWT Authentication
- Maven
- MySQL

### Frontend
- React
- TypeScript
- Vite
- Axios
- Context API
- CSS

### Other Tools
- Git
- GitHub
- Postman

---

## 📂 Project Structure

```text
ekart
│
├── backend ekart
│   ├── CustomerMS
│   ├── CustomerCartMS
│   ├── ProductMS
│   ├── PaymentMS
│   └── EkartGateway
│
└── frontend ekart
    └── ekart-frontend
```

---

## 🔐 Authentication Flow

1. User logs in through the frontend.
2. CustomerMS validates credentials.
3. JWT token is generated.
4. Frontend stores the token.
5. Every secured request includes the JWT token.
6. API Gateway validates the token before forwarding requests.
7. Request reaches the target microservice.

---

## 💳 Payment Workflow

1. User proceeds to checkout.
2. Order details are submitted.
3. PaymentMS validates card information.
4. Payment transaction is processed.
5. Order status is updated.
6. User receives confirmation.

---

## 🛒 Cart Workflow

1. Browse products.
2. Add product to cart.
3. Cart service stores selected products.
4. Cart total is calculated.
5. User places order from cart.
6. Payment and order services complete the purchase.

---

## ⚙️ Running the Application

### Backend Services

For each microservice:

```bash
cd <service-name>
mvn spring-boot:run
```

Example:

```bash
cd ProductMS
mvn spring-boot:run
```

Start all required services before launching the frontend.

---

### Frontend

```bash
cd frontend ekart/ekart-frontend

npm install

npm run dev
```

Application will start on:

```text
http://localhost:5173
```

---

## 📸 Screens Included

- Login Page
- Registration Page
- Product Listing
- Product Details
- Shopping Cart
- Checkout Page
- Order History
- Customer Profile

---

## 🌟 Key Concepts Demonstrated

- Microservices Architecture
- API Gateway Pattern
- JWT Authentication
- Service-to-Service Communication
- DTO Pattern
- Repository Pattern
- Exception Handling
- Aspect-Oriented Programming (AOP)
- Circuit Breaker Pattern
- Full Stack Development
- React Context API State Management

---

## 🎯 Learning Outcomes

This project was developed to gain hands-on experience with:

- Spring Boot Microservices
- Secure REST API Development
- Distributed Application Design
- Frontend-Backend Integration
- Authentication and Authorization
- Payment Processing Workflows
- Modern React Development

---
