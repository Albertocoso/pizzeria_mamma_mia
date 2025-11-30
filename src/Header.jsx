import "./Header.css";

const Header = () => {
    return (
        <header className="hero">
            <div className="hero-overlay">
                <h1 className="display-4 mb-3">¡Pizzería Mamma Mía!</h1>
                <p className="lead mb-0">
                    Las mejores pizzas que podrás encontrar, con los ingredientes más frescos 🍕
                </p>
            </div>
        </header>
    );
};

export default Header;
