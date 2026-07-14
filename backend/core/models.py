from django.db import models
from django.contrib.auth.models import User


SERVICE_CATEGORIES = [
    ('solar', 'طراحی و پیمانکاری نیروگاه‌های خورشیدی'),
    ('geotech', 'مطالعات و آزمایشات ژئوتکنیک و بتن'),
]


class Service(models.Model):
    category = models.CharField(max_length=20, choices=SERVICE_CATEGORIES)
    title = models.CharField(max_length=250)
    description = models.TextField()
    icon = models.CharField(max_length=60, blank=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title


class ServiceItem(models.Model):
    service = models.ForeignKey(Service, on_delete=models.CASCADE, related_name='items')
    title = models.CharField(max_length=250)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.title


class Post(models.Model):
    title = models.CharField(max_length=250)
    slug = models.SlugField(unique=True)
    excerpt = models.TextField()
    content = models.TextField()
    image = models.ImageField(upload_to='posts/', blank=True, null=True)
    published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class Contact(models.Model):
    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    read = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} – {self.email}'


class CompanyInfo(models.Model):
    name = models.CharField(max_length=200, default='ابر انرژی')
    short_description = models.TextField()
    full_description = models.TextField(blank=True)
    mission = models.TextField(blank=True)
    stats_projects = models.IntegerField(default=0)
    stats_customers = models.IntegerField(default=0)
    stats_experience = models.IntegerField(default=0)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name_plural = 'Company Info'

    def __str__(self):
        return self.name


class TeamMember(models.Model):
    company = models.ForeignKey(CompanyInfo, on_delete=models.CASCADE, related_name='team')
    name = models.CharField(max_length=150)
    role = models.CharField(max_length=200)
    image = models.ImageField(upload_to='team/', blank=True, null=True)

    def __str__(self):
        return self.name


class UserCalculation(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True)
    daily_consumption = models.FloatField(verbose_name='مصرف روزانه (kWh)')
    system_voltage = models.FloatField(default=48)
    backup_days = models.IntegerField(default=2)
    battery_capacity = models.FloatField(verbose_name='ظرفیت باتری (Ah)')
    battery_count = models.IntegerField(default=1)
    panel_capacity = models.FloatField(verbose_name='ظرفیت پنل (kW)')
    inverter_capacity = models.FloatField(verbose_name='ظرفیت اینورتر (kW)')
    total_cost = models.FloatField(verbose_name='هزینه کل (تومان)')
    annual_savings = models.FloatField(verbose_name='صرفه‌جویی سالانه')
    roi_years = models.FloatField(verbose_name='بازگشت سرمایه (سال)')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'محاسبه {self.daily_consumption}kWh – {self.created_at.date()}'
