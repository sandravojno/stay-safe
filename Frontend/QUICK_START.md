# StaySafe Student - Brzi vodič

## Pokretanje aplikacije

```bash
# Instaliraj dependencies
npm install

# Pokreni development server
npm run dev
```

Aplikacija će se otvoriti na `http://localhost:3000`

## Prvi koraci

1. **Registracija**
   - Kliknite na "Registrirajte se" na login stranici
   - Odaberite ulogu: Student ili Najmodavac
   - Popunite formu s potrebnim podacima

2. **Dashboard**
   - Nakon registracije, automatski ste preusmjereni na dashboard
   - Vidite sve dostupne studente i najmodavce
   - Koristite filtere za pretragu

3. **Profil**
   - Kliknite na bilo koji profil za detalje
   - Pregledajte recenzije i ocjene
   - Kliknite "Poveži se" za chat

4. **Chat**
   - Automatski se otvara chat kada kliknete "Poveži se"
   - Poruke se spremaju lokalno (u produkciji bi bile na serveru)

5. **Wallet**
   - Pristupite walletu preko sidebar menija
   - Povežite Paycek wallet (trenutno mock)
   - Konvertirajte između USDC i EUR

## Mock podaci

Aplikacija dolazi s 30 mock korisnika:
- 15 studenata
- 15 najmodavaca
- Svaki korisnik ima 15 recenzija
- Podaci se učitavaju automatski pri prvom pokretanju

## Beta funkcije

- **Bez verifikacije**: U beta verziji, možete se povezati s bilo kim bez verifikacije
- **Detaljne recenzije**: Sve recenzije su vidljive i transparentne
- **Blockchain hash**: Svaka recenzija ima blockchain hash (trenutno simulirano)

## Struktura projekta

```
Frontend/
├── src/
│   ├── components/      # React komponente
│   ├── context/         # React Context providers
│   ├── App.jsx          # Glavna aplikacija
│   └── main.jsx         # Entry point
├── public/              # Statički fajlovi
└── package.json         # Dependencies
```

## Sljedeći koraci za produkciju

1. Integrirajte Paycek SDK (vidi PAYCEK_INTEGRATION.md)
2. Implementirajte blockchain smart contract za recenzije
3. Dodajte backend server za chat i autentifikaciju
4. Implementirajte verifikaciju korisnika
5. Dodajte upload slika na cloud storage
6. Implementirajte email notifikacije

