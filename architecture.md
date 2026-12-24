# Architecture & Design — موقع العيادة

## التوجه المختار
موقع عيادة فخم و«تحريري» (Editorial) بدل قصة السن الكرتونية: مساحات عاجية دافئة، عناوين عربية ثقيلة، تفاصيل براسي، ولمسات داكنة فاخرة في المحطات المهمة (الموقع / الحجز / الفوتر).

## المبادئ
1. الثقة أولاً: معلومات مؤكدة فقط، وبدون اختراع نتائج أو آراء.
2. الهدوء البصري: حركة ناعمة (reveal + parallax خفيف + float) بدون ضجيج.
3. RTL أصيل: معظم التخطيط بـ flex/grid وخصائص logical (`inset-inline-*`).
4. الأداء: مكوّن واحد، CSS واحد، بدون مكتبات أنيميشن خارجية.

## الألوان
`--paper-2 #f6f0e4` خلفية، `--ink #1d1812` حبر، `--brass #a97d3f` / `--brass-ink #8a6329` / `--brass-soft #c79f5c`، `--ember #d8775a` لمسة، `--teal #7fb0b5` توهج خفيف.

## البنية التقنية
- React 19 + TypeScript + Vite (`base: './'`).
- `src/App.tsx`: الثوابت (هاتف/عنوان/صور/بيانات الأقسام) + الهوكس (`useReveal`, `useScrollFx`, `useActiveSection`, `CountUp`) + المكوّنات (`Header`, `MobileMenu`, `Hero`, `Marquee`, `Stats`, `About`, `Services`, `Why`, `Band`, `Cases`, `Voices`, `Faq`, `Contact`, `Footer`) + `Photo` و`CaseArt`.
- `src/styles.css`: التوكنز، التخطيط، الحركة، keyframes، responsive (1100/980/700/420)، reduced-motion.
- لا يوجد backend أو قاعدة بيانات أو أسرار.

## الصور
`Photo` بيجرّب مسار `./assets/images/...`؛ لو الملف مش موجود (`onError`) يختفي ويظهر البديل المصمم (مونوجرام البروتريه / رسم السن قبل-بعد). كده استبدال الصور الحقيقية صفر كود.

## النشر
`.github/workflows/deploy.yml` يبني بـ Node 22 (`npm ci && npm run build`) وينشر `dist` على GitHub Pages عند كل push على `main`.
