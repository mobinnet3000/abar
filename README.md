<div align="center">

# ☀️ ابر انرژی | Abar Energy

### سامانه جامع طراحی، پیمانکاری و مطالعات نیروگاه‌های خورشیدی

سایت شرکتی مدرن با **Django REST** و **React** — دارای صفحه اصلی سینمایی، محاسبه‌گر آنلاین، پنل مدیریت اختصاصی و انیمیشن‌های تعاملی

![Django](https://img.shields.io/badge/Django-4.2-092E20?style=for-the-badge&logo=django)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite)
![DRF](https://img.shields.io/badge/DRF-REST_API-A30000?style=for-the-badge)

</div>

---

## 📖 معرفی

**ابر انرژی** یک وب‌اپلیکیشن کامل برای شرکت‌های فعال در حوزه انرژی خورشیدی است که شامل معرفی خدمات، محاسبه‌گر تخصصی نیروگاه آفگرید، انتشار مقالات، پنل کاربری و داشبورد مدیریت می‌شود. رابط کاربری با تم تیره سینمایی، تصاویر واقعی و انیمیشن‌های اسکرول/موس طراحی شده است.

---

## ✨ ویژگی‌ها

### 🎨 رابط کاربری و انیمیشن
- صفحه اصلی سینمایی با اورب‌های شناور و گرادینت پویا
- افکت **tilt سه‌بعدی** روی تصویر Hero با حرکت موس
- **تعقیب نور (mouse glow)** با حرکت موس
- **نوار پیشرفت اسکرول** + دکمه بازگشت به بالا
- **شمارنده انیمیشنی** آمار (count-up)
- **ذرات متحرک** پس‌زمینه با خطوط اتصال
- انیمیشن پلکانی (stagger) و reveal هنگام اسکرول
- تصاویر واقعی پنل خورشیدی و طراحی کاملاً ریسپانسیو (RTL فارسی)

### ⚡ بخش خدمات
- **الف) طراحی و پیمانکاری نیروگاه‌های خورشیدی**
  - نیروگاه آنگرید (متصل به شبکه)
  - نیروگاه آفگرید (منفصل از شبکه)
  - نیروگاه هیبریدی
  - نیروگاه مقیاس بزرگ
- **ب) مطالعات و آزمایشات ژئوتکنیک و بتن**
  - مطالعات ژئوتکنیک
  - آزمایشات بتن
- هر خدمت **صفحه اختصاصی** با مشخصات فنی، ویژگی‌ها و CTA دارد

### 🧮 محاسبه‌گر نیروگاه آفگرید
محاسبه دقیق بر اساس مصرف روزانه، ولتاژ سیستم، روزهای پشتیبان و ساعت آفتابی:
- ظرفیت باتری و تعداد آن
- ظرفیت پنل و اینورتر
- هزینه تقریبی + صرفه‌جویی سالانه + **بازگشت سرمایه (ROI)**

### 👤 پنل کاربری و مدیریت
- پنل کاربری با داشبورد، محاسبات ذخیره‌شده و پروفایل
- **داشبورد مدیریت اختصاصی ری‌اکتی** در مسیر `/admin`
- پنل مدیریت Django برای CRUD کامل خدمات، مقالات، پیام‌ها و کاربران

---

## 🛠 پشته فناوری

| بخش | فناوری |
|------|--------|
| بک‌اند | Django, Django REST Framework |
| احراز هویت | Token Authentication (DRF) |
| دیتابیس | SQLite (قابل تغییر به PostgreSQL) |
| فرانت | React 18, React Router, Vite |
| ارتباط | Axios |
| استایل | CSS خام + انیمیشن‌های سفارشی |

---

## ⚙️ نصب و راه‌اندازی

### پیش‌نیازها
- Python 3.10+
- Node.js 18+

### ۱. کلون پروژه
```bash
git clone https://github.com/mobinnet3000/abar.git
cd abar
```

### ۲. بک‌اند (Django)
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python seed.py            # داده اولیه + کاربر ادمین (admin / admin123)
python manage.py runserver
```
> 🔗 API روی `http://127.0.0.1:8000/api/` و پنل جنگو روی `http://127.0.0.1:8000/admin/`

### ۳. فرانت (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
> 🔗 سایت روی `http://localhost:5173`

---

## 🔑 دسترسی‌ها

| مورد | آدرس | نام کاربری | رمز |
|------|------|-----------|-----|
| سایت اصلی | `http://localhost:5173` | — | — |
| داشبورد ری‌اکت | `http://localhost:5173/admin` | `admin` | `admin123` |
| پنل جنگو | `http://127.0.0.1:8000/admin/` | `admin` | `admin123` |

> ⚠️ رمز پیش‌فرض `seed.py` صرفاً برای توسعه است. در محیط واقعی حتماً آن را تغییر دهید.

---

## 📋 ساختار پروژه

```
abar/
├── backend/
│   ├── core/
│   │   ├── models.py        # Service, ServiceItem, Post, Contact, CompanyInfo, TeamMember, UserCalculation
│   │   ├── admin.py         # پنل مدیریت
│   │   ├── views.py         # API + محاسبه‌گر آفگرید
│   │   ├── serializers.py
│   │   └── urls.py
│   ├── backend/             # تنظیمات جنگو
│   ├── seed.py              # داده اولیه
│   ├── requirements.txt
│   └── manage.py
│
└── frontend/
    ├── src/
    │   ├── components/      # Hero, Services, ServicesPage, ServiceDetail, Calculator,
    │   │                    # Gallery, About, AboutPage, Blog, BlogDetail, Contact,
    │   │                    # Footer, Navbar, UserPanel, AdminLogin, AdminDashboard,
    │   │                    # Particles, ScrollProgress, icons
    │   ├── hooks/           # useScrollReveal, useMouseGlow, useCountUp, useParallax
    │   ├── images.js        # مدیریت متمرکز تصاویر
    │   ├── api.js           # کلاینت Axios
    │   ├── App.jsx          # روتینگ
    │   ├── styles.css       # استایل کامل
    │   └── main.jsx
    ├── index.html
    └── package.json
```

---

## 🔌 API Endpoints

| متد | مسیر | توضیح |
|-----|------|-------|
| `GET` | `/api/services/` | لیست خدمات |
| `GET` | `/api/services/by_category/` | خدمات دسته‌بندی‌شده |
| `GET` | `/api/posts/` | لیست مقالات |
| `GET` | `/api/posts/<slug>/` | جزئیات مقاله |
| `GET` | `/api/company/` | اطلاعات شرکت |
| `POST` | `/api/contact/` | ارسال فرم تماس |
| `POST` | `/api/calculator/` | محاسبه نیروگاه آفگرید |
| `POST` | `/api/auth/` | دریافت توکن ورود |

### نمونه درخواست محاسبه‌گر
```json
POST /api/calculator/
{
  "daily_consumption": 10,
  "system_voltage": 48,
  "backup_days": 2,
  "sun_hours": 5
}
```

---

## 🗺 مسیرهای فرانت

| مسیر | صفحه |
|------|------|
| `/` | خانه (Hero، خدمات، گالری، محاسبه‌گر، درباره، مقالات، تماس) |
| `/services` | لیست کامل خدمات |
| `/services/:slug` | جزئیات هر خدمت |
| `/calculator` | محاسبه‌گر آفگرید |
| `/about` | درباره ما و تیم |
| `/blog` | مقالات |
| `/blog/:slug` | جزئیات مقاله |
| `/contact` | تماس با ما |
| `/panel` | پنل کاربری |
| `/admin` | داشبورد مدیریت |

---

## 🚀 توسعه‌های آینده

- CRUD کامل داخل داشبورد ری‌اکت (بدون نیاز به Django admin)
- آپلود تصویر واقعی برای مقالات و پروژه‌ها
- گالری پروژه‌های اجراشده با فیلتر دسته‌بندی
- خروجی PDF برای نتایج محاسبه‌گر
- چندزبانه (فارسی/انگلیسی) با i18next
- دیپلوی با Docker + Nginx + PostgreSQL

---

<div align="center">

ساخته‌شده با ❤️ برای **ابر انرژی**

</div>
