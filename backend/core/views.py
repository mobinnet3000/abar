import math
from rest_framework import viewsets, generics, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from .models import (
    Service, Post, Contact, CompanyInfo, UserCalculation
)
from .serializers import (
    ServiceSerializer, PostSerializer, ContactSerializer,
    CompanyInfoSerializer, UserCalculationSerializer
)


class ServiceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Service.objects.prefetch_related('items').all()
    serializer_class = ServiceSerializer

    @action(detail=False)
    def by_category(self, request):
        solar = self.queryset.filter(category='solar')
        geo = self.queryset.filter(category='geotech')
        return Response({
            'solar': ServiceSerializer(solar, many=True).data,
            'geotech': ServiceSerializer(geo, many=True).data,
        })


class PostViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Post.objects.filter(published=True)
    serializer_class = PostSerializer
    lookup_field = 'slug'


class ContactView(generics.CreateAPIView):
    queryset = Contact.objects.all()
    serializer_class = ContactSerializer
    permission_classes = [AllowAny]


class CompanyInfoView(generics.RetrieveAPIView):
    queryset = CompanyInfo.objects.all()
    serializer_class = CompanyInfoSerializer

    def get_object(self):
        return CompanyInfo.objects.first()


@api_view(['POST'])
@permission_classes([AllowAny])
def calculate_offgrid(request):
    data = request.data
    try:
        daily_kwh = float(data.get('daily_consumption', 0))
        voltage = float(data.get('system_voltage', 48))
        backup_days = int(data.get('backup_days', 2))
        sun_hours = float(data.get('sun_hours', 5))
        panel_price_per_watt = 25000  # تومان
        battery_price_per_ah = 8000
        inverter_price_per_kw = 7000000
        electricity_tariff = 800  # تومان به ازای هر kWh

        # Battery calculations (50% DoD for lead-acid)
        usable_capacity = daily_kwh * 1000 * backup_days / voltage  # Ah needed
        battery_capacity_ah = math.ceil(usable_capacity / 0.5)
        battery_count = math.ceil(battery_capacity_ah / 200)  # assuming 200Ah batteries
        actual_battery_ah = battery_count * 200

        # Panel calculations
        panel_kw = math.ceil((daily_kwh / sun_hours) * 1.3)  # 30% safety factor
        panel_kw = max(panel_kw, 1)

        # Inverter
        inverter_kw = max(math.ceil(panel_kw * 0.8), 1)

        # Costs
        panel_cost = panel_kw * 1000 * panel_price_per_watt
        battery_cost = actual_battery_ah * battery_price_per_ah
        inverter_cost = inverter_kw * inverter_price_per_kw
        total_cost = panel_cost + battery_cost + inverter_cost + int(total_cost * 0.15)  # 15% installation

        # Annual savings
        annual_production = panel_kw * sun_hours * 365 * 0.8
        annual_savings = annual_production * electricity_tariff

        # ROI
        roi_years = round(total_cost / annual_savings, 1) if annual_savings > 0 else 0

        result = {
            'battery_capacity_ah': actual_battery_ah,
            'battery_count': battery_count,
            'panel_capacity_kw': panel_kw,
            'inverter_capacity_kw': inverter_kw,
            'total_cost': total_cost,
            'annual_savings': int(annual_savings),
            'roi_years': roi_years,
        }

        if request.user.is_authenticated:
            calc = UserCalculation(
                user=request.user, daily_consumption=daily_kwh,
                system_voltage=voltage, backup_days=backup_days,
                battery_capacity=float(actual_battery_ah), battery_count=battery_count,
                panel_capacity=float(panel_kw), inverter_capacity=float(inverter_kw),
                total_cost=float(total_cost), annual_savings=float(annual_savings),
                roi_years=float(roi_years),
            )
            calc.save()

        return Response(result)
    except (ValueError, TypeError, ZeroDivisionError) as e:
        return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
