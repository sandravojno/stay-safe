# 📚 Registracija Korisnika - Dokumentacija

## 📖 Pregled

Ovaj dokument sadrži kompletan plan za implementaciju sistema registracije korisnika za aplikaciju "Čovječe, ne ljuti se!". Plan je podijeljen u nekoliko fajlova:

1. **REGISTRACIJA_PLAN.md** - Detaljan plan sa svim zahtjevima, arhitekturom i koracima
2. **REGISTRACIJA_FLOW.md** - Dijagrami toka i struktura fajlova
3. **REGISTRACIJA_CHECKLIST.md** - Detaljna checklista za praćenje napretka
4. **REGISTRACIJA_README.md** - Ovaj fajl, sažetak i vodič

---

## 🎯 Šta se planira implementirati?

### Osnovne Funkcionalnosti (MVP)
1. **Registracija korisnika**
   - Forma sa validacijom
   - Spremanje u bazu podataka
   - Hash-ovanje lozinki

2. **Prijava korisnika (Login)**
   - Forma za prijavu
   - JWT autentifikacija
   - Upravljanje sesijom

3. **Zaštita ruta**
   - Protected routes
   - Automatsko preusmjeravanje

### Tehnički Stack

**Frontend:**
- React 18
- React Router (za routing)
- Tailwind CSS (za stilizaciju)
- Context API (za state management)
- Axios/Fetch (za API pozive)

**Backend:**
- Node.js + Express
- MongoDB (ili SQL baza)
- JWT (za autentifikaciju)
- bcrypt (za hash-ovanje lozinki)

---

## 🚀 Brzi Start

### 1. Pročitajte Plan
Počnite sa čitanjem `REGISTRACIJA_PLAN.md` za detaljan pregled svih zahtjeva i arhitekture.

### 2. Pregledajte Flow
Pogledajte `REGISTRACIJA_FLOW.md` da razumijete kako funkcionišu procesi registracije i prijave.

### 3. Koristite Checklistu
Koristite `REGISTRACIJA_CHECKLIST.md` da pratite napredak implementacije.

### 4. Implementirajte Korak po Korak
Slijedite prioritete iz plana:
- **Faza 1:** Frontend Setup
- **Faza 2:** Registracija Forma
- **Faza 3:** Login Forma
- **Faza 4:** Backend API
- **Faza 5:** Integracija
- **Faza 6:** Testiranje

---

## 📁 Struktura Dokumentacije

```
mojhackath/
├── REGISTRACIJA_PLAN.md          # Glavni plan
├── REGISTRACIJA_FLOW.md           # Flow dijagrami
├── REGISTRACIJA_CHECKLIST.md      # Checklista
└── REGISTRACIJA_README.md         # Ovaj fajl
```

---

## 🔑 Ključne Komponente

### Frontend Komponente
- `RegisterForm.jsx` - Forma za registraciju
- `LoginForm.jsx` - Forma za prijavu
- `ProtectedRoute.jsx` - Zaštita ruta
- `AuthContext.jsx` - Globalno stanje autentifikacije

### Backend Endpoints
- `POST /api/auth/register` - Registracija
- `POST /api/auth/login` - Prijava
- `GET /api/auth/me` - Trenutni korisnik
- `POST /api/auth/logout` - Odjava

---

## 📋 Prioriteti Implementacije

### Visoki Prioritet (MVP)
1. ✅ Registracija forma
2. ✅ Login forma
3. ✅ Backend API (register/login)
4. ✅ JWT autentifikacija
5. ✅ Zaštita ruta

### Srednji Prioritet
1. Validacija (frontend + backend)
2. Error handling
3. User profile osnovni prikaz

### Niski Prioritet (Nice to Have)
1. Email verifikacija
2. Reset lozinke
3. Social login
4. Napredni profil

---

## 🛠️ Predložene Naredbe za Setup

### Frontend Dependencies
```bash
cd Frontend/Backend
npm install react-router-dom axios
```

### Backend Setup
```bash
cd backend
npm init -y
npm install express bcrypt jsonwebtoken mongoose express-validator cors dotenv
npm install --save-dev nodemon
```

---

## 📝 Napomene

- Plan je fleksibilan i može se prilagoditi
- Preporučeno je implementirati MVP prvo, pa dodavati funkcionalnosti
- Sigurnost je prioritet - uvijek hash-ovati lozinke
- Testirajte svaku funkcionalnost prije prelaska na sljedeću

---

## ❓ Pitanja i Podrška

Ako imate pitanja tokom implementacije:
1. Pregledajte relevantne sekcije u planu
2. Provjerite flow dijagrame
3. Koristite checklistu za provjeru napretka

---

## 📅 Predloženi Timeline

- **Tjedan 1:** Frontend Setup + Registracija Forma
- **Tjedan 2:** Login Forma + Backend Setup
- **Tjedan 3:** Backend API + Integracija
- **Tjedan 4:** Testiranje + Poljepšanja

*Timeline je fleksibilan i ovisi o vašim resursima i prioritetima.*

---

**Sretno sa implementacijom! 🚀**

