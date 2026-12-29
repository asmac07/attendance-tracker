# Student Attendance Tracker – API Documentation

**Base URL (local):** `http://localhost:5000`



Any API can also return this error:

**500 - Internal Server Error**

```json
{
  "success": false,
  "message": "Something went wrong.",
  "data": null
}
```

Login and Register can also return **429 - Too Many Requests** with the message "Too many attempts. Please try again later."

---

## 1. Authentication Module

### API: Register

**Method:** POST

**Endpoint:** `/api/v1/auth/register`

**Login Required:** No

**Description:** Creates a teacher account. The password is hashed before it is saved. This API does not log the teacher in.

Return 400 for a missing field, an invalid email, or a password with fewer than 8 characters.

**Request Body**

```json
{
  "name": "string",
  "email": "string",
  "password": "string"
}
```

**Response**

**201 - Created**

```json
{
  "success": true,
  "message": "Registration successful.",
  "data": {
    "teacherId": "...",
    "name": "Teacher Name",
    "email": "teacher@example.com"
  }
}
```

**400 - Bad Request**

```json
{
  "success": false,
  "message": "Name, a valid email, and a password of at least 8 characters are required.",
  "data": null
}
```

**409 - Conflict**

```json
{
  "success": false,
  "message": "Email is already registered.",
  "data": null
}
```

### API: Login

**Method:** POST

**Endpoint:** `/api/v1/auth/login`

**Login Required:** No

**Description:** Checks the teacher's email and password, then sets a JWT in an httpOnly cookie.

**Request Body**

```json
{
  "email": "string",
  "password": "string"
}
```

**Response**

**200 - OK**

```json
{
  "success": true,
  "message": "Login successful.",
  "data": {
    "teacherId": "...",
    "name": "Teacher Name",
    "email": "teacher@example.com"
  }
}
```

**400 - Bad Request**

```json
{
  "success": false,
  "message": "Email and password are required.",
  "data": null
}
```

**401 - Unauthorized**

```json
{
  "success": false,
  "message": "Invalid email or password.",
  "data": null
}
```

### API: Logout

**Method:** POST

**Endpoint:** `/api/v1/auth/logout`

**Login Required:** No

**Description:** Clears the login cookie.

**Request Body**

None

**Response**

**200 - OK**

```json
{
  "success": true,
  "message": "Logout successful.",
  "data": null
}
```

### API: Get Profile

**Method:** GET

**Endpoint:** `/api/v1/auth/profile`

**Login Required:** Yes

**Description:** Returns the logged-in teacher. The frontend calls this after a page refresh.

**Request Body**

None

**Response**

**200 - OK**

```json
{
  "success": true,
  "message": "Profile fetched successfully.",
  "data": {
    "teacherId": "...",
    "name": "Teacher Name",
    "email": "teacher@example.com"
  }
}
```

**401 - Unauthorized**

```json
{
  "success": false,
  "message": "Not logged in.",
  "data": null
}
```

---

## 2. Student Management Module

### API: Get All Students

**Method:** GET

**Endpoint:** `/api/v1/students`

**Login Required:** Yes

**Description:** Returns all students of the logged-in teacher.

**Request Body**

None

**Response**

**200 - OK**

```json
{
  "success": true,
  "message": "Students fetched successfully.",
  "data": [
    {
      "studentId": "...",
      "name": "Anu",
      "rollNo": "1",
      "className": "10A"
    }
  ]
}
```

**401 - Unauthorized**

```json
{
  "success": false,
  "message": "Not logged in.",
  "data": null
}
```

### API: Add Student

**Method:** POST

**Endpoint:** `/api/v1/students`

**Login Required:** Yes

**Description:** Adds a new student for the logged-in teacher.

**Request Body**

```json
{
  "name": "string",
  "rollNo": "string",
  "className": "string"
}
```

**Response**

**201 - Created**

```json
{
  "success": true,
  "message": "Student added successfully.",
  "data": {
    "studentId": "...",
    "name": "Anu",
    "rollNo": "1",
    "className": "10A"
  }
}
```

**400 - Bad Request**

```json
{
  "success": false,
  "message": "Name, roll number, and class are required.",
  "data": null
}
```

**401 - Unauthorized**

```json
{
  "success": false,
  "message": "Not logged in.",
  "data": null
}
```

**409 - Conflict**

```json
{
  "success": false,
  "message": "Roll number already exists in this class.",
  "data": null
}
```

### API: Update Student

**Method:** PUT

**Endpoint:** `/api/v1/students/:id`

**Login Required:** Yes

**Description:** Updates a student's details. Returns 404 if the student belongs to another teacher.

**Request Body**

```json
{
  "name": "string",
  "rollNo": "string",
  "className": "string"
}
```

**Response**

**200 - OK**

```json
{
  "success": true,
  "message": "Student updated successfully.",
  "data": {
    "studentId": "...",
    "name": "Anu K",
    "rollNo": "1",
    "className": "10A"
  }
}
```

**400 - Bad Request**

```json
{
  "success": false,
  "message": "Invalid student ID or missing details.",
  "data": null
}
```

**401 - Unauthorized**

```json
{
  "success": false,
  "message": "Not logged in.",
  "data": null
}
```

**404 - Not Found**

```json
{
  "success": false,
  "message": "Student not found.",
  "data": null
}
```

**409 - Conflict**

```json
{
  "success": false,
  "message": "Roll number already exists in this class.",
  "data": null
}
```

### API: Delete Student

**Method:** DELETE

**Endpoint:** `/api/v1/students/:id`

**Login Required:** Yes

**Description:** Deletes a student and all of that student's attendance records. Returns 404 if the student belongs to another teacher.

**Request Body**

None

**Response**

**200 - OK**

```json
{
  "success": true,
  "message": "Student deleted successfully.",
  "data": null
}
```

**400 - Bad Request**

```json
{
  "success": false,
  "message": "Invalid student ID.",
  "data": null
}
```

**401 - Unauthorized**

```json
{
  "success": false,
  "message": "Not logged in.",
  "data": null
}
```

**404 - Not Found**

```json
{
  "success": false,
  "message": "Student not found.",
  "data": null
}
```

---

## 3. Attendance Management Module

### API: Get Attendance by Date

**Method:** GET

**Endpoint:** `/api/v1/attendance?date=2026-12-28`

**Login Required:** Yes

**Description:** Returns the attendance saved for one date for the logged-in teacher's students. If nothing is saved, `records` is an empty array.

**Request Body**

None

**Response**

**200 - OK**

```json
{
  "success": true,
  "message": "Attendance fetched successfully.",
  "data": {
    "date": "2026-12-28",
    "records": [
      {
        "studentId": "...",
        "status": "present"
      }
    ]
  }
}
```

**400 - Bad Request**

```json
{
  "success": false,
  "message": "A valid date is required.",
  "data": null
}
```

**401 - Unauthorized**

```json
{
  "success": false,
  "message": "Not logged in.",
  "data": null
}
```

### API: Save Attendance

**Method:** PUT

**Endpoint:** `/api/v1/attendance`

**Login Required:** Yes

**Description:** Saves attendance for one date. Returns 404 if any student belongs to another teacher. Existing records for that date are updated.

Return 400 for a missing, invalid, or future date, an empty list, a wrong status, or the same student sent twice.

**Request Body**

```json
{
  "date": "YYYY-MM-DD",
  "records": [
    {
      "studentId": "string",
      "status": "present | absent"
    }
  ]
}
```

**Response**

**200 - OK**

```json
{
  "success": true,
  "message": "Attendance saved successfully.",
  "data": null
}
```

**400 - Bad Request**

```json
{
  "success": false,
  "message": "Invalid attendance data.",
  "data": null
}
```

**401 - Unauthorized**

```json
{
  "success": false,
  "message": "Not logged in.",
  "data": null
}
```

**404 - Not Found**

```json
{
  "success": false,
  "message": "One or more students were not found.",
  "data": null
}
```

---

## 4. Attendance Report Module

### API: Get Attendance Summary

**Method:** GET

**Endpoint:** `/api/v1/attendance/summary`

**Login Required:** Yes

**Description:** Returns the attendance percentage of each of the logged-in teacher's students. `percentage` is `null` when a student has no records, and the page shows "No records".

**Request Body**

None

**Response**

**200 - OK**

```json
{
  "success": true,
  "message": "Attendance summary fetched successfully.",
  "data": [
    {
      "studentId": "...",
      "name": "Anu",
      "rollNo": "1",
      "className": "10A",
      "presentDays": 18,
      "totalDays": 20,
      "percentage": 90
    }
  ]
}
```

**401 - Unauthorized**

```json
{
  "success": false,
  "message": "Not logged in.",
  "data": null
}
```