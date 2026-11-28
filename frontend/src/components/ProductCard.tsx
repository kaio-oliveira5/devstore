/** Catalog product card with price and add-to-cart action. */

import { Link } from "react-router-dom";
import { ShoppingCart, ArrowUpRight } from "lucide-react";

import type { Product } from "../types";
import { useCart } from "../context/CartContext";

const money = (v: string | number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(v));

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-wrap">
        <img
          src={
            product.image_url || "https://placehold.co/700x500?text=DevStore"
          }
          alt={product.name}
          loading="lazy"
        />

        {product.is_featured && <span className="featured-tag">Destaque</span>}

        <span className="image-arrow">
          <ArrowUpRight size={18} />
        </span>
      </Link>

      <div className="product-info">
        <span className="eyebrow">{product.category_name}</span>

        <Link to={`/products/${product.id}`} className="product-name">
          {product.name}
        </Link>

        <p>{product.short_description}</p>

        <div className="product-bottom">
          <strong>{money(product.effective_price)}</strong>

          <button
            className="icon-button"
            onClick={() => add(product)}
            aria-label={`Adicionar ${product.name} ao carrinho`}
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
