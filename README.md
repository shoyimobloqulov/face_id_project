# 🛡️ Face ID Authentication System with Django

![Face ID Technology](licensed-image.jpg)

Ushbu loyiha Django veb-freymvorki va Pythonning sun'iy intellekt kutubxonalari yordamida yaratilgan **Yuzni tanish orqali avtorizatsiya** tizimidir. Loyiha an'anaviy login/parol tizimini biometrik xavfsizlik bilan almashtirish usulini ko'rsatib beradi.



## 🚀 Xususiyatlari
* **Real-time Camera:** Veb-brauzer orqali kameradan jonli oqim olish (Canvas API).
* **Face Encoding:** Yuz xususiyatlarini 128 o'lchamli vektorga o'tkazish va taqqoslash.
* **Modern UI:** Glassmorphism dizayn uslubidagi futuristik interfeys (Bootstrap 5).
* **Python 3.13 Ready:** Eng so'nggi Python versiyalaridagi paketlar ziddiyatini hal qiluvchi maxsus patchlar bilan ta'minlangan.
* **AJAX Integration:** Sahifani yangilamasdan ma'lumot almashish.

## 🛠 Texnologiyalar
* **Backend:** Django 6.0.2
* **AI/ML:** `face_recognition`, `dlib`, `numpy`
* **Frontend:** HTML5 Canvas, JavaScript (Modern ES6), jQuery, Bootstrap 5
* **Database:** SQLite3

---

## 📦 O'rnatish va Ishga tushirish

Loyihani o'zingizning kompyuteringizda ishga tushirish uchun quyidagi qadamlarni ketma-ket bajaring:

### 1. Repozitoriyani yuklab olish
```bash
git clone https://github.com/shoyimobloqulov/face_id_project.git
cd face_id_project
```

### 2. Virtual muhitni yaratish va faollashtirish
```bash
python -m venv venv
# Windows uchun:
.\venv\Scripts\activate
```

### 3. Kutubxonalarni o'rnatish
```bash
pip install -r requirements.txt
# Agarda pkg_resources xatosi chiqsa:
pip install setuptools
```

### 4. Ma'lumotlar bazasini sozlash
```bash
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
```

### 5. Serverni yurgizish
```bash
python manage.py runserver
```