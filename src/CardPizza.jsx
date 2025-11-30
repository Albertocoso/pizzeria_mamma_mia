const CardPizza = ({ name, price, ingredients, img }) => {
    return (
        <div className="card h-100 shadow-sm">
            <img src={img} className="card-img-top" alt={name} />
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">{name}</h5>

                <p className="mb-1 fw-semibold">Ingredientes:</p>
                <ul className="mb-3">
                    {ingredients.map((ing, i) => (
                        <li key={i}>{ing}</li>
                    ))}
                </ul>

                <div className="mt-auto d-flex justify-content-between align-items-center">
                    <span className="fw-bold">Precio: ${price.toLocaleString("es-CL")}</span>
                    <div className="d-flex gap-2">
                        <button className="btn btn-outline-primary btn-sm">Ver más</button>
                        <button className="btn btn-primary btn-sm">Añadir 🛒</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CardPizza;
