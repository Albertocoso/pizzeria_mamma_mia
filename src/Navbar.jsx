const Navbar = () => {
    const total = 25000;
    const token = false;

    const totalFormateado = total.toLocaleString("es-CL");

    return (
        <nav className="navbar navbar-dark bg-dark px-3">
            <span className="navbar-brand mb-0 h1">Pizzería Mamma Mía!</span>

            <div className="d-flex gap-2 ms-auto">
                <button className="btn btn-outline-light">🍕 Home</button>

                {token ? (
                    <>
                        <button className="btn btn-outline-light">🔓 Profile</button>
                        <button className="btn btn-outline-light">🔒 Logout</button>
                    </>
                ) : (
                    <>
                        <button className="btn btn-outline-light">🔐 Login</button>
                        <button className="btn btn-outline-light">🔐 Register</button>
                    </>
                )}

                <button className="btn btn-success">
                    🛒 Total: ${totalFormateado}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
