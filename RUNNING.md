# FashionHub Retail Management System - Running Guide

This guide details how to set up and run the FashionHub Retail Management System on your local machine.

## Prerequisites

Ensure you have the following installed:
- **Java 17** or higher
- **Maven 3.8+**
- **Node.js 18+** & **npm**
- **MySQL 8.0+**

## 1. Database Setup

1.  Start your MySQL server.
2.  Create a database named `fashionhub_retail`.
    ```sql
    CREATE DATABASE fashionhub_retail;
    ```
3.  Ideally, create a dedicated user, or use `root` as configured in `application.properties`.
    *   **Username:** `root`
    *   **Password:** `root`
    *   *Note: To change these credentials, update `backend/src/main/resources/application.properties`.*
4.  Run the schema script to create tables and seed data.
    *   Execute `database/schema.sql` in your MySQL client (e.g., MySQL Workbench, DBeaver, or CLI).
    *   This will populate the database with initial products, stores, and customers.

## 2. Backend Setup (Spring Boot)

1.  Open a terminal and navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install dependencies and build the project:
    ```bash
    mvn clean install
    ```
3.  Run the application:
    ```bash
    mvn spring-boot:run
    ```
4.  The backend server will start on `http://localhost:8080`.

## 3. Frontend Setup (React + Vite)

1.  Open a new terminal and navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  The frontend will be accessible at `http://localhost:5173` (or the port shown in your terminal).

## 4. Accessing the Application

1.  Open your browser and go to `http://localhost:5173`.
2.  **Log in** with the demo credentials:
    *   **Email:** `priya.sharma@gmail.com`
    *   **Password:** `password` (Default for all seeded users)

## Troubleshooting

*   **Database Connection Failed:**
    *   Verify MySQL is running.
    *   Check `backend/src/main/resources/application.properties` matches your MySQL credentials.
*   **Port Conflicts:**
    *   Ensure ports `8080` (backend) and `5173` (frontend) are free.
