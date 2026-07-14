from rest_framework import viewsets
from core.models import Service, Post
from .serializers import ServiceSerializer, PostSerializer

class ServiceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer

class PostViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Post.objects.order_by('-created_at')
    serializer_class = PostSerializer
