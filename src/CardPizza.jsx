import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "./context/CartContext.jsx";

const CardPizza = ({ id, name, price, ingredients = [], img, desc }) => {
    const { addToCart } = useContext(CartContext);

    const handleAdd = () => {
        addToCart({ id, name, price, img });
    };

    return (
        <div className="card h-100 shadow-sm">
            <img src={img} className="card-img-top" alt={name} />

            <div className="card-body d-flex flex-column">
                <h5 className="card-title text-capitalize">
                    {name} <small className="text-muted">({id})</small>
                </h5>

                {desc && <p className="card-text small text-muted">{desc}</p>}

                <p className="fw-semibold mb-1">Ingredientes:</p>
                <ul className="mb-3">
                    {ingredients.map((ing, i) => (
                        <li key={i}>{ing}</li>
                    ))}
                </ul>

                <div className="mt-auto d-flex justify-content-between align-items-center">
                    <span className="fw-bold fs-5">
                        ${price.toLocaleString("es-CL")}
                    </span>

                    <div className="d-flex gap-2">
                        <Link to={`/pizza/${id}`} className="btn btn-outline-primary btn-sm">
                            Ver más
                        </Link>

                        <button className="btn btn-primary btn-sm" onClick={handleAdd}>
                            Añadir 🛒
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CardPizza;
