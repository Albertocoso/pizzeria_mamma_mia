import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext.jsx";

const Login = () => {
  const { login } = useContext(UserContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [msg, setMsg] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (msg.text) setMsg({ type: "", text: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { email, password } = form;

    if (!email || !password) {
      return setMsg({
        type: "danger",
        text: "Todos los campos son obligatorios.",
      });
    }

    if (password.length < 6) {
      return setMsg({
        type: "warning",
        text: "La contraseña debe tener al menos 6 caracteres.",
      });
    }

    const result = await login(email, password);

    if (!result?.ok) {
      return setMsg({
        type: "danger",
        text: result?.msg || "No se pudo iniciar sesión.",
      });
    }

    setMsg({
      type: "success",
      text: "Inicio de sesión exitoso ✅",
    });

    navigate("/", { replace: true });
  };

  return (
    <section className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-sm border-0 rounded-3">
            <div className="card-body p-4">
              <h2 className="mb-3 text-center">Iniciar sesión</h2>
              <p className="text-muted mb-4 text-center">
                Ingresa con tu email y contraseña
              </p>

              {msg.text && (
                <div className={`alert alert-${msg.type} mb-3`} role="alert">
                  {msg.text}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <div className="input-group">
                    <span className="input-group-text">📧</span>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="ejemplo@correo.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label">Contraseña</label>
                  <div className="input-group">
                    <span className="input-group-text">🔒</span>
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Mínimo 6 caracteres"
                      value={form.password}
                      onChange={handleChange}
                      required
                      minLength={6}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-success w-100">
                  Ingresar
                </button>
              </form>
            </div>
          </div>

          <p className="text-center text-muted small mt-3">
            ¿No tienes cuenta? Ve a la sección de Registro.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;
