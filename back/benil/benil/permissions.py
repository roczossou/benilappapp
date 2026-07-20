from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsAdminOrReadOnly(BasePermission):
    """
    Autorise la lecture pour tout le monde (y compris les anonymes).
    Seuls les utilisateurs avec role='admin' peuvent écrire (POST, PUT, PATCH, DELETE).
    """

    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        return (
            request.user
            and request.user.is_authenticated
            and request.user.is_superuser
        )


class IsAdminRole(BasePermission):
    """
    Seuls les utilisateurs avec role='admin' peuvent accéder.
    """

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.is_superuser
        )


class IsOwnerOrAdmin(BasePermission):
    """
    L'utilisateur lui-même ou un admin peut accéder à l'objet.
    L'objet doit avoir un attribut 'user' ou 'author'.
    """

    def has_object_permission(self, request, view, obj):
        if request.user.is_superuser:
            return True
        owner = getattr(obj, 'user', None) or getattr(obj, 'author', None)
        return owner == request.user
