from django.contrib import admin
from .models import Breed, Horse, HorseImage, Inquiry, Favorite


class HorseImageInline(admin.TabularInline):
    model = HorseImage
    extra = 1


@admin.register(Breed)
class BreedAdmin(admin.ModelAdmin):
    list_display = ('name', 'origin_country', 'known_for')
    prepopulated_fields = {'slug': ('name',)}
    search_fields = ('name',)


@admin.register(Horse)
class HorseAdmin(admin.ModelAdmin):
    list_display = ('name', 'breed', 'owner', 'price', 'status', 'created_at')
    list_filter = ('breed', 'status', 'purpose', 'gender')
    search_fields = ('name', 'location')
    inlines = [HorseImageInline]


admin.site.register(Inquiry)
admin.site.register(Favorite)
