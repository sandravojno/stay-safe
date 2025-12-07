# StaySafe Student Backend API

Backend API server za StaySafe Student aplikaciju sa integracijom pametnih ugovora na blockchainu.

## 🚀 Brzi Start

### 1. Instalacija

```bash
cd backend
npm install
```

### 2. Konfiguracija

Kreirajte `.env` fajl u root direktoriju backend foldera:

```env
PORT=3001
RPC_URL=http://localhost:8545
CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000
FRONTEND_URL=http://localhost:5173
```

### 3. Pokretanje

#### Development mode (sa auto-reload):
```bash
npm run dev
```

#### Production mode:
```bash
npm start
```

## 📋 Smart Contract Deployment

### Lokalni Hardhat Node

1. **Pokrenite Hardhat node:**
```bash
npm run node
```

2. **U novom terminalu, deployajte contract:**
```bash
npm run deploy:local
```

3. **Kopirajte contract adresu u `.env` fajl:**
```env
CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
RPC_URL=http://localhost:8545
```

### Sepolia Testnet

1. **Dodajte u `.env`:**
```env
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
PRIVATE_KEY=your_private_key_here
```

2. **Deployajte:**
```bash
npm run deploy:sepolia
```

## 🔌 API Endpoints

### Health Check
- `GET /api/health` - Provjera statusa servera i blockchain konekcije

### Contract Info
- `GET /api/contract/info` - Informacije o smart contractu

### Agreements
- `POST /api/agreements` - Kreiraj novi ugovor
  ```json
  {
    "student": "0x...",
    "landlord": "0x...",
    "monthlyRent": 500,
    "deposit": 1000,
    "startDate": "2024-02-01",
    "duration": 12,
    "propertyAddress": "Zagreb, Centar, Ilica 15",
    "terms": "Optional terms..."
  }
  ```

- `GET /api/agreements/:id` - Dohvati ugovor po ID-u
- `GET /api/agreements/user/:address` - Dohvati sve ugovore za korisnika
- `POST /api/agreements/:id/deposit` - Plati depozit
- `POST /api/agreements/:id/activate` - Aktiviraj ugovor
- `POST /api/agreements/:id/rent` - Plati najamninu
- `GET /api/agreements/:id/payments` - Dohvati sva plaćanja za ugovor
- `POST /api/agreements/:id/cancel` - Otkaži ugovor
- `POST /api/agreements/:id/complete` - Završi ugovor

## 🧪 Simulation Mode

Ako contract nije deployan ili RPC nije dostupan, backend automatski prelazi u **simulation mode** gdje sve funkcionalnosti rade u memoriji. Ovo je korisno za development i testiranje bez potrebe za blockchain mrežom.

## 📝 Smart Contract

Smart contract se nalazi u `contracts/RentalAgreement.sol`. 

### Funkcionalnosti:
- ✅ Kreiranje ugovora između studenta i najmodavca
- ✅ Escrow depozit (depozit se drži u contractu)
- ✅ Mjesečna plaćanja najamninu
- ✅ Aktivacija ugovora nakon plaćanja depozita
- ✅ Otkazivanje ugovora
- ✅ Završetak ugovora i vraćanje depozita
- ✅ Praćenje svih plaćanja

### Statusi ugovora:
- `Pending` - Ugovor kreiran, čeka plaćanje depozita
- `Active` - Ugovor aktivan, traje najam
- `Completed` - Ugovor završen
- `Cancelled` - Ugovor otkazan
- `Disputed` - Ugovor u sporu (za buduće)

## ⚠️ Napomene o Sigurnosti

- **U production okruženju, private keys NIKADA ne bi trebale biti poslane preko API-ja**
- Umjesto toga, koristite wallet provider (MetaMask, WalletConnect, Paycek SDK, itd.) za potpisivanje transakcija
- Trenutna implementacija koristi private key u request body-u samo za development/testing
- Za production, implementirajte wallet signing na frontendu

## 🔧 Hardhat Komande

```bash
# Kompajliraj contract
npm run compile

# Pokreni lokalni node
npm run node

# Deploy na lokalni node
npm run deploy:local

# Deploy na Sepolia testnet
npm run deploy:sepolia
```

## 📦 Dependencies

- **express** - Web server framework
- **ethers** - Ethereum library za interakciju s blockchainom
- **cors** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables
- **hardhat** - Development environment za Ethereum

## 🐛 Troubleshooting

### Problem: "Could not connect to blockchain provider"
**Rješenje:** Backend će automatski preći u simulation mode. Za pravu blockchain integraciju, pokrenite Hardhat node ili postavite RPC_URL.

### Problem: "Contract not initialized"
**Rješenje:** Deployajte contract i postavite CONTRACT_ADDRESS u `.env` fajlu.

### Problem: CORS errors
**Rješenje:** Provjerite da je FRONTEND_URL ispravno postavljen u `.env` fajlu.
