from django.urls import path
from .views import (
    ArticleListView, ArticleDetailView, CategoryListView,
    TagListView, CommentCreateView, ArticleLikeView,
    ArticleAdminListCreateView, ArticleAdminDetailView,
    CategoryAdminListCreateView, CategoryAdminDetailView,
    TagAdminListCreateView, TagAdminDetailView,
)

urlpatterns = [
    # Public — lecture seule
    path('articles/', ArticleListView.as_view(), name='article-list'),
    path('articles/<slug:slug>/', ArticleDetailView.as_view(), name='article-detail'),
    path('articles/<slug:slug>/like/', ArticleLikeView.as_view(), name='article-like'),
    path('categories/', CategoryListView.as_view(), name='category-list'),
    path('tags/', TagListView.as_view(), name='tag-list'),
    path('articles/<int:article_id>/comments/', CommentCreateView.as_view(), name='comment-create'),

    # Admin — CRUD complet (par pk)
    path('admin/articles/', ArticleAdminListCreateView.as_view(), name='article-admin-list'),
    path('admin/articles/<int:pk>/', ArticleAdminDetailView.as_view(), name='article-admin-detail'),
    path('admin/categories/', CategoryAdminListCreateView.as_view(), name='category-admin-list'),
    path('admin/categories/<int:pk>/', CategoryAdminDetailView.as_view(), name='category-admin-detail'),
    path('admin/tags/', TagAdminListCreateView.as_view(), name='tag-admin-list'),
    path('admin/tags/<int:pk>/', TagAdminDetailView.as_view(), name='tag-admin-detail'),
]