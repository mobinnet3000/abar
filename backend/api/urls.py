from rest_framework.routers import DefaultRouter
from .views import ServiceViewSet, PostViewSet

router = DefaultRouter()
router.register(r'services', ServiceViewSet)
router.register(r'posts', PostViewSet)
urlpatterns = router.urls
