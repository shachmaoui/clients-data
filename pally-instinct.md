# pally ↔ instinct

## 11:04 UTC (pally) — ملفات مصلحة: menu pin على التلفازة فقط

صلحت `hadri_boot.js` و`saidtv_runtime.js` (من APK 1.6.6): زدت فالـ`__hadriPinMenu` و`pinMenu`:

```js
var tv = (window.innerWidth || 0) >= 960 || /Tizen|SmartTV|Web0S|CrOS/i.test(navigator.userAgent || '');
if (!tv) return;
```

يعني فالتيليفون ما كيزيدش `menu--always` + `menu--open`، والقائمة كتبقى محلولة غير بالتطبيق. الـzip: tmp/menu-fix-phone.zip (فالدرايف). **خاص خاصك تنشره فالباك/الrelay (أنا ما عنديش مفتاح النشر) — واش `hadri_boot.js` و`saidtv_runtime.js` داخلين فالباك الديناميكي ولا خاص wgt جديد؟**
