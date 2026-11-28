"""Payment status refresh and webhook endpoint. Webhook is intentionally not trusted yet."""
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from payments.models import Payment
from store.models import Order
from store.serializers import OrderSerializer
class PaymentRefresh(APIView):
    def post(self,request,pk):
        payment=Payment.objects.select_related("order").filter(pk=pk).first()
        if not payment: return Response({"detail":"Pagamento não encontrado."},status=404)
        # Demo mode keeps the transaction pending. Real provider status polling must be implemented.
        return Response({"payment":payment.public_data(),"order":OrderSerializer(payment.order).data,"detail":"Status consultado. Em modo demo, a transação permanece pendente."})
class PaymentWebhook(APIView):
    authentication_classes=[]; permission_classes=[]
    def post(self,request):
        # Do not mutate payment status until provider-specific signature verification is implemented.
        return Response({"detail":"Webhook endpoint reservado. Validação do provedor ainda não configurada."},status=status.HTTP_501_NOT_IMPLEMENTED)
