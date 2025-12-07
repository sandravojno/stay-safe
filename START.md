# 🚀 Brzi Start - StaySafe Student

## Korak 1: Backend Setup

```bash
cd backend
npm install
npm run setup  # Kreira .env fajl
npm run dev    # Pokreni backend server
```

Backend će se pokrenuti na `http://localhost:3001`

## Korak 2: Frontend Setup

```bash
cd Frontend
npm install
npm run dev    # Pokreni frontend
```

Frontend će se pokrenuti na `http://localhost:5173`

## Korak 3: (Opcionalno) Blockchain Setup

Za pravu blockchain integraciju:

```bash
cd backend

# Terminal 1: Pokreni Hardhat node
npm run node

# Terminal 2: Deployaj contract
npm run deploy:local

# Kopiraj contract adresu u backend/.env
# CONTRACT_ADDRESS=0x...
```

**Napomena:** Ako preskočite ovaj korak, aplikacija će raditi u simulation mode.

## ✅ Gotovo!

Otvorite `http://localhost:5173` u browseru i počnite koristiti aplikaciju!

### Prvi koraci:
1. Registrirajte se kao Student ili Najmodavac
2. Pregledajte Dashboard za pretragu korisnika
3. Kreirajte pametni ugovor u sekciji "Ugovori"
4. Povežite wallet u sekciji "Wallet"

---

Za detaljne upute, pogledajte [README.md](./README.md)

