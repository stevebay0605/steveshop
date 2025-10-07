from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register('products', views.ProductViewSet)
router.register('categories', views.CategoryViewSet)
router.register('pages', views.PageViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('orders/create/', views.create_order, name='create-order'),
    path('settings/', views.get_site_settings, name='site-settings'),
    path('homepage/', views.get_homepage_content, name='homepage-content'),
]