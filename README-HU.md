# Emoji Torpedó – beüzemelés

Ez egy kétjátékos, meghívólinkes prototípus. A webfelület GitHub Pages-en, az élő játékállapot Firebase Realtime Database-ben futtatható.

## Firebase – ingyenes Spark csomag
1. Nyisd meg https://console.firebase.google.com/ és hozz létre projektet.
2. Adj hozzá Web Appot (`</>`), majd másold a konfigurációt a `firebase-config.js` fájlba.
3. Authentication → Sign-in method → Anonymous → Enable.
4. Realtime Database → Create Database (európai régió).
5. A Rules fülön másold be a `database.rules.json` tartalmát, majd Publish.
6. A `databaseURL` értéke legyen pontosan a Firebase adatbázis képernyőjén látható URL.

## GitHub Pages
1. Hozz létre egy publikus GitHub repository-t.
2. Töltsd fel az `index.html`, `app.js`, `firebase-config.js` fájlokat.
3. Settings → Pages → Deploy from a branch → `main` és `/ (root)` → Save.
4. A kapott Pages URL-t nyisd meg telefonon. Az egyik játékos létrehoz egy partit, kimásolja a meghívólinket, a másik megnyitja.

## Játékszabály
- 10×10-es tábla, oszlopok: 🤪 🙈 🫦 👅 🍆 🍑 🍒 🍌 🌶️ 🔥
- Flotta: 5, 4, 3, 3 és 2 mezős hajó.
- A parti létrehozója kezd.
- Találat esetén újra lőhet; mellélövésnél körváltás.
- Aki előbb eltalálja az összes ellenséges hajómezőt, nyer.

## Fontos prototípus-korlát
Ez baráti játékra készült, nem csalásbiztos. Az egyszerű adatbázis-szabályok miatt a parti adatai technikailag lekérhetők, így egy hozzáértő játékos meg tudja nézni a másik hajóinak helyét. Nyilvános versenyre ne használd. Ne használjatok valódi nevet vagy érzékeny adatot.
