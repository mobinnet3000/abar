from rest_framework import serializers
from .models import (
    Service, ServiceItem, Post, Contact,
    CompanyInfo, TeamMember, UserCalculation
)


class ServiceItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceItem
        fields = '__all__'


class ServiceSerializer(serializers.ModelSerializer):
    items = ServiceItemSerializer(many=True, read_only=True)

    class Meta:
        model = Service
        fields = '__all__'


class PostSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = '__all__'


class ContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contact
        fields = '__all__'


class TeamMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = TeamMember
        fields = ['name', 'role', 'image']


class CompanyInfoSerializer(serializers.ModelSerializer):
    team = TeamMemberSerializer(many=True, read_only=True)

    class Meta:
        model = CompanyInfo
        fields = '__all__'


class UserCalculationSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserCalculation
        fields = '__all__'
        read_only_fields = ['user', 'battery_capacity', 'battery_count', 'panel_capacity',
                            'inverter_capacity', 'total_cost', 'annual_savings', 'roi_years']
