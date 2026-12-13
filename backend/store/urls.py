from django.urls import path
from .views import register, login, logout, get_category, create_category

urlpatterns = [
    path("register/", register, name="register"),
    path("login/", login, name="login"),
    path("logout/", logout, name="logout"),

    path("categories/", get_category, name="get_category"),
    path("categories/create/", create_category, name="create_category"),
]