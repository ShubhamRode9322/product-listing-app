import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // ⭐ PAYMENT STATE
  const [paymentMethod, setPaymentMethod] = useState("cod");

  // SAVE CART
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // EXTRA PRODUCTS
  const extraProducts = [
    {
      id: 101,
      title: "Gaming Chair",
      price: 199,
      image:
        "https://images.pexels.com/photos/586744/pexels-photo-586744.jpeg",
      category: "electronics",
    },
    {
      id: 102,
      title: "Smart Watch",
      price: 99,
      image:
        "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg",
      category: "electronics",
    },
  ];

  // FETCH PRODUCTS
  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=20")
      .then((res) => res.json())
      .then((data) => {
        setProducts([...data, ...extraProducts]);
        setLoading(false);
      });
  }, []);

  // ADD TO CART
  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }

    toast.success("Added to cart 🛒");
  };

  // REMOVE
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // CLEAR
  const clearCart = () => {
    setCart([]);
    toast.info("Cart cleared 🧹");
  };

  // TOTAL
  const getTotalPrice = () =>
    cart.reduce((t, item) => t + item.price * item.quantity, 0);

  const categories = [
    "all",
    "men's clothing",
    "women's clothing",
    "jewelery",
    "electronics",
  ];

  // FILTER
  const filteredProducts = products
    .filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) =>
      selectedCategory === "all"
        ? true
        : p.category === selectedCategory
    );

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#121212" : "#fff",
        color: darkMode ? "white" : "black",
        minHeight: "100vh",
      }}
    >
      <Navbar cartCount={cart.length} />

      <ToastContainer position="bottom-right" autoClose={2000} />

      {/* CONTROLS */}
      <div style={{ textAlign: "center", margin: "10px" }}>
        <button onClick={() => setShowCart(false)}>Products</button>
        <button onClick={() => setShowCart(true)}>Cart</button>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light ☀️" : "Dark 🌙"}
        </button>
      </div>

      {/* LOADING */}
      {loading && <h2 style={{ textAlign: "center" }}>Loading...</h2>}

      {/* PRODUCT DETAILS */}
      {selectedProduct && (
        <div style={{ textAlign: "center", padding: "20px" }}>
          <button onClick={() => setSelectedProduct(null)}>
            Close ❌
          </button>

          <h2>{selectedProduct.title}</h2>
          <img src={selectedProduct.image} width="200" />
          <p>{selectedProduct.description}</p>
          <h3>${selectedProduct.price}</h3>

          <button onClick={() => addToCart(selectedProduct)}>
            Add to Cart 🛒
          </button>
        </div>
      )}

      {/* CART PAGE */}
      {showCart ? (
        <div style={{ textAlign: "center" }}>
          <h2>Your Cart 🛒</h2>

          {cart.length === 0 ? (
            <p>Cart is empty</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} style={{ margin: "15px" }}>
                  <h4>{item.title}</h4>
                  <p>Price: ${item.price}</p>
                  <p>Qty: {item.quantity}</p>
                  <p>Total: ${item.price * item.quantity}</p>

                  <button onClick={() => removeFromCart(item.id)}>
                    Remove ❌
                  </button>
                </div>
              ))}

              <h3>Total Bill: ${getTotalPrice().toFixed(2)}</h3>

              <button onClick={clearCart}>
                Clear Cart 🧹
              </button>

              {/* CHECKOUT */}
              <button onClick={() => setShowCheckout(true)}>
                Proceed to Checkout 💳
              </button>
            </>
          )}
        </div>
      ) : (
        <>
          {/* SEARCH */}
          <div style={{ textAlign: "center", margin: "20px" }}>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ padding: "10px", width: "300px" }}
            />
          </div>

          {/* CATEGORY */}
          <div style={{ textAlign: "center" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  margin: "5px",
                  padding: "8px",
                  background:
                    selectedCategory === cat ? "black" : "gray",
                  color: "white",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* PRODUCTS */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
                openProduct={setSelectedProduct}
              />
            ))}
          </div>
        </>
      )}

      {/* ⭐ CHECKOUT PAGE */}
      {showCheckout && (
        <div style={{ textAlign: "center", padding: "20px" }}>
          <h2>Checkout 💳</h2>

          <h3>Total Amount: ${getTotalPrice().toFixed(2)}</h3>

          <input placeholder="Name" style={{ padding: "10px", margin: "5px" }} />
          <br />

          <input placeholder="Address" style={{ padding: "10px", margin: "5px" }} />
          <br />

          {/* PAYMENT OPTIONS */}
          <h3>Payment Method</h3>

          <label>
            <input
              type="radio"
              value="cod"
              checked={paymentMethod === "cod"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Cash on Delivery
          </label>

          <br />

          <label>
            <input
              type="radio"
              value="upi"
              checked={paymentMethod === "upi"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            UPI Payment
          </label>

          <br />

          <label>
            <input
              type="radio"
              value="card"
              checked={paymentMethod === "card"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Card Payment
          </label>

          <br /><br />

          <button
            onClick={() => {
              toast.success(
                `Order placed using ${paymentMethod.toUpperCase()} 🎉`
              );
              setCart([]);
              setShowCheckout(false);
              setShowCart(false);
            }}
          >
            Place Order 🚀
          </button>

          <br />

          <button onClick={() => setShowCheckout(false)}>
            Back ⬅️
          </button>
        </div>
      )}
    </div>
  );
}

export default App;