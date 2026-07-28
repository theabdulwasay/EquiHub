from rest_framework.routers import DefaultRouter
from .views import CategoryViewSet, TopicViewSet, CommentViewSet

router = DefaultRouter()
router.register('categories', CategoryViewSet, basename='category')
router.register('topics', TopicViewSet, basename='topic')
router.register('comments', CommentViewSet, basename='comment')

urlpatterns = router.urls
