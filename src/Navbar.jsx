import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "./context/CartContext.jsx";
import { UserContext } from "./context/UserContext.jsx";

const Navbar = () => {
    const { total } = useContext(CartContext);
    const { token, logout } = useContext(UserContext);

    const linkClass = ({ isActive }) =>
        "btn btn-outline-light" + (isActive ? " fw-bold" : "");

    return (
        <nav className="navbar navbar-expand-lg bg-dark navbar-dark px-3">
            <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
                <span role="img" aria-label="pizza">🍕</span>
                <strong>Pizzería Mamma Mía!</strong>
            </Link>

            <div className="ms-auto d-flex gap-2">
                <NavLink to="/" className={linkClass} end>
                    🍕 Home
                </NavLink>

                {token ? (
                    <>
                        <NavLink to="/profile" className={linkClass}>
                            🔓 Profile
                        </NavLink>

                        <button
                            className="btn btn-outline-light"
                            onClick={logout}
                        >
                            🔒 Logout
                        </button>
                    </>
                ) : (
                    <>
                        <NavLink to="/login" className={linkClass}>
                            🔐 Login
                        </NavLink>
                        <NavLink to="/register" className={linkClass}>
                            🔐 Register
                        </NavLink>
                    </>
                )}

                <Link to="/cart" className="btn btn-success">
                    🛒 Total: ${total.toLocaleString("es-CL")}
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
