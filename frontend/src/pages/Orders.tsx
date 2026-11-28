/** Order lookup by email; demo-only, not an authentication mechanism. */

import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { Search, Package } from "lucide-react";

import { api } from "../services/api";
import type { Order } from "../types";
import StatusBadge from "../components/StatusBadge";

const money = (v: string) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(v));

export default function Orders() {
  const [email, setEmail] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function search(e: FormEvent) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      setOrders(await api.ordersByEmail(email));
      setSearched(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Falha ao consultar pedidos",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container page-space">
      <div className="page-title">
        <span className="eyebrow">Acompanhe</span>

        <h1>Meus pedidos</h1>

        <p>Informe o e-mail utilizado na compra para consultar seus pedidos.</p>
      </div>

      <form className="order-search" onSubmit={search}>
        <input
          type="email"
          required
          placeholder="Seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="button primary" disabled={loading}>
          <Search size={17} />

          {loading ? "Buscando" : "Buscar pedidos"}
        </button>
      </form>

      {error && <div className="notice error">{error}</div>}

      {searched && !orders.length && (
        <div className="empty-state">
          <Package />

          <h3>Nenhum pedido encontrado</h3>

          <p>Verifique o e-mail informado.</p>
        </div>
      )}

      {orders.length > 0 && (
        <div className="orders-list">
          {orders.map((o) => (
            <Link to={`/orders/${o.id}`} className="order-row" key={o.id}>
              <div>
                <b>{o.order_number}</b>

                <small>
                  {new Date(o.created_at).toLocaleDateString("pt-BR")}
                  {" · "}
                  {o.items.map((i) => i.product_name).join(", ")}
                </small>
              </div>

              <strong>{money(o.total)}</strong>

              <StatusBadge status={o.status} />
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
