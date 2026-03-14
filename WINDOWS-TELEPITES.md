# 🪟 Windows Telepítési Lépések

## 1. Projekt fájlok letöltése

A fenti fájlokat (vagy a teljes tanulo-v01 mappát) másold le a megadott helyre:

```
d:\---- Works ----\---- Cloud_Projektek ---\Tanulo-v01\
```

## 2. Mappa struktúra ellenőrzése

Total Commander-ben navigálj a mappába és ellenőrizd, hogy minden fájl megvan:

```
Tanulo-v01/
├── 📄 README.md              ← FONTOS: Részletes útmutató!
├── 📄 GYORS-TELEPITES.md     ← Gyors referencia
├── 📄 app.py                 ← Flask backend
├── 📄 requirements.txt       ← Python csomagok
├── 📄 app.yaml              ← Google Cloud konfig
├── 📄 .gitignore            ← Git ignore fájl
├── 📁 config/
│   └── 📄 README.md         ← Itt lesz a Firebase credentials!
├── 📁 static/
│   ├── 📁 css/
│   │   └── 📄 style.css
│   └── 📁 js/
│       └── 📄 app.js
└── 📁 templates/
    ├── 📄 base.html
    └── 📄 index.html
```

## 3. Következő lépések Windows-on

### A) Nyisd meg a projektet VSCode-ban

1. Indítsd el a Visual Studio Code-ot
2. File → Open Folder
3. Válaszd ki: `d:\---- Works ----\---- Cloud_Projektek ---\Tanulo-v01`

### B) Nyiss terminált VSCode-ban

**Ctrl + `** (backtick) vagy View → Terminal

### C) Virtuális környezet létrehozása

A VSCode terminálban:

```powershell
python -m venv venv
```

### D) Virtuális környezet aktiválása

**PowerShell-ben:**
```powershell
.\venv\Scripts\Activate.ps1
```

Ha jogosultsági hibát kapsz:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
Majd újra:
```powershell
.\venv\Scripts\Activate.ps1
```

**Vagy Command Prompt-ban (cmd):**
```cmd
venv\Scripts\activate
```

Sikeres aktiválás után látod: `(venv)` a prompt elején

### E) Csomagok telepítése

```powershell
pip install -r requirements.txt
```

Várj 1-2 percet, míg letöltődnek a csomagok.

## 4. Firebase konfiguráció

**MOST JÖN A LEGFONTOSABB RÉSZ!**

### A) Firebase projekt létrehozása

1. Nyisd meg: https://console.firebase.google.com/
2. "Add project" → Projekt név: `tanulo-v01`
3. Google Analytics kikapcsolható
4. "Create project"

### B) Firestore adatbázis engedélyezése

1. Firebase Console → Firestore Database
2. "Create database"
3. "Start in test mode"
4. Location: `europe-west3` (Amsterdam)
5. "Enable"

### C) Service Account Credentials letöltése

1. Firebase Console → ⚙️ Settings → Project Settings
2. "Service Accounts" tab
3. "Generate new private key" gomb
4. JSON fájl letöltődik
5. **NEVEZD ÁT:** `firebase-credentials.json`
6. **MÁSOLD IDE:** `d:\---- Works ----\---- Cloud_Projektek ---\Tanulo-v01\config\firebase-credentials.json`

Total Commander-ben:
- Bal panel: Letöltések mappa (ahol a JSON van)
- Jobb panel: `d:\---- Works ----\---- Cloud_Projektek ---\Tanulo-v01\config\`
- Másold át és nevezd át

### D) Ellenőrzés

VSCode terminálban:
```powershell
dir config
```

Látnod kell:
```
    Directory: d:\---- Works ----\---- Cloud_Projektek ---\Tanulo-v01\config

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
-a----        XX/XX/XXXX   XX:XX XX           XXXX firebase-credentials.json
-a----        XX/XX/XXXX   XX:XX XX           XXXX README.md
```

## 5. Első futtatás

VSCode terminálban (venv aktiválva):

```powershell
python app.py
```

Ha minden jó:
```
✅ Firebase sikeresen inicializálva!
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://0.0.0.0:8080
```

### Böngészőben nyisd meg:

```
http://localhost:8080
```

**🎉 MŰKÖDIK! Látnod kell a TODO alkalmazást!**

## 6. Tesztelés

1. Adj hozzá egy TODO-t: "Megtanulni a Flask-ot"
2. Kattints a checkbox-ra (kész/nem kész)
3. Töröld a TODO-t

### Firebase ellenőrzése

Menj vissza: https://console.firebase.google.com/
- Projekt → Firestore Database
- Látnod kell a `todos` collection-t az adatokkal!

## 7. Leállítás

A Flask szervert **Ctrl + C**-vel állítsd le.

## ✅ Sikeres lokális futtatás!

Most már készen állsz a következő lépésre: **Google Cloud Deployment**

Nézd meg a **README.md** fájl "4. LÉPÉS" részét a részletes deployment útmutatóért!

---

## 🆘 Gyakori hibák

### "Python nem található"

**Megoldás:** Telepítsd a Python 3.9+ verziót: https://www.python.org/downloads/

Telepítéskor pipáld be: **"Add Python to PATH"**

### "pip: command not found"

**Megoldás:** Python újratelepítése "Add to PATH" opcióval

### "Firebase nincs konfigurálva"

**Megoldás:** 
1. Ellenőrizd, hogy `config/firebase-credentials.json` létezik
2. Nézd meg a fájl tartalmát (JSON formátum?)
3. Próbáld újra

### "Port 8080 already in use"

**Megoldás:** Valami más használja a 8080-as portot.

Módosítsd az `app.py` utolsó sorát:
```python
app.run(host='0.0.0.0', port=5000, debug=True)
```
Majd: http://localhost:5000

---

**További segítség:** Nézd meg a részletes README.md fájlt!
