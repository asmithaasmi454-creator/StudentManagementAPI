# Student Management REST API

A RESTful API developed using Node.js, Express.js, and MySQL to manage student records.

## Technologies Used
- Node.js
- Express.js
- MySQL
- MySQL2
- Postman

## Features
- Register a student
- Retrieve all students
- Update student details
- Delete student records
- MySQL database connectivity

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /students | Register student |
| GET | /students | Get all students |
| PUT | /students/:id | Update student |
| DELETE | /students/:id | Delete student |

## Installation

1. Clone the repository.
2. Run `npm install`.
3. Configure your `.env` file.
4. Run `node server.js`.

## Environment Variables

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=student_management
DB_PORT=3306
PORT=5000