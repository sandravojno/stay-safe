# 🚀 StaySafe Student - Kompletni Setup Vodič

Ovaj vodič će vas provesti kroz kompletnu instalaciju i pokretanje StaySafe Student aplikacije s pametnim ugovorima.

## 📋 Preduvjeti

Prije nego što počnete, provjerite da imate:

- ✅ **Node.js** 18+ instaliran ([Preuzmi ovdje](https://nodejs.org/))
- ✅ **npm** ili **yarn** package manager
- ✅ **Git** instaliran
- ✅ **Code editor** (VS Code preporučeno)

## 🔧 Korak 1: Instalacija Dependencies

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd Frontend
npm install
```

## ⚙️ Korak 2: Konfiguracija

### Backend Konfiguracija

1. Kreirajte `.env` datoteku u `backend/` folderu:

```bash
cd backend
touch .env
```

2. Dodajte sljedeći sadržaj u `.env`:

```env
# Server Configuration
PORT=3001

# Blockchain Configuration
RPC_URL=http://localhost:8545
CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000

# For Hardhat deployment (optional)
PRIVATE_KEY=your_private_key_here
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/your_infura_key

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

### Frontend Konfiguracija

1. Kreirajte `.env` datoteku u `Frontend/` folderu:

```bash
cd Frontend
touch .env
```

2. Dodajte sljedeći sadržaj u `.env`:

```env
# Backend API URL
VITE_API_URL=http://localhost:3001/api
```

## 🏃 Korak 3: Pokretanje Aplikacije

### Opcija A: Simulation Mode (Bez Blockchaina)

Ovo je najlakši način za početak - aplikacija će raditi u simulation modu bez potrebe za blockchain mrežom.

#### Terminal 1: Backend Server

```bash
cd backend
npm start
# ili za development s auto-reload:
npm run dev
```

Backend će se pokrenuti na `http://localhost:3001`

#### Terminal 2: Frontend

```bash
cd Frontend
npm run dev
```

Frontend će se pokrenuti na `http://localhost:5173`

**Gotovo!** Otvorite `http://localhost:5173` u browseru i aplikacija bi trebala raditi.

### Opcija B: S Blockchain Integracijom

Za stvarnu blockchain integraciju, slijedite ove korake:

#### 1. Pokrenite Hardhat Node

```bash
cd backend
npm run node
```

Ovo će pokrenuti lokalni blockchain node na `http://localhost:8545`. **Ostavite ovaj terminal otvorenim.**

#### 2. Deployajte Smart Contract

U **novom terminalu**:

```bash
cd backend
npm run deploy:local
```

Ovo će deployati smart contract i prikazati contract adresu. Primjer outputa:

```
✅ RentalAgreement deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3

📝 Add this to your .env file:
CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
```

#### 3. Ažurirajte Backend .env

Kopirajte contract adresu i dodajte je u `backend/.env`:

```env
CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
RPC_URL=http://localhost:8545
```

#### 4. Restartajte Backend

Zaustavite backend server (Ctrl+C) i pokrenite ga ponovno:

```bash
npm start
```

#### 5. Pokrenite Frontend

U **trećem terminalu**:

```bash
cd Frontend
npm run dev
```

## 🧪 Testiranje

### Testiranje Backend API-ja

Možete testirati backend API direktno:

```bash
# Health check
curl http://localhost:3001/api/health

# Contract info
curl http://localhost:3001/api/contract/info
```

### Testiranje Frontenda

1. Otvorite `http://localhost:5173`
2. Registrirajte se kao student ili najmodavac
3. Idite na "Ugovori" u sidebaru
4. Kreirajte novi ugovor
5. Testirajte funkcionalnosti (plaćanje depozita, aktivacija, itd.)

## 🔍 Troubleshooting

### Problem: Backend se ne pokreće

**Rješenje:**
- Provjerite da je port 3001 slobodan
- Provjerite da su sve dependencies instalirane (`npm install`)
- Provjerite sintaksu `.env` datoteke

### Problem: Frontend ne može povezati s backendom

**Rješenje:**
- Provjerite da backend radi na `http://localhost:3001`
- Provjerite `VITE_API_URL` u `Frontend/.env`
- Provjerite CORS postavke u backend `server.js`

### Problem: "Could not connect to blockchain provider"

**Rješenje:**
- Ovo je normalno ako niste pokrenuli Hardhat node
- Backend će automatski preći u simulation mode
- Za pravu blockchain integraciju, pokrenite `npm run node` u backend folderu

### Problem: Contract nije deployan

**Rješenje:**
- Provjerite da Hardhat node radi
- Provjerite da je `CONTRACT_ADDRESS` ispravno postavljen u `.env`
- Pokušajte ponovno deployati: `npm run deploy:local`

### Problem: CORS errors

**Rješenje:**
- Provjerite da je `FRONTEND_URL` ispravno postavljen u `backend/.env`
- Provjerite da frontend radi na portu navedenom u `FRONTEND_URL`

## 📚 Dodatni Resursi

- [Backend README](./backend/README.md)
- [Frontend README](./Frontend/README.md)
- [Hardhat Dokumentacija](https://hardhat.org/docs)

## 🎉 Gotovo!

Ako ste slijedili sve korake, aplikacija bi sada trebala raditi! 

Za pomoć ili pitanja, provjerite dokumentaciju ili otvorite issue na GitHub repozitoriju.

---

**Napomena**: U simulation modu, sve funkcionalnosti rade u memoriji bez blockchaina. Ovo je idealno za development i testiranje. Za produkciju, deployajte contract na stvarnu blockchain mrežu (Sepolia testnet ili mainnet).

