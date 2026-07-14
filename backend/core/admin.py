from django.contrib import admin
from .models import Service, ServiceItem, Post, Contact, CompanyInfo, TeamMember, UserCalculation


class ServiceItemInline(admin.TabularInline):
    model = ServiceItem
    extra = 1


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    inlines = [ServiceItemInline]
    list_display = ['title', 'category', 'order']
    list_editable = ['order']
    list_filter = ['category']


@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    prepopulated_fields = {'slug': ('title',)}
    list_display = ['title', 'published', 'created_at']
    list_filter = ['published']


@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'created_at', 'read']
    list_editable = ['read']
    list_filter = ['read']


@admin.register(CompanyInfo)
class CompanyInfoAdmin(admin.ModelAdmin):
    pass


@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    pass


@admin.register(UserCalculation)
class UserCalculationAdmin(admin.ModelAdmin):
    list_display = ['daily_consumption', 'total_cost', 'roi_years', 'created_at']
