# Plan za Feature: Registracija Korisnika

## 📋 Pregled
Implementacija sistema za registraciju korisnika za aplikaciju "Čovječe, ne ljuti se!" koja će omogućiti korisnicima da kreiraju račune, prijave se i upravljaju svojim profilima.

---

## 🎯 Funkcionalni Zahtjevi

### 1. Registracija Korisnika
- **Forma za registraciju** sa sljedećim poljima:
  - Ime (required, min 2 karaktera)
  - Prezime (required, min 2 karaktera)
  - Email (required, validan email format)
  - Lozinka (required, min 8 karaktera, mora sadržavati broj i slovo)
  - Potvrda lozinke (required, mora se podudarati sa lozinkom)
  - Opciono: Korisničko ime (ako nije uneseno, generira se iz imena i prezimena)

### 2. Validacija
- **Frontend validacija** (real-time):
  - Provjera praznih polja
  - Provjera formata email-a
  - Provjera snage lozinke
  - Provjera podudaranja lozinki
  - Provjera jedinstvenosti email-a (nakon submita)
  
- **Backend validacija**:
  - Sve provjere iz frontenda + dodatne sigurnosne provjere
  - Provjera da email već ne postoji u bazi

### 3. Prijava (Login)
- **Forma za prijavu**:
  - Email ili korisničko ime
  - Lozinka
  - Opcija "Zapamti me"
  - Link "Zaboravljena lozinka?"

### 4. Upravljanje Sesijom
- JWT token ili session cookie
- Automatska prijava nakon registracije
- Logout funkcionalnost
- Zaštita ruta (zahtijevanje autentifikacije)

---

## 🏗️ Tehnička Arhitektura

### Frontend (React + Tailwind CSS)

#### Komponente koje treba kreirati:

1. **`RegisterForm.jsx`**
   - Forma za registraciju
   - Validacija u real-time
   - Prikaz grešaka
   - Loading state tokom submita
   - Navigacija na login nakon uspješne registracije

2. **`LoginForm.jsx`**
   - Forma za prijavu
   - Validacija
   - Prikaz grešaka
   - Opcija "Zapamti me"
   - Navigacija na registraciju

3. **`AuthContext.jsx`** (Context API)
   - Globalno stanje autentifikacije
   - Funkcije: `login`, `logout`, `register`, `getCurrentUser`
   - Provjera da li je korisnik prijavljen

4. **`ProtectedRoute.jsx`**
   - HOC ili komponenta za zaštitu ruta
   - Preusmjeravanje na login ako korisnik nije prijavljen

5. **`UserProfile.jsx`** (opcionalno)
   - Prikaz korisničkih podataka
   - Opcija za promjenu lozinke
   - Opcija za brisanje računa

#### Struktura fajlova:
```
Frontend/Backend/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── RegisterForm.jsx
│   │   │   ├── LoginForm.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   └── ...
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── services/
│   │   └── authService.js
│   └── utils/
│       └── validation.js
```

### Backend (Node.js/Express ili slično)

#### API Endpoints:

1. **POST `/api/auth/register`**
   - Request body: `{ firstName, lastName, email, password, username? }`
   - Response: `{ success: true, user: {...}, token: "..." }`
   - Status kodovi: 201 (uspješno), 400 (validacija), 409 (email već postoji)

2. **POST `/api/auth/login`**
   - Request body: `{ email/username, password }`
   - Response: `{ success: true, user: {...}, token: "..." }`
   - Status kodovi: 200 (uspješno), 401 (neispravni podaci)

3. **GET `/api/auth/me`**
   - Headers: `Authorization: Bearer <token>`
   - Response: `{ user: {...} }`
   - Status kodovi: 200 (uspješno), 401 (neautorizovano)

4. **POST `/api/auth/logout`**
   - Headers: `Authorization: Bearer <token>`
   - Response: `{ success: true }`

#### Baza podataka (SQL ili NoSQL):

**Korisnik (User) model:**
```javascript
{
  id: UUID/String,
  firstName: String,
  lastName: String,
  email: String (unique),
  username: String (unique, optional),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date,
  // Opciono:
  gamesPlayed: Number,
  gamesWon: Number,
  avatar: String (URL)
}
```

---

## 🎨 UI/UX Dizajn

### Stilizacija (Tailwind CSS):
- **Registracija/Login forma:**
  - Centrirana kartica sa shadow efektom
  - Input polja sa focus states
  - Error messages u crvenoj boji
  - Success messages u zelenoj boji
  - Loading spinner tokom submita
  - Responsive dizajn (mobile-friendly)

### Navigacija:
- **Routing:**
  - `/register` - Stranica za registraciju
  - `/login` - Stranica za prijavu
  - `/game` - Igra (zaštićena ruta)
  - `/profile` - Profil korisnika (zaštićena ruta)

### Integracija sa postojećom igrom:
- Dodati gumb "Prijavi se" ili "Registriraj se" na početnoj stranici
- Ako korisnik nije prijavljen, prikazati prompt za prijavu/registraciju
- Nakon prijave, omogućiti spremanje rezultata igre

---

## 📝 Implementacijski Koraci

### Faza 1: Frontend Setup
1. ✅ Instalirati React Router (ako nije već instaliran)
2. ✅ Kreirati folder strukturu za komponente
3. ✅ Kreirati `AuthContext` za upravljanje stanjem
4. ✅ Kreirati `authService.js` za API pozive

### Faza 2: Registracija Forma
1. ✅ Kreirati `RegisterForm.jsx` komponentu
2. ✅ Implementirati validaciju polja
3. ✅ Dodati error handling
4. ✅ Dodati loading states
5. ✅ Stilizirati sa Tailwind CSS-om

### Faza 3: Login Forma
1. ✅ Kreirati `LoginForm.jsx` komponentu
2. ✅ Implementirati validaciju
3. ✅ Dodati "Zapamti me" funkcionalnost
4. ✅ Stilizirati sa Tailwind CSS-om

### Faza 4: Backend API
1. ✅ Postaviti backend server (Node.js/Express)
2. ✅ Postaviti bazu podataka
3. ✅ Kreirati User model/schema
4. ✅ Implementirati `/api/auth/register` endpoint
5. ✅ Implementirati `/api/auth/login` endpoint
6. ✅ Implementirati JWT token generisanje
7. ✅ Implementirati middleware za autentifikaciju

### Faza 5: Integracija
1. ✅ Integrirati frontend sa backend API-jem
2. ✅ Dodati `ProtectedRoute` komponentu
3. ✅ Zaštititi rute koje zahtijevaju autentifikaciju
4. ✅ Dodati logout funkcionalnost
5. ✅ Integrirati sa postojećom igrom

### Faza 6: Testiranje
1. ✅ Testirati registraciju sa različitim scenarijima
2. ✅ Testirati login sa ispravnim i neispravnim podacima
3. ✅ Testirati zaštitu ruta
4. ✅ Testirati logout
5. ✅ Testirati responsive dizajn

---

## 🔒 Sigurnost

### Best Practices:
1. **Lozinke:**
   - Hash-ovati lozinke koristeći bcrypt ili slično
   - Nikada ne čuvati plain text lozinke
   - Minimalna dužina 8 karaktera

2. **JWT Tokens:**
   - Koristiti kratak expiration time
   - Implementirati refresh tokens
   - Čuvati u httpOnly cookies (bolje) ili localStorage

3. **Validacija:**
   - Validirati i na frontendu i backendu
   - Sanitizirati input podatke
   - Zaštita protiv XSS i SQL injection

4. **CORS:**
   - Konfigurisati CORS pravilno
   - Dozvoliti samo određene domene

---

## 📦 Dependencies

### Frontend:
- `react-router-dom` - Za routing
- `axios` ili `fetch` - Za API pozive
- Već instalirano: `react`, `react-dom`, `tailwindcss`

### Backend:
- `express` - Web framework
- `bcrypt` - Za hash-ovanje lozinki
- `jsonwebtoken` - Za JWT tokene
- `mongoose` (MongoDB) ili `sequelize` (SQL) - ORM
- `express-validator` - Za validaciju
- `cors` - Za CORS
- `dotenv` - Za environment varijable

---

## 🚀 Opcionalne Funkcionalnosti (Future Enhancements)

1. **Email verifikacija** - Slanje verifikacijskog email-a
2. **Reset lozinke** - Funkcionalnost za zaboravljenu lozinku
3. **Social login** - Google, Facebook login
4. **Profil korisnika** - Avatar, statistika igara
5. **Leaderboard** - Rang lista najboljih igrača
6. **Multiplayer** - Online igranje sa drugim korisnicima
7. **Historija igara** - Pregled prošlih igara

---

## 📊 Prioriteti

### Visoki prioritet (MVP):
- ✅ Registracija forma
- ✅ Login forma
- ✅ Backend API (register/login)
- ✅ JWT autentifikacija
- ✅ Zaštita ruta

### Srednji prioritet:
- ✅ Validacija na frontendu i backendu
- ✅ Error handling
- ✅ User profile osnovni prikaz

### Niski prioritet (nice to have):
- Email verifikacija
- Reset lozinke
- Social login
- Napredni profil

---

## 📝 Napomene

- Plan je fleksibilan i može se prilagoditi prema potrebama
- Preporučeno je koristiti TypeScript za bolju type safety (opcionalno)
- Razmotriti korištenje state management biblioteke (Redux, Zustand) ako aplikacija raste
- Implementirati error logging za lakše debug-ovanje

