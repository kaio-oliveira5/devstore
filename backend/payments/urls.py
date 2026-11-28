
from django.urls import path

from .views import (
    PaymentRefresh,
    PaymentSimulateApproval,
    PaymentWebhook,
)


urlpatterns = [
    path(
        "<int:pk>/refresh/",
        PaymentRefresh.as_view(),
        name="payment-refresh",
    ),
    path(
        "<int:pk>/simulate-approval/",
        PaymentSimulateApproval.as_view(),
        name="payment-simulate-approval",
    ),
    path(
        "webhook/",
        PaymentWebhook.as_view(),
        name="payment-webhook",
    ),
]
