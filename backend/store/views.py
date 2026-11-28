
"""Catalog and order API views. Order totals are recomputed server-side."""

from decimal import Decimal

from django.db import transaction
from django.db.models import Q

from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Category, Product, Order, OrderItem
from .serializers import (
    CategorySerializer,
    ProductSerializer,
    OrderSerializer,
    CreateOrderSerializer,
)

from payments.models import Payment
from payments.gateway import create_payment


class CategoryList(generics.ListAPIView):
    queryset = Category.objects.filter(
        is_active=True,
    ).order_by("name")

    serializer_class = CategorySerializer


class ProductList(generics.ListAPIView):
    serializer_class = ProductSerializer

    def get_queryset(self):
        qs = Product.objects.filter(
            is_active=True,
        ).select_related("category")

        search = self.request.query_params.get("search")
        category = self.request.query_params.get("category")
        featured = self.request.query_params.get("featured")

        if search:
            qs = qs.filter(
                Q(name__icontains=search)
                | Q(short_description__icontains=search)
                | Q(description__icontains=search)
            )

        if category:
            qs = qs.filter(
                category__slug=category,
            )

        if featured == "true":
            qs = qs.filter(
                is_featured=True,
            )

        return qs.order_by("name")


class ProductDetail(generics.RetrieveAPIView):
    queryset = Product.objects.filter(
        is_active=True,
    ).select_related("category")

    serializer_class = ProductSerializer


class OrderList(APIView):
    def get(self, request):
        email = request.query_params.get("email")

        if not email:
            return Response(
                {"detail": "Informe o parâmetro email."},
                status=400,
            )

        qs = (
            Order.objects.filter(
                customer_email__iexact=email,
            )
            .prefetch_related("items", "payments")
            .order_by("-created_at")
        )

        return Response(
            OrderSerializer(qs, many=True).data,
        )


class OrderDetail(generics.RetrieveAPIView):
    queryset = Order.objects.prefetch_related(
        "items",
        "payments",
    )

    serializer_class = OrderSerializer


class CreateOrder(APIView):
    def post(self, request):
        serializer = CreateOrderSerializer(
            data=request.data,
        )

        serializer.is_valid(
            raise_exception=True,
        )

        data = serializer.validated_data

        # Validate all product IDs before opening the order
        # transaction so an invalid cart never leaves a
        # partially-created order behind.
        product_ids = {
            item["product_id"]
            for item in data["items"]
        }

        available = {
            p.id: p
            for p in Product.objects.filter(
                id__in=product_ids,
                is_active=True,
            )
        }

        missing = product_ids - set(available)

        if missing:
            return Response(
                {
                    "detail": (
                        f"Produto(s) indisponível(is): "
                        f"{', '.join(map(str, sorted(missing)))}."
                    )
                },
                status=400,
            )

        with transaction.atomic():
            order = Order.objects.create(
                customer_name=data["customer_name"].strip(),
                customer_email=data["customer_email"].lower(),
                subtotal=Decimal("0.00"),
                total=Decimal("0.00"),
                status=Order.Status.PENDING_PAYMENT,
            )

            subtotal = Decimal("0.00")

            for item in data["items"]:
                product = available[item["product_id"]]
                price = product.effective_price
                line = price * item["quantity"]

                OrderItem.objects.create(
                    order=order,
                    product=product,
                    product_name=product.name,
                    unit_price=price,
                    quantity=item["quantity"],
                    subtotal=line,
                )

                subtotal += line

            order.subtotal = subtotal
            order.total = subtotal

            order.save(
                update_fields=[
                    "subtotal",
                    "total",
                    "updated_at",
                ],
            )

            payment = Payment.objects.create(
                order=order,
                amount=order.total,
                provider=Payment.Provider.DEMO,
                method=data["payment_method"],
            )

            try:
                result = create_payment(
                    order,
                    payment,
                )

                payment.checkout_url = result.get(
                    "checkout_url",
                    "",
                )

                payment.provider_reference = result.get(
                    "reference",
                    "",
                )

                payment.status = result.get(
                    "status",
                    Payment.Status.PENDING,
                )

                payment.provider = result.get(
                    "provider",
                    Payment.Provider.DEMO,
                )

                payment.raw_response = result.get(
                    "raw",
                    {},
                )

                payment.save()

            except Exception as exc:
                payment.status = Payment.Status.FAILED
                payment.error_message = str(exc)[:500]
                payment.save()

                order.status = Order.Status.PAYMENT_FAILED

                order.save(
                    update_fields=[
                        "status",
                        "updated_at",
                    ],
                )

                return Response(
                    {
                        "detail": (
                            "Não foi possível iniciar o pagamento. "
                            "O pedido foi registrado; tente novamente "
                            "ou contate o suporte."
                        )
                    },
                    status=502,
                )

        return Response(
            {
                "order": OrderSerializer(order).data,
                "payment": payment.public_data(),
            },
            status=201,
        )
