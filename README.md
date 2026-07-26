# Online Property Tax Payment System

A comprehensive full-stack web application designed to facilitate the online calculation, payment, and management of property taxes. This system provides a user-friendly portal for citizens to pay their taxes and an administrative dashboard for officials to monitor collections and manage user grievances.

## 🚀 Features

### For Citizens:
- **Secure Authentication:** User registration and login using JWT.
- **Tax Calculation:** Calculate property tax based on property details.
- **Online Payment:** Secure simulated payment gateway integration.
- **Payment Receipts:** Generate and download payment receipts as PDF documents.
- **Grievance Redressal:** Submit and track property-related complaints or queries.

### For Administrators:
- **Admin Dashboard:** Visualized analytics and reports using interactive charts.
- **User Management:** View, manage, and promote users to administrative roles.
- **Grievance Management:** Review and respond to citizen grievances.
- **Database Utilities:** Built-in scripts for seeding data, creating admins, and database maintenance.

## 🛠️ Tech Stack

### Frontend (Client-side)
- **Framework:** React 18
- **Build Tool:** Vite
- **Routing:** React Router DOM
- **Charts/Analytics:** Recharts
- **Icons:** Lucide React
- **PDF Generation:** jsPDF & jsPDF AutoTable

### Backend (Server-side)
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (using Mongoose)
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs for password hashing

## 📂 Project Structure

```text
Online-property-tax-payment-System/
├── backend/                  # Express.js backend application
│   ├── controllers/          # Request handlers
│   ├── middleware/           # Custom Express middlewares (Auth, etc.)
│   ├── models/               # Mongoose database schemas
│   ├── routes/               # API endpoint definitions
│   ├── index.js              # Server entry point
│   ├── createAdmin.js        # Script to create an admin user
│   ├── listUsers.js          # Script to list registered users
│   ├── promote.js            # Script to promote a user to admin
│   └── seed_grievance.js     # Script to seed sample grievances
│
└── property-tax/             # React.js frontend application (Vite)
    ├── src/                  # React source code (Components, Pages, etc.)
    ├── public/               # Static assets
    ├── index.html            # Main HTML file
    └── vite.config.js        # Vite configuration
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (Local instance or MongoDB Atlas)

### 1. Clone the repository
```bash
git clone https://github.com/naveen-1711-a/Online-property-tax-payment-System.git
cd Online-property-tax-payment-System
```

### 2. Backend Setup
```bash
# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Create a .env file based on the environment variables needed
# Example .env:
# PORT=5000
# MONGO_URI=your_mongodb_connection_string
# JWT_SECRET=your_jwt_secret

# Start the development server
npm run dev
```

### 3. Frontend Setup
Open a new terminal window/tab:
```bash
# Navigate to the frontend directory
cd property-tax

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

## 📜 Available Scripts (Backend)

The backend includes several utility scripts that can be run directly using Node:
- `node createAdmin.js` - Creates a new administrative user.
- `node promote.js` - Promotes an existing user to an admin role.
- `node listUsers.js` - Displays a list of all current users.
- `node seed_grievance.js` - Populates the database with sample grievance data.
- `node repair-db.js` - Utility script for database maintenance.

## 📄 License
This project is licensed under the ISC License.
