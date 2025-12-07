# Upute za dodavanje loga

Za dodavanje vlastitog loga aplikacije StaySafe Student:

## Opcija 1: SVG logo
1. Spremite vaš logo kao `public/logo.svg`
2. Logo će se automatski prikazati u aplikaciji

## Opcija 2: PNG/JPG logo
1. Spremite vaš logo kao `public/logo.png` ili `public/logo.jpg`
2. Ažurirajte `index.html` liniju 6:
   ```html
   <link rel="icon" type="image/png" href="/logo.png" />
   ```

## Prikaz loga u aplikaciji

Logo se prikazuje na:
- Login stranici (veliki logo)
- Dashboard headeru (mali logo u gornjem lijevom kutu)
- Sidebar meniju (mali logo)

Trenutno se koristi placeholder logo s inicijalima "SS" u plavoj boji (#3B82F6).

## Preporučene dimenzije
- Favicon: 32x32px ili 64x64px
- Logo za prikaz: 200x200px ili veći (SVG je najbolji izbor)

## Boje
Aplikacija koristi plavu boju (#3B82F6) kao primarnu boju. Preporučujemo da logo koristi slične boje za bolji kontrast na crnoj pozadini.

