from rest_framework import serializers
from .models import Article, Category, Tag, Comment, ArticleLike, ArticleView


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ('id', 'name', 'slug', 'description')
        read_only_fields = ('id', 'slug')


class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = ('id', 'name', 'slug')
        read_only_fields = ('id', 'slug')


class CommentSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(source='author.username', read_only=True)

    class Meta:
        model = Comment
        fields = ('id', 'article', 'author', 'author_name', 'content', 'is_approved', 'created_at')
        read_only_fields = ('id', 'author', 'created_at', 'is_approved')


class ArticleSerializer(serializers.ModelSerializer):
    """Serializer de lecture — retourne les objets imbriqués."""
    category = CategorySerializer(read_only=True)
    tags = TagSerializer(many=True, read_only=True)
    author_name = serializers.CharField(source='author.username', read_only=True)
    comments_count = serializers.IntegerField(source='comments.count', read_only=True)
    likes_count = serializers.SerializerMethodField()
    views_count = serializers.SerializerMethodField()
    user_has_liked = serializers.SerializerMethodField()

    class Meta:
        model = Article
        fields = ('id', 'title', 'slug', 'excerpt', 'content', 'featured_image',
                  'category', 'tags', 'author', 'author_name', 'views', 'views_count', 
                  'likes_count', 'user_has_liked', 'is_featured',
                  'is_published', 'published_at', 'comments_count')
        read_only_fields = ('id', 'slug', 'views', 'published_at')

    def get_likes_count(self, obj):
        return obj.likes.count()

    def get_views_count(self, obj):
        return obj.article_views.count()

    def get_user_has_liked(self, obj):
        request = self.context.get('request')
        if request:
            ip = self.get_client_ip(request)
            return ArticleLike.objects.filter(article=obj, ip_address=ip).exists()
        return False

    @staticmethod
    def get_client_ip(request):
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            ip = x_forwarded_for.split(',')[0]
        else:
            ip = request.META.get('REMOTE_ADDR')
        return ip


class ArticleWriteSerializer(serializers.ModelSerializer):
    """Serializer d'écriture — accepte category (id) et tags (liste d'ids)."""
    tags = serializers.PrimaryKeyRelatedField(
        many=True, queryset=Tag.objects.all(), required=False
    )

    class Meta:
        model = Article
        fields = ('id', 'title', 'excerpt', 'content', 'featured_image',
                  'category', 'tags', 'is_featured', 'is_published')
        read_only_fields = ('id',)

    def create(self, validated_data):
        tags_data = validated_data.pop('tags', [])
        validated_data['author'] = self.context['request'].user
        article = Article.objects.create(**validated_data)
        article.tags.set(tags_data)
        return article

    def update(self, instance, validated_data):
        tags_data = validated_data.pop('tags', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        if tags_data is not None:
            instance.tags.set(tags_data)
        return instance