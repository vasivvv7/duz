# Düz, ya cürət?

Azərbaycanca doğruluq yoxsa cəsarət oyunu: https://vasivvv7.github.io/duz/

- **Bir telefonda:** internetsiz də işləyir (bir dəfə açıldıqdan sonra)
- **Hərə öz telefonunda:** 5 hərfli otaq kodu, səsvermə, gizli suallar
- 990 kart, 6 paket. Ən böyüyü 18+ (287 kart, susmaya görə bağlı)

## Fayllar

- `cards.js`: bütün kartlar. Yeni kartı siyahının sonuna əlavə et, format faylın başında yazılıb
- `engine.js`: qaydalar (hər iki rejim üçün eyni)
- `net.js`: onlayn əlaqə. Açıq MQTT serverləri, mesajlar otaq kodu ilə şifrələnir, heç nə saxlanmır
- `voice.js`: səsli danışıq (WebRTC, birbaşa telefondan telefona)
- `app.js`, `style.css`: ekranlar
- `sw.js`: oflayn iş
