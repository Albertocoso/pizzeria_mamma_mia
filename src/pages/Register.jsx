import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext.jsx";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useContext(UserContext);

  const [form, setForm] = useState({
    email: "",
    password: "",
    confirm: "",
  });

  const [msg, setMsg] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (msg.text) setMsg({ type: "", text: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { email, password, confirm } = form;

    if (!email || !password || !confirm) {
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

    if (password !== confirm) {
      return setMsg({
        type: "danger",
        text: "Las contraseñas no coinciden.",
      });
    }

    const result = await register(email, password);

    if (!result?.ok) {
      return setMsg({
        type: "danger",
        text: result?.msg || "No se pudo registrar.",
      });
    }

    setMsg({
      type: "success",
      text: "Registro exitoso 🎉",
    });

    navigate("/", { replace: true });
  };

  return (
    <section className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-sm border-0 rounded-3">
            <div className="card-body p-4">
              <h2 className="mb-3 text-center">Crear cuenta</h2>
              <p className="text-muted mb-4 text-center">
                Regístrate para guardar tus pedidos 🍕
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

                <div className="mb-3">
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

                <div className="mb-4">
                  <label className="form-label">Confirmar contraseña</label>
                  <div className="input-group">
                    <span className="input-group-text">✅</span>
                    <input
                      type="password"
                      name="confirm"
                      className="form-control"
                      placeholder="Repite tu contraseña"
                      value={form.confirm}
                      onChange={handleChange}
                      required
                      minLength={6}
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Registrarse
                </button>
              </form>
            </div>
          </div>

          <p className="text-center text-muted small mt-3">
            ¿Ya tienes cuenta? Ve a la sección de Login.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Register;
