
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setSearchTerm } from "../redux/searchSlice";

function Header() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);
  const searchTerm = useSelector((state) => state.search.searchTerm);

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
          value={searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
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
