import { NavLink } from "react-router-dom";

const Profile = () => {
  const email = "usuario@correo.com"; // estático por ahora

  return (
    <section className="container my-5">
      <h2 className="mb-3">Perfil</h2>
      <p className="mb-4">
        Email: <strong>{email}</strong>
      </p>

      <button className="btn btn-danger me-3">Cerrar sesión</button>

      <NavLink to="/" className="btn btn-outline-secondary">
        Volver al Home
      </NavLink>
    </section>
  );
};

export default Profile;
