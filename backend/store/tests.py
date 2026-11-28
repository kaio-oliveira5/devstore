"""Smoke tests for catalog and server-side order calculation."""
from decimal import Decimal
from django.test import TestCase
from rest_framework.test import APIClient
from .models import Category, Product

class StoreApiTests(TestCase):
    def setUp(self):
        self.client=APIClient()
        self.category=Category.objects.create(name="Templates",slug="templates")
        self.product=Product.objects.create(name="Test Product",slug="test-product",short_description="Test",description="Test item",price=Decimal("10.00"),category=self.category,is_active=True)
    def test_catalog_returns_products(self):
        response=self.client.get("/api/products/")
        self.assertEqual(response.status_code,200)
        self.assertEqual(len(response.data),1)
    def test_order_total_uses_database_price(self):
        response=self.client.post("/api/orders/create/",{"customer_name":"Test Buyer","customer_email":"buyer@example.com","items":[{"product_id":self.product.id,"quantity":2}]},format="json")
        self.assertEqual(response.status_code,201)
        self.assertEqual(response.data["order"]["total"],"20.00")
    def test_inactive_product_is_rejected(self):
        self.product.is_active=False;self.product.save()
        response=self.client.post("/api/orders/create/",{"customer_name":"Test Buyer","customer_email":"buyer@example.com","items":[{"product_id":self.product.id,"quantity":1}]},format="json")
        self.assertEqual(response.status_code,400)
