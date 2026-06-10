# Student Management System – DecodeLabs Week 3

## Overview

This project is the Week 3 submission for the DecodeLabs Full Stack Development Program.

The application demonstrates MongoDB Atlas integration using Mongoose and implements complete CRUD (Create, Read, Update, Delete) functionality through RESTful APIs.

The project stores and manages student information in a cloud-hosted MongoDB Atlas database.

---

## Features

* Create Student Records
* View All Students
* Update Student Information
* Delete Student Records
* MongoDB Atlas Integration
* Mongoose Schema Validation
* RESTful API Design
* Error Handling
* Environment Variable Configuration

---

## Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* dotenv

---

## Project Structure

```text
Backend/
│
├── config/
│   └── db.js
│
├── models/
│   └── Student.js
│
├── controllers/
│   └── studentController.js
│
├── routes/
│   └── studentRoutes.js
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to project folder:

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

---

## Required Packages

```bash
npm install express mongoose dotenv
npm install nodemon --save-dev
```

---

## Environment Variables

Create a `.env` file:

```env
PORT=5000

MONGO_URI=your_mongodb_atlas_connection_string
```

---

## Running the Application

Development Mode:

```bash
npm run dev
```

Production Mode:

```bash
npm start
```

Server runs at:

```text
http://localhost:5000
```

---

## MongoDB Atlas Setup

1. Create a MongoDB Atlas account.
2. Create a cluster.
3. Create a database user.
4. Configure Network Access.
5. Copy the connection string.
6. Add it to the `.env` file.

---

## Student Schema

```javascript
{
  name: String,
  email: String,
  course: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## API Endpoints

### Create Student

```http
POST /api/students
```

Request:

```json
{
  "name": "Shivam",
  "email": "shivam@gmail.com",
  "course": "B.Tech"
}
```

---

### Get All Students

```http
GET /api/students
```

---

### Update Student

```http
PUT /api/students/:id
```

Request:

```json
{
  "course": "Computer Science"
}
```

---

### Delete Student

```http
DELETE /api/students/:id
```

---

## CRUD Operations

| Operation | HTTP Method | Mongoose Method             |
| --------- | ----------- | --------------------------- |
| Create    | POST        | Student.create()            |
| Read      | GET         | Student.find()              |
| Update    | PUT         | Student.findByIdAndUpdate() |
| Delete    | DELETE      | Student.findByIdAndDelete() |

---

## Validation

* Required Fields Validation
* Schema Validation using Mongoose
* Error Handling for Invalid Requests

---

## HTTP Status Codes Used

| Status Code | Description           |
| ----------- | --------------------- |
| 200         | OK                    |
| 201         | Created               |
| 400         | Bad Request           |
| 404         | Not Found             |
| 500         | Internal Server Error |

---

## Learning Outcomes

Through this project I learned:

* MongoDB Atlas Setup
* Database Integration
* Mongoose ODM
* Schema Design
* CRUD Operations
* RESTful API Development
* Environment Variables
* Error Handling

---

## Author

**Shivam Upadhyay**

B.Tech Student | Full Stack Developer | MERN Stack Enthusiast

GitHub: https://github.com/ShivamBytes18
LinkedIn: https://www.linkedin.com/in/shivam-upadhyay-0811182aa
