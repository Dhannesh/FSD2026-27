# Fullstack Project

## Student CRUD Operations

```
project/
│
├── frontend
└── backend
```

## backend

```
npm init -y
npm install express mongoose dotenv cors
npm install -D nodemon
```

### package.json

```
{
  "name": "backend",
  "version": "1.0.0",
  "description": "",
  "main": "app.js",
  "scripts": {
    "dev": "nodemon app.js",
    "start": "node app.js"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "module",
  "devDependencies": {
    "nodemon": "^3.1.14"
  },
  "dependencies": {
    "cors": "^2.8.6",
    "dotenv": "^18.0.10",
    "express": "^5.3.0",
    "mongoose": "^9.13.6",
  }
}
```

### backend project structure

```
backend/
│
├── config/
│   └── db.js
│
├── models/
│   └── Student.js
│
├── routes/
│   └── student.routes.js
│
├── .env
├── .gitignore
├── package.json
└── app.js
```

### .gitignore

```
node_modules
.env
```

### config/db.js

```
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;
```

### .env

```
PORT=5000
MONGO_URI=mongodb+srv://dhannesh_db_user:<password>@fsdcluster.t2qjuvt.mongodb.net/studentDB
NODE_ENV=production
```

### models/Student.js

```
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    rollNumber: {
      type: String,
      required: true,
      unique: true,
    },

    branch: {
      type: String,
      default: "CSE",
    },
  },
  {
    timestamps: true,
  }
);

const Student = mongoose.model("Student", studentSchema);

export default Student;
```

### routes/student.routes.js

```
import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

// CREATE student
router.post("/", async (req, res) => {
  try {
    const student = await Student.create(req.body);

    res.status(201).json({
      success: true,
      data: student,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// GET all students
router.get("/", async (req, res) => {
  try {
    const students = await Student.find();

    res.json({
      success: true,
      data: students,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET student by ID
router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// UPDATE student
router.put("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE student
router.delete("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;

```

### app.js

```
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import studentRoutes from "./routes/student.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Health Check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Student API is running",
  });
});

app.use("/api/students", studentRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();

```

#### Test API

| Method | Endpoint          | Operation |
| ------ | ----------------- | --------- |
| POST   | /api/students     | Create    |
| GET    | /api/students     | Read all  |
| GET    | /api/students/:id | Read one  |
| PUT    | /api/students/:id | Update    |
| DELETE | /api/students/:id | Delete    |

## frontend

```
npm create vite@latest


npm install react-router lucide-react
npm install react-error-boundary
npm install tailwindcss @tailwindcss/vite
```

#### vite.config.js

```
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

### src/index.css

```
@import "tailwindcss";

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background-color: #f8fafc;
}
```

### Folder Structure

```
student-frontend/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
|   |   ├── SubmitButton.jsx
│   │   ├── StudentForm.jsx
│   │   └── StudentTable.jsx
|   |
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Students.jsx
│   │   ├── AddStudent.jsx
│   │   └── EditStudent.jsx
│   │
│   ├── services/
│   │   └── student.service.js
│   │
│   ├── layouts/
│   │   └── AppLayout.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
└── package.json
```

### .env

```
VITE_API_BASE_URL=http://localhost:5000/api
```

### src/services/student.service.js

```
const API_URL = `${import.meta.env.VITE_API_BASE_URL}/students`;

export const getStudents = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }

  const result = await response.json();

  return result.data;
};

export const getStudentById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch student");
  }

  return response.json();
};

export const createStudent = async (student) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to create student");
  }

  return result.data;
};

export const updateStudent = async (id, student) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to update student");
  }

  return result;
};

export const deleteStudent = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to delete student");
  }

  return result;
};

```

### src/main.jsx

```
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
```

### src/App.jsx

```
import { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router";
import { ErrorBoundary } from "react-error-boundary";

import AppLayout from "./layouts/AppLayout";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Students = lazy(() => import("./pages/Students"));
const AddStudent = lazy(() => import("./pages/AddStudent"));
const EditStudent = lazy(() => import("./pages/EditStudent"));

function PageLoader() {
  return (
    <div className="flex min-h-64 items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
    </div>
  );
}

function PageError({ error, resetErrorBoundary }) {
  return (
    <div className="rounded-xl bg-red-50 p-6 text-center">
      <h2 className="font-bold text-red-700">Something went wrong!</h2>

      <p className="mt-2 text-sm text-red-600">{error.message}</p>

      <button
        onClick={resetErrorBoundary}
        className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-white"
      >
        Try Again
      </button>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary FallbackComponent={PageError}>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />

            <Route path="/students" element={<Students />} />

            <Route path="/students/add" element={<AddStudent />} />

            <Route path="/students/edit/:id" element={<EditStudent />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;


```

### src/layouts/AppLayout.jsx

```
import { Outlet } from "react-router";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <Navbar />

        <main className="p-5 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
```

### src/components/Sidebar.jsx

```
import { NavLink } from "react-router";
import { LayoutDashboard, Users, GraduationCap } from "lucide-react";

const links = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Students", path: "/students", icon: Users },
];

function Sidebar() {
  return (
    <aside className="w-full bg-slate-900 text-white md:min-h-screen md:w-64">
      <div className="flex items-center gap-3 border-b border-slate-700 p-6">
        <GraduationCap size={30} className="text-blue-400" />

        <div>
          <h1 className="text-lg font-bold">Student Portal</h1>
          <p className="text-xs text-slate-400">Management System</p>
        </div>
      </div>

      <nav className="flex gap-2 p-3 md:flex-col">
        {links.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 text-sm ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            <Icon size={19} />
            {name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
```

### src/components/Navbar.jsx

```
import { UserCircle } from "lucide-react";

function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      <h2 className="font-semibold text-slate-700">Student Management</h2>

      <div className="flex items-center gap-2 text-sm text-slate-600">
        <UserCircle size={24} />
        Administrator
      </div>
    </header>
  );
}

export default Navbar;
```

### src/components/SubmitButton.jsx

```
import { useFormStatus } from "react-dom";

function SubmitButton({ label }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? "Saving..." : label}
    </button>
  );
}

export default SubmitButton;

```

### src/components/StudentTable.jsx

```
import { Link } from "react-router";
import { Pencil, Trash2 } from "lucide-react";

function StudentTable({ students, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="py-12 text-center text-slate-500">No students found.</div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-100 text-slate-600">
          <tr>
            <th className="px-5 py-4">Name</th>
            <th className="px-5 py-4">Email</th>
            <th className="px-5 py-4">Roll Number</th>
            <th className="px-5 py-4">Branch</th>
            <th className="px-5 py-4">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {students.map((student) => (
            <tr key={student._id} className="hover:bg-slate-50">
              <td className="px-5 py-4 font-medium text-slate-800">
                {student.name}
              </td>

              <td className="px-5 py-4 text-slate-600">{student.email}</td>

              <td className="px-5 py-4 text-slate-600">{student.rollNumber}</td>

              <td className="px-5 py-4">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                  {student.branch}
                </span>
              </td>

              <td className="px-5 py-4">
                <div className="flex gap-3">
                  <Link
                    to={`/students/edit/${student._id}`}
                    className="text-blue-600 hover:text-blue-800"
                    title="Edit student"
                  >
                    <Pencil size={18} />
                  </Link>

                  <button
                    onClick={() => onDelete(student._id)}
                    className="text-red-500 hover:text-red-700"
                    title="Delete student"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
```

### src/components/StudentForm.jsx

```
import { useActionState } from "react";
import SubmitButton from "./SubmitButton";

const initialState = {
  error: "",
};

function StudentForm({ initialData, onSubmit }) {
  const submitAction = async (prevState, formData) => {
    try {
      const studentData = {
        name: formData.get("name"),
        email: formData.get("email"),
        rollNumber: formData.get("rollNumber"),
        branch: formData.get("branch"),
      };

      await onSubmit(studentData);

      return { error: "" };
    } catch (error) {
      return { error: error.message };
    }
  };

  const [state, formAction] = useActionState(submitAction, initialState);

  const inputClass =
    "mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <form action={formAction} className="space-y-5">
      {state.error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {state.error}
        </p>
      )}

      <div>
        <label htmlFor="name" className="font-medium text-slate-700">
          Student Name
        </label>

        <input
          id="name"
          className={inputClass}
          type="text"
          name="name"
          defaultValue={initialData?.name || ""}
          placeholder="Enter student name"
          required
        />
      </div>

      <div>
        <label htmlFor="email" className="font-medium text-slate-700">
          Email Address
        </label>

        <input
          id="email"
          className={inputClass}
          type="email"
          name="email"
          defaultValue={initialData?.email || ""}
          placeholder="Enter email"
          required
        />
      </div>

      <div>
        <label htmlFor="rollNumber" className="font-medium text-slate-700">
          Roll Number
        </label>

        <input
          id="rollNumber"
          className={inputClass}
          type="text"
          name="rollNumber"
          defaultValue={initialData?.rollNumber || ""}
          placeholder="Enter roll number"
          required
        />
      </div>

      <div>
        <label htmlFor="branch" className="font-medium text-slate-700">
          Branch
        </label>

        <select
          id="branch"
          className={inputClass}
          name="branch"
          defaultValue={initialData?.branch || "CSE"}
        >
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="ME">ME</option>
        </select>
      </div>

      <SubmitButton label={initialData ? "Update Student" : "Add Student"} />
    </form>
  );
}

export default StudentForm;

```

### src/pages/Students.jsx

```
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Plus, Search } from "lucide-react";

import StudentTable from "../components/StudentTable";
import { getStudents, deleteStudent } from "../services/student.service";

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      await deleteStudent(id);

      setStudents((prev) => prev.filter((student) => student._id !== id));
    } catch (error) {
      alert(error.message);
    }
  };

  const filteredStudents = students.filter((student) => {
    const searchText = search.toLowerCase();

    return (
      student.name.toLowerCase().includes(searchText) ||
      student.email.toLowerCase().includes(searchText) ||
      student.rollNumber.toLowerCase().includes(searchText)
    );
  });

  return (
    <div>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Students</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage all registered students.
          </p>
        </div>

        <Link
          to="/students/add"
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Student
        </Link>
      </div>

      <div className="mb-5 flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 md:max-w-md">
        <Search size={18} className="text-slate-400" />

        <input
          type="text"
          placeholder="Search by name, email or roll number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full text-sm outline-none"
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {loading ? (
          <p className="p-8 text-center text-slate-500">Loading students...</p>
        ) : error ? (
          <p className="p-8 text-center text-red-500">{error}</p>
        ) : (
          <StudentTable students={filteredStudents} onDelete={handleDelete} />
        )}
      </div>

      <p className="mt-4 text-sm text-slate-500">
        Showing {filteredStudents.length} of {students.length} students
      </p>
    </div>
  );
}

export default Students;
```

### src/pages/AddStudent.jsx

```
import { useNavigate, Link } from "react-router";

import StudentForm from "../components/StudentForm";
import { createStudent } from "../services/student.service";

function AddStudent() {
  const navigate = useNavigate();

  const handleSubmit = async (studentData) => {
    await createStudent(studentData);

    navigate("/students");
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <Link to="/students" className="text-sm text-blue-600">
          ← Back to Students
        </Link>

        <h1 className="mt-4 text-2xl font-bold text-slate-800">
          Add New Student
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Enter student information below.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <StudentForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
}

export default AddStudent;

```

### src/pages/EditStudent.jsx

```
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

import StudentForm from "../components/StudentForm";

import { getStudentById, updateStudent } from "../services/student.service";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const data = await getStudentById(id);
        setStudent(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setFetching(false);
      }
    };

    fetchStudent();
  }, [id]);

  const handleSubmit = async (studentData) => {
    await updateStudent(id, studentData);

    navigate("/students");
  };

  if (fetching) {
    return <p className="p-8 text-center">Loading student...</p>;
  }

  if (!student) {
    return (
      <div>
        <p className="mb-4 text-red-500">{error || "Student not found"}</p>

        <Link to="/students" className="text-blue-600">
          Back to Students
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/students" className="text-sm text-blue-600">
        ← Back to Students
      </Link>

      <h1 className="my-5 text-2xl font-bold text-slate-800">Edit Student</h1>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <StudentForm initialData={student} onSubmit={handleSubmit} />
      </div>
    </div>
  );
}

export default EditStudent;

```

### src/pages/Dashboard.jsx

```
import { Suspense, use } from "react";
import { Users, GraduationCap, Database } from "lucide-react";
import { Link } from "react-router";

import { getStudents } from "../services/student.service";

// Fetch data outside the component
const studentsPromise = getStudents();

function DashboardContent({ studentsPromise }) {
  const students = use(studentsPromise);

  const stats = [
    {
      title: "Total Students",
      value: students.length,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Branches",
      value: new Set(students.map((s) => s.branch)).size,
      icon: GraduationCap,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Database",
      value: "Connected",
      icon: Database,
      color: "bg-green-100 text-green-600",
    },
  ];

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>

        <p className="mt-1 text-slate-500">
          Welcome to Student Management System.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.title}</p>

                  <h2 className="mt-2 text-3xl font-bold text-slate-800">
                    {stat.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-4 ${stat.color}`}>
                  <Icon size={25} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-800">Quick Actions</h2>

        <p className="mt-2 text-sm text-slate-500">
          Manage student records from here.
        </p>

        <Link
          to="/students"
          className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
        >
          Manage Students
        </Link>
      </div>
    </>
  );
}

function DashboardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="mb-8 h-8 w-48 rounded bg-slate-200" />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="h-32 rounded-xl bg-slate-200" />
        ))}
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent studentsPromise={studentsPromise} />
    </Suspense>
  );
}

export default Dashboard;

```

### execute both backend and frontend on two terminal

```
backend\ npm run dev
frontend\ npm run dev
```

# Deployment on Render

## Deploy backend on render

1. Open Render Dashboard.
2. Sign in using your GitHub account.
3. Click New +.
4. Select Web Service.
5. Connect your GitHub repository.
6. Select your backend repository.

### Backend deployment configuration

| Setting        | Value                 |
| -------------- | --------------------- |
| Name           | student-backend       |
| Runtime        | Node                  |
| Branch         | main                  |
| Root Directory | backend (if monorepo) |
| Build Command  | npm install           |
| Start Command  | npm start             |
| Instance Type  | Free, if available    |

#### Add backend environment variables

In the Render service configuration, open Environment and add:
|Key| Value|
|--|--|
|MONGO_URI| Your MongoDB Atlas connection string
|NODE_ENV| production

#### Click Deploy Web Service.

Wait for the deployment to finish.

#### Test the backend

```
https://student-backend.onrender.com
```

#### now test

```
https://student-backend.onrender.com/api/students
```

## Deploy React frontend on Render

1. Go to Render Dashboard.
2. Click New +.
3. Select Static Site.
4. Connect your GitHub repository.
5. Select your frontend repository.

#### Frontend deployment configuration

| Setting           | Value                        |
| ----------------- | ---------------------------- |
| Name              | student-frontend             |
| Branch            | main                         |
| Root Directory    | frontend (if monorepo)       |
| Build Command     | npm install && npm run build |
| Publish Directory | dist                         |

#### Configure frontend environment variable

| Key               | Value                          |
| ----------------- | ------------------------------ |
| VITE_API_BASE_URL | write your actual backend URL. |

### Configure React Router

#### Frontend Static Site → Redirects/Rewrites → Add Rule

| Setting     | Value       |
| ----------- | ----------- |
| Source      | /\*         |
| Destination | /index.html |
| Action      | Rewrite     |

#### Now click Deploy Static Site.

## you can check working of frontend and backend

# Happy Coding! 😄
