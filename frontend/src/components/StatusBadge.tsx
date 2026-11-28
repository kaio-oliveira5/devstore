/** Human-readable status badge for orders and payments. */

const labels: Record<string, string> = {
  CREATED: "Criado",
  PENDING_PAYMENT: "Aguardando pagamento",
  PENDING: "Pendente",
  PROCESSING: "Processando",
  PAID: "Pago",
  APPROVED: "Aprovado",
  PAYMENT_FAILED: "Falhou",
  FAILED: "Falhou",
  CANCELLED: "Cancelado",
  EXPIRED: "Expirado",
  REFUNDED: "Estornado",
};

export default function StatusBadge({ status }: { status: string }) {
  const cls =
    status === "PAID" || status === "APPROVED"
      ? "success"
      : status === "FAILED" || status === "PAYMENT_FAILED"
        ? "danger"
        : status === "CANCELLED" || status === "EXPIRED"
          ? "neutral"
          : "pending";

  return (
    <span className={`status-badge ${cls}`}>{labels[status] || status}</span>
  );
}
