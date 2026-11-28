# NO17 ROOF — Dijital QR Menü (demo)

Saf HTML + CSS + JS. Derleme adımı ve bağımlılık yok.

## Yerelde çalıştırma
```
cd X:\Projects\no17-menu
python -m http.server 8000
```
Sonra tarayıcıda `http://localhost:8000` açın (`index.html`'e çift tıklayıp `file://` ile de açılır).

## Menü verisi
Tüm içerik `data/menu.js` içinde (`window.MENU`). Kaynak: `kaynak/roof-menu.md`.

## Bir ürüne / kategoriye medya ekleme
1. `assets/media/` klasörüne aynı ada sahip iki dosya koyun: `<slug>.mp4` (kısa, sessiz, döngü) ve `<slug>.webp` (poster).
2. `data/menu.js` içinde ilgili ürüne `"media":"<slug>"` ekleyin. Kategori kartı arka planı için kategoriye de aynı alanı ekleyebilirsiniz.

Örnek: `{"id":"burgerler-...","name":"No:17 Special Burger", ..., "media":"no17-special-burger"}`

- Dosyalar yoksa site bozulmaz; kart medyasız düzene döner.
- Medya üzerinde otomatik "temsili görsel" etiketi çıkar.
- Açılış ekranı gerçek kapak fotoğrafını kullanır (`assets/media/kapak-720.webp`, `kapak-1080.webp`). İsteğe bağlı açılış videosu için `splash.media` alanına bir slug yazın (ör. `"hero"`).

## Logo
`assets/logo.svg` (yalnız header/footer'da kullanılır) geçici tipografik bir yeniden çizimdir; gerçek logo gelince bu dosyayı değiştirmek yeterli.

## Fontlar
Yerelde barındırılır (`assets/fonts/`): C059 (Century Schoolbook klonu), Bodoni Moda, Libre Caslon Text (yalnız ₺ simgesi).
