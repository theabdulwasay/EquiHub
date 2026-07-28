import django_filters
from .models import Horse


class HorseFilter(django_filters.FilterSet):
    min_price = django_filters.NumberFilter(field_name='price', lookup_expr='gte')
    max_price = django_filters.NumberFilter(field_name='price', lookup_expr='lte')
    min_age = django_filters.NumberFilter(field_name='age_years', lookup_expr='gte')
    max_age = django_filters.NumberFilter(field_name='age_years', lookup_expr='lte')
    location = django_filters.CharFilter(field_name='location', lookup_expr='icontains')

    class Meta:
        model = Horse
        fields = ['breed', 'gender', 'purpose', 'status', 'location']
