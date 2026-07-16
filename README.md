# E-commerce Website

Full-stack e-commerce application built with Spring Boot, React and MySQL.

## Technologies

### Backend
- Java 17
- Spring Boot 3
- Spring Security
- JWT Authentication
- Spring Data JPA
- Maven
- MySQL

### Frontend
- React
- Vite
- Axios
- React Router
- Tailwind CSS

### Deployment
- Docker
- Docker Compose


## Project Structure

```
ecommerce-project
│
├── docker-compose.yaml
│
├── ecommerce-backend
│   ├── Dockerfile
│   ├── pom.xml
│   └── src
│
└── ecommerce-frontend
    ├── Dockerfile
    ├── package.json
    └── src
```


# Features

## User

- Register account
- Login with JWT authentication
- View product list
- View product details
- Add product to cart
- Update cart quantity
- Create orders
- View order history
- Update profile


## Admin

- Admin dashboard
- Manage products
- Manage categories
- Manage users
- Manage orders
- Update order status
- CRUD operations


# Run Application with Docker

## Requirements

Install:

- Docker Desktop
- Docker Compose


## Start application

Clone repository:

```bash
git clone <repository-url>
```

Go to project folder:

```bash
cd ecommerce-project
```

Build and run:

```bash
docker compose up --build
```


The application will start:

Frontend:

```
http://localhost:5173
```

Backend API:

```
http://localhost:8080
```


MySQL:

```
Host: localhost
Port: 3306
Database: ecommerce_db
Username: root
Password: root
```


# Stop Application

Stop containers:

```bash
docker compose down
```


Remove containers and database volume:

```bash
docker compose down -v
```


# Docker Services

## MySQL

Container:

```
ecommerce-mysql
```

Port:

```
3306
```


## Backend

Container:

```
ecommerce-backend
```

Port:

```
8080
```


## Frontend

Container:

```
ecommerce-frontend
```

Port:

```
5173
```


# Backend Configuration

Database configuration:

```properties
spring.datasource.url=jdbc:mysql://mysql:3306/ecommerce_db
spring.datasource.username=root
spring.datasource.password=root

spring.jpa.hibernate.ddl-auto=update
```


# Authentication

The application uses JWT authentication.

Authentication flow:

```
Login
  |
  |
Generate JWT Token
  |
  |
Send Token With Request Header
  |
  |
Access Protected APIs
```


# API Modules

Backend provides APIs for:

- Authentication
- Users
- Products
- Categories
- Cart
- Orders
- Admin Management


# Database

Database is automatically created when running Docker Compose.

Hibernate automatically updates tables using:

```properties
spring.jpa.hibernate.ddl-auto=update
```


# Author

Quoc Vy

Java Backend Developer
