from rest_framework import serializers
from accounts.serializers import UserSerializer
from .models import Category, Topic, Comment


class CategorySerializer(serializers.ModelSerializer):
    topic_count = serializers.IntegerField(source='topics.count', read_only=True)

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'icon', 'order', 'topic_count']


class CommentSerializer(serializers.ModelSerializer):
    author_detail = UserSerializer(source='author', read_only=True)

    class Meta:
        model = Comment
        fields = ['id', 'topic', 'author', 'author_detail', 'content', 'created_at']
        read_only_fields = ['author', 'created_at']


class TopicListSerializer(serializers.ModelSerializer):
    author_username = serializers.CharField(source='author.username', read_only=True)
    category_name = serializers.CharField(source='category.name', read_only=True)
    comment_count = serializers.IntegerField(source='comments.count', read_only=True)

    class Meta:
        model = Topic
        fields = [
            'id', 'category', 'category_name', 'author', 'author_username', 'title',
            'is_pinned', 'views', 'comment_count', 'created_at',
        ]


class TopicDetailSerializer(serializers.ModelSerializer):
    author_detail = UserSerializer(source='author', read_only=True)
    category_detail = CategorySerializer(source='category', read_only=True)
    comments = CommentSerializer(many=True, read_only=True)

    class Meta:
        model = Topic
        fields = [
            'id', 'category', 'category_detail', 'author', 'author_detail', 'title',
            'content', 'is_pinned', 'views', 'created_at', 'updated_at', 'comments',
        ]
        read_only_fields = ['author', 'views', 'created_at', 'updated_at']
