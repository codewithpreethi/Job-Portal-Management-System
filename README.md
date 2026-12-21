# Job Portal Management System

A Full Stack Job Portal Management System built using React.js, Spring Boot, and PostgreSQL.

## About the Project

The Job Portal Management System is a web application that allows users to explore job opportunities and enables companies to post job openings.

The application connects a React frontend with a Spring Boot REST API and a PostgreSQL database.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Axios
- React Router

### Backend
- Java
- Spring Boot
- Spring Data JPA
- REST APIs
- Maven

### Database
- PostgreSQL
- Supabase

### Tools
- IntelliJ IDEA
- Visual Studio Code
- Postman
- Git and GitHub

## Project Structure

```text
Job-Portal-Management-System/
│
├── frontend/       # React frontend
│
├── jobportal/      # Spring Boot backend
│
└── .gitignore
```

## Features

- Display available job listings
- Fetch job details from the backend
- Post new job openings
- Store job information in PostgreSQL
- REST API integration between frontend and backend

## Application Architecture

React.js → Axios → Spring Boot REST API → Spring Data JPA → PostgreSQL

## How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/codewithpreethi/Job-Portal-Management-System.git
```

### 2. Run the Backend

Navigate to the backend folder:

```bash
cd jobportal
```

Run the Spring Boot application:

```bash
.\mvnw.cmd spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 3. Run the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Developer

**Preethi V**

GitHub: https://github.com/codewithpreethi
