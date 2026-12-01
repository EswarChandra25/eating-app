
import React, { useState } from "react";
import "./App.css";

const foods = [
  {
    id: 1,
    name: "Chicken Biryani",
    category: "Biryani",
    price: 220,
    image:"https://i.pinimg.com/736x/70/5d/35/705d3543ed37a7dd6f5861ea1f9eaf2b.jpg"
  },
  {
  
    id: 2,
    name: "Veg Biryani",
    category: "Biryani",
    price: 160,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600"
  },
  {
    id: 3,
    name: "Chicken Burger",
    category: "Fast Food",
    price: 140,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
  },
  {
    id: 4,
    name: "Pizza",
    category: "Fast Food",
    price: 250,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
  },
  {
    id: 5,
    name: "Paneer Curry",
    category: "Indian",
    price: 180,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600"
  },
  {
    id: 6,
    name: "Masala Dosa",
    category: "Indian",
    price: 90,
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600"
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const addToCart = (food) => {
    const existing = cart.find(item => item.id === food.id);

    if (existing) {
      setCart(cart.map(item =>
        item.id === food.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...food, quantity: 1 }]);
    }
  };

  const changeQuantity = (id, amount) => {
    setCart(cart
      .map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + amount }
          : item
      )
      .filter(item => item.quantity > 0)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const filteredFoods = foods.filter(food =>
    food.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || food.category === category)
  );

  return (
    <div>
      <header className="navbar">
        <h2>Food<span>Zone.</span></h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#cart" className="cart-btn">
          🛒 Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">WELCOME TO FOOD ZONE</p>
          <h1>Delicious Food<br />
            <span>Delivered Fresh</span>
          </h1>
          <p>
            Enjoy delicious meals made with fresh ingredients.
            Order your favourite food today!
          </p>
          <a href="#menu" className="primary-btn">
            Explore Menu
          </a>
        </div>
      </section>

      <section className="menu-section" id="menu">
        <h2>Our Special Menu</h2>
        <p className="subtitle">Choose your favourite food</p>

        <input
          className="search"
          type="text"
          placeholder="Search food..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="categories">
          {["All", "Biryani", "Fast Food", "Indian"].map(cat => (
            <button
              key={cat}
              className={category === cat ? "active" : ""}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="food-grid">
          {filteredFoods.map(food => (
            <div className="food-card" key={food.id}>
              <img src={food.image} alt={food.name} />
              <div className="food-info">
                <h3>{food.name}</h3>
                <p>{food.category}</p>
                <div className="food-bottom">
                  <h3>₹{food.price}</h3>
                  <button onClick={() => addToCart(food)}>
                    Add +
                  </button>
                </div>
              </div>
            </div>
          ))}
          {filteredFoods.length === 0 && (
            <p>No food items found.</p>
          )}
        </div>
      </section>

      <section className="cart-section" id="cart">
        <h2>Your Shopping Cart 🛒</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty. Please add some food!</p>
        ) : (
          <>
            {cart.map(item => (
              <div className="cart-item" key={item.id}>
                <div>
                  <h3>{item.name}</h3>
                  <p>₹{item.price} × {item.quantity}</p>
                </div>
                <div className="quantity">
                  <button onClick={() => changeQuantity(item.id, -1)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => changeQuantity(item.id, 1)}>
                    +
                  </button>
                </div>
              </div>
            ))}

            <h2 className="total">Total: ₹{total}</h2>
            <button className="order-btn"
              onClick={() => alert("Thank you! Your demo order total is ₹" + total)}>
              Place Order
            </button>
          </>
        )}
      </section>

      <section className="about" id="about">
        <h2>About Food Zone</h2>
        <p>
          We serve delicious and fresh food with love.
          Our goal is to make every meal special.
        </p>
      </section>

      <section className="contact" id="contact">
        <h2>Contact Us</h2>
        <p>Email: chadullaeswar567@gamil.com</p>
        <p>Phone: +91 8688297671</p>
      </section>

      <footer>
        <p>© 2026 Food Zone. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
