from django.conf import settings
from django.db import models


class Breed(models.Model):
    ORIGIN_CHOICES = [
        ('local', 'Local / Desi'),
        ('imported', 'Imported'),
    ]
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=110, unique=True)
    origin_country = models.CharField(max_length=100, blank=True)
    description = models.TextField(blank=True)
    known_for = models.CharField(
        max_length=255, blank=True,
        help_text="e.g. Tent pegging, endurance, dressage, show jumping"
    )
    image = models.ImageField(upload_to='breeds/', blank=True, null=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return self.name


class Horse(models.Model):
    GENDER_CHOICES = [
        ('stallion', 'Stallion'),
        ('mare', 'Mare'),
        ('gelding', 'Gelding'),
        ('colt', 'Colt'),
        ('filly', 'Filly'),
    ]
    PURPOSE_CHOICES = [
        ('tent_pegging', 'Tent Pegging'),
        ('racing', 'Racing'),
        ('show', 'Show / Dressage'),
        ('breeding', 'Breeding'),
        ('riding', 'Recreational Riding'),
        ('endurance', 'Endurance'),
        ('polo', 'Polo'),
        ('other', 'Other'),
    ]
    STATUS_CHOICES = [
        ('available', 'Available'),
        ('reserved', 'Reserved'),
        ('sold', 'Sold'),
    ]

    owner = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='horses')
    breed = models.ForeignKey(Breed, on_delete=models.PROTECT, related_name='horses')
    name = models.CharField(max_length=100)
    gender = models.CharField(max_length=10, choices=GENDER_CHOICES)
    age_years = models.PositiveSmallIntegerField()
    color = models.CharField(max_length=60)
    height_hands = models.DecimalField(max_digits=4, decimal_places=1, help_text="Height in hands (hh)")
    purpose = models.CharField(max_length=20, choices=PURPOSE_CHOICES, default='other')
    price = models.DecimalField(max_digits=12, decimal_places=2)
    negotiable = models.BooleanField(default=True)
    location = models.CharField(max_length=120)
    pedigree = models.TextField(blank=True, help_text="Lineage / bloodline information")
    description = models.TextField(blank=True)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='available')
    is_vaccinated = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    views = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} ({self.breed.name})"


class HorseImage(models.Model):
    horse = models.ForeignKey(Horse, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='horses/')
    is_primary = models.BooleanField(default=False)

    def __str__(self):
        return f"Image for {self.horse.name}"


class Inquiry(models.Model):
    """A buyer's message to a seller about a horse listing."""
    horse = models.ForeignKey(Horse, on_delete=models.CASCADE, related_name='inquiries')
    sender = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='sent_inquiries')
    message = models.TextField()
    contact_phone = models.CharField(max_length=20, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = 'Inquiries'

    def __str__(self):
        return f"Inquiry from {self.sender} on {self.horse}"


class Favorite(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='favorites')
    horse = models.ForeignKey(Horse, on_delete=models.CASCADE, related_name='favorited_by')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'horse')
