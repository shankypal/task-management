# 📝 Task Management Application (MEAN Stack)

A simple **Task Management Application** built using the **MEAN stack (MongoDB, Express, Angular, Node.js)**.  
It supports **User Authentication (JWT)**, **Task CRUD operations**, **Form Validations**, and a clean **Bootstrap UI**.

---

## 🚀 Features
- User Registration & Login (JWT authentication)
- Secure routes (only logged-in users can manage their tasks)
- Create, Read, Update, and Delete tasks
- Mark tasks as **Pending** or **Completed**
- Filter tasks by status
- Responsive **Bootstrap UI**
- Logout functionality
- (Optional) Real-time updates using WebSockets

---

## 📂 Project Structure
backend/
│── server.js
│── config/
│   └── db.js
│── middleware/
│   └── authMiddleware.js
│── models/
│   ├── User.js
│   └── Task.js
│── routes/
│   ├── authRoutes.js
│   └── taskRoutes.js
│── controllers/
│   ├── authController.js
│   └── taskController.js
│── package.json
.env