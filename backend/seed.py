import os, django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from django.contrib.auth.models import User
from core.models import Service, ServiceItem, CompanyInfo, TeamMember, Post

# Superuser
if not User.objects.filter(username='admin').exists():
    User.objects.create_superuser('admin', 'admin@eberenergy.ir', 'admin123')
    print('[OK] superuser created: admin / admin123')

# Company Info
if not CompanyInfo.objects.exists():
    company = CompanyInfo.objects.create(
        name='ابر انرژی',
        short_description='شرکت ابر انرژی با بیش از یک دهه تجربه در زمینه طراحی، پیمانکاری و نظارت بر نیروگاه‌های خورشیدی و همچنین انجام مطالعات ژئوتکنیک و آزمایشات بتن، یکی از پیشگامان صنعت انرژی تجدیدپذیر در کشور است.',
        full_description='ما در ابر انرژی متعهد به ارائه راهکارهای پایدار و اقتصادی برای تولید انرژی پاک هستیم. تیم متخصص ما با بهره‌گیری از آخرین فناوری‌های روز دنیا، پروژه‌های موفق متعددی را در سراسر کشور به انجام رسانده است.',
        mission='توسعه انرژی پاک و تجدیدپذیر با رویکرد اقتصادی و پایدار برای نسل‌های آینده',
        stats_projects=150,
        stats_customers=500,
        stats_experience=12,
    )
    TeamMember.objects.create(company=company, name='مهندس محمد رضایی', role='مدیرعامل')
    TeamMember.objects.create(company=company, name='مهندس سارا احمدی', role='مدیر فنی')
    TeamMember.objects.create(company=company, name='دکتر علی کریمی', role='مشاور ژئوتکنیک')
    print('[OK] company info + team created')

# Services: Solar
solar_svc = Service.objects.create(
    category='solar',
    title='طراحی و پیمانکاری نیروگاه‌های خورشیدی',
    description='طراحی، تأمین تجهیزات، نصب و راه‌اندازی انواع نیروگاه‌های خورشیدی در مقیاس کوچک و بزرگ',
    icon='sun',
    order=1,
)
ServiceItem.objects.create(service=solar_svc, title='نیروگاه آنگرید (متصل به شبکه)', description='سیستم متصل به شبکه سراسری برق با قابلیت تزریق انرژی')
ServiceItem.objects.create(service=solar_svc, title='نیروگاه آفگرید (منفصل از شبکه)', description='سیستم مستقل با باتری ذخیره‌ساز مناسب مناطق دورافتاده')
ServiceItem.objects.create(service=solar_svc, title='نیروگاه هیبریدی', description='ترکیب آنگرید و آفگرید با مدیریت هوشمند انرژی')
ServiceItem.objects.create(service=solar_svc, title='نیروگاه مقیاس بزرگ', description='نیروگاه‌های خورشیدی مگاواتی برای صنایع و مزارع خورشیدی')
print('[OK] solar services created')

# Services: Geotech
geo_svc = Service.objects.create(
    category='geotech',
    title='مطالعات و آزمایشات ژئوتکنیک و بتن',
    description='انجام کلیه مطالعات ژئوتکنیک و آزمایشات بتن برای پروژه‌های نیروگاهی',
    icon='drill',
    order=2,
)
ServiceItem.objects.create(service=geo_svc, title='مطالعات ژئوتکنیک', description='تعیین نوع خاک، ظرفیت باربری و سطح آب زیرزمینی')
ServiceItem.objects.create(service=geo_svc, title='آزمایشات بتن', description='آزمایش مقاومت فشاری، کششی و دوام بتن')
print('[OK] geotech services created')

# Sample Posts
posts = [
    dict(title='راهنمای انتخاب سیستم خورشیدی مناسب', slug='solar-guide', excerpt='نکات کلیدی برای انتخاب بهترین سیستم خورشیدی متناسب با نیاز شما', content='برای انتخاب سیستم خورشیدی مناسب باید به عواملی مانند میزان مصرف روزانه، فضای موجود، بودجه و نوع کاربرد توجه کرد.'),
    dict(title='محاسبه بازگشت سرمایه نیروگاه خورشیدی', slug='roi-calculator', excerpt='روش محاسبه دقیق ROI برای سرمایه‌گذاری در نیروگاه‌های خورشیدی', content='بازگشت سرمایه به عوامل متعددی از جمله هزینه اولیه، تعرفه خرید تضمینی برق، میزان تابش خورشید و هزینه نگهداری بستگی دارد.'),
    dict(title='اهمیت مطالعات ژئوتکنیک در نیروگاه‌ها', slug='geotech-importance', excerpt='چرا آزمایشات ژئوتکنیک قبل از احداث نیروگاه ضروری است', content='مطالعات ژئوتکنیک برای تعیین نوع خاک، ظرفیت باربری، سطح آب زیرزمینی و ارائه توصیه‌های لازم برای فونداسیون ضروری است.'),
]
for p in posts:
    Post.objects.get_or_create(slug=p['slug'], defaults=p)
print('[OK] sample posts created')
print('\n[OK] seed complete!')
