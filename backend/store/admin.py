"""Admin registrations for catalog and order management."""
from django.contrib import admin
from .models import Category, Product, Order, OrderItem
@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin): list_display=("name","slug","is_active"); prepopulated_fields={"slug":("name",)}
@admin.register(Product)
class ProductAdmin(admin.ModelAdmin): list_display=("name","category","price","discount_price","is_featured","is_active"); list_filter=("category","is_featured","is_active"); search_fields=("name","description"); prepopulated_fields={"slug":("name",)}
class OrderItemInline(admin.TabularInline): model=OrderItem; extra=0; readonly_fields=("product_name","unit_price","quantity","subtotal")
@admin.register(Order)
class OrderAdmin(admin.ModelAdmin): list_display=("order_number","customer_name","customer_email","total","status","created_at"); list_filter=("status","created_at"); search_fields=("order_number","customer_email","customer_name"); readonly_fields=("order_number","created_at","updated_at"); inlines=(OrderItemInline,)
