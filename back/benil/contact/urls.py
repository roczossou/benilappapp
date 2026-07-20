from django.urls import path
from .views import (
    MessageCreateView, MessageListView, MessageDetailView,
    DevisCreateView, DevisListView, DevisDetailView,
    NewsletterSubscribeView, NewsletterListView, NewsletterDetailView,
)

urlpatterns = [
    # Messages — public create, admin list/detail
    path('messages/', MessageListView.as_view(), name='message-list'),
    path('messages/create/', MessageCreateView.as_view(), name='message-create'),
    path('messages/<int:pk>/', MessageDetailView.as_view(), name='message-detail'),

    # Devis — public create, admin list/detail
    path('devis/', DevisListView.as_view(), name='devis-list'),
    path('devis/create/', DevisCreateView.as_view(), name='devis-create'),
    path('devis/<int:pk>/', DevisDetailView.as_view(), name='devis-detail'),

    # Newsletter — public subscribe, admin list/detail
    path('newsletter/', NewsletterListView.as_view(), name='newsletter-list'),
    path('newsletter/subscribe/', NewsletterSubscribeView.as_view(), name='newsletter-subscribe'),
    path('newsletter/<int:pk>/', NewsletterDetailView.as_view(), name='newsletter-detail'),
]