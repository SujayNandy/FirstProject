import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={{ background: "#0d6efd", padding: "10px", color: "white" }}>
      <div className="container" style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>MyWebsite</h2>

        <button 
          onClick={() => setMenuOpen(!menuOpen)} 
          style={{ background: "white", border: "none", padding: "5px 10px", display: "none" }}
          className="mobile-menu"
        >
          ☰
        </button>

        <ul style={{ display: "flex", gap: "20px", listStyle: "none" }} className={menuOpen ? "show" : "hide"}>
          <li><Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link></li>
          <li><Link to="/about" style={{ color: "white", textDecoration: "none" }}>About</Link></li>
          <li><Link to="/products" style={{ color: "white", textDecoration: "none" }}>Products</Link></li>
          <li><Link to="/services" style={{ color: "white", textDecoration: "none" }}>Services</Link></li>
          <li><Link to="/contact" style={{ color: "white", textDecoration: "none" }}>Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
