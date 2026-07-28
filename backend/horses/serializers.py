from rest_framework import serializers
from accounts.serializers import UserSerializer
from .models import Breed, Horse, HorseImage, Inquiry, Favorite


class BreedSerializer(serializers.ModelSerializer):
    horse_count = serializers.IntegerField(source='horses.count', read_only=True)

    class Meta:
        model = Breed
        fields = ['id', 'name', 'slug', 'origin_country', 'description', 'known_for', 'image', 'horse_count']


class HorseImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = HorseImage
        fields = ['id', 'image', 'is_primary']


class HorseListSerializer(serializers.ModelSerializer):
    breed_name = serializers.CharField(source='breed.name', read_only=True)
    primary_image = serializers.SerializerMethodField()
    owner_username = serializers.CharField(source='owner.username', read_only=True)

    class Meta:
        model = Horse
        fields = [
            'id', 'name', 'breed', 'breed_name', 'gender', 'age_years', 'color',
            'height_hands', 'purpose', 'price', 'negotiable', 'location', 'status',
            'primary_image', 'owner_username', 'created_at',
        ]

    def get_primary_image(self, obj):
        img = obj.images.filter(is_primary=True).first() or obj.images.first()
        if img and img.image:
            request = self.context.get('request')
            url = img.image.url
            return request.build_absolute_uri(url) if request else url
        return None


class HorseDetailSerializer(serializers.ModelSerializer):
    breed_detail = BreedSerializer(source='breed', read_only=True)
    owner_detail = UserSerializer(source='owner', read_only=True)
    images = HorseImageSerializer(many=True, read_only=True)
    uploaded_images = serializers.ListField(
        child=serializers.ImageField(), write_only=True, required=False
    )

    class Meta:
        model = Horse
        fields = [
            'id', 'owner', 'owner_detail', 'breed', 'breed_detail', 'name', 'gender',
            'age_years', 'color', 'height_hands', 'purpose', 'price', 'negotiable',
            'location', 'pedigree', 'description', 'status', 'is_vaccinated',
            'created_at', 'updated_at', 'views', 'images', 'uploaded_images',
        ]
        read_only_fields = ['owner', 'views', 'created_at', 'updated_at']

    def create(self, validated_data):
        images = validated_data.pop('uploaded_images', [])
        horse = Horse.objects.create(**validated_data)
        for i, img in enumerate(images):
            HorseImage.objects.create(horse=horse, image=img, is_primary=(i == 0))
        return horse

    def update(self, instance, validated_data):
        images = validated_data.pop('uploaded_images', [])
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        for i, img in enumerate(images):
            HorseImage.objects.create(horse=instance, image=img, is_primary=(i == 0 and not instance.images.exists()))
        return instance


class InquirySerializer(serializers.ModelSerializer):
    sender_detail = UserSerializer(source='sender', read_only=True)

    class Meta:
        model = Inquiry
        fields = ['id', 'horse', 'sender', 'sender_detail', 'message', 'contact_phone', 'created_at']
        read_only_fields = ['sender', 'created_at']


class FavoriteSerializer(serializers.ModelSerializer):
    horse_detail = HorseListSerializer(source='horse', read_only=True)

    class Meta:
        model = Favorite
        fields = ['id', 'horse', 'horse_detail', 'created_at']
        read_only_fields = ['created_at']
