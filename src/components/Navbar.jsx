function Navbar({ cartCount }) {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "black",
        color: "white",
      }}
    >
      <h2>Product Listing App</h2>

      <div>
        🛒 Cart: {cartCount}
      </div>
    </nav>
  );
}

export default Navbar;