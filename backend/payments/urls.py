from django.urls import path
from .views import PaymentRefresh, PaymentWebhook
urlpatterns=[path("<int:pk>/refresh/",PaymentRefresh.as_view(),name="payment-refresh"),path("webhook/",PaymentWebhook.as_view(),name="payment-webhook")]
