# ⚡ Gyors Telepítési Útmutató

## 1️⃣ Lokális futtatás (5 perc)

```cmd
# Navigálj a projekt mappába
cd "d:\---- Works ----\---- Cloud_Projektek ---\Tanulo-v01"

# Virtuális környezet létrehozása és aktiválása
python -m venv venv
venv\Scripts\activate

# Csomagok telepítése
pip install -r requirements.txt

# Firebase credentials elhelyezése
# Másold a firebase-credentials.json fájlt a config/ mappába!

# Szerver indítása
python app.py

# Nyisd meg: http://localhost:8080
```

## 2️⃣ Google Cloud Deployment (10 perc)

```cmd
# Google Cloud SDK inicializálása (csak egyszer kell)
gcloud init

# App Engine inicializálása (csak egyszer kell)
gcloud app create --region=europe-west3

# Deployment
gcloud app deploy app.yaml

# Megnyitás
gcloud app browse
```

## ✅ Ellenőrző lista

- [ ] Python 3.9+ telepítve
- [ ] VSCode telepítve
- [ ] Google Cloud fiók van
- [ ] Firebase projekt létrehozva
- [ ] Firestore adatbázis engedélyezve
- [ ] firebase-credentials.json letöltve és config/ mappába másolva
- [ ] Virtuális környezet aktiválva
- [ ] pip install lefutott
- [ ] Lokálisan működik (localhost:8080)
- [ ] gcloud CLI telepítve
- [ ] gcloud init lefutott
- [ ] Deployment sikeres
- [ ] Alkalmazás elérhető a weben

## 🆘 SOS parancsok

**Logok megtekintése:**
```cmd
gcloud app logs tail -s default
```

**Alkalmazás újra deployolása:**
```cmd
gcloud app deploy app.yaml
```

**Projekt információk:**
```cmd
gcloud app describe
```

**Böngésző megnyitása:**
```cmd
gcloud app browse
```

## 📌 Hasznos linkek

- Firebase Console: https://console.firebase.google.com/
- Google Cloud Console: https://console.cloud.google.com/
- App Engine: https://console.cloud.google.com/appengine
- Firestore: Firebase Console → Firestore Database
