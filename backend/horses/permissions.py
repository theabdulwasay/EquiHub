from rest_framework import permissions


class IsOwnerOrReadOnly(permissions.BasePermission):
    """Only the owner of an object may edit or delete it."""

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        owner = getattr(obj, 'owner', None) or getattr(obj, 'sender', None) or getattr(obj, 'user', None)
        return owner == request.user
