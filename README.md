# Simplicity – Announcement Management

Riešenie pozostáva z:

- React frontendu postaveného pomocou Vite a TypeScriptu
- REST API backendu postaveného na Node.js, Express a TypeScripte
- PostgreSQL databázy
- Prisma ORM
- Swagger/OpenAPI dokumentácie

## Použité technológie

### Backend

- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL
- Swagger UI
- Node.js Test Runner

### Frontend

- React 19
- TypeScript
- Vite
- React Router
- TanStack Table
- React Select
- Lucide React

## Požiadavky

- Node.js 22 alebo novší
- npm
- PostgreSQL

## Inštalácia a spustenie

### 1. Naklonovanie repozitára

Naklonujte Git repozitár:

```bash
git clone <URL_REPOZITARA>
cd Simplicity
```

### 2. Vytvorenie PostgreSQL databázy

Projekt vyžaduje PostgreSQL databázu. Pripojte sa k PostgreSQL a vytvorte prázdnu databátu:

```bash
psql -U postgres
```

```sql
CREATE DATABASE simplicity;
```

Databázu som spravoval cez pgAdmin, tuto to nie je potrebné.

### 3. Konfigurácia backendu

V adresári `Backend` vytvorte súbor `.env` (viď `.env.example`) a hodnoty upravte podľa lokálnej konfigurácie PostgreSQL.
Súbor `.env` obsahuje citlivé údaje, preto nie je súčasťou Git repozitára.

### 4. Inštalácia backendu

```bash
cd Backend
```

Nainštalujte presné verzie závislostí z `package-lock.json`:

```bash
npm ci
```

Vygenerujte Prisma klienta:

```bash
npx prisma generate
```

Aplikujte databázové migrácie:

```bash
npx prisma migrate deploy
```

Migrácia automaticky:

- vytvorí databázové tabuľky,
- vytvorí potrebné indexy a vzťahy,
- vytvorí predvolené kategórie,
- vloží tri ukážkové oznamy,
- priradí ukážkovým oznamom kategórie.

### 5. Spustenie backendu

Backend spustite vo vývojovom režime:

```bash
npm run dev
```
alebo bez automatického reštartovania:

```bash
npm start
```

Oznámenia z BE budú dostupné na adrese:

```text
http://localhost:3000/api/announcements
```

Zmenil som to na `/api/announcements` namiesto `/announcements`, aby to bolo prehladnejšie. FE bude neskôr na adrese `/announcements`.

### Testovanie BE

Endpoity oporúčam testovať pomocou Postmana. Jednotlivé scenáre sú priložené v súbore `postman-scenarios.txt`.

Je dostupná aj Swagger dokumentácia API:

```text
http://localhost:3000/api-docs
```

### 6. Inštalácia a spustenie frontendu

Otvorte druhý terminál.

Z koreňového adresára projektu prejdite do adresára frontendu:

```bash
cd Frontend
```

Ak sa nachádzate v adresári `Backend`, použite:

```bash
cd ../Frontend
```

Nainštalujte závislosti:

```bash
npm ci
```

Spustite vývojový server:

```bash
npm run dev
```

Frontend bude štandardne dostupný na:

```text
http://localhost:5173
```

Presnú adresu vypíše Vite po spustení.

Frontend odosiela požiadavky na relatívnu cestu `/api`. Vývojový Vite server ich automaticky presmeruje na backend:

```text
http://localhost:3000
```

Pre správne fungovanie aplikácie musia byť súčasne spustené:

1. PostgreSQL databáza
2. Backend na porte `3000`
3. Frontend cez Vite

## Zhrnutie

Po vytvorení PostgreSQL databázy a nakonfigurovaní súboru `Backend/.env` použite nasledujúce príkazy.

### Terminál 1 – backend

```bash
cd Backend
npm ci
npx prisma generate
npx prisma migrate deploy
npm run dev
```

### Terminál 2 – frontend

```bash
cd Frontend
npm ci
npm run dev
```

Aplikáciu následne otvorte na:

```text
http://localhost:5173
```

Swagger dokumentáciu otvoríte na:

```text
http://localhost:3000/api-docs
```

### Históriu zmien môžete nájsť vo forme pull requetov
### Kontakt:
plibor3@gmail.com
0907 656 857