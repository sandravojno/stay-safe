# ⚡ Brzi Start - StaySafe Student

## 🚀 Pokretanje u 3 Koraka

### 1. Instaliraj Dependencies

```bash
# Backend
cd backend && npm install && cd ..

# Frontend
cd Frontend && npm install && cd ..
```

### 2. Konfiguriraj Environment

**Backend** (`backend/.env`):
```env
PORT=3001
RPC_URL=http://localhost:8545
CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000
FRONTEND_URL=http://localhost:5173
```

**Frontend** (`Frontend/.env`):
```env
VITE_API_URL=http://localhost:3001/api
```

### 3. Pokreni Aplikaciju

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd Frontend
npm run dev
```

**Gotovo!** Otvori `http://localhost:5173` u browseru.

---

## 🔗 Blockchain Integracija (Opcionalno)

Za stvarnu blockchain integraciju:

1. **Terminal 1:** `cd backend && npm run node`
2. **Terminal 2:** `cd backend && npm run deploy:local`
3. Kopiraj `CONTRACT_ADDRESS` u `backend/.env`
4. Restartaj backend

---

## 📚 Više Informacija

- [Kompletan Setup Vodič](./SETUP.md)
- [Glavni README](./README.md)
