from django.contrib import admin
from .models import Payment
@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin): list_display=("id","order","provider","provider_reference","amount","status","created_at"); list_filter=("provider","status","created_at"); search_fields=("provider_reference","order__order_number","order__customer_email"); readonly_fields=("created_at","updated_at","raw_response")
