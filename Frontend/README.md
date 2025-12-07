# StaySafe Student

Blockchain-based MVP aplikacija za povezivanje studenata, najmodavaca i pronalazak cimera za stan.

## Funkcionalnosti

- **Registracija korisnika**: Studenti i najmodavci se registriraju s potrebnim dokumentima
- **Pretraga i filtriranje**: Pretraga cimera i najmodavaca po gradu, spolu, dobi
- **Recenzije na blockchainu**: Sve recenzije su pohranjene na blockchainu
- **Chat sustav**: Direktna komunikacija između korisnika
- **Wallet integracija**: Paycek wallet s USDC stablecoinom i konverzija u EUR
- **Profil stranice**: Detaljni profili s recenzijama, ocjenama i interakcijama

## Instalacija

```bash
cd Frontend
npm install
npm run dev
```

Aplikacija će se pokrenuti na `http://localhost:3000`

## Tehnologije

- React 18
- React Router
- Tailwind CSS
- Web3/Ethers.js (za blockchain integraciju)
- Paycek SDK (za wallet integraciju)

## Napomena o logu

Za dodavanje loga aplikacije:
1. Spremite logo datoteku kao `public/logo.svg` ili `public/logo.png`
2. Ažurirajte `index.html` da koristi vaš logo
3. Logo će se automatski prikazati u aplikaciji

## Beta verzija

Ova aplikacija je u beta fazi. Neke funkcije poput verifikacije korisnika su trenutno onemogućene radi lakšeg testiranja.

