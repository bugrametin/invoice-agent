# Invoice Agent – canlı demo sitesi

Tek sayfalık web demosu + API anahtarını gizli tutan küçük bir sunucu fonksiyonu.

```
index.html          → demo sayfası (ajan döngüsü tarayıcıda çalışır)
api/messages.js     → Vercel fonksiyonu: modele giden istekleri Anthropic API'ye iletir
package.json
logos/             → istanbul-university.png ve ybs.png buraya
```

## 1. API anahtarı al (5 dk)

1. https://console.anthropic.com adresinde hesap aç.
2. **Billing** bölümünden az bir miktar kredi yükle. Bir demo çalıştırması çok küçük bir tutar harcar.
3. **Limits** bölümünden aylık harcama sınırı koy (ör. 10 $). Link başkalarının eline geçse bile fatura bu sınırı aşamaz.
4. **API Keys → Create Key** ile anahtarı oluştur ve kopyala (`sk-ant-...`). Anahtarı kimseyle paylaşma, koda yazma.

## 2. Vercel'e yükle (10 dk, terminal gerekmez)

1. https://github.com adresinde yeni bir repo aç (ör. `invoice-agent`). **Add file → Upload files** ile bu klasördeki her şeyi yükle (`api` klasörü dahil).
2. https://vercel.com adresine GitHub hesabınla gir. **Add New → Project** ile repoyu seç ve **Import** de.
3. **Environment Variables** kısmına ekle:
   - `ANTHROPIC_API_KEY` = kopyaladığın anahtar
   - (isteğe bağlı) `DEMO_PASSCODE` = örneğin `topic15`
4. **Deploy**. Birkaç saniye sonra adresin hazır olur: `https://invoice-agent-xxxx.vercel.app`

Adresi değiştirmek için: Vercel → Project → **Settings → Domains** (ör. `invoice-agent-topic15.vercel.app`).

**Terminal ile alternatif:** klasörde `npx vercel` → giriş yap → `npx vercel env add ANTHROPIC_API_KEY` → `npx vercel --prod`.

## 3. Kullan

- Erişim kodu koymadıysan: `https://SENIN-ADRESIN.vercel.app`
- `DEMO_PASSCODE` koyduysan: `https://SENIN-ADRESIN.vercel.app/?code=topic15`

Sağ üstte **"Live · Claude API"** yazıyorsa her şey çalışıyor demektir.

**Kısayollar:** `1–5` fatura seçer · `Space` ajanı çalıştırır · `H` gizli yazıyı açar · `R` sıfırlar · tam ekran için `F11`

## Sunumdan önce

- Sunumu yapacağın bilgisayarda ve tarayıcıda her faturayı bir kez çalıştır. Başarılı her çalıştırma tarayıcıya kaydedilir; internet sorun çıkarırsa **"Replay saved run"** ile aynı çalıştırma tekrar oynatılır.
- Ekran kaydı da al. Son yedeğin o olsun.

## Güvenlik notları

- Anahtar sadece Vercel'in sunucusunda durur; sayfanın kaynağında görünmez.
- Sunucu sadece bu demonun isteklerini kabul eder (ajan talimatı ve izinli araç listesi kontrol edilir). Yani link herkese açık olsa bile anahtar genel amaçlı bir sohbet botu gibi kullanılamaz.
- Asıl koruma 1. adımdaki harcama sınırı. Sunumdan sonra istersen anahtarı silebilirsin (Console → API Keys).

## Ayarlar

- `MODEL` ortam değişkeniyle model değiştirilebilir. Varsayılan `claude-sonnet-5-5`; daha hızlı ama daha az titiz sonuç için `claude-haiku-5-5`.
- Tüm şirketler, faturalar ve ERP kayıtları hayalidir; `index.html` içindeki `VEN`, `PO`, `GR`, `HIST` ve `INV` tablolarından değiştirilebilir.
