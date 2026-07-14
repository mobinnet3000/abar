from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    ServiceViewSet, PostViewSet, ContactView,
    CompanyInfoView, calculate_offgrid
)

router = DefaultRouter()
router.register(r'services', ServiceViewSet)
router.register(r'posts', PostViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('contact/', ContactView.as_view(), name='contact'),
    path('company/', CompanyInfoView.as_view(), name='company'),
    path('calculator/', calculate_offgrid, name='calculator'),
]
