"""Payment attempts are separate from orders, allowing retries and provider references."""

from django.db import models

from store.models import Order


class Payment(models.Model):
    class Provider(models.TextChoices):
        DEMO = "DEMO", "Demo mode"
        PAGSMILE = "PAGSMILE", "Pagsmile"

    class Status(models.TextChoices):
        PENDING = "PENDING", "Pendente"
        PROCESSING = "PROCESSING", "Processando"
        APPROVED = "APPROVED", "Aprovado"
        FAILED = "FAILED", "Falhou"
        CANCELLED = "CANCELLED", "Cancelado"
        EXPIRED = "EXPIRED", "Expirado"

    order = models.ForeignKey(
        Order,
        related_name="payments",
        on_delete=models.CASCADE,
    )

    provider = models.CharField(
        max_length=20,
        choices=Provider.choices,
        default=Provider.DEMO,
    )

    provider_reference = models.CharField(
        max_length=120,
        blank=True,
        db_index=True,
    )

    method = models.CharField(
        max_length=40,
        blank=True,
    )

    amount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
    )

    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PENDING,
    )

    checkout_url = models.URLField(blank=True)

    raw_response = models.JSONField(
        default=dict,
        blank=True,
    )

    error_message = models.TextField(blank=True)

    created_at = models.DateTimeField(
        auto_now_add=True,
    )

    updated_at = models.DateTimeField(
        auto_now=True,
    )

    def public_data(self):
        return {
            "id": self.id,
            "provider": self.provider,
            "reference": self.provider_reference,
            "method": self.method,
            "amount": str(self.amount),
            "status": self.status,
            "checkout_url": self.checkout_url,
            "demo_mode": self.provider == self.Provider.DEMO,
        }

    def __str__(self):
        return f"{self.order.order_number} / {self.status}"