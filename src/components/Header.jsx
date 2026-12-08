
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const cartItems = useSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header className="header">

      <h1 className="logo">ShoppyGlobe</h1>

      <nav className="navigation">
        <Link to="/">Home</Link>
      </nav>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search products..."
        />
        <button>Search</button>
      </div>

      <div className="cart">
        <Link to="/cart">
          🛒 Cart ({cartCount})
        </Link>
      </div>

    </header>
  );
}

export default Header;
