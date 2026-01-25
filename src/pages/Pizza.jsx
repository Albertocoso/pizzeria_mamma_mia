import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext.jsx";

const Pizza = () => {
    const { id } = useParams(); // ✅ id dinámico desde la URL
    const { addToCart } = useContext(CartContext);

    const [pizza, setPizza] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const getPizza = async () => {
            try {
                setError("");
                setPizza(null);

                const res = await fetch(`http://localhost:5000/api/pizzas/${id}`);
                if (!res.ok) throw new Error("No se pudo cargar la pizza.");

                const data = await res.json();
                setPizza(data);
            } catch (err) {
                setError(err.message || "Error cargando pizza");
            }
        };

        getPizza();
    }, [id]);

    if (error) return <p className="container my-5 text-danger">{error}</p>;
    if (!pizza) return <p className="container my-5">Cargando pizza...</p>;

    const handleAdd = () => {
        addToCart({ id: pizza.id, name: pizza.name, price: pizza.price, img: pizza.img });
    };

    return (
        <section className="container my-5">
            <div className="row g-4 align-items-start">
                <div className="col-12 col-md-6">
                    <img
                        src={pizza.img}
                        alt={pizza.name}
                        className="img-fluid rounded shadow-sm"
                    />
                </div>

                <div className="col-12 col-md-6">
                    <h2 className="text-capitalize">{pizza.name}</h2>
                    <p className="text-muted">{pizza.desc}</p>

                    <h5>Ingredientes:</h5>
                    <ul>
                        {pizza.ingredients.map((ing, i) => (
                            <li key={i}>{ing}</li>
                        ))}
                    </ul>

                    <h4 className="mt-3">
                        Precio: ${pizza.price.toLocaleString("es-CL")}
                    </h4>

                    <button className="btn btn-primary mt-3" onClick={handleAdd}>
                        Añadir 🛒
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Pizza;
