from rest_framework import generics, filters, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django_filters.rest_framework import DjangoFilterBackend
from .models import Article, Category, Tag, Comment, ArticleView, ArticleLike
from .serializers import (
    ArticleSerializer, ArticleWriteSerializer,
    CategorySerializer, TagSerializer, CommentSerializer
)
from benil.permissions import IsAdminRole


def get_client_ip(request):
    """Récupère l'IP client depuis la requête"""
    x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
    if x_forwarded_for:
        ip = x_forwarded_for.split(',')[0]
    else:
        ip = request.META.get('REMOTE_ADDR')
    return ip


class ArticleListView(generics.ListAPIView):
    """Public : lister les articles publiés."""
    queryset = Article.objects.filter(is_published=True)
    serializer_class = ArticleSerializer
    permission_classes = [permissions.AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category__slug']
    search_fields = ['title', 'content', 'excerpt']
    ordering_fields = ['published_at', 'views']
    ordering = ['-published_at']


class ArticleDetailView(generics.RetrieveAPIView):
    """Public : détail d'un article (par slug) avec tracking IP."""
    queryset = Article.objects.filter(is_published=True)
    serializer_class = ArticleSerializer
    permission_classes = [permissions.AllowAny]
    lookup_field = 'slug'

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        ip = get_client_ip(request)
        user_agent = request.META.get('HTTP_USER_AGENT', '')
        
        # Créer une vue unique par IP (ignore si existe déjà)
        ArticleView.objects.get_or_create(
            article=instance,
            ip_address=ip,
            defaults={'user_agent': user_agent}
        )
        
        serializer = self.get_serializer(instance)
        return Response(serializer.data)


class ArticleLikeView(APIView):
    """Public : liker/unliker un article par IP."""
    permission_classes = [permissions.AllowAny]
    
    def post(self, request, slug):
        try:
            article = Article.objects.get(slug=slug, is_published=True)
        except Article.DoesNotExist:
            return Response({'error': 'Article non trouvé'}, status=status.HTTP_404_NOT_FOUND)
        
        ip = get_client_ip(request)
        user_agent = request.META.get('HTTP_USER_AGENT', '')
        
        # Toggle like
        like, created = ArticleLike.objects.get_or_create(
            article=article,
            ip_address=ip,
            defaults={'user_agent': user_agent}
        )
        
        if not created:
            # Déjà liké, on supprime (unlike)
            like.delete()
            liked = False
        else:
            liked = True
        
        return Response({
            'liked': liked,
            'likes_count': article.likes.count()
        })


class CategoryListView(generics.ListAPIView):
    """Public : lister les catégories."""
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]


class TagListView(generics.ListAPIView):
    """Public : lister les tags."""
    queryset = Tag.objects.all()
    serializer_class = TagSerializer
    permission_classes = [permissions.AllowAny]


class CommentCreateView(generics.CreateAPIView):
    """Utilisateur connecté : ajouter un commentaire."""
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        article_id = self.kwargs.get('article_id')
        article = Article.objects.get(id=article_id)
        serializer.save(article=article, author=self.request.user)


# =============================================================================
# ADMIN VIEWS — Article, Category, Tag (CRUD complet)
# =============================================================================

class ArticleAdminListCreateView(generics.ListCreateAPIView):
    """Admin : lister tous les articles (publiés ou non) et en créer."""
    queryset = Article.objects.all()
    permission_classes = [IsAdminRole]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['title', 'content', 'excerpt']
    ordering = ['-published_at']

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return ArticleWriteSerializer
        return ArticleSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        # Retourner les données complètes avec relations
        instance = serializer.instance
        read_serializer = ArticleSerializer(instance)
        return Response(read_serializer.data, status=status.HTTP_201_CREATED)


class ArticleAdminDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Admin : voir, modifier, supprimer un article (par pk)."""
    queryset = Article.objects.all()
    permission_classes = [IsAdminRole]

    def get_serializer_class(self):
        if self.request.method in ['PUT', 'PATCH']:
            return ArticleWriteSerializer
        return ArticleSerializer

    def update(self, request, *args, **kwargs):
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        self.perform_update(serializer)
        read_serializer = ArticleSerializer(instance)
        return Response(read_serializer.data)


class CategoryAdminListCreateView(generics.ListCreateAPIView):
    """Admin : lister et créer des catégories."""
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAdminRole]


class CategoryAdminDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Admin : modifier, supprimer une catégorie."""
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAdminRole]


class TagAdminListCreateView(generics.ListCreateAPIView):
    """Admin : lister et créer des tags."""
    queryset = Tag.objects.all()
    serializer_class = TagSerializer
    permission_classes = [IsAdminRole]


class TagAdminDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Admin : modifier, supprimer un tag."""
    queryset = Tag.objects.all()
    serializer_class = TagSerializer
    permission_classes = [IsAdminRole]