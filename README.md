<div align="center">

<img src="assets/logo.png" width="72" alt="WatchYourLAN">

# WatchYourLAN فارسی

**دستگاه‌های شبکه‌ات را بشناس؛ تاریخچه اتصال را یکجا ببین.**

[![License](https://img.shields.io/badge/License-MIT-blue)](LICENSE)
![Language](https://img.shields.io/badge/Language-fa%20%2F%20en-0F766E)
![Calendar](https://img.shields.io/badge/Calendar-Solar%20Hijri-0F766E)
![Status](https://img.shields.io/badge/Status-Beta-EA580C)
[![Preview](https://img.shields.io/badge/Preview-v0.1.0--fa.1-0F766E)](RELEASE_FA.md)
[![Persian CI](https://github.com/AminAskariX/WatchYourLAN/actions/workflows/persian-ci.yml/badge.svg?branch=fa-ir)](https://github.com/AminAskariX/WatchYourLAN/actions/workflows/persian-ci.yml)

[English](README_EN.md) · [پروژه اصلی](https://github.com/aceberg/WatchYourLAN) · [راهنمای فارسی](GUIDE_FA.md)

</div>

## 👋 معرفی

WatchYourLAN ابزار سبک و متن‌باز شناسایی و پایش دستگاه‌های شبکه محلی با رابط وب است. نسخه فارسی مستقل از پروژه اصلی توسعه یافته و رابط SolidJS، تقویم و مستندات را بومی می‌کند؛ منطق Go، داده‌ها، پروتکل‌ها و نام متغیرهای تنظیمات حفظ شده‌اند.

> [!NOTE]
> نسخه فعلی Beta است. ۹۳ عبارت رابط در واژه‌نامه فارسی و انگلیسی تعریف شده‌اند. راست‌چین اولیه و آزمون تقویم اضافه شده‌اند؛ [آزمون مرورگر با داده مصنوعی موفق بوده است](https://github.com/AminAskariX/WatchYourLAN/actions/runs/47678306765)؛ بازبینی بصری انسانی همه پوسته‌ها و آزمون اسکن واقعی شبکه هنوز لازم است. تصویر زیر متعلق به پروژه اصلی است، نه تصویر تأییدشده نسخه فارسی.

![نمای اصلی WatchYourLAN](assets/Screenshot_1.png)

## 🚀 امکانات

| ابزار | کاربرد |
| --- | --- |
| 🖥️ دستگاه‌ها | فهرست دستگاه‌ها، نام، IP، MAC، سازنده و وضعیت اتصال |
| 📅 تاریخچه شمسی | نمایش آخرین مشاهده و تاریخچه حضور با تقویم جلالی |
| 🔎 جست‌وجو و فیلتر | فیلتر رابط شبکه، شناخته‌شده بودن و وضعیت اتصال |
| 🔔 اعلان | اطلاع‌رسانی دستگاه جدید با Shoutrrr |
| 📊 یکپارچه‌سازی | InfluxDB2 و Prometheus برای نمایش داده در Grafana |
| 🌐 زبان | فارسی پیش‌فرض، انگلیسی اختیاری، حفظ IP و MAC به صورت LTR |
| 🎨 پوسته | حفظ پوسته‌های upstream و سازگاری اولیه RTL |

## 🐋 نصب محلی با Docker

این دستورها تصویر فارسی را از همین شاخه می‌سازند؛ تصویر رسمی upstream حاوی فارسی‌سازی نیست.

```bash
git clone --branch fa-ir --single-branch https://github.com/AminAskariX/WatchYourLAN.git
cd WatchYourLAN
ip link
export IFACES="eth0" # نام رابط واقعی و مجاز خود را جایگزین کنید
docker compose -f docker-compose.fa.yml up -d --build
```

رابط وب: [http://localhost:8840](http://localhost:8840)

کانتینر از شبکه host برای ARP استفاده می‌کند و پیش‌فرض نسخه فارسی برای رابط وب فقط `127.0.0.1` است. این روش برای میزبان Linux در نظر گرفته شده است. فقط شبکه‌ای را اسکن کنید که مجوز مدیریت آن را دارید.

> [!WARNING]
> WatchYourLAN احراز هویت داخلی ندارد. اگر HOST را تغییر می‌دهید، پورت را به اینترنت عمومی باز نکنید؛ فایروال، TLS و Reverse Proxy احراز هویت‌دار را قبل از دسترسی از راه دور تنظیم کنید. از داده‌های قبلی و تنظیمات پشتیبان تهیه کنید؛ Volume جدید را ابتدا در محیط آزمایشی به کار ببرید.

## ⚙️ تنظیمات پایه

| متغیر | کاربرد | پیش‌فرض Compose فارسی |
| --- | --- | --- |
| IFACES | رابط‌های مجاز با فاصله | الزامی |
| TZ | منطقه زمانی سرور | Asia/Tehran |
| HOST | نشانی شنود | 127.0.0.1 |
| PORT | پورت وب | 8840 |
| COLOR | روشن یا تیره | dark |
| THEME | نام پوسته | sand |

پارامترهای پیشرفته و ذخیره‌سازی در [راهنمای فارسی](GUIDE_FA.md) و [README انگلیسی](README_EN.md) توضیح داده شده‌اند. تنظیمات در `config_v2.yaml` و پایگاه داده در مسیر ماندگار `/data/WatchYourLAN` قرار می‌گیرند.

## 📅 تاریخ شمسی و انتخاب زبان

نمونه: `2026-12-06 00:01:02` ← **۱۴۰۵/۰۹/۱۵، ۰۰:۰۱:۰۲**

از سربرگ فارسی یا English را انتخاب کنید. ترجیح در مرورگر ذخیره می‌شود. تاریخ متنی سرور بدون تبدیل منطقه زمانی دوباره، فقط از تقویم میلادی به شمسی نمایش داده می‌شود. API، مرتب‌سازی، دیتابیس و ورودی تاریخ جست‌وجوی روز همچنان میلادی هستند؛ کنار ورودی، تاریخ شمسی همان روز نمایش داده می‌شود.

## 🧪 توسعه و ساخت

[CI موفق ساخت رابط، Go و Docker](https://github.com/AminAskariX/WatchYourLAN/actions/runs/47676284676). آزمون مرورگر جدید با API مصنوعی، زبان و مسیرهای اصلی را بدون اسکن شبکه بررسی می‌کند.

Node.js 22 (با امکان حذف نوع‌های TypeScript) و Go طبق `backend/go.mod`:

```bash
cd frontend
npm ci
node --experimental-strip-types --test tests/*.test.mjs
make all
cd ../backend
CGO_ENABLED=0 go test ./...
CGO_ENABLED=0 go build -o WatchYourLAN ./cmd/WatchYourLAN
```

مرحله `make all` ضروری است: فایل‌های کامپایل‌شده جدید را در پوشه embed بک‌اند قرار می‌دهد. Dockerfile نیز این مرحله را مستقل انجام می‌دهد. فایل‌های خروجی قدیمی در سورس upstream به‌تنهایی نسخه فارسی نیستند.

## 📚 مستندات

- [راهنمای نصب، امنیت و تنظیمات](GUIDE_FA.md)
- [پرسش‌های متداول فارسی](FAQ_FA.md)
- [تاریخچه تغییرات فارسی](CHANGELOG_FA.md)
- [یادداشت پیش‌انتشار](RELEASE_FA.md) · [Releases](https://github.com/AminAskariX/WatchYourLAN/releases)
- [API رسمی](docs/API.md) و [VLAN / ARP](docs/VLAN_ARP_SCAN.md) — انگلیسی

## 🤝 مشارکت و حقوق نشر

این Fork مستقل و آزمایشی است؛ انتشار رسمی upstream یا تصویر عمومی Docker نیست. مجوز [MIT](LICENSE) و اعتبار پروژه اصلی [aceberg/WatchYourLAN](https://github.com/aceberg/WatchYourLAN) حفظ شده است. برای حمایت از توسعه اصلی، [صفحه حمایت مالی توسعه‌دهنده](https://github.com/aceberg#donate) را ببینید.

**فارسی‌سازی و توسعه نسخه فارسی: م. امین عسکری | [AminAskariX.ir](https://aminaskarix.ir)**
