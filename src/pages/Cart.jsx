import { useState } from "react";
import { pizzaCart } from "../pizzas.js";

const Cart = () => {
    const [cart, setCart] = useState(pizzaCart);

    const incrementar = (id) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === id
                    ? { ...item, count: item.count + 1 }
                    : item
            )
        );
    };

    const decrementar = (id) => {
        setCart((prevCart) =>
            prevCart
                .map((item) =>
                    item.id === id
                        ? { ...item, count: item.count - 1 }
                        : item
                )
                .filter((item) => item.count > 0) // si llega a 0, se elimina
        );
    };

    const total = cart.reduce(
        (acc, item) => acc + item.price * item.count,
        0
    );

    return (
        <section className="container my-5">
            <h2 className="mb-4">Carrito de compras</h2>

            <div className="card shadow-sm">
                <div className="card-body">
                    {cart.length === 0 ? (
                        <p className="mb-0">Tu carrito está vacío.</p>
                    ) : (
                        <>
                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="d-flex align-items-center justify-content-between border-bottom py-2"
                                >
                                    <div className="d-flex align-items-center gap-3">
                                        <img
                                            src={item.img}
                                            alt={item.name}
                                            style={{
                                                width: 64,
                                                height: 64,
                                                objectFit: "cover",
                                                borderRadius: "0.5rem",
                                            }}
                                        />
                                        <div>
                                            <h5 className="mb-1 text-capitalize">
                                                {item.name}
                                            </h5>
                                            <p className="mb-0 text-muted">
                                                ${item.price.toLocaleString("es-CL")}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="d-flex align-items-center gap-2">
                                        <button
                                            className="btn btn-outline-danger btn-sm"
                                            onClick={() => decrementar(item.id)}
                                        >
                                            -
                                        </button>
                                        <span className="fw-bold">{item.count}</span>
                                        <button
                                            className="btn btn-outline-success btn-sm"
                                            onClick={() => incrementar(item.id)}
                                        >
                                            +
                                        </button>
                                    </div>

                                    <div className="fw-semibold">
                                        ${(item.price * item.count).toLocaleString("es-CL")}
                                    </div>
                                </div>
                            ))}

                            <div className="d-flex justify-content-between align-items-center pt-3">
                                <span className="fw-bold fs-5">
                                    Total: ${total.toLocaleString("es-CL")}
                                </span>
                                <button className="btn btn-primary">Pagar</button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Cart;
