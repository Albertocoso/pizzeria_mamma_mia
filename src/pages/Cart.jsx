import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext.jsx";
import { UserContext } from "../context/UserContext.jsx";

const Cart = () => {
    const { cart, increase, decrease, total } = useContext(CartContext);
    const { token } = useContext(UserContext);

    const [msg, setMsg] = useState({ type: "", text: "" });

    const handlePay = async () => {
        try {
            setMsg({ type: "", text: "" });

            const res = await fetch("http://localhost:5000/api/checkouts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ cart }),
            });

            if (!res.ok) {
                const err = await res.json().catch(() => null);
                throw new Error(err?.error || "No se pudo procesar el pago.");
            }

            const data = await res.json().catch(() => null);

            setMsg({
                type: "success",
                text: data?.message || "Compra realizada con éxito ✅",
            });
        } catch (error) {
            setMsg({
                type: "danger",
                text: error.message || "Error al pagar ❌",
            });
        }
    };

    return (
        <section className="container my-5">
            <h2 className="mb-4">🛒 Carrito de compras</h2>

            {msg.text && (
                <div className={`alert alert-${msg.type} mt-3`} role="alert">
                    {msg.text}
                </div>
            )}

            {cart.length === 0 ? (
                <p>No hay pizzas en el carrito.</p>
            ) : (
                <>
                    <ul className="list-group mb-4">
                        {cart.map((pizza) => (
                            <li
                                key={pizza.id}
                                className="list-group-item d-flex align-items-center justify-content-between"
                            >
                                <div className="d-flex align-items-center gap-3">
                                    <img
                                        src={pizza.img}
                                        alt={pizza.name}
                                        style={{ width: 80, height: 80, objectFit: "cover" }}
                                    />

                                    <div>
                                        <h6 className="mb-1 text-capitalize">{pizza.name}</h6>
                                        <p className="mb-0 text-muted">
                                            ${pizza.price.toLocaleString("es-CL")}
                                        </p>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-2">
                                    <button
                                        className="btn btn-outline-danger btn-sm"
                                        onClick={() => decrease(pizza.id)}
                                    >
                                        −
                                    </button>

                                    <span className="fw-bold">{pizza.count}</span>

                                    <button
                                        className="btn btn-outline-success btn-sm"
                                        onClick={() => increase(pizza.id)}
                                    >
                                        +
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <h4 className="text-end">
                        Total: <strong>${total.toLocaleString("es-CL")}</strong>
                    </h4>

                    {!token && (
                        <p className="text-end text-danger mt-2 mb-0">
                            Debes iniciar sesión para pagar.
                        </p>
                    )}

                    <div className="text-end mt-3">
                        <button
                            className="btn btn-primary btn-lg"
                            disabled={!token || cart.length === 0}
                            onClick={handlePay}
                        >
                            Pagar 💳
                        </button>
                    </div>
                </>
            )}
        </section>
    );
};

export default Cart;
