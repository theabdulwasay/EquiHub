from django.contrib import admin
from .models import Category, Topic, Comment


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'icon', 'order')
    prepopulated_fields = {'slug': ('name',)}


@admin.register(Topic)
class TopicAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'author', 'is_pinned', 'created_at')
    list_filter = ('category', 'is_pinned')
    search_fields = ('title', 'content')


admin.site.register(Comment)
