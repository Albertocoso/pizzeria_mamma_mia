import { useEffect, useState } from "react";
import Header from "../Header.jsx";
import CardPizza from "../CardPizza.jsx";

const Home = () => {
    const [pizzas, setPizzas] = useState([]);

    useEffect(() => {
        const obtenerPizzas = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/pizzas");
                const data = await response.json();
                setPizzas(data);
            } catch (error) {
                console.error("Error al cargar las pizzas:", error);
            }
        };

        obtenerPizzas();
    }, []);

    return (
        <>
            <Header />

            <main className="container my-5">
                <div className="row g-4">
                    {pizzas.map((pizza) => (
                        <div key={pizza.id} className="col-12 col-sm-6 col-lg-4">
                            <CardPizza
                                id={pizza.id}
                                name={pizza.name}
                                price={pizza.price}
                                ingredients={pizza.ingredients}
                                img={pizza.img}
                                desc={pizza.desc}
                            />
                        </div>
                    ))}
                </div>
            </main>
        </>
    );
};

export default Home;
