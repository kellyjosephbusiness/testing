#!/usr/bin/env bash
# Downloads the assets the headway.co homepage clone uses into public/sites/headway/.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/public/sites/headway"
mkdir -p "$OUT/fonts" "$OUT/img" "$OUT/providers" "$OUT/testimonials" "$OUT/topics/avatars"
A="https://assets.headway.co/web/marketing/assets"
get() { curl -sfL -A "Mozilla/5.0" -H "Accept: image/webp,*/*" "$1" -o "$2" || echo "FAILED $1"; }

# Fonts
get https://assets.headway.co/fonts/VCHoney-Regular.woff2 "$OUT/fonts/VCHoney-Regular.woff2"
get https://assets.headway.co/fonts/PostGrotesk-Book.woff2 "$OUT/fonts/PostGrotesk-Book.woff2"
get https://assets.headway.co/fonts/PostGrotesk-Medium.woff2 "$OUT/fonts/PostGrotesk-Medium.woff2"
get https://assets.headway.co/fonts/PostGrotesk-Bold.woff2 "$OUT/fonts/PostGrotesk-Bold.woff2"

# Illustrations
for f in seated_therapy_session-Crfd-GcD manOnChairCoffee-Dzi_61rX Calculator-DZO1npBE Watering-_k7kAdpd Tea-Bqkntor6 Hiking-DiZIYJdN; do
  get "$A/$f.webp" "$OUT/img/${f%%-*}.webp"
done

# Hero photo is 3072x4096; convert to a 1216px JPEG
sips -s format jpeg -s formatOptions 80 -Z 1216 "$OUT/img/seated_therapy_session.webp" --out "$OUT/img/seated_therapy_session.jpg" >/dev/null && rm "$OUT/img/seated_therapy_session.webp"

# Provider photos
P="https://assets.headway.co/provider_photos"
get "$P/205466/ea9ca232-dfd0-11f1-ae27-65cb892cc9ce-205466-1794622380631.jpeg" "$OUT/providers/andrea-carper.jpg"
get "$P/197482/f4145d1a-5497-11f1-a008-bd51fb4ed5ec-197482-1779314703569.jpeg" "$OUT/providers/arch-jungers.jpg"
get "$P/212202/d340ab2e-7568-11f1-b84a-3948d25686a6-212202-1782922850472.jpeg" "$OUT/providers/jacquelyn-rabouin.jpg"
get "$P/221359/68c0bc9e-8d28-11f1-966e-c56a3b574a42-221359-1785534011846.jpeg" "$OUT/providers/beverly-glavan.jpg"
get "$P/247268/590d4b7a-e645-11f1-a450-d7f22ba0b6e9-247268-1795332094402.jpeg" "$OUT/providers/candace-hernandez.jpg"
get "$P/224698/38089e0e-95e9-11f1-a061-95fbc6db1a6b-224698-1786496432380.jpeg" "$OUT/providers/shocka-heights.jpg"
get "$P/137997/a40d51ec-5621-11f1-9374-95e38d12afa6-137997-1779483790949.jpeg" "$OUT/providers/michael-herrera.jpg"

# Shrink provider photos (originals are multi-MB) to 360px on the long side
for f in "$OUT"/providers/*.jpg; do sips -Z 360 "$f" >/dev/null; done

# Testimonial avatars
for f in rmbouton-EB4nFiJJ caiti326-Dh1uxFqZ tikhbana-tCrSkGj9 samimain-C60uIq1h ninarstepanov-B3oVyBZB; do
  get "$A/$f.webp" "$OUT/testimonials/${f%%-*}.webp"
done

# Topic illustrations
for f in stress-Cegx8dQV family-struggles-B-IRZqM1 career-anxiety-Ds5lqCkI feeling-down-BjWApEOv struggle-with-focus--CGVrdTJ recent-loss-ClPkVnMi gender-sexual-identity-B4Oc0y7f divorce-separation-Cxf71cYY relationships-JchKBWc3 recent-child-BzevZj5N challenges-with-food-D3sUWEBj; do
  case "$f" in struggle-with-focus--CGVrdTJ) name=struggle-with-focus;; family-struggles-B-IRZqM1) name=family-struggles;; *) name="${f%-*}";; esac
  get "$A/$f.webp" "$OUT/topics/$name.webp"
done

# Topic avatars (4 per topic card)
for f in 21450-KTg_kRYV 27226-C_Lzqalm 18322-iK_ViwuE 24007-BKz8mVlg 3293-nsNHJebn 9746-DsWJADbR 16957-BXbRadt0 25516-B1e1iHTT 19611-DW9vvx6W 19616-BQ2FxeH9 19617-BVd1Z_Dx 19638-CcP5cwgX 25591-Cb6D2lUB 26793-CwhOuEuM 21965-zbkgcdln 20772-B6A4sXY_ 17531-B6KRCuid 17548-D89AfGHm 17554-BzW8kVt2 17571-CLXXyDAe 20872-DNpVmmQT 20882-fgCB2yyp 20924-DGKgCIdn 20892-CKS-b7Il 1902-4K3dGM50 3050-ByjUUT-C 3060-xTaBX-e7 3064-DUur_Ka3 17778-KTle1jlL 17788-BOCmpo9M 17822-NpxUmV1r 17832-PLHefPST 19510-DVnjcOEK 19519-y5djFYci 19521-BJlL9Qoj 19570-DBfpaLP7 16755-cU2Y2qw9 16759-CTy3tIe6 16816-ZZFkOhcl 16763-CxuLV-Fw 22814-MHmZSmgq 9272-D9THOovl 10396-HD7RimZl 12039-CJRtnmi-; do
  get "$A/$f.webp" "$OUT/topics/avatars/${f%%-*}.webp"
done
echo done
