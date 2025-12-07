# StaySafe Student - Kompletna Aplikacija

Blockchain-based aplikacija za povezivanje studenata i najmodavaca s pametnim ugovorima.

## 🚀 Brzi Start

### Preduvjeti

- Node.js 18+ i npm
- Git

### Instalacija i Pokretanje

#### 1. Backend Setup

```bash
cd backend
npm install

# Kreiraj .env datoteku (kopiraj iz .env.example)
cp .env.example .env

# Uredi .env datoteku s potrebnim postavkama
# PORT=3001
# RPC_URL=http://localhost:8545
# CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000
# FRONTEND_URL=http://localhost:5173

# Pokreni backend server
npm start
# ili za development s auto-reload:
npm run dev
```

#### 2. Frontend Setup

```bash
cd Frontend
npm install

# Kreiraj .env datoteku (kopiraj iz .env.example)
cp .env.example .env

# Uredi .env datoteku:
# VITE_API_URL=http://localhost:3001/api

# Pokreni frontend
npm run dev
```

#### 3. Blockchain Setup (Opcionalno - za stvarnu blockchain integraciju)

```bash
cd backend

# Terminal 1: Pokreni lokalni Hardhat node
npm run node

# Terminal 2: Deployaj smart contract
npm run deploy:local

# Kopiraj CONTRACT_ADDRESS iz outputa i dodaj u backend/.env
# CONTRACT_ADDRESS=<deployed_address>
```

## 📁 Struktura Projekta

```
mojhackath/
├── backend/
│   ├── contracts/
│   │   └── RentalAgreement.sol    # Smart contract za ugovore
│   ├── scripts/
│   │   ├── deploy.js               # Deploy skripta
│   │   └── setup.js                # Setup skripta
│   ├── server.js                   # Express backend API
│   ├── hardhat.config.js           # Hardhat konfiguracija
│   └── package.json
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Agreements.jsx      # Komponenta za pametne ugovore
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Chat.jsx
│   │   │   └── ...
│   │   ├── context/
│   │   │   ├── BlockchainContext.jsx
│   │   │   ├── UserContext.jsx
│   │   │   └── WalletContext.jsx
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## 🔧 Funkcionalnosti

### Pametni Ugovori (Smart Contracts)

- **Kreiranje ugovora**: Student i najmodavac mogu kreirati novi ugovor
- **Depozit escrow**: Depozit se drži u pametnom ugovoru dok se ne vrati
- **Mjesečna najamnina**: Automatsko plaćanje najamnine kroz blockchain
- **Statusi ugovora**: Pending → Active → Completed/Cancelled
- **Transparentnost**: Svi podaci su na blockchainu

### Backend API Endpoints

```
GET  /api/health                    # Health check
GET  /api/contract/info             # Informacije o contractu
POST /api/agreements                # Kreiraj novi ugovor
GET  /api/agreements/:id            # Dohvati ugovor po ID-u
GET  /api/agreements/user/:address  # Dohvati sve ugovore korisnika
POST /api/agreements/:id/deposit   # Plati depozit
POST /api/agreements/:id/activate   # Aktiviraj ugovor
POST /api/agreements/:id/rent      # Plati najamninu
POST /api/agreements/:id/cancel    # Otkaži ugovor
POST /api/agreements/:id/complete  # Završi ugovor
GET  /api/agreements/:id/payments   # Dohvati sva plaćanja
```

### Frontend Komponente

- **Dashboard**: Pretraga i filtriranje korisnika
- **Agreements**: Upravljanje pametnim ugovorima
- **Chat**: Direktna komunikacija
- **Wallet**: Upravljanje walletom i USDC balansom
- **Profile**: Detaljni profili korisnika
- **Settings**: Postavke profila

## 🔐 Sigurnost

- **Simulation Mode**: Aplikacija radi u simulation modu bez blockchaina za lakše testiranje
- **Production Mode**: Za produkciju, postavi CONTRACT_ADDRESS u .env i poveži se s blockchainom
- **Wallet Integration**: U produkciji, koristi MetaMask ili drugi wallet provider za potpisivanje transakcija

## 📝 Smart Contract Detalji

### RentalAgreement.sol

Smart contract koji upravlja ugovorima o najmu:

- **Statusi**: Pending, Active, Completed, Cancelled, Disputed
- **Funkcije**:
  - `createAgreement()` - Kreira novi ugovor
  - `payDeposit()` - Plaća depozit
  - `activateAgreement()` - Aktivira ugovor nakon depozita
  - `payRent()` - Plaća mjesečnu najamninu
  - `returnDeposit()` - Vraća depozit studentu
  - `cancelAgreement()` - Otkazuje ugovor
  - `completeAgreement()` - Završava ugovor

### Eventi

- `AgreementCreated` - Emitira se pri kreiranju ugovora
- `DepositPaid` - Emitira se pri plaćanju depozita
- `RentPaid` - Emitira se pri plaćanju najamnine
- `AgreementStatusChanged` - Emitira se pri promjeni statusa
- `DepositReturned` - Emitira se pri vraćanju depozita

## 🛠️ Development

### Backend Development

```bash
cd backend
npm run dev  # Pokreće server s nodemon (auto-reload)
```

### Frontend Development

```bash
cd Frontend
npm run dev  # Pokreće Vite dev server
```

### Deploy Smart Contract

```bash
# Lokalno (Hardhat node)
npm run node          # Terminal 1
npm run deploy:local  # Terminal 2

# Sepolia Testnet
npm run deploy:sepolia
```

## 🌐 Production Deployment

1. **Deploy Smart Contract** na mainnet ili testnet
2. **Postavi CONTRACT_ADDRESS** u backend/.env
3. **Postavi RPC_URL** za blockchain network
4. **Postavi FRONTEND_URL** u backend/.env za CORS
5. **Build Frontend**: `cd Frontend && npm run build`
6. **Deploy Backend** na server (npr. Heroku, AWS, DigitalOcean)
7. **Deploy Frontend** na hosting (npr. Vercel, Netlify)

## 📚 Dokumentacija

- [Frontend README](./Frontend/README.md)
- [Backend README](./backend/README.md)
- [FEATURES.md](./Frontend/FEATURES.md)

## 🤝 Kontribucija

1. Fork projekta
2. Kreiraj feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit promjene (`git commit -m 'Add some AmazingFeature'`)
4. Push na branch (`git push origin feature/AmazingFeature`)
5. Otvori Pull Request

## 📄 Licenca

MIT License

## 🆘 Support

Za pitanja i probleme, otvori issue na GitHub repozitoriju.

---

**Napomena**: Ova aplikacija je u beta fazi. Neke funkcije poput verifikacije korisnika su trenutno onemogućene radi lakšeg testiranja.
