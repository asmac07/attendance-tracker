#Student Attendance Tracker

Student Attendance Tracker is a web application developed to help teachers manage student details and daily attendance easily.

The main purpose of this application is to  reduce manual attendance work and make it easier for teachers to maintain students' attendance records including  marking daily attendance, checking and viewing the attendance percentage of each student.
The application stores all student and attendance information in a database.

##Features
Teacher registration and login.
Secure teacher authentication.
Add new students.
Edit student details.
Delete students details.
Mark daily attendance as present or absent.
View each students' attendance percentage.
Prevent duplicate roll numbers within the same class.
Prevent attendance marking for future dates.
Responsive design for desktop and mobile devices.
Store student and attendance information in a database.

##Technologies used
###Frontend
React.js: Used to build user interfaces.
Vite: used as the frontend development and build tool.
React router: used for navigation between the application pages.
Tailwind CSS: used for styling and responsive design.
Axios : used to communicate backend.

         ###Backend
 node.js: used to run javascript on server side.
Express: framework used to manage backend API’s.
Mongoose: used to manage MongoDB data.
JWT :used for use(teacher) authentication
httpOnly cookie: used to store tokens securely.
Bcrypt: used for password hashing.
express rate limit: used to limit repeated requests.
     
   ###Database
MongoDB Atlas: Used to store teacher, student, and attendance information.

   ###Deployment
Render: Used to deploy the application.

Live URL:  https://attendance-tracker-gske.onrender.com





##Installation and Setup
 Clone the repository from GitHub 
Open the project in VScode editor.
Install the required dependencies for frontend and backend.
Configure the environment variable.
Start the backend server
Start the frontend application
Connect the frontend with the backend API.
Open the application in a browser and test its functionality.

##Folder structure
This project contains separate folders for server side and client side development.
frontend  – Contains React components,pages, context and services.
backend – Contains server-side code, routes, controllers and models.
##Future Improvements
Improve user interface.
Add a filter for date wise attendance.
Filter students on the basis of present and absent.


