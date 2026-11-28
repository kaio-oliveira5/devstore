/** Checkout form; backend independently verifies product availability and pricing. */

import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  LockKeyhole,
  ArrowLeft,
  ArrowRight,
  QrCode,
  CreditCard,
  Check,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { api } from "../services/api";

const money = (v: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(v);

type PaymentMethod = "PIX" | "CARD";

export default function Checkout() {
  const { items, subtotal, clear } = useCart();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(
    null,
  );

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const nav = useNavigate();

  if (!items.length) {
    return (
      <main className="container page-space">
        <div className="empty-state">
          <h2>Carrinho vazio</h2>
          <Link to="/">Voltar à loja</Link>
        </div>
      </main>
    );
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (name.trim().length < 3) {
      setError("Informe seu nome completo.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Informe um e-mail válido.");
      return;
    }

    if (!paymentMethod) {
      setError("Selecione uma forma de pagamento.");
      return;
    }

    setBusy(true);

    try {
      const result = await api.createOrder({
        customer_name: name.trim(),
        customer_email: email.trim(),
        payment_method: paymentMethod,
        items: items.map((i) => ({
          product_id: i.product.id,
          quantity: i.quantity,
        })),
      });

      clear();

      nav(`/orders/${result.order.id}`, {
        state: {
          created: true,
        },
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível iniciar o pedido.",
      );
    } finally {
      setBusy(false);
    }
  }

  const paymentOptionStyle = (selected: boolean) => ({
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: "16px",
    padding: "18px",
    textAlign: "left" as const,
    border: selected ? "2px solid #2563eb" : "1px solid #e2e8f0",
    borderRadius: "12px",
    background: selected ? "#eff6ff" : "#ffffff",
    color: "#0f172a",
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: selected ? "0 0 0 3px rgba(37, 99, 235, 0.08)" : "none",
  });

  const paymentIconStyle = (selected: boolean) => ({
    width: "48px",
    height: "48px",
    minWidth: "48px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "10px",
    background: selected ? "#dbeafe" : "#f1f5f9",
    color: selected ? "#2563eb" : "#64748b",
  });

  return (
    <main className="container page-space">
      <Link to="/cart" className="back-link">
        <ArrowLeft size={16} />
        Voltar ao carrinho
      </Link>

      <div className="page-title">
        <span className="eyebrow">Finalização</span>
        <h1>Checkout</h1>
        <p>Informe seus dados para criar o pedido.</p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={submit}>
          <div className="form-section">
            <h2>Dados do comprador</h2>

            <label>
              Nome completo
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome"
                autoComplete="name"
                required
              />
            </label>

            <label>
              E-mail
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@email.com"
                autoComplete="email"
                required
              />
            </label>

            <p className="form-hint">
              O e-mail será usado para localizar seus pedidos nesta versão
              demonstrativa.
            </p>
          </div>

          <div className="form-section">
            <h2>Forma de pagamento</h2>

            <p className="form-hint">
              Escolha como deseja realizar o pagamento.
            </p>

            <div
              className="payment-methods"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "12px",
                marginTop: "16px",
              }}
            >
              <button
                type="button"
                aria-pressed={paymentMethod === "PIX"}
                className={`payment-option ${
                  paymentMethod === "PIX" ? "selected" : ""
                }`}
                style={paymentOptionStyle(paymentMethod === "PIX")}
                onClick={() => setPaymentMethod("PIX")}
              >
                <div
                  className="payment-option-icon"
                  style={paymentIconStyle(paymentMethod === "PIX")}
                >
                  <QrCode size={24} />
                </div>

                <div
                  className="payment-option-info"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    flex: 1,
                  }}
                >
                  <b style={{ fontSize: "15px" }}>Pix</b>
                  <small style={{ color: "#64748b", fontSize: "13px" }}>
                    Pagamento instantâneo
                  </small>
                </div>

                {paymentMethod === "PIX" && (
                  <span
                    className="payment-selected"
                    style={{
                      width: "24px",
                      height: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "50%",
                      background: "#2563eb",
                      color: "#ffffff",
                    }}
                  >
                    <Check size={15} />
                  </span>
                )}
              </button>

              <button
                type="button"
                aria-pressed={paymentMethod === "CARD"}
                className={`payment-option ${
                  paymentMethod === "CARD" ? "selected" : ""
                }`}
                style={paymentOptionStyle(paymentMethod === "CARD")}
                onClick={() => setPaymentMethod("CARD")}
              >
                <div
                  className="payment-option-icon"
                  style={paymentIconStyle(paymentMethod === "CARD")}
                >
                  <CreditCard size={24} />
                </div>

                <div
                  className="payment-option-info"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    flex: 1,
                  }}
                >
                  <b style={{ fontSize: "15px" }}>Cartão</b>
                  <small style={{ color: "#64748b", fontSize: "13px" }}>
                    Crédito · Simulação
                  </small>
                </div>

                {paymentMethod === "CARD" && (
                  <span
                    className="payment-selected"
                    style={{
                      width: "24px",
                      height: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "50%",
                      background: "#2563eb",
                      color: "#ffffff",
                    }}
                  >
                    <Check size={15} />
                  </span>
                )}
              </button>
            </div>

            {paymentMethod && (
              <div
                className="payment-demo"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  padding: "16px",
                  marginTop: "16px",
                  border: "1px solid #bfdbfe",
                  borderRadius: "10px",
                  background: "#eff6ff",
                  color: "#1e40af",
                }}
              >
                <LockKeyhole size={20} style={{ flexShrink: 0 }} />

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                  }}
                >
                  <b style={{ fontSize: "14px" }}>Pagamento demonstrativo</b>

                  <small style={{ color: "#1d4ed8", lineHeight: 1.5 }}>
                    {paymentMethod === "PIX"
                      ? "O pagamento via Pix será simulado nesta versão."
                      : "O pagamento com cartão será simulado nesta versão."}
                  </small>
                </div>
              </div>
            )}
          </div>

          {error && <div className="notice error">{error}</div>}

          <button
            className="button primary full"
            disabled={busy}
            style={{
              minHeight: "52px",
              marginTop: "8px",
              fontSize: "14px",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
            }}
          >
            {busy ? "Criando pedido..." : "Confirmar pedido e continuar"}

            <ArrowRight size={17} />
          </button>
        </form>

        <aside className="summary-card">
          <h2>Seu pedido</h2>

          {items.map((i) => (
            <div className="summary-product" key={i.product.id}>
              <img src={i.product.image_url} alt="" />

              <div>
                <b>{i.product.name}</b>
                <small>Qtd. {i.quantity}</small>
              </div>

              <span>
                {money(Number(i.product.effective_price) * i.quantity)}
              </span>
            </div>
          ))}

          <div className="summary-row">
            <span>Subtotal</span>
            <b>{money(subtotal)}</b>
          </div>

          <div className="summary-row">
            <span>Entrega</span>
            <b>Digital / grátis</b>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>{money(subtotal)}</strong>
          </div>
        </aside>
      </div>
    </main>
  );
}
