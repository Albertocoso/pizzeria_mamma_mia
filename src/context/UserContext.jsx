import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const [email, setEmail] = useState(null);

    const login = async (email, password) => {
        const res = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        if (!res.ok) return { ok: false, msg: "Credenciales inválidas" };

        const data = await res.json();
        setToken(data.token);
        setEmail(data.email || email);

        return { ok: true };
    };

    const register = async (email, password) => {
        const res = await fetch("http://localhost:5000/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        if (!res.ok) return { ok: false, msg: "No se pudo registrar" };

        const data = await res.json();
        setToken(data.token);
        setEmail(data.email || email);

        return { ok: true };
    };

    const logout = () => {
        setToken(null);
        setEmail(null);
    };

    return (
        <UserContext.Provider value={{ token, email, login, register, logout }}>
            {children}
        </UserContext.Provider>
    );
};
