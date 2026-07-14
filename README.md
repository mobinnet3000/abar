# ابر انرژی — سامانه جامع نیروگاه خورشیدی

## ⚙️ نصب و اجرا

### ۱. بک‌اند (Django)

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

👤 **پنل ادمین:** http://127.0.0.1:8000/admin/

### ۲. فرانت (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

🌐 **سایت:** http://localhost:5173

---

## 📋 ساختار پروژه

```
backend/
├── core/           # مدل‌ها، ویوها، سریالایزرها، ادمین
│   ├── models.py   # Service, ServiceItem, Post, Contact, CompanyInfo, UserCalculation
│   ├── admin.py    # پنل مدیریت کامل
│   ├── views.py    # API + محاسبه‌گر آفگرید
│   └── urls.py     # نقاط پایانی API
├── backend/        # تنظیمات جنگو
└── manage.py

frontend/
├── src/
│   ├── components/ # Navbar, Hero, Services, Calculator, About, Blog, Contact, Footer, UserPanel
│   ├── hooks/      # useScrollReveal.js, useMouseGlow.js
│   ├── App.jsx     # روتینگ
│   ├── styles.css  # استایل کامل با انیمیشن
│   └── main.jsx    # نقطه ورود
└── index.html
```

## 🔌 API Endpoints

| روش | مسیر | توضیح |
|-----|------|-------|
| GET | `/api/services/` | لیست خدمات |
| GET | `/api/services/by_category/` | خدمات دسته‌بندی شده |
| GET | `/api/posts/` | مقالات |
| GET | `/api/company/` | اطلاعات شرکت |
| POST | `/api/contact/` | فرم تماس |
| POST | `/api/calculator/` | محاسبه‌گر آفگرید |
| POST | `/api/auth/` | دریافت توکن لاگین |

## ✨ ویژگی‌ها

- **صفحه اصلی سینمایی** با گلow و اورب‌های شناور
- **انیمیشن اسکرول** با Intersection Observer
- **افکت موس** — تعقیب نور با حرکت موس
- **محاسبه‌گر آفگرید** با فرمول واقعی (ظرفیت باتری، پنل، اینورتر، ROI)
- **پنل کاربری** با داشبورد، محاسبات ذخیره‌شده، پروفایل
- **راهنمای کامل ادمین** برای مدیریت خدمات، مطالب، پیام‌ها و کاربران
