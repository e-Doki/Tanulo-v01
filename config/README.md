# 🎯 Tanulo-v01 - TODO Alkalmazás (Python Flask + Firebase + Google Cloud)

## 📚 Tartalom
1. [Projekt áttekintés](#projekt-áttekintés)
2. [Előfeltételek](#előfeltételek)
3. [1. LÉPÉS: Lokális környezet beállítása](#1-lépés-lokális-környezet-beállítása)
4. [2. LÉPÉS: Firebase projekt létrehozása](#2-lépés-firebase-projekt-létrehozása)
5. [3. LÉPÉS: Alkalmazás futtatása lokálisan](#3-lépés-alkalmazás-futtatása-lokálisan)
6. [4. LÉPÉS: Deployment Google Cloud-ra](#4-lépés-deployment-google-cloud-ra)
7. [Hibakeresés](#hibakeresés)
8. [További fejlesztési lehetőségek](#további-fejlesztési-lehetőségek)

---

## 📖 Projekt áttekintés

Ez a projekt egy egyszerű TODO lista alkalmazás, amely bemutatja a modern cloud alapú alkalmazásfejlesztés alapjait.

**Technológiák:**
- **Backend:** Python Flask (webszerver)
- **Adatbázis:** Firebase Firestore (NoSQL cloud adatbázis)
- **Frontend:** HTML, CSS, JavaScript
- **Hosting:** Google Cloud Platform - App Engine

**Funkciók:**
- ✅ TODO feladatok hozzáadása
- ✅ Feladatok kész/nem kész jelölése
- ✅ Feladatok törlése
- ✅ Valós időben szinkronizált adatok (Firebase)
- ✅ Reszponzív dizájn

---

## ✅ Előfeltételek

Ezeket már telepítetted vagy létrehoztad:
- [x] Python 3.9+ (ellenőrizd: `python --version`)
- [x] Visual Studio Code
- [x] Google Cloud fiók
- [x] Firebase fiók (ugyanaz, mint a Google fiókod)
- [x] Total Commander (opcionális, de használod)

---

## 🚀 1. LÉPÉS: Lokális környezet beállítása

### 1.1 Python virtuális környezet létrehozása

Nyisd meg a **Command Prompt** vagy **PowerShell**-t, és navigálj a projekt mappájába:

```cmd
cd "d:\---- Works ----\---- Cloud_Projektek ---\Tanulo-v01"
```

Hozz létre egy virtuális környezetet:

```cmd
python -m venv venv
```

Aktiváld a virtuális környezetet:

**Windows Command Prompt:**
```cmd
venv\Scripts\activate
```

**Windows PowerShell:**
```powershell
venv\Scripts\Activate.ps1
```

> ℹ️ **Megjegyzés:** Ha PowerShell-ben jogosultsági hibát kapsz, futtasd ezt:
> ```powershell
> Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
> ```

A sikeres aktiválás után a prompt elejére kerül a `(venv)` jelzés.

### 1.2 Python csomagok telepítése

```cmd
pip install -r requirements.txt
```

Ez telepíti:
- Flask (webszerver framework)
- firebase-admin (Firebase SDK)
- gunicorn (production szerver)
- python-dotenv (környezeti változók kezelése)

### 1.3 Projekt struktúra ellenőrzése

A mappád így néz ki:

```
Tanulo-v01/
├── app.py                  # Fő Flask alkalmazás
├── requirements.txt        # Python csomagok
├── app.yaml               # Google Cloud konfiguráció
├── .gitignore             # Git által ignorált fájlok
├── config/                # Firebase credentials ide kerül
├── static/
│   ├── css/
│   │   └── style.css      # Dizájn
│   └── js/
│       └── app.js         # Frontend logika
├── templates/
│   ├── base.html          # Alap template
│   └── index.html         # Főoldal
└── venv/                  # Virtuális környezet (NE commitold!)
```

---

## 🔥 2. LÉPÉS: Firebase projekt létrehozása

### 2.1 Firebase Console megnyitása

1. Nyisd meg: https://console.firebase.google.com/
2. Jelentkezz be Google fiókkal
3. Kattints: **"Add project"** (Projekt hozzáadása)

### 2.2 Projekt létrehozása

1. **Projekt név:** `tanulo-v01` (vagy amit szeretnél)
2. **Google Analytics:** Ki lehet kapcsolni (most nem kell)
3. Kattints: **"Create project"** (Projekt létrehozása)
4. Várd meg, amíg létrejön (~30 másodperc)

### 2.3 Firestore adatbázis létrehozása

1. A Firebase konzolban kattints: **"Firestore Database"** (bal menü)
2. Kattints: **"Create database"**
3. Válaszd: **"Start in test mode"** (fejlesztéshez)
   - Ez 30 napig nyitott hozzáférést ad
4. **Location:** Válassz egy közeli régiót (pl. `europe-west3`)
5. Kattints: **"Enable"**

### 2.4 Service Account credentials letöltése

Ez a LEGFONTOSABB lépés! A credentials fájl nélkül nem működik az app.

1. Firebase konzolban kattints a **fogaskerék ikonra** (Settings)
2. Válaszd: **"Project settings"**
3. Kattints a **"Service accounts"** fülre
4. Kattints: **"Generate new private key"**
5. Megerősítés után letöltődik egy JSON fájl
6. **Nevezd át:** `firebase-credentials.json`
7. **Másold be** a projekt `config/` mappájába:
   ```
   d:\---- Works ----\---- Cloud_Projektek ---\Tanulo-v01\config\firebase-credentials.json
   ```

⚠️ **FIGYELEM:** Ez a fájl titkos adatokat tartalmaz! SOHA ne commitold Git-be!

### 2.5 Ellenőrzés

Ellenőrizd, hogy a fájl a helyén van:

```cmd
dir config
```

Látnod kell: `firebase-credentials.json`

---

## 💻 3. LÉPÉS: Alkalmazás futtatása lokálisan

### 3.1 Flask szerver indítása

Győződj meg róla, hogy a virtuális környezet aktív (látod a `(venv)` jelzést).

```cmd
python app.py
```

Ha minden jó, ezt látod:

```
✅ Firebase sikeresen inicializálva!
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://0.0.0.0:8080
```

### 3.2 Alkalmazás megnyitása böngészőben

Nyisd meg: http://localhost:8080

Látnod kell a TODO alkalmazást! 🎉

### 3.3 Tesztelés

1. **Adj hozzá egy TODO-t:** Írj be valamit és nyomd meg az Enter-t vagy kattints a "Hozzáad" gombra
2. **Jelöld készre:** Kattints a checkbox-ra
3. **Töröld:** Kattints a "Törlés" gombra

### 3.4 Firebase ellenőrzése

Menj vissza a Firebase konzolba → Firestore Database

Látnod kell a `todos` collection-t a hozzáadott elemekkel!

### 3.5 Leállítás

A szervert `Ctrl + C` billentyűkombinációval állítsd le.

---

## ☁️ 4. LÉPÉS: Deployment Google Cloud-ra

Most telepítjük az alkalmazást a Google Cloud Platform-ra, hogy bárki elérhesse az interneten keresztül!

### 4.1 Google Cloud SDK telepítése

1. Töltsd le: https://cloud.google.com/sdk/docs/install
2. Telepítsd (Windows installer)
3. A telepítés végén jelöld be: **"Run gcloud init"**

### 4.2 gcloud inicializálása

Ha nem futott automatikusan, nyiss új Command Prompt-ot:

```cmd
gcloud init
```

1. Válaszd: **"Log in with a new account"**
2. Bejelentkezés a böngészőben (használd ugyanazt a Google fiókot, mint Firebase-nél!)
3. Válassz projektet VAGY hozz létre újat:
   - Projekt név: `tanulo-v01` (vagy egyedi név)
   - Projekt ID: automatikusan generált (pl. `tanulo-v01-123456`)
4. Régió: Válassz EU régiót (pl. `europe-west3`)

### 4.3 App Engine inicializálása

```cmd
cd "d:\---- Works ----\---- Cloud_Projektek ---\Tanulo-v01"
gcloud app create --region=europe-west3
```

> Válassz ugyanazt a régiót, ahol a Firestore-t létrehoztad!

### 4.4 Deployment

Ez feltölti az alkalmazást a Google Cloud-ra:

```cmd
gcloud app deploy app.yaml
```

1. Megerősítés: `Y` + Enter
2. Várd meg a feltöltést (~2-5 perc)

### 4.5 Alkalmazás megnyitása

```cmd
gcloud app browse
```

VAGY nyisd meg: `https://[PROJEKT-ID].appspot.com`

**🎉 GRATULÁLOK! Az alkalmazásod él az interneten!**

---

## 🐛 Hibakeresés

### Hiba: "Firebase nincs konfigurálva"

**Ok:** Hiányzik vagy rossz helyen van a `firebase-credentials.json`

**Megoldás:**
1. Ellenőrizd: `config/firebase-credentials.json` létezik
2. Ellenőrizd az `app.py`-ban a `cred_path` változót
3. Próbáld újra

### Hiba: "ModuleNotFoundError"

**Ok:** Hiányzó Python csomagok

**Megoldás:**
```cmd
venv\Scripts\activate
pip install -r requirements.txt
```

### Hiba: "Port already in use"

**Ok:** A 8080-as port foglalt

**Megoldás:**
```cmd
python app.py
```
VAGY változtasd meg a portot az `app.py` végén.

### Hiba: Firebase permission denied

**Ok:** Firestore szabályok túl szigorúak

**Megoldás:**
1. Firebase Console → Firestore → Rules
2. Írd át:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```
3. **Publish**

> ⚠️ Ez csak fejlesztéshez! Production-ben authentikációt használj!

---

## 🚀 További fejlesztési lehetőségek

Most, hogy működik az alap alkalmazás, próbáld ki ezeket:

### Könnyű szint
- [ ] TODO-k priorizálása (alacsony/közepes/magas)
- [ ] Színkódolás kategóriák szerint
- [ ] Határidő megadása
- [ ] Keresés a TODO-k között

### Közepes szint
- [ ] Firebase Authentication (bejelentkezés)
- [ ] Több felhasználó támogatása
- [ ] TODO-k megosztása másokkal
- [ ] Push értesítések (határidő közeledtekor)

### Haladó szint
- [ ] React vagy Vue.js frontend
- [ ] Progressive Web App (PWA)
- [ ] Real-time frissítések (WebSocket)
- [ ] CI/CD pipeline (GitHub Actions)

---

## 📞 Segítség

Ha elakadtál:

1. **Nézd meg a logokat:**
   ```cmd
   gcloud app logs tail -s default
   ```

2. **Ellenőrizd a Firebase konzolt**
   - Vannak-e adatok a Firestore-ban?
   - Jók-e a jogosultságok?

3. **VSCode debugger használata**
   - Breakpoint-ok az `app.py`-ban
   - F5 debugoláshoz

---

## 🎓 Mit tanultál?

✅ Python Flask webszerver készítése
✅ Firebase Firestore NoSQL adatbázis használata
✅ REST API készítése (GET, POST, PUT, DELETE)
✅ Frontend-backend kommunikáció
✅ Google Cloud Platform deployment
✅ Környezeti változók kezelése
✅ Git best practices (.gitignore)

---

## 📝 Licenc

Ez egy oktatási projekt. Használd szabadon, tanulj belőle!

---

**Készítve:** 2025  
**Verzió:** 1.0  
**Projekt:** Tanulo-v01
