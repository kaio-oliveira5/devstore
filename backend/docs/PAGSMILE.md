# Pagsmile integration notes

The project contains an isolated provider adapter, but does not claim a working Pagsmile integration. The official Pagsmile documentation currently exposes API reference pages and merchant onboarding/testing; the exact authentication and payment contract should be confirmed for the credentials supplied to the candidate.

Official documentation: https://docs.pagsmile.com/
Pagsmile onboarding/testing info: https://www.pagsmile.com/pt/

Before enabling `PAYMENT_PROVIDER=pagsmile`:
1. Obtain merchant Sandbox credentials.
2. Confirm the applicable API version, API base URL, authentication/signature scheme, required fields, available payment methods and return/notify behavior.
3. Implement `create_pagsmile_payment` in `backend/payments/gateway.py` using that contract.
4. Implement provider status lookup and webhook signature verification in `payments/views.py`.
5. Test success, pending, declined, timeout, duplicate notification and invalid signature cases.
6. Never expose keys in the frontend or commit them.

Until this work is completed, use `PAYMENT_PROVIDER=demo`; this creates local demo payment records and is not a real Sandbox payment.
