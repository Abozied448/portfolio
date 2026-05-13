# بورتفوليو شخصي

موقع ثابت (HTML + CSS + JS) جاهز للرفع على [GitHub Pages](https://pages.github.com/).

## التعديل السريع

- **`index.html`**: الاسم، النبذة، المهارات، روابط التواصل.
- Optional profile image can be placed in `assets/` and referenced from the page if needed.
- **`assets/projects/`**: ضعي هنا ملفات صور المشاريع (JPG أو PNG).
- **`projects.json`**: قائمة المشاريع في قسم الأعمال. لكل مشروع استخدمي إنجليزي في **`title`** و **`caption`** (اختياري) لعرض موحّد دولياً. المسار في **`image`** يشير لملف داخل `assets/projects/`.

## رفع المستودع

1. أنشئ مستودعاً جديداً على GitHub (يمكن تسميته مثلاً `portfolio`).
2. ارفع محتويات هذا المجلد (وليس المجلد الأب إلا إذا رغبت).
3. من المستودع: **Settings → Pages → Branch** واختر `main` والمجلد `/ (root)` ثم احفظ.
4. بعد دقائق، الموقع يكون على الرابط: `https://اسم_المستخدم.github.io/اسم_المستودع/`

إذا استخدمت صوراً إضافية من نفس المجلد، انقلها إلى `assets/projects/` واذكري مسارها في `projects.json`.

## معاينة محلية

افتح `index.html` في المتصفح، أو شغّل خادماً بسيطاً من المجلد (**مهم** لعرض المشاريع من `projects.json` وصور المجلد):

```bash
npx --yes serve .
```
