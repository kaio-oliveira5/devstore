/** Order detail/status page with demo payment approval. */

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  CheckCircle2,
  Clock,
  RefreshCw,
  ArrowLeft,
  CreditCard,
  QrCode,
  Check,
} from "lucide-react";

import { api } from "../services/api";
import type { Order } from "../types";
import StatusBadge from "../components/StatusBadge";

const money = (v: string) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(v));

export default function OrderDetail() {
  const { id } = useParams();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (id) {
      api
        .order(Number(id))
        .then(setOrder)
        .catch((e) => setMsg(e.message))
        .finally(() => setLoading(false));
    }
  }, [id]);

  async function refresh() {
    if (!order?.payment) return;

    setBusy(true);
    setMsg("");

    try {
      const res = await api.refreshPayment(order.payment.id);

      setOrder(res.order);
      setMsg(res.detail || "Status consultado com sucesso.");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Erro ao consultar.");
    } finally {
      setBusy(false);
    }
  }

  async function simulateApproval() {
    if (!order?.payment) return;

    setBusy(true);
    setMsg("");

    try {
      const res = await api.simulatePaymentApproval(order.payment.id);

      setOrder(res.order);
      setMsg(res.detail || "Pagamento aprovado em modo demonstrativo.");
    } catch (e) {
      setMsg(
        e instanceof Error
          ? e.message
          : "Não foi possível simular a aprovação.",
      );
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return (
      <main className="container page-space">
        <div className="skeleton detail-skeleton" />
      </main>
    );
  }

  if (!order) {
    return (
      <main className="container page-space">
        <div className="notice error">Pedido não encontrado. {msg}</div>

        <Link to="/orders">Consultar pedidos</Link>
      </main>
    );
  }

  const paid = order.status === "PAID";
  const payment = order.payment;

  const paymentMethod =
    payment?.method === "PIX"
      ? "Pix"
      : payment?.method === "CARD"
        ? "Cartão"
        : payment?.method || "Não informado";

  const isDemoPending = payment?.demo_mode && payment.status === "PENDING";

  return (
    <main className="container page-space">
      <Link to="/orders" className="back-link">
        <ArrowLeft size={16} />
        Meus pedidos
      </Link>

      <div className={`order-result ${paid ? "paid" : "pending-result"}`}>
        <div className="result-icon">{paid ? <CheckCircle2 /> : <Clock />}</div>

        <h1>{paid ? "Pagamento aprovado!" : "Pedido criado"}</h1>

        <p>
          {paid
            ? "Seu pedido foi confirmado."
            : "Seu pedido está aguardando confirmação de pagamento."}
        </p>

        <StatusBadge status={order.status} />
      </div>

      <div className="order-detail-grid">
        <section className="summary-card">
          <h2>Pedido {order.order_number}</h2>

          <p className="muted">
            Criado em {new Date(order.created_at).toLocaleString("pt-BR")}
          </p>

          <div className="order-items">
            {order.items.map((i) => (
              <div className="summary-product" key={i.id}>
                <div className="order-product-placeholder">D</div>

                <div>
                  <b>{i.product_name}</b>
                  <small>Quantidade: {i.quantity}</small>
                </div>

                <span>{money(i.subtotal)}</span>
              </div>
            ))}
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <b>{money(order.subtotal)}</b>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>{money(order.total)}</strong>
          </div>
        </section>

        <section className="summary-card payment-status-card">
          <h2>Pagamento</h2>

          {payment ? (
            <>
              <div className="summary-row">
                <span>Forma de pagamento</span>

                <b className="payment-method-label">
                  {payment.method === "PIX" ? (
                    <QrCode size={17} />
                  ) : (
                    <CreditCard size={17} />
                  )}

                  {paymentMethod}
                </b>
              </div>

              <div className="summary-row">
                <span>Provedor</span>
                <b>{payment.provider}</b>
              </div>

              <div className="summary-row">
                <span>Referência</span>
                <b>{payment.provider_reference || "—"}</b>
              </div>

              <div className="summary-row">
                <span>Status</span>
                <StatusBadge status={payment.status} />
              </div>

              {payment.demo_mode && (
                <div className="notice warning">
                  Modo demonstrativo: nenhum pagamento real foi enviado ao
                  gateway.
                </div>
              )}

              {isDemoPending && (
                <button
                  className="button primary full"
                  onClick={simulateApproval}
                  disabled={busy}
                >
                  <Check size={17} />

                  {busy
                    ? "Processando simulação..."
                    : "Simular pagamento aprovado"}
                </button>
              )}

              <button
                className="button secondary full"
                onClick={refresh}
                disabled={busy}
              >
                <RefreshCw size={16} />

                {busy ? "Consultando..." : "Atualizar status"}
              </button>

              {paid && (
                <div className="notice success">
                  <CheckCircle2 size={18} />
                  Pagamento confirmado. Pedido aprovado!
                </div>
              )}
            </>
          ) : (
            <p>Pagamento não disponível.</p>
          )}

          <p className="secure-note">
            O status de pagamento deve ser confirmado pelo gateway. Esta versão
            utiliza uma simulação local.
          </p>
        </section>
      </div>

      {msg && <div className="notice info">{msg}</div>}

      <Link to="/" className="button secondary">
        Continuar comprando
      </Link>
    </main>
  );
}
