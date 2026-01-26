import { useContext, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext.jsx";

const Profile = () => {
  const { token, email, logout } = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate("/login", { replace: true });
  }, [token, navigate]);

  if (!token) return null;

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <section className="container my-5">
      <h2 className="mb-3">Perfil</h2>

      <p className="mb-4">
        Email: <strong>{email || "—"}</strong>
      </p>

      <button className="btn btn-danger me-3" onClick={handleLogout}>
        Cerrar sesión
      </button>

      <NavLink to="/" className="btn btn-outline-secondary">
        Volver al Home
      </NavLink>
    </section>
  );
};

export default Profile;
