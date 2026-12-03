function Header(){
  return (
    <header className="header">

      <h1 className="logo">ShoppyGlobe</h1>

      <nav className="navigation">
        <a href="/">Home</a>
      </nav>
      
      <div className="search-box">
        <input
         type="text"
         placeholder="Search products..."
        />
        <button>Search</button>
      </div>

      <div className="cart">
        <span>🛒</span>
        <span>Cart (0)</span>
      </div>

    </header>
  );
}

export default Header;
