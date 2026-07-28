from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Breed, Horse, Inquiry, Favorite
from .serializers import (
    BreedSerializer, HorseListSerializer, HorseDetailSerializer,
    InquirySerializer, FavoriteSerializer,
)
from .permissions import IsOwnerOrReadOnly
from .filters import HorseFilter


class BreedViewSet(viewsets.ModelViewSet):
    queryset = Breed.objects.all()
    serializer_class = BreedSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    lookup_field = 'slug'
    search_fields = ['name', 'origin_country', 'known_for']


class HorseViewSet(viewsets.ModelViewSet):
    queryset = Horse.objects.select_related('breed', 'owner').prefetch_related('images').all()
    permission_classes = [permissions.IsAuthenticatedOrReadOnly, IsOwnerOrReadOnly]
    filterset_class = HorseFilter
    search_fields = ['name', 'description', 'location', 'breed__name']
    ordering_fields = ['price', 'created_at', 'age_years']

    def get_serializer_class(self):
        if self.action == 'list':
            return HorseListSerializer
        return HorseDetailSerializer

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.views += 1
        instance.save(update_fields=['views'])
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    @action(detail=False, methods=['get'], permission_classes=[permissions.IsAuthenticated])
    def mine(self, request):
        qs = self.get_queryset().filter(owner=request.user)
        page = self.paginate_queryset(qs)
        serializer = HorseListSerializer(page or qs, many=True, context={'request': request})
        if page is not None:
            return self.get_paginated_response(serializer.data)
        return Response(serializer.data)

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def toggle_favorite(self, request, pk=None):
        horse = self.get_object()
        fav, created = Favorite.objects.get_or_create(user=request.user, horse=horse)
        if not created:
            fav.delete()
            return Response({'favorited': False})
        return Response({'favorited': True})


class InquiryViewSet(viewsets.ModelViewSet):
    serializer_class = InquirySerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrReadOnly]

    def get_queryset(self):
        user = self.request.user
        # inquiries sent by me OR received on horses I own
        return Inquiry.objects.filter(sender=user) | Inquiry.objects.filter(horse__owner=user)

    def perform_create(self, serializer):
        serializer.save(sender=self.request.user)


class FavoriteViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = FavoriteSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Favorite.objects.filter(user=self.request.user)
