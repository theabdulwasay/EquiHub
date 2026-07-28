from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User


class UserAdmin(BaseUserAdmin):
    fieldsets = BaseUserAdmin.fieldsets + (
        ('Profile', {'fields': ('phone_number', 'location', 'bio', 'avatar', 'is_seller')}),
    )
    list_display = ('username', 'email', 'location', 'is_seller', 'is_staff')


admin.site.register(User, UserAdmin)
