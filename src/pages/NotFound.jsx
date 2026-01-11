import { NavLink } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="container my-5 text-center">
      <h1 className="display-4">404 🍕</h1>
      <p className="lead">Esta ruta no existe. ¿Te perdiste buscando pizza?</p>

      <NavLink to="/" className="btn btn-primary mt-3">
        Volver al Home
      </NavLink>
    </section>
  );
};

export default NotFound;
