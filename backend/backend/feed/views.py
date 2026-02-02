from django.db.models import Count
from rest_framework.decorators import api_view
from rest_framework.response import Response

from rest_framework import viewsets
from .models import Post, Comment
from .serializers import PostSerializer, CommentSerializer


class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all().order_by("-created_at")
    serializer_class = PostSerializer


class CommentViewSet(viewsets.ModelViewSet):
    queryset = Comment.objects.all().order_by("-created_at")
    serializer_class = CommentSerializer

@api_view(["GET"])
def leaderboard(request):
    users_posts = Post.objects.values("username").annotate(
        post_count=Count("id")
    )

    users_comments = Comment.objects.values("username").annotate(
        comment_count=Count("id")
    )

    data = {}

    for user in users_posts:
        data[user["username"]] = {
            "username": user["username"],
            "posts": user["post_count"],
            "comments": 0,
        }

    for user in users_comments:
        if user["username"] in data:
            data[user["username"]]["comments"] = user["comment_count"]
        else:
            data[user["username"]] = {
                "username": user["username"],
                "posts": 0,
                "comments": user["comment_count"],
            }

    leaderboard_data = sorted(
        data.values(),
        key=lambda x: x["posts"] + x["comments"],
        reverse=True,
    )

    return Response(leaderboard_data)
