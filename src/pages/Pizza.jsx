import { useEffect, useState } from "react";

const Pizza = () => {
    const [pizza, setPizza] = useState(null);

    useEffect(() => {
        const getPizza = async () => {
            try {
                const res = await fetch("http://localhost:5000/api/pizzas/p001");
                const data = await res.json();
                setPizza(data);
            } catch (error) {
                console.error("Error cargando pizza:", error);
            }
        };

        getPizza();
    }, []);

    if (!pizza) return <p className="container my-5">Cargando pizza...</p>;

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

                    <button className="btn btn-primary mt-3">Añadir 🛒</button>
                </div>
            </div>
        </section>
    );
};

export default Pizza;
