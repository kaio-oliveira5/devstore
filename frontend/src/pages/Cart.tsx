/** Cart page: editable quantities, remove items and totals. */

import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";

import { useCart } from "../context/CartContext";

const money = (v: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(v);

export default function Cart() {
  const { items, subtotal, setQty, remove, clear } = useCart();
  const nav = useNavigate();

  if (!items.length) {
    return (
      <main className="container page-space">
        <div className="empty-state cart-empty">
          <ShoppingBag size={42} />

          <h1>Seu carrinho está vazio</h1>

          <p>
            Explore produtos digitais e encontre recursos para seu próximo
            projeto.
          </p>

          <Link className="button primary" to="/">
            Explorar produtos
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container page-space">
      <div className="page-title">
        <span className="eyebrow">Sua seleção</span>

        <h1>Carrinho de compras</h1>

        <p>
          {items.length} produto(s) ·{" "}
          {items.reduce((s, i) => s + i.quantity, 0)} item(ns)
        </p>
      </div>

      <div className="cart-layout">
        <section className="cart-list">
          {items.map((i) => (
            <article className="cart-item" key={i.product.id}>
              <img src={i.product.image_url} alt={i.product.name} />

              <div className="cart-item-info">
                <Link to={`/products/${i.product.id}`}>
                  <b>{i.product.name}</b>
                </Link>

                <small>{i.product.category_name}</small>

                <strong>{money(Number(i.product.effective_price))}</strong>

                <div className="qty-control">
                  <button
                    onClick={() => setQty(i.product.id, i.quantity - 1)}
                    aria-label="Diminuir"
                  >
                    <Minus size={14} />
                  </button>

                  <span>{i.quantity}</span>

                  <button
                    onClick={() => setQty(i.product.id, i.quantity + 1)}
                    aria-label="Aumentar"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="cart-line-total">
                <b>{money(Number(i.product.effective_price) * i.quantity)}</b>

                <button
                  className="remove-button"
                  onClick={() => remove(i.product.id)}
                  aria-label="Remover produto"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </article>
          ))}

          <button className="text-button" onClick={clear}>
            Limpar carrinho
          </button>

          <Link to="/" className="back-link">
            ← Continuar comprando
          </Link>
        </section>

        <aside className="summary-card">
          <h2>Resumo do pedido</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <b>{money(subtotal)}</b>
          </div>

          <div className="summary-row">
            <span>Frete digital</span>
            <b>Grátis</b>
          </div>

          <div className="summary-row">
            <span>Desconto</span>
            <b>{money(0)}</b>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>{money(subtotal)}</strong>
          </div>

          <button
            className="button primary full"
            onClick={() => nav("/checkout")}
          >
            Ir para checkout
            <ArrowRight size={17} />
          </button>

          <p className="secure-note">Pagamento de demonstração em Sandbox.</p>
        </aside>
      </div>
    </main>
  );
}
