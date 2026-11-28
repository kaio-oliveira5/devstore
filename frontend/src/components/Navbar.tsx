/** Responsive navigation and live cart badge. */

import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";

import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-inner container">
        <Link to="/" className="brand">
          <span className="brand-mark">D</span>

          <span>
            dev<span className="brand-accent">store</span>
          </span>
        </Link>

        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? "nav-links open" : "nav-links"}>
          <NavLink to="/" onClick={() => setOpen(false)}>
            Início
          </NavLink>

          <a href="/#catalog" onClick={() => setOpen(false)}>
            Produtos
          </a>

          <NavLink to="/orders" onClick={() => setOpen(false)}>
            Meus pedidos
          </NavLink>
        </nav>

        <Link to="/cart" className="cart-link">
          <ShoppingBag size={19} />

          <span>Carrinho</span>

          <b className="cart-badge">{count}</b>
        </Link>
      </div>
    </header>
  );
}
