# AI Quiz Generator

HTML, CSS va JavaScript modullaridan tuzilgan AI quiz generatorning boshlang'ich shabloni. Hozircha backend yoki AI API ishlatilmaydi: quiz lokal mock savollar bankidan yaratiladi.

## Ishga tushirish

### Oddiy usul

`index.html` faylini brauzerda oching.

### Live Server bilan

VS Code uchun Live Server kengaytmasini o'rnating, so'ng `index.html` ustida **Open with Live Server** buyrug'ini tanlang.

ES modullari sababli ayrim brauzerlar `file://` orqali importlarni cheklashi mumkin. Bunday holatda Live Server usulidan foydalaning.

## Tuzilma

- `index.html` - frontend HTML
- `css/style.css` - minimal uslub
- `js/state.js` - data/state
- `js/ui.js` - UI/render
- `js/app.js` - event/action va ilova oqimi
- `js/quiz-generator.js` - lokal savollar banki va generator
- `js/validation.js` - forma tekshiruvi

## Bosqichlar checklisti

- [x] Minimal HTML sahifa va forma
- [x] CSS ning minimal ko'rinishi
- [x] State/data modulini ajratish
- [x] UI/render modulini ajratish
- [x] App/event modulini ajratish
- [x] Lokal mock quiz generator
- [x] Validation moduli
- [ ] Savolni bittadan ko'rsatish
- [ ] Javob yuborish va progress
- [ ] Ball hisoblash
- [ ] Xatolar tahlili
- [ ] Ko'proq mavzu, til va savol variantlari
- [ ] AI API integratsiyasi (alohida bosqich, hozircha qo'shilmaydi)
