// Display-only localization. Network values, configuration keys and API routes stay unchanged.
const fa = {
  "Home": "خانه",
  "Config": "تنظیمات",
  "History": "تاریخچه",
  "Language": "زبان",
  "Github": "GitHub",
  "Edit": "ویرایش",
  "Toggle edit": "تغییر حالت ویرایش",
  "Delete selected hosts": "حذف دستگاه‌های انتخاب‌شده",
  "Delete selected": "حذف انتخاب‌شده‌ها",
  "Name": "نام",
  "Iface": "رابط شبکه",
  "IP": "IP",
  "MAC": "MAC",
  "Hardware": "سازنده / سخت‌افزار",
  "Date": "تاریخ",
  "Known": "شناخته‌شده",
  "On": "آنلاین",
  "Off": "آفلاین",
  "Unknown": "ناشناخته",
  "Online": "وضعیت اتصال",
  "Sort by": "مرتب‌سازی بر اساس",
  "More": "جزئیات",
  "Filter by Iface": "فیلتر بر اساس رابط شبکه",
  "Filter by Known": "فیلتر بر اساس وضعیت شناسایی",
  "Filter by Online": "فیلتر بر اساس اتصال",
  "Reset filter": "پاک‌کردن فیلتر",
  "Search": "جست‌وجو",
  "Basic config": "تنظیمات پایه",
  "Host": "میزبان",
  "Port": "پورت",
  "Theme": "پوسته",
  "Color mode": "حالت رنگ",
  "dark": "تیره",
  "light": "روشن",
  "Local node-bootstrap URL": "نشانی node-bootstrap محلی",
  "Shoutrrr URL": "نشانی Shoutrrr",
  "Save": "ذخیره",
  "Test notification": "آزمون اعلان",
  "InfluxDB2 config": "تنظیمات InfluxDB2",
  "Enable": "فعال‌سازی",
  "Address": "نشانی",
  "Token": "توکن",
  "Org": "سازمان",
  "Bucket": "مخزن داده",
  "Skip TLS verify": "صرف‌نظر از اعتبارسنجی TLS",
  "Prometheus config": "تنظیمات Prometheus",
  "Scan settings": "تنظیمات اسکن",
  "Interfaces": "رابط‌های شبکه",
  "Timeout (seconds)": "فاصله اسکن (ثانیه)",
  "Args for arp-scan": "آرگومان‌های arp-scan",
  "Arp Strings": "دستورهای ARP",
  "Log level": "سطح ثبت رخداد",
  "Trim History (hours)": "نگهداری تاریخچه (ساعت)",
  "Use DB": "نوع پایگاه داده",
  "PG Connect URL": "نشانی اتصال PostgreSQL",
  "Saving triggers a rescan": "ذخیره تنظیمات اسکن را دوباره آغاز می‌کند.",
  "About": "درباره",
  "Swagger API docs": "مستندات Swagger API",
  "Local themes help": "پوسته‌ها و فونت‌های محلی (اختیاری). اگر خالی باشد، فایل‌ها از CDN دریافت می‌شوند.",
  "Notification help": "ارسال اعلان به Discord، ایمیل، Gotify، تلگرام و سرویس‌های دیگر.",
  "Link to documentation": "پیوند مستندات",
  "Interface help": "یک یا چند رابط با فاصله از هم.",
  "Scan interval help": "فاصله زمانی میان اسکن‌ها.",
  "ARP args help": "آرگومان‌های دلخواه arp-scan را تنظیم کنید. برای مشاهده فرمان نهایی، سطح لاگ debug را فعال کنید. نمونه: -r 1.",
  "ARP strings help": "برای اسکن VLAN، docker0 و رابط‌های دیگر کاربرد دارد.",
  "More documentation": "مستندات بیشتر",
  "Trim History": "حذف تاریخچه قدیمی",
  "Trim help": "حذف تاریخچه پس از تعداد ساعت تعیین‌شده.",
  "Postgres help": "نشانی اتصال به پایگاه داده PostgreSQL؛ نمونه و پارامترها در مستندات رسمی.",
  "here": "اینجا",
  "Donations and Work": "حمایت مالی و خدمات توسعه",
  "Donation help": "توسعه‌دهنده اصلی از هر کمک مالی سپاسگزار است.",
  "Original developer services": "توسعه‌دهنده اصلی خدمات توسعه برنامه‌های خودمیزبان و موبایل ارائه می‌دهد. نمونه‌کارها و اطلاعات تماس را در پیوندهای زیر ببینید.",
  "donation": "حمایت مالی",
  "portfolio": "نمونه‌کارها",
  "contact": "تماس",
  "Show elements": "تعداد موارد",
  "Number of elements to show": "تعداد موارد قابل نمایش",
  "Host History for": "تاریخچه میزبان در روز",
  "Loading...": "در حال بارگذاری…",
  "ID": "شناسه",
  "DNS name": "نام DNS",
  "Wake-on-LAN": "روشن‌کردن از شبکه (WOL)",
  "Delete host": "حذف دستگاه",
  "Port Scan": "اسکن پورت",
  "Scan": "اسکن",
  "Stop/Continue": "توقف / ادامه",
  "Scanning port": "در حال بررسی پورت",
  "Start port": "پورت شروع",
  "End port": "پورت پایان",
  "Select Gregorian date": "انتخاب روز (میلادی)",
  "Confirm delete": "دستگاه حذف شود؟",
  "Confirm delete selected": "دستگاه‌های انتخاب‌شده حذف شوند؟"
} as const;
export type Label = keyof typeof fa;
export type Locale = 'fa' | 'en';
const english: Partial<Record<Label, string>> = {
  "Local themes help": "Local themes and fonts (optional). If empty, the app uses the CDN.",
  "Notification help": "Sends notifications to Discord, Email, Gotify, Telegram and other services.",
  "Interface help": "One or more interfaces, separated by spaces.",
  "Scan interval help": "Time between scans.",
  "ARP args help": "Set your own arp-scan arguments. Enable debug logging to see the resulting command. Example: -r 1.",
  "ARP strings help": "Configure scans for VLANs, docker0 and other interfaces.",
  "More documentation": "Documentation",
  "Trim help": "Remove history after the configured number of hours.",
  "Postgres help": "PostgreSQL connection URL. See the documentation for examples and parameters.",
  "Donation help": "The original developer appreciates every donation.",
  "Original developer services": "The original developer offers self-hosted and mobile app development. See the portfolio and contact links below."
};
export const localeKey = 'wyl-display-language';
export function resolveLocale(value: unknown): Locale {
  return value === 'en' ? 'en' : 'fa';
}
export function readLocale(): Locale {
  try {
    return resolveLocale(globalThis.localStorage?.getItem(localeKey));
  } catch {
    return 'fa';
  }
}
export const locale = readLocale();
export const t = (key: Label, language: Locale = locale): string =>
  language === 'fa' ? fa[key] : english[key] ?? key;

export function selectLocale(value: Locale): void {
  if (value !== 'fa' && value !== 'en') return;
  try {
    localStorage.setItem(localeKey, value);
  } catch {
    return;
  }
  window.location.reload();
}
export function applyDocumentLocale(): void {
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr';
}

// Go records timezone-less server wall-clock strings. Preserve those components,
// rather than interpreting them in the browser's timezone.
const dateFormatter = new Intl.DateTimeFormat('fa-IR', {
  calendar: 'persian', numberingSystem: 'arabext', timeZone: 'UTC',
  year: 'numeric', month: '2-digit', day: '2-digit',
});
const dateTimeFormatter = new Intl.DateTimeFormat('fa-IR', {
  calendar: 'persian', numberingSystem: 'arabext', timeZone: 'UTC',
  year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit',
  minute: '2-digit', second: '2-digit', hourCycle: 'h23',
});
export function formatDate(value: string, language: Locale = locale): string {
  if (language !== 'fa' || !value) return value;
  const match = /^(\d{4})-(\d{2})-(\d{2})(?: (\d{2}):(\d{2}):(\d{2}))?$/.exec(value);
  if (!match) return value;
  const [, y, m, d, h = '00', min = '00', sec = '00'] = match;
  const iso = y + '-' + m + '-' + d + 'T' + h + ':' + min + ':' + sec;
  const date = new Date(iso + 'Z');
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 19) !== iso) return value;
  return (match[4] === undefined ? dateFormatter : dateTimeFormatter).format(date);
}
export function localIsoDay(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
}
