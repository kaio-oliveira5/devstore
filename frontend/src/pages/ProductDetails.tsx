/** Product detail screen and add/buy actions. */

import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Check } from "lucide-react";

import { api } from "../services/api";
import type { Product } from "../types";
import { useCart } from "../context/CartContext";

const money = (v: string | number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(v));

export default function ProductDetails() {
  const { id } = useParams();

  const [p, setP] = useState<Product | null>(null);
  const [err, setErr] = useState("");

  const { add } = useCart();
  const nav = useNavigate();

  useEffect(() => {
    if (id) {
      api
        .product(Number(id))
        .then(setP)
        .catch((e) => setErr(e.message));
    }
  }, [id]);

  if (err) {
    return (
      <main className="container page-space">
        <div className="notice error">Produto não encontrado. {err}</div>

        <Link to="/">Voltar à loja</Link>
      </main>
    );
  }

  if (!p) {
    return (
      <main className="container page-space">
        <div className="skeleton detail-skeleton" />
      </main>
    );
  }

  return (
    <main className="container page-space">
      <Link to="/" className="back-link">
        <ArrowLeft size={17} />
        Voltar para produtos
      </Link>

      <div className="detail-layout">
        <div className="detail-image">
          <img src={p.image_url} alt={p.name} />
        </div>

        <div className="detail-copy">
          <span className="eyebrow">{p.category_name}</span>

          <h1>{p.name}</h1>

          <p className="lead">{p.short_description}</p>

          <strong className="detail-price">{money(p.effective_price)}</strong>

          <p>{p.description}</p>

          <ul className="feature-list">
            <li>
              <Check />
              Produto digital
            </li>

            <li>
              <Check />
              Compra em ambiente seguro de demonstração
            </li>

            <li>
              <Check />
              Sem frete
            </li>
          </ul>

          <div className="detail-actions">
            <button
              className="button primary"
              onClick={() => {
                add(p);
                nav("/cart");
              }}
            >
              <ShoppingCart size={18} />
              Comprar agora
            </button>

            <button className="button secondary" onClick={() => add(p)}>
              Adicionar ao carrinho
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
