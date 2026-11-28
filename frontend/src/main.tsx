/** React entry point: router, cart provider and app shell. */

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import OrderDetail from "./pages/OrderDetail";
import "./styles.css";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Navbar />

          <main className="app-main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/orders/:id" element={<OrderDetail />} />

              <Route
                path="*"
                element={
                  <main className="container page-space">
                    <h1>Página não encontrada</h1>
                    <a href="/">Voltar à loja</a>
                  </main>
                }
              />
            </Routes>
          </main>

          <footer className="footer">
            <div className="container footer-inner">
              <Link to="/" className="brand">
                <span className="brand-mark">D</span>
                <span>
                  dev<span className="brand-accent">store</span>
                </span>
              </Link>

              <p>Recursos digitais para quem cria.</p>

              <small>
                Projeto demonstrativo de desafio técnico · Sandbox por Kaio
                Oliveira
              </small>
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
