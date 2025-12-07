# Flow Diagram za Registraciju Korisnika

## 🔄 User Registration Flow

```
┌─────────────────┐
│   Korisnik      │
│  otvara app     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Početna strana │
│  (Ludo Game)    │
└────────┬────────┘
         │
         ▼
    ┌─────────┐
    │ Prijava │ ◄─── Korisnik klikne "Registriraj se"
    │ potrebna│
    └────┬────┘
         │
         ▼
┌─────────────────┐
│ Register Form   │
│ - Ime           │
│ - Prezime       │
│ - Email         │
│ - Lozinka       │
│ - Potvrda       │
└────────┬────────┘
         │
         │ Korisnik popunjava formu
         │ (Real-time validacija)
         │
         ▼
┌─────────────────┐
│ Validacija      │
│ Frontend        │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    │ Valid?  │
    │         │
    ▼         ▼
  YES       NO
    │         │
    │         └──► Prikaži error poruke
    │
    ▼
┌─────────────────┐
│ Submit Form     │
│ (Loading state) │
└────────┬────────┘
         │
         │ POST /api/auth/register
         │
         ▼
┌─────────────────┐
│ Backend API     │
│ Validacija      │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    │ Valid?  │
    │         │
    ▼         ▼
  YES       NO
    │         │
    │         └──► Return 400/409
    │              Prikaži error
    │
    ▼
┌─────────────────┐
│ Hash Password   │
│ (bcrypt)        │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Save to DB      │
│ (User model)    │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    │ Success?│
    │         │
    ▼         ▼
  YES       NO
    │         │
    │         └──► Return 500
    │              Prikaži error
    │
    ▼
┌─────────────────┐
│ Generate JWT    │
│ Token           │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Return Response │
│ { user, token } │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Save Token      │
│ (localStorage/  │
│  httpOnly cookie)│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Update Auth     │
│ Context         │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Redirect to     │
│ Game/Home       │
└─────────────────┘
```

## 🔐 User Login Flow

```
┌─────────────────┐
│   Korisnik      │
│  otvara app     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Login Form     │
│  - Email/Username│
│  - Lozinka      │
│  - Zapamti me   │
└────────┬────────┘
         │
         │ Korisnik popunjava formu
         │
         ▼
┌─────────────────┐
│ Validacija      │
│ Frontend        │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    │ Valid?  │
    │         │
    ▼         ▼
  YES       NO
    │         │
    │         └──► Prikaži error
    │
    ▼
┌─────────────────┐
│ Submit Form     │
│ POST /api/auth/ │
│ login           │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Backend API     │
│ Find User by    │
│ Email/Username  │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    │ Found?  │
    │         │
    ▼         ▼
  YES       NO
    │         │
    │         └──► Return 401
    │              "Neispravni podaci"
    │
    ▼
┌─────────────────┐
│ Compare Password│
│ (bcrypt.compare)│
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    │ Match?  │
    │         │
    ▼         ▼
  YES       NO
    │         │
    │         └──► Return 401
    │              "Neispravni podaci"
    │
    ▼
┌─────────────────┐
│ Generate JWT    │
│ Token           │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Return Response │
│ { user, token } │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Save Token      │
│ Update Context  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Redirect to     │
│ Game/Home       │
└─────────────────┘
```

## 🛡️ Protected Route Flow

```
┌─────────────────┐
│ Korisnik pokušava│
│ pristup zaštićenoj│
│ ruti (/game)    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ ProtectedRoute  │
│ Component       │
└────────┬────────┘
         │
         │ Provjeri AuthContext
         │
         ▼
┌─────────────────┐
│ Is Authenticated│
│ (token exists)? │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
  YES       NO
    │         │
    │         └──► Redirect to /login
    │
    ▼
┌─────────────────┐
│ Validate Token  │
│ (GET /api/auth/ │
│  me)            │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    │ Valid?  │
    │         │
    ▼         ▼
  YES       NO
    │         │
    │         └──► Clear token
    │              Redirect to /login
    │
    ▼
┌─────────────────┐
│ Render Protected │
│ Component       │
│ (LudoGame)      │
└─────────────────┘
```

## 📁 Predložena Struktura Fajlova

```
Frontend/Backend/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── RegisterForm.jsx
│   │   │   ├── LoginForm.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── AuthLayout.jsx
│   │   └── game/
│   │       └── LudoGame.jsx (existing)
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── services/
│   │   └── authService.js
│   ├── utils/
│   │   ├── validation.js
│   │   └── constants.js
│   ├── App.jsx (new - routing)
│   └── main.jsx
│
backend/
├── src/
│   ├── routes/
│   │   └── authRoutes.js
│   ├── controllers/
│   │   └── authController.js
│   ├── models/
│   │   └── User.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── validation.js
│   ├── utils/
│   │   ├── jwt.js
│   │   └── bcrypt.js
│   └── server.js
├── .env
└── package.json
```

## 🔑 Ključne Funkcije

### Frontend (authService.js)
```javascript
// Pseudo-kod
export const register = async (userData) => {
  // POST /api/auth/register
}

export const login = async (credentials) => {
  // POST /api/auth/login
}

export const logout = () => {
  // Clear token, update context
}

export const getCurrentUser = async () => {
  // GET /api/auth/me
}
```

### Backend (authController.js)
```javascript
// Pseudo-kod
export const register = async (req, res) => {
  // 1. Validacija
  // 2. Provjera da email ne postoji
  // 3. Hash password
  // 4. Kreiraj korisnika
  // 5. Generiši JWT
  // 6. Return user + token
}

export const login = async (req, res) => {
  // 1. Pronađi korisnika
  // 2. Provjeri lozinku
  // 3. Generiši JWT
  // 4. Return user + token
}
```

