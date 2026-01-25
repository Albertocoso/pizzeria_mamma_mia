import { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";
import { UserContext } from "../context/UserContext.jsx";

const Cart = () => {
    const { cart, increase, decrease, total } = useContext(CartContext);
    const { token } = useContext(UserContext);

    return (
        <section className="container my-5">
            <h2 className="mb-4">🛒 Carrito de compras</h2>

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
                        <button className="btn btn-primary btn-lg" disabled={!token}>
                            Pagar 💳
                        </button>
                    </div>
                </>
            )}
        </section>
    );
};

export default Cart;
