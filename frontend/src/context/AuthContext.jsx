
import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    const login = async (email, password) => {
        const response = await api.post("/api/auth/login", {
            email,
            password
        });

        const receivedToken = response.data.token;

        if (!receivedToken) {
            throw new Error(response.data.message || "Login failed");
        }

        localStorage.setItem("token", receivedToken);
        setToken(receivedToken);

        return response.data;
    };

    const register = async (username, email, password) => {
        const response = await api.post("/api/auth/register", {
            username,
            email,
            password
        });

        return response.data;
    };

    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
    };

    return (
        <AuthContext.Provider
            value={{
                token,
                isAuthenticated: Boolean(token),
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
