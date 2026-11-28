
"""API serializers. Product output exposes computed price,
never accepts price from order client.
"""

from rest_framework import serializers

from .models import Category, Product, Order, OrderItem


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = [
            "id",
            "name",
            "slug",
            "description",
        ]


class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(
        source="category.name",
        read_only=True,
    )

    effective_price = serializers.DecimalField(
        max_digits=10,
        decimal_places=2,
        read_only=True,
    )

    class Meta:
        model = Product
        fields = [
            "id",
            "name",
            "slug",
            "short_description",
            "description",
            "price",
            "discount_price",
            "effective_price",
            "image_url",
            "category",
            "category_name",
            "is_featured",
            "is_active",
        ]


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = [
            "id",
            "product",
            "product_name",
            "unit_price",
            "quantity",
            "subtotal",
        ]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(
        many=True,
        read_only=True,
    )

    payment = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = [
            "id",
            "order_number",
            "customer_name",
            "customer_email",
            "subtotal",
            "discount",
            "total",
            "status",
            "items",
            "payment",
            "created_at",
        ]

    def get_payment(self, obj):
        payment = (
            obj.payments
            .order_by("-created_at")
            .first()
        )

        if not payment:
            return None

        return {
            "id": payment.id,
            "status": payment.status,
            "provider": payment.provider,
            "method": payment.method,
            "checkout_url": payment.checkout_url,
            "provider_reference": payment.provider_reference,
            "demo_mode": payment.provider == "DEMO",
        }


class CreateOrderSerializer(serializers.Serializer):
    customer_name = serializers.CharField(
        max_length=160,
    )

    customer_email = serializers.EmailField()

    payment_method = serializers.ChoiceField(
        choices=[
            ("PIX", "Pix"),
            ("CARD", "Cartão"),
        ],
    )

    items = serializers.ListField(
        child=serializers.DictField(),
        allow_empty=False,
    )

    def validate_items(self, items):
        normalized = []

        for item in items:
            try:
                product_id = int(item.get("product_id"))
                quantity = int(item.get("quantity"))

            except (TypeError, ValueError):
                raise serializers.ValidationError(
                    "Cada item deve ter product_id e quantity inteiros."
                )

            if quantity < 1 or quantity > 20:
                raise serializers.ValidationError(
                    "Quantidade deve ser entre 1 e 20."
                )

            normalized.append(
                {
                    "product_id": product_id,
                    "quantity": quantity,
                }
            )

        return normalized
