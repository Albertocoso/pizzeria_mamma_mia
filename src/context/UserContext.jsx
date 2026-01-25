import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    // Simulación de token: false = no logueado, true = logueado
    const [token, setToken] = useState(false);

    const login = () => setToken(true);
    const logout = () => setToken(false);

    return (
        <UserContext.Provider value={{ token, login, logout }}>
            {children}
        </UserContext.Provider>
    );
};
