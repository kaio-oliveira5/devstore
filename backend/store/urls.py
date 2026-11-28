from django.urls import path
from .views import CategoryList, ProductList, ProductDetail, CreateOrder, OrderList, OrderDetail
urlpatterns=[
 path("categories/",CategoryList.as_view(),name="categories"),
 path("products/",ProductList.as_view(),name="products"),
 path("products/<int:pk>/",ProductDetail.as_view(),name="product-detail"),
 path("orders/",OrderList.as_view(),name="orders"),
 path("orders/create/",CreateOrder.as_view(),name="order-create"),
 path("orders/<int:pk>/",OrderDetail.as_view(),name="order-detail"),
]
