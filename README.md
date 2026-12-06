# Předpověď počasí

Mobilní a webová aplikace pro zobrazení aktuálního počasí a sedmidenní předpovědi pro vybrané město. Uživatel může vyhledat město podle názvu nebo využít aktuální polohu zařízení. Aplikace zobrazuje základní meteorologické údaje a graf hodinového vývoje teploty.

Součástí aplikace je registrace a přihlášení pomocí e-mailu a hesla. Přihlášený uživatel si může ukládat oblíbená města, která jsou prostřednictvím Cloud Firestore synchronizována mezi zařízeními.

## Ukázky aplikace

 Počasí | Oblíbená města | Informace |
| :---: | :---: | :---: |
| ![Počasí](docs/screenshots/pocasi.png) | ![Oblíbená města](docs/screenshots/oblibena-mesta.png) | ![Informace](docs/screenshots/informace.png) |

## Hlavní funkce

### Počasí

- Vyhledávání měst podle názvu pomocí geokódování.
- Zjištění aktuální polohy zařízení a názvu odpovídajícího města.
- Zobrazení aktuální teploty, pocitové teploty, vlhkosti a rychlosti větru.
- Graf hodinového vývoje teploty v průběhu dne.
- Předpověď počasí na sedm dní včetně minimální a maximální teploty, pravděpodobnosti srážek a ikon počasí.

### Oblíbená města

- Přidávání a odebírání měst ze seznamu oblíbených.
- Přehled aktuální teploty v uložených městech a možnost rozbalení detailu.
- Ukládání oblíbených měst k uživatelskému účtu a jejich synchronizace mezi zařízeními.

### Uživatelský účet

- Registrace a přihlášení prostřednictvím e-mailu a hesla.
- Zobrazení informací o přihlášeném uživateli.
- Odhlášení z aplikace.

## Použité technologie

| Technologie | Využití v projektu |
| --- | --- |
| Angular | Struktura aplikace, komponenty a služby. |
| TypeScript | Implementace aplikační logiky a datových modelů. |
| Ionic | Mobilní uživatelské rozhraní a navigace mezi stránkami. |
| Capacitor | Spuštění aplikace na Androidu a přístup k funkcím zařízení. |
| Angular HttpClient a RxJS | Komunikace s externími API a asynchronní zpracování dat. |
| Firebase Authentication | Registrace, přihlášení a správa uživatelských účtů. |
| Cloud Firestore | Ukládání a synchronizace oblíbených měst. |
| Open-Meteo Forecast API | Aktuální meteorologické údaje a předpověď počasí. |
| Open-Meteo Geocoding API | Vyhledávání měst a získávání jejich geografických souřadnic. |
| OpenStreetMap Nominatim | Reverzní geokódování – převod souřadnic na název místa. |
| Chart.js | Vizualizace hodinového vývoje teploty. |

## Práce s meteorologickými daty

Aplikace využívá dvě služby pro komunikaci s externími API:

- `WeatherService` – vyhledává města pomocí Open-Meteo Geocoding API a získává aktuální, hodinové a denní meteorologické údaje z Open-Meteo Forecast API.
- `GeocodingService` – pomocí OpenStreetMap Nominatim API převádí geografické souřadnice na název města, obce nebo jiné lokality.

Při vyhledávání podle názvu města aplikace nejprve získá jeho zeměpisnou šířku a délku a následně načte předpověď počasí pro dané souřadnice.

## Požadavky

- Node.js a npm ve verzích podporovaných závislostmi uvedenými v `package.json`.
- Pro sestavení Android aplikace Android Studio, Android SDK a nainstalovaný Android emulátor nebo připojené zařízení.
- JDK 21 pro sestavení Android aplikace pomocí Gradle.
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

### Vytvoření instalačního souboru APK

Po instalaci závislostí a nastavení Android SDK a JDK 21 spusťte z kořenové složky projektu na Linuxu nebo macOS:

```bash
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
```

Ve Windows použijte místo posledního příkazu `gradlew.bat assembleDebug` (v PowerShellu `./gradlew.bat assembleDebug`).

Výsledný instalační soubor se nachází v adresáři projektu:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

APK lze nainstalovat na kompatibilní zařízení s Androidem nebo do Android emulátoru. Při instalaci není nutné mít k dispozici zdrojový kód projektu. Instalační soubor je odevzdáván samostatně prostřednictvím Moodle.

## Autoři a rozdělení práce

### František Hradil

- Implementace služby `WeatherService` a komunikace s Open-Meteo Forecast a Geocoding API.
- Vyhledávání měst podle názvu, získávání aktuální GPS polohy a implementace reverzního geokódování ve službě `GeocodingService` pomocí OpenStreetMap Nominatim API.
- Zpracování a zobrazení aktuálních meteorologických údajů, sedmidenní předpovědi a grafu hodinového vývoje teploty pomocí Chart.js.
- Úprava grafického vzhledu, stylování a uživatelského rozhraní aplikace.

### Radek Čechman

- Integrace Firebase Authentication a implementace registrace, přihlášení a odhlášení uživatelů.
- Integrace Cloud Firestore pro ukládání a synchronizaci oblíbených měst mezi zařízeními.
- Implementace offline režimu pro zachování dostupnosti aplikace při výpadku internetového připojení.
- Úprava grafického vzhledu, stylování a uživatelského rozhraní aplikace.

## Externí služby

- [Open-Meteo](https://open-meteo.com/)
- [OpenStreetMap Nominatim](https://nominatim.org/)
- [Firebase](https://firebase.google.com/)

Mapová a geokódovací data: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
