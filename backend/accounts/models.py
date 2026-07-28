from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    phone_number = models.CharField(max_length=20, blank=True)
    location = models.CharField(max_length=120, blank=True, help_text="City / region")
    bio = models.TextField(blank=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    is_seller = models.BooleanField(default=False, help_text="Registered as a horse seller/breeder")
    date_joined_platform = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.username
