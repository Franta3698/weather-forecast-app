# Předpověď počasí

Mobilní a webová aplikace pro zobrazení aktuálního počasí a předpovědi pro vybrané město. Aplikace umožňuje registraci a přihlášení e-mailem a uložená oblíbená města synchronizuje mezi zařízeními prostřednictvím Firebase.

## Funkce

- Vyhledávání měst a načtení počasí podle aktuální polohy.
- Aktuální teplota, pocitová teplota, vlhkost a rychlost větru.
- Graf dnešního vývoje teploty a předpověď na sedm dní.
- Přidání a odebrání oblíbených měst uložených k uživatelskému účtu.
- Registrace, přihlášení a odhlášení pomocí e-mailu a hesla.

## Použité technologie

- **Angular a TypeScript** – logika a struktura aplikace.
- **Ionic** – uživatelské rozhraní.
- **Capacitor** – spuštění aplikace na Androidu a přístup k funkcím zařízení.
- **Firebase Authentication a Cloud Firestore** – uživatelské účty a oblíbená města.
- **Open-Meteo** – vyhledávání měst a předpověď počasí.
- **OpenStreetMap Nominatim** – zjištění názvu místa podle souřadnic.
- **Chart.js** – graf teploty.

## Požadavky

- Node.js a npm ve verzích podporovaných závislostmi uvedenými v `package.json`.
- Pro sestavení Android aplikace Android Studio, Android SDK a nainstalovaný Android emulátor nebo připojené zařízení.
- Připojení k internetu pro Firebase, vyhledávání měst a načítání počasí.

## Instalace a spuštění ve webovém prohlížeči

V terminálu otevřete kořenovou složku projektu a nainstalujte závislosti:

```bash
npm install
```

Spusťte vývojový server:

```bash
npm start
```

Otevřete v prohlížeči adresu zobrazenou v terminálu, obvykle `http://localhost:4200`. Server ukončíte pomocí `Ctrl+C`.

Pokud máte nainstalované Ionic CLI, můžete místo `npm start` použít `ionic serve`.

## Nastavení Firebase

Konfigurace webové aplikace Firebase je v souborech `src/environments/environment.ts` a `src/environments/environment.prod.ts`. Pokud používáte vlastní Firebase projekt, nahraďte konfiguraci v obou souborech jeho webovou konfigurací.

Ve Firebase Console je potřeba:

1. V **Authentication → Sign-in method** povolit přihlašování **Email/Password**.
2. Vytvořit databázi **Cloud Firestore** s ID `(default)`.
3. V pravidlech Firestore povolit přihlášenému uživateli přístup k vlastnímu dokumentu oblíbených měst. Pokud databáze slouží pouze této aplikaci, lze použít například tato pravidla:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/settings/favorites {
      allow read, write: if request.auth != null
                         && request.auth.uid == userId;
    }
  }
}
```

Pravidla zveřejněte tlačítkem **Publish**. Pokud databázi používají i jiné části projektu, přidejte příslušné pravidlo ke stávajícím pravidlům místo jejich úplného nahrazení.

## Sestavení a spuštění pro Android

Projekt již obsahuje složku `android`, proto není nutné znovu spouštět `npx cap add android`. Z kořenové složky projektu spusťte:

```bash
npm run build
npx cap sync android
npx cap open android
```

Po otevření Android Studia počkejte na dokončení synchronizace Gradle. Pokud se zobrazí výběr Gradle JVM, zvolte **JVM 21**. Ve **Tools → Device Manager** vytvořte a spusťte emulátor, vyberte jej v horní nabídce zařízení a klikněte na **Run**.

Po změně webového kódu znovu spusťte `npm run build` a `npx cap sync android`; v Android Studiu poté aplikaci znovu spusťte. Příkaz `ionic serve` sám o sobě aktualizovanou aplikaci do Android projektu nekopíruje.

## Struktura projektu

- `src/app/` – stránky, komponenty a služby aplikace.
- `src/environments/` – konfigurace prostředí a Firebase.
- `android/` – nativní Android projekt pro Android Studio.
- `assets/` – zdrojové grafické podklady, včetně ikony.

## Autoři

František Hradil - funkce zobrazovani pocasi, hledani mesta podle gps lokace a zobrazovani pocasi
Radek Čechman - Firebase, Firestore, úprava vzhledu
