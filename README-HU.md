# Emoji Torpedó – tiszta telepítés

Ez a csomag a GitHub Pages + Firebase Realtime Database alapú, kétjátékos prototípus teljes fájlkészlete.

## 1. GitHub – a fájlok

A GitHub repository gyökérmappájában legyenek ezek a fájlok:

- `index.html`
- `app.js`
- `firebase-config.js`
- `hajo.webp`
- `database.rules.json` (a szabályok másolásához és verziókezeléséhez)

A `README-HU.md` maradhat a repository-ban. Fontos: a `hajo.webp` is szükséges, mert a játéktábla ezt használja a hajók megjelenítéséhez.

A GitHubon a régi fájlok helyére a csomagban található azonos nevű fájlokat töltsd fel. Ne hozz létre új almappát; a fájlok közvetlenül a repository gyökerében legyenek.

## 2. Firebase – hitelesítés

Firebase Console → Authentication → Sign-in method:
- Anonymous: Enabled

## 3. Firebase – Realtime Database szabályok

Firebase Console → Realtime Database → Rules:
1. A teljes jelenlegi szabálytartalmat jelöld ki.
2. Másold be a repository `database.rules.json` fájljának teljes tartalmát.
3. Kattints a Publish gombra.

A szabályok az új `rooms/{szobakód}/public` és `rooms/{szobakód}/private` adatszerkezethez tartoznak. A régi, korábbi tesztpartik nem kompatibilisek ezzel a szerkezettel; teszteléshez mindig új partit hozz létre.

## 4. Firebase konfiguráció ellenőrzése

A `firebase-config.js` értékeinek ugyanahhoz a Firebase projekthez kell tartozniuk, amelynek Realtime Database URL-jét a fájl tartalmazza. A jelenlegi csomagban a korábban beállított projektkonfiguráció maradt.

A webes Firebase API-kulcs nem jelszó, de a Google Cloud Console-ban érdemes HTTP-referrer korlátozással a saját GitHub Pages domainre korlátozni. Ne tedd közzé a Firebase szolgáltatásfiók-kulcsát vagy privát hitelesítő adatot.

## 5. GitHub Pages

Repository → Settings → Pages:
- Deploy from a branch
- Branch: `main`
- Folder: `/(root)`
- Save

Várd meg a sikeres Pages buildet, majd nyisd meg a Pages címet. A böngészőben frissíts keményen (Ctrl+F5), telefonon pedig nyisd meg újra az oldalt.

## 6. Első teszt

1. Két külön böngészőben vagy két telefonon nyisd meg ugyanazt a Pages címet.
2. Az első játékos hozzon létre új partit.
3. A második játékos a hatjegyű kóddal csatlakozzon.
4. Mindketten helyezzék el a flottájukat, majd nyomják meg a „Kész, indulhat!” gombot.

Ha a csatlakozás vagy mentés hibát jelez, a játék státuszsora most már kiírja a Firebase-hiba kódját is.

## Játékszabály

- 10×10-es tábla, oszlopok: 🤪 🙈 🫦 👅 🍆 🍑 🍒 🍌 🌶️ 🔥
- Flotta: 5, 4, 3, 3 és 2 mezős hajó.
- A parti létrehozója kezd.
- Találat esetén újra lőhet; mellélövésnél körváltás.
- Aki előbb eltalálja az összes ellenséges hajómezőt, nyer.

## Fontos prototípus-korlát

Ez baráti játékra készült, nem csalásbiztos. A kliensoldali prototípus nem alkalmas nyilvános versenyre vagy érzékeny adatok tárolására. Ne használjatok valódi nevet vagy érzékeny adatot.
