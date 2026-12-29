# Student Attendance Tracker – Module Documentation

**Project:** A web app where a teacher registers, logs in, manages students, marks daily attendance, and views each student's attendance percentage.

**Stack:** MongoDB, Express, React, Node.js (MVC structure in the backend)

**User role:** Teacher only

---

## Module 1: Authentication

### Description

Manages teacher registration, login, logout, and access to the app. It uses JWT authentication and blocks every student, attendance, and report route when the teacher is not logged in.

### Used By

- Teacher

### Sub Categories

- Teacher Registration
- Teacher Login
- Teacher Logout
- JWT Authentication
- Protected Routes
- Get Logged-in Teacher Profile

### Rules

- A teacher creates an account on the Register page with a name, email, and password.
- Name, email, and password are required.
- The email must be valid and can be used for only one account.
- The password must have at least 8 characters.
- After registering, the teacher goes to the Login page and logs in.
- The password is stored hashed, never as plain text.
- The JWT is kept in an httpOnly cookie.
- A failed login always shows "Invalid email or password."

---

## Module 2: Student Management

### Description

Allows the teacher to add, view, edit, and delete students. Each student has a name, roll number, and class.

### Used By

- Teacher

### Sub Categories

- Add Student
- View Student List
- Edit Student
- Delete Student

### Rules

- Each teacher can see, edit, and delete only their own students.
- Name, roll number, and class are required.
- Class names are saved in capital letters, so `10a` and `10A` are the same class.
- A roll number is unique within its class for each teacher. Two classes can both have roll number 1.
- Deleting a student also deletes that student's attendance records.
- The app asks for confirmation before deleting.
- A teacher can manage one or more classes and choose a class to see only its students.
- The teacher can search students by name or roll number on the Students, Mark Attendance, and Report pages.

---

## Module 3: Attendance Management

### Description

Allows the teacher to choose a date and mark each student present or absent. The teacher can also open an earlier date and correct it.

### Used By

- Teacher

### Sub Categories

- Select Date
- Mark Present or Absent
- Save Daily Attendance
- View Attendance by Date
- Update Attendance

### Rules

- A teacher can mark and view attendance only for their own students.
- Each student has only one record per date.
- Saving the same date again updates the records and does not create duplicates.
- A future date is not allowed.
- Status can only be `present` or `absent`.
- The teacher can choose one class to mark. Saving keeps the marks of every class for that date.

---

## Module 4: Attendance Report

### Description

Calculates and shows the attendance percentage of each student from the saved attendance records.

### Used By

- Teacher

### Sub Categories

- View Present Days
- View Total Marked Days
- View Attendance Percentage

### Rules

- The report shows only the logged-in teacher's students, and can be filtered by class.
- Percentage = (present days / total marked days) x 100, rounded to two decimal places.
- Days with no record for a student are not counted.
- A student with no records shows "No records" instead of 0%.
- The percentage is calculated each time and is not stored in the database.

---

## Database Models

### Teacher

| Field | Type | Rules |
|---|---|---|
| name | String | Required |
| email | String | Required, unique |
| password | String | Required, hashed |

### Student

| Field | Type | Rules |
|---|---|---|
| teacher | ObjectId | Required, refers to Teacher |
| name | String | Required |
| rollNo | String | Required |
| className | String | Required, saved in capital letters |

Unique index on `teacher` + `className` + `rollNo`.

### Attendance

| Field | Type | Rules |
|---|---|---|
| student | ObjectId | Required, refers to Student |
| date | String | Required, format `YYYY-MM-DD` |
| status | String | Required, `present` or `absent` |

Unique index on `student` + `date`.

---

## Pages

| Page | Module |
|---|---|
| Register | Authentication |
| Login | Authentication |
| Students | Student Management |
| Mark Attendance | Attendance Management |
| Report | Attendance Report |

---

## Not Included

- Student, parent, or principal login
- Fees, marks, or timetable
- Multiple schools