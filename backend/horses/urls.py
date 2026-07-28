from rest_framework.routers import DefaultRouter
from .views import BreedViewSet, HorseViewSet, InquiryViewSet, FavoriteViewSet

router = DefaultRouter()
router.register('breeds', BreedViewSet, basename='breed')
router.register('horses', HorseViewSet, basename='horse')
router.register('inquiries', InquiryViewSet, basename='inquiry')
router.register('favorites', FavoriteViewSet, basename='favorite')

urlpatterns = router.urls
