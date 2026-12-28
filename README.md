# የስልክ ጥገና ትምህርት

በቅደም ተከተል የሚከፈቱ 19 የስልክ ጥገና ትምህርቶች፣ በአማርኛ። አንዱን ሳይጨርሱ ቀጣዩ አይከፈትም።

## እንዴት ይከፈታል
`index.html` ፋይሉን በብራውዘር ይክፈቱ። መጫን ወይም build አያስፈልግም (HTML፣ CSS፣ JavaScript)።

## ሁለት ትምህርቶች / Two courses
ከላይ ያለው ድሮፕዳውን ይመርጣል፦ **የስልክ ጥገና** ወይም **React Native + Ultralearning** (`#react`)። ሁለተኛው 24 ትምህርቶች አሉት፣ Distraction Tracker አፕ እየሠሩ።

The React Native lessons are in `const RL`, their pictures and games in `const RA`, and the code they show in `const RC`. Texts are `[Amharic, English]` pairs. Progress is saved with the rest, under the keys `r0` to `r23`, so do not reorder lessons that people have already started.

## ማወቅ ያለብዎት
- ከClaude ውጪ ሲከፈት ሂደትዎ በዚያው ብራውዘር ብቻ (localStorage) ይቀመጣል።
- ትምህርቶቹ `index.html` ውስጥ `const L` በሚለው ዝርዝር ውስጥ ናቸው። ቪዲዮ ለመቀየር `v` (ዋና) ወይም `a` (አማራጭ) ይቀይሩ።
- አብዛኞቹ ቪዲዮዎች በርዕሳቸው የተመረጡ ናቸው፣ ይዘታቸው ገና አልተመዘነም።

## ገጾች
- `#mentor`፦ ሲጠግኑ የሚከተሉት ዝርዝር፣ ችግር ሲፈጠር ምን እንደሚደረግ፣ የክህሎት ፓስፖርት።
- `#handbook`፦ የ9ኙ የUltralearning መርሆዎች መጽሐፍ።
- `#merkato`፦ መርካቶ፣ ማጭበርበሮች፣ አድራሻዎች፣ ጥናቶችና የስኬት ታሪኮች (መረጃው በዲሴምበር 2026 የተሰበሰበ)።

## ቋንቋ / Languages
ገጹ በአማርኛና በእንግሊዝኛ ነው። The page is in Amharic and English. When you edit a lesson, change it in both `const L` (Amharic) and `const LE` (English).

## ዳታቤዝ / Database (Neon Postgres)
ሂደት በ`api/progress.js` በኩል በNeon ይቀመጣል። ዳታቤዙ እስኪገናኝ ድረስ በብራውዘሩ ውስጥ ብቻ ይቆያል።

1. Vercel ላይ ፕሮጀክቱን ከፍተው **Storage** ውስጥ **Neon** ይፍጠሩ፣ ከዚህ ፕሮጀክት ጋር ያገናኙት። `DATABASE_URL` በራሱ ይጨመራል።
2. **Redeploy** ያድርጉ። ሠንጠረዡ (`progress`) በመጀመሪያው ጥሪ በራሱ ይፈጠራል።

The learner's private code is the only key to their progress; the database stores only its SHA-256 hash. Never commit `DATABASE_URL`.
