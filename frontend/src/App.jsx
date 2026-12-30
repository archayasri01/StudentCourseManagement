
import { useEffect, useState } from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    Link
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import api from "./services/api";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Students from "./pages/Students";
import Courses from "./pages/Courses";
import Enrollments from "./pages/Enrollments";

function ProtectedRoute({ children }) {
    const { isAuthenticated } = useAuth();

    return isAuthenticated
        ? children
        : <Navigate to="/login" replace />;
}

function Dashboard() {
    const { logout } = useAuth();

    const [stats, setStats] = useState({
        students: 0,
        courses: 0,
        enrollments: 0
    });

    const [message, setMessage] = useState("Loading dashboard...");

    useEffect(() => {
        const loadStats = async () => {
            try {
                const [students, courses, enrollments] =
                    await Promise.all([
                        api.get("/api/students"),
                        api.get("/api/courses"),
                        api.get("/api/enrollments")
                    ]);

                setStats({
                    students: students.data.length,
                    courses: courses.data.length,
                    enrollments: enrollments.data.length
                });

                setMessage("");
            } catch (error) {
                setMessage("Unable to load dashboard statistics.");
            }
        };

        loadStats();
    }, []);

    return (
        <div className="dashboard-page">

            <nav className="dashboard-navbar">
                <h2>EduManage</h2>

                <button
                    className="dashboard-logout"
                    onClick={logout}
                >
                    Logout
                </button>
            </nav>

            <main className="dashboard-content">

                <section className="dashboard-welcome">
                    <div>
                        <p className="dashboard-subtitle">
                            STUDENT COURSE MANAGEMENT SYSTEM
                        </p>

                        <h1>Welcome to Your Dashboard!</h1>

                        <p>
                            Manage students, organize courses and track
                            enrollments all in one place.
                        </p>
                    </div>

                    <div className="dashboard-welcome-icon">
                        🎓
                    </div>
                </section>

                <section className="dashboard-stats-section">
                    <h2>Dashboard Overview</h2>
                    <p className="dashboard-description">
                        Here's a summary of your application.
                    </p>

                    <div className="dashboard-stats">

                        <div className="dashboard-stat-card student-stat">
                            <div className="dashboard-stat-icon">👨‍🎓</div>
                            <h3>Total Students</h3>
                            <h1>{stats.students}</h1>
                            <p>Registered students</p>
                        </div>

                        <div className="dashboard-stat-card course-stat">
                            <div className="dashboard-stat-icon">📚</div>
                            <h3>Total Courses</h3>
                            <h1>{stats.courses}</h1>
                            <p>Available courses</p>
                        </div>

                        <div className="dashboard-stat-card enrollment-stat">
                            <div className="dashboard-stat-icon">📝</div>
                            <h3>Total Enrollments</h3>
                            <h1>{stats.enrollments}</h1>
                            <p>Course registrations</p>
                        </div>

                    </div>

                    {message && (
                        <p className="dashboard-message">{message}</p>
                    )}
                </section>

                <section className="dashboard-management">
                    <h2>Manage Your Application</h2>

                    <p className="dashboard-description">
                        Choose a section to manage your academic records.
                    </p>

                    <div className="dashboard-navigation">

                        <Link to="/students" className="dashboard-nav-card">
                            <span>👨‍🎓</span>
                            <h3>Students</h3>
                            <p>Add, update and manage student records.</p>
                            <strong>Manage Students →</strong>
                        </Link>

                        <Link to="/courses" className="dashboard-nav-card">
                            <span>📚</span>
                            <h3>Courses</h3>
                            <p>Create and maintain available courses.</p>
                            <strong>Manage Courses →</strong>
                        </Link>

                        <Link to="/enrollments" className="dashboard-nav-card">
                            <span>📝</span>
                            <h3>Enrollments</h3>
                            <p>Connect students with their courses.</p>
                            <strong>Manage Enrollments →</strong>
                        </Link>

                    </div>
                </section>

                <footer className="dashboard-footer">
                    Student Course Management System
                    <p>Academic Management Made Simple</p>
                </footer>

            </main>
        </div>
    );
}

function AppRoutes() {
    const { isAuthenticated } = useAuth();

    return (
        <Routes>
            <Route
                path="/"
                element={<Navigate to="/dashboard" replace />}
            />

            <Route
                path="/login"
                element={
                    isAuthenticated
                        ? <Navigate to="/dashboard" replace />
                        : <Login />
                }
            />

            <Route path="/register" element={<Register />} />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/students"
                element={
                    <ProtectedRoute>
                        <Students />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/courses"
                element={
                    <ProtectedRoute>
                        <Courses />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/enrollments"
                element={
                    <ProtectedRoute>
                        <Enrollments />
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
}

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <AppRoutes />
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
