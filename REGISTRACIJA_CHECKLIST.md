# ✅ Checklist za Implementaciju Registracije Korisnika

## 📦 Setup i Dependencies

### Frontend
- [ ] Instalirati `react-router-dom`: `npm install react-router-dom`
- [ ] Instalirati `axios`: `npm install axios` (ili koristiti fetch)
- [ ] Provjeriti da li je Tailwind CSS pravilno konfigurisan

### Backend
- [ ] Kreirati backend folder strukturu
- [ ] Inicijalizovati Node.js projekt: `npm init -y`
- [ ] Instalirati Express: `npm install express`
- [ ] Instalirati bcrypt: `npm install bcrypt`
- [ ] Instalirati jsonwebtoken: `npm install jsonwebtoken`
- [ ] Instalirati mongoose (MongoDB) ili sequelize (SQL): `npm install mongoose`
- [ ] Instalirati express-validator: `npm install express-validator`
- [ ] Instalirati cors: `npm install cors`
- [ ] Instalirati dotenv: `npm install dotenv`
- [ ] Instalirati nodemon (dev): `npm install --save-dev nodemon`

---

## 🎨 Frontend Komponente

### Struktura Foldera
- [ ] Kreirati `src/components/auth/` folder
- [ ] Kreirati `src/context/` folder
- [ ] Kreirati `src/services/` folder
- [ ] Kreirati `src/utils/` folder

### AuthContext
- [ ] Kreirati `src/context/AuthContext.jsx`
- [ ] Implementirati `AuthProvider` komponentu
- [ ] Implementirati `useAuth` hook
- [ ] Dodati state za: `user`, `token`, `loading`, `error`
- [ ] Implementirati `login` funkciju
- [ ] Implementirati `logout` funkciju
- [ ] Implementirati `register` funkciju
- [ ] Implementirati `getCurrentUser` funkciju
- [ ] Dodati provjeru tokena pri učitavanju aplikacije

### Auth Service
- [ ] Kreirati `src/services/authService.js`
- [ ] Implementirati `register` funkciju (API poziv)
- [ ] Implementirati `login` funkciju (API poziv)
- [ ] Implementirati `logout` funkciju
- [ ] Implementirati `getCurrentUser` funkciju (API poziv)
- [ ] Dodati error handling
- [ ] Konfigurisati base URL za API

### Validacija
- [ ] Kreirati `src/utils/validation.js`
- [ ] Implementirati `validateEmail` funkciju
- [ ] Implementirati `validatePassword` funkciju
- [ ] Implementirati `validateName` funkciju
- [ ] Implementirati `validateRegisterForm` funkciju
- [ ] Implementirati `validateLoginForm` funkciju

### RegisterForm Komponenta
- [ ] Kreirati `src/components/auth/RegisterForm.jsx`
- [ ] Dodati input polja: ime, prezime, email, lozinka, potvrda lozinke
- [ ] Implementirati real-time validaciju
- [ ] Dodati error poruke za svako polje
- [ ] Dodati loading state tokom submita
- [ ] Dodati success message nakon registracije
- [ ] Dodati link na login stranicu
- [ ] Stilizirati sa Tailwind CSS-om
- [ ] Napraviti responsive dizajn
- [ ] Integrirati sa `authService.register`
- [ ] Integrirati sa `AuthContext`

### LoginForm Komponenta
- [ ] Kreirati `src/components/auth/LoginForm.jsx`
- [ ] Dodati input polja: email/username, lozinka
- [ ] Dodati checkbox "Zapamti me"
- [ ] Implementirati validaciju
- [ ] Dodati error poruke
- [ ] Dodati loading state
- [ ] Dodati link na registraciju stranicu
- [ ] Stilizirati sa Tailwind CSS-om
- [ ] Napraviti responsive dizajn
- [ ] Integrirati sa `authService.login`
- [ ] Integrirati sa `AuthContext`

### ProtectedRoute Komponenta
- [ ] Kreirati `src/components/auth/ProtectedRoute.jsx`
- [ ] Implementirati provjeru autentifikacije
- [ ] Implementirati redirect na login ako nije prijavljen
- [ ] Dodati loading state tokom provjere

### Routing
- [ ] Kreirati `src/App.jsx` (ako ne postoji)
- [ ] Instalirati i konfigurisati React Router
- [ ] Dodati rutu `/register`
- [ ] Dodati rutu `/login`
- [ ] Dodati rutu `/game` (zaštićena)
- [ ] Dodati rutu `/` (home/landing page)
- [ ] Implementirati navigaciju između stranica

### Integracija sa Igram
- [ ] Modificirati `app.jsx` (LudoGame) da koristi routing
- [ ] Dodati provjeru autentifikacije pri pokretanju igre
- [ ] Dodati logout gumb u UI igre
- [ ] Prikazati korisničko ime u UI-u (opcionalno)

---

## 🔧 Backend API

### Setup
- [ ] Kreirati `backend/src/` strukturu
- [ ] Kreirati `backend/src/server.js`
- [ ] Konfigurisati Express server
- [ ] Konfigurisati CORS
- [ ] Konfigurisati body parser (JSON)
- [ ] Konfigurisati dotenv
- [ ] Kreirati `.env` fajl sa varijablama

### Baza Podataka
- [ ] Postaviti MongoDB ili SQL bazu
- [ ] Kreirati konekciju sa bazom
- [ ] Kreirati User model/schema
- [ ] Definirati polja: id, firstName, lastName, email, username, password, createdAt, updatedAt
- [ ] Dodati indekse na email i username (unique)

### Middleware
- [ ] Kreirati `src/middleware/auth.js`
- [ ] Implementirati JWT verify middleware
- [ ] Kreirati `src/middleware/validation.js`
- [ ] Implementirati validaciju za register
- [ ] Implementirati validaciju za login

### Utilities
- [ ] Kreirati `src/utils/jwt.js`
- [ ] Implementirati `generateToken` funkciju
- [ ] Implementirati `verifyToken` funkciju
- [ ] Kreirati `src/utils/bcrypt.js`
- [ ] Implementirati `hashPassword` funkciju
- [ ] Implementirati `comparePassword` funkciju

### Routes
- [ ] Kreirati `src/routes/authRoutes.js`
- [ ] Dodati POST `/api/auth/register` rutu
- [ ] Dodati POST `/api/auth/login` rutu
- [ ] Dodati GET `/api/auth/me` rutu (zaštićena)
- [ ] Dodati POST `/api/auth/logout` rutu (opcionalno)

### Controllers
- [ ] Kreirati `src/controllers/authController.js`
- [ ] Implementirati `register` controller
  - [ ] Validacija inputa
  - [ ] Provjera da email ne postoji
  - [ ] Hash password
  - [ ] Kreiranje korisnika
  - [ ] Generisanje JWT tokena
  - [ ] Return response
- [ ] Implementirati `login` controller
  - [ ] Pronalaženje korisnika
  - [ ] Provjera lozinke
  - [ ] Generisanje JWT tokena
  - [ ] Return response
- [ ] Implementirati `getCurrentUser` controller
  - [ ] Provjera tokena (middleware)
  - [ ] Pronalaženje korisnika
  - [ ] Return user data
- [ ] Dodati error handling u sve controllere

### Error Handling
- [ ] Kreirati error handler middleware
- [ ] Dodati standardizovane error response formate
- [ ] Dodati logging za greške

---

## 🔗 Integracija

### Frontend-Backend
- [ ] Testirati register endpoint sa Postman/Thunder Client
- [ ] Testirati login endpoint
- [ ] Testirati getCurrentUser endpoint
- [ ] Integrirati frontend sa backend API-jem
- [ ] Testirati cijeli flow registracije
- [ ] Testirati cijeli flow prijave
- [ ] Testirati logout
- [ ] Testirati zaštitu ruta

### Token Management
- [ ] Implementirati čuvanje tokena (localStorage ili httpOnly cookie)
- [ ] Implementirati automatsko učitavanje tokena pri refresh-u
- [ ] Implementirati provjeru validnosti tokena
- [ ] Implementirati automatski logout ako je token istekao

---

## 🧪 Testiranje

### Frontend Testiranje
- [ ] Testirati registraciju sa validnim podacima
- [ ] Testirati registraciju sa nevalidnim email-om
- [ ] Testirati registraciju sa kratkom lozinkom
- [ ] Testirati registraciju sa nepodudarajućim lozinkama
- [ ] Testirati registraciju sa postojećim email-om
- [ ] Testirati login sa ispravnim podacima
- [ ] Testirati login sa neispravnim podacima
- [ ] Testirati logout funkcionalnost
- [ ] Testirati zaštitu ruta (pristup bez prijave)
- [ ] Testirati responsive dizajn na različitim uređajima

### Backend Testiranje
- [ ] Testirati register endpoint (Postman)
- [ ] Testirati login endpoint
- [ ] Testirati getCurrentUser endpoint
- [ ] Testirati validaciju (neispravni podaci)
- [ ] Testirati hash-ovanje lozinki
- [ ] Testirati JWT token generisanje
- [ ] Testirati error handling

### End-to-End Testiranje
- [ ] Kompletan flow: Registracija → Login → Igra
- [ ] Kompletan flow: Login → Igra → Logout
- [ ] Testirati refresh stranice (token persistence)
- [ ] Testirati više korisnika istovremeno

---

## 🎨 UI/UX Poljepšanja

- [ ] Dodati loading spinnere
- [ ] Dodati animacije za prijelaze
- [ ] Dodati success/error toast notifikacije
- [ ] Poboljšati error poruke (user-friendly)
- [ ] Dodati password strength indicator
- [ ] Dodati "Show/Hide password" opciju
- [ ] Dodati ikone u input polja
- [ ] Poboljšati responsive dizajn
- [ ] Dodati dark mode (opcionalno)

---

## 📝 Dokumentacija

- [ ] Dokumentirati API endpoints
- [ ] Dodati komentare u kod
- [ ] Kreirati README sa uputstvima za setup
- [ ] Dokumentirati environment varijable
- [ ] Dodati primjere API poziva

---

## 🚀 Deployment Priprema

- [ ] Konfigurisati production environment varijable
- [ ] Optimizovati build proces
- [ ] Testirati na production-like okruženju
- [ ] Postaviti CORS za production domain
- [ ] Konfigurisati HTTPS
- [ ] Postaviti error monitoring (opcionalno)

---

## 📊 Napredne Funkcionalnosti (Opcionalno)

- [ ] Email verifikacija
- [ ] Reset lozinke
- [ ] Social login (Google, Facebook)
- [ ] User profile stranica
- [ ] Promjena lozinke
- [ ] Brisanje računa
- [ ] Avatar upload
- [ ] Statistika igara po korisniku

---

## ✅ Finalna Provjera

- [ ] Sve funkcionalnosti rade
- [ ] Nema console errora
- [ ] Nema TypeScript/linter grešaka
- [ ] Kod je čist i organizovan
- [ ] Sigurnost je implementirana
- [ ] Responsive dizajn radi
- [ ] Dokumentacija je ažurirana

---

**Napomena:** Ova checklista je vodič. Možete je prilagoditi prema svojim potrebama i prioritetima.

