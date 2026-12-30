
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await login(email, password);
            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Login failed. Check your email and password."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container login-container">

            <div className="login-card">

                <div className="login-logo">
                    🎓
                </div>

                <h1>EduManage</h1>

                <h2>Welcome Back!</h2>

                <p className="login-description">
                    Sign in to manage your academic activities.
                </p>

                {error && (
                    <div className="error-message">{error}</div>
                )}

                <form onSubmit={handleSubmit}>

                    <label>Email Address</label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="login-button"
                    >
                        {loading ? "Logging in..." : "Sign In"}
                    </button>

                </form>

                <p className="login-register">
                    Don't have an account?
                    {" "}
                    <Link to="/register">Create Account</Link>
                </p>

                <div className="login-footer">
                    Student Course Management System
                </div>

            </div>
        </div>
    );
}

export default Login;
