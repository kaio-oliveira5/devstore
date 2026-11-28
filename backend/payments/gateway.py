"""Payment-provider boundary. Demo mode is explicit; Pagsmile requires account-specific setup."""
import os
from payments.models import Payment

def create_payment(order, payment):
    provider=os.getenv("PAYMENT_PROVIDER","demo").lower()
    if provider == "demo":
        # Demo simulation: this does NOT contact a payment provider or move money.
        return {"provider":Payment.Provider.DEMO,"reference":f"DEMO-{order.order_number}","status":Payment.Status.PENDING,"checkout_url":"","raw":{"mode":"demo","notice":"Simulated payment only"}}
    if provider == "pagsmile":
        return create_pagsmile_payment(order,payment)
    raise RuntimeError("PAYMENT_PROVIDER desconhecido. Use demo ou pagsmile.")

def create_pagsmile_payment(order,payment):
    """Placeholder adapter: fail closed until API contract and credentials are validated.

    Pagsmile API versions and authentication requirements may vary by merchant/account.
    Do not guess request signatures or endpoint behavior. Complete this function using
    the account's official Sandbox docs, then test creation, status and notification.
    """
    app_id=os.getenv("PAGSMILE_APP_ID","")
    app_key=os.getenv("PAGSMILE_APP_KEY","")
    api_base=os.getenv("PAGSMILE_API_BASE","")
    if not (app_id and app_key and api_base):
        raise RuntimeError("Pagsmile Sandbox ainda não configurado. Informe App ID, App Key e API Base após validar a documentação da conta.")
    raise RuntimeError("Adapter Pagsmile precisa ser concluído e validado com o contrato API/assinatura da conta antes de habilitar.")
