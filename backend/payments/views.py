
"""Payment status refresh, demo payment simulation and webhook endpoint.
Webhook is intentionally not trusted yet.
"""

from django.db import transaction

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from payments.models import Payment
from store.models import Order
from store.serializers import OrderSerializer


class PaymentRefresh(APIView):
    def post(self, request, pk):
        payment = (
            Payment.objects
            .select_related("order")
            .filter(pk=pk)
            .first()
        )

        if not payment:
            return Response(
                {"detail": "Pagamento não encontrado."},
                status=status.HTTP_404_NOT_FOUND,
            )

        return Response(
            {
                "payment": payment.public_data(),
                "order": OrderSerializer(
                    payment.order,
                ).data,
                "detail": (
                    "Status consultado. "
                    "Em modo demo, a transação permanece pendente."
                    if payment.status == Payment.Status.PENDING
                    else "Status do pagamento consultado."
                ),
            }
        )


class PaymentSimulateApproval(APIView):
    """Simulates approval of a payment in demo mode only."""

    def post(self, request, pk):
        with transaction.atomic():
            payment = (
                Payment.objects
                .select_for_update()
                .select_related("order")
                .filter(pk=pk)
                .first()
            )

            if not payment:
                return Response(
                    {"detail": "Pagamento não encontrado."},
                    status=status.HTTP_404_NOT_FOUND,
                )

            order = payment.order

            if payment.provider != Payment.Provider.DEMO:
                return Response(
                    {
                        "detail": (
                            "A simulação está disponível "
                            "somente para pagamentos DEMO."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if payment.status == Payment.Status.APPROVED:
                return Response(
                    {
                        "payment": payment.public_data(),
                        "order": OrderSerializer(order).data,
                        "detail": "Este pagamento já foi aprovado.",
                    },
                    status=status.HTTP_200_OK,
                )

            if payment.status != Payment.Status.PENDING:
                return Response(
                    {
                        "detail": (
                            "Somente pagamentos pendentes "
                            "podem ser aprovados na simulação."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            payment.status = Payment.Status.APPROVED

            payment.raw_response = {
                **(payment.raw_response or {}),
                "simulation": {
                    "approved": True,
                    "message": "Pagamento aprovado em modo demonstração.",
                },
            }

            payment.save(
                update_fields=[
                    "status",
                    "raw_response",
                    "updated_at",
                ],
            )

            order.status = Order.Status.PAID

            order.save(
                update_fields=[
                    "status",
                    "updated_at",
                ],
            )

        return Response(
            {
                "payment": payment.public_data(),
                "order": OrderSerializer(order).data,
                "detail": (
                    "Pagamento aprovado com sucesso "
                    "em modo demonstração."
                ),
            },
            status=status.HTTP_200_OK,
        )


class PaymentWebhook(APIView):
    authentication_classes = []
    permission_classes = []

    def post(self, request):
        # Do not mutate payment status until provider-specific
        # signature verification is implemented.
        return Response(
            {
                "detail": (
                    "Webhook endpoint reservado. "
                    "Validação do provedor ainda não configurada."
                )
            },
            status=status.HTTP_501_NOT_IMPLEMENTED,
        )
