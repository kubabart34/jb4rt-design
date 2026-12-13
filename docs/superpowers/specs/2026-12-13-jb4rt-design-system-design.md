# jb4rt-design: wspólny system designu

Data: 2026-12-13 · Status: zaakceptowany (z warstwą React)

## Po co

Jakub ma kilka projektów pod nową domeną `jb4rt.com`: stronę główną (baza projektów), CMP checker (`cmp.jb4rt.com`) i Toolbox (`toolbox.jb4rt.com` + aplikacja desktopowa). Każdy dziś wygląda trochę inaczej, a styl był dopasowywany ręcznie (np. CMP „match jbart portfolio styling”). Chce jednego, własnego systemu designu w osobnym repo, z którego korzystają wszystkie projekty: zmiana stylu w jednym miejscu, świadomie wdrażana w każdym projekcie.

Źródło wyglądu: plik Figma „jbart.pl — Portfolio”, strony **Toolbox** (docelowy, „mega ładny” wygląd) i **Blog** (spis rzeczy: lista, kategorie, karta produktu, wersja jasna i ciemna). Strona Portfolio w Figmie to szkice i nie jest źródłem. Eksporty: `jbart-claude/figma/toolbox.svg`, `blog.svg` (tekst zamieniony na krzywe, glassmorphism ucięty) oraz zrzut PNG Toolboxa od Jakuba.

## Cele

- Jedno źródło tokenów (kolory, typografia, odstępy, zaokrąglenia, szkło, ruch) dla motywu ciemnego i jasnego.
- Bazowe style i komponenty w czystym CSS, działające tak samo w Next.js (strona główna, CMP) i w oknie pywebview (aplikacja Toolbox).
- Strona podglądu wszystkich tokenów i komponentów w obu motywach.
- Komponenty React (TypeScript) dla projektów w Next.js, zbudowane na tych samych klasach CSS.
- Wersje przez tagi git; projekty instalują konkretną wersję.

## Poza zakresem (na teraz)

- Preset Tailwind: żaden projekt go nie używa.
- Przenoszenie projektów na system: to osobne, kolejne kroki (CMP, strona Toolboxa, strona główna, aplikacja Toolbox).
- Automatyczna synchronizacja z Figmą: darmowy plan Figmy ma zbyt mały limit MCP.

## Czego nie chcemy

- Kolorów i rozmiarów wpisanych na sztywno w projektach zamiast tokenów.
- Zmian łamiących wygląd bez podbicia wersji.
- Zależności od zewnętrznych CDN dla fontów. Aplikacja Toolbox musi działać offline.

## Podejścia

1. **Osobne repo z paczką CSS, wersjonowane tagami (wybrane).** Projekty zostają w swoich repo (Toolbox jest w Pythonie, CMP ma własny hosting i historię) i instalują `github:kubabart34/jb4rt-design#vX.Y.Z`. Kosztem jest świadome podbijanie wersji w każdym projekcie, co jest tu zaletą.
2. Monorepo ze wszystkimi stronami i paczką: idealna spójność, ale wymaga przebudowy dwóch istniejących repo i nie mieści aplikacji w Pythonie. Odrzucone.
3. Kopiowany plik `tokens.css` bez repo: najmniej pracy, ale projekty się rozjeżdżają. Odrzucone (Jakub chce „zgodnie ze sztuką”).

## Decyzje Jakuba

- Repo `jb4rt-design`, publiczne, na GitHubie (`kubabart34`).
- Font: **Space Grotesk**, z nieco ciaśniejszym odstępem między literami niż domyślny.
- Akcent: niebieski z Bloga, **`#146EF5`** (zastępuje `#2F80FF` z Toolboxa).
- Ikony: **Lucide** (`lucide-react` w Next.js, pliki SVG z Lucide w Toolboksie).
- Docelowy wygląd: strony Toolbox i Blog z Figmy.

## Tokeny

Format źródła: JSON w standardzie W3C Design Tokens (DTCG), budowany przez **Style Dictionary v4** do `dist/tokens.css` (zmienne CSS) i `dist/tokens.json`. Motyw: `:root` = ciemny (domyślny, jak Toolbox), `[data-theme="light"]` = jasny; dodatkowo `prefers-color-scheme` gdy brak atrybutu.

Wartości z eksportów Figmy:

| Rola | Ciemny | Jasny |
|---|---|---|
| `bg` | `#0F0F0F` | `#F2F2F2` |
| `surface` (karty, pola) | `#181818` | `#FFFFFF` |
| `surface-2` (hover, placeholder obrazka) | `#222222` | `#EBEBEB` |
| `border` | `#262626` | `#E0E0E0` |
| `border-strong` | `#2C2C2C` | `#A3A3A3` |
| `text` | `#F2F2F2` | `#141414` |
| `text-muted` | `#A3A3A3` | `#737373` |
| `text-subtle` | `#737373` | `#9A9A9A` |
| `accent` | `#146EF5` | `#146EF5` |
| `on-accent` | `#FFFFFF` | `#FFFFFF` |
| `glass-fill` | biel 10%, ramka biel 20% | do ustalenia z PNG |

**WCAG 2.2 AA (decyzja Jakuba: system ma być zgodny z WCAG).** Wartości z Figmy są punktem wyjścia; gdzie nie spełniają progów, bierzemy najbliższy odcień tej samej barwy, który spełnia, i wypisujemy zmianę w README. Progi, sprawdzane testem w obu motywach na `bg`, `surface` i `surface-2`:

- każdy kolor tekstu (`text`, `text-muted`, `text-subtle`): ≥ 4.5:1;
- `on-accent` na `accent` i na `accent-hover`: ≥ 4.5:1;
- tekst w kolorze akcentu: osobny token `accent-text` na motyw, ≥ 4.5:1 (sam `#146EF5` ma na `#0F0F0F` ok. 4.2:1, więc w ciemnym motywie potrzebny jaśniejszy odcień); duże nagłówki (≥ 24 px) mogą używać `accent` przy ≥ 3:1;
- granice elementów interaktywnych (pola, chipy, przyciski drugorzędne) i obrys focusu: `border-strong` / `focus` ≥ 3:1 (WCAG 1.4.11); `border` zostaje do ozdobnych podziałów;
- placeholder w polach traktowany jak tekst (≥ 4.5:1).

Znane rozbieżności z Figmą: `#737373` na `#F2F2F2` ≈ 4.2:1 i `#9A9A9A` na `#F2F2F2` ≈ 2.5:1 (jasny), `#737373` na `#0F0F0F` ≈ 4.0:1 (ciemny), `#E0E0E0` i `#262626` jako granice pól < 3:1. Do tego cele dotykowe ≥ 24×24 px (2.5.8), widoczny focus, obsługa `prefers-reduced-motion`, a tekst ma się nie łamać przy powiększeniu 200% i odstępach tekstu z 1.4.12.

Pozostałe:

- Zaokrąglenia: `sm 10`, `md 12`, `lg 16` (karty), `xl 20`, `pill 999`.
- Typografia: Space Grotesk (zmienna, 300–700), self-hostowana jako woff2 w paczce (licencja OFL). Letter-spacing: nagłówki `-0.03em`, tekst `-0.01em`. Etykiety techniczne (np. `001`, `APPLE · TECH`): **Space Mono** jako para do Space Grotesk.
- Skala tekstu, odstępy (siatka 4 px), cienie, szkło (`backdrop-filter: blur`) i czasy animacji (180 ms jak w aplikacji Toolbox).

## Komponenty (CSS, klasy z prefiksem `jb-`)

Z Figmy: szklany pasek nawigacji (logo, ikony środkowe, przycisk motywu), okrągły przycisk-ikona, przycisk główny i drugorzędny, pole z przyciskiem w środku (link + „Pobierz”, wyszukiwarka ze skrótem `/`), chip (zaznaczony/niezaznaczony, z licznikiem), karta produktu (numer, obrazek, etykieta mono, nazwa, strzałka), pływający przycisk z plakietką, nagłówek strony z akcentowanym słowem.

## Komponenty React

Decyzja Jakuba: warstwa React od pierwszej wersji, bo strona główna i CMP są w Next.js.

- Import: `jb4rt-design/react`, a style osobno raz w layoucie: `import "jb4rt-design/css"`. CSS zostaje podstawą, React tylko nakłada typy i składanie klas, więc wygląd jest identyczny w React i w aplikacji Toolbox.
- TypeScript, typy w paczce. Zależności `peer`: `react` (18 i 19) i `lucide-react`; ikony przekazuje się jako komponent Lucide.
- Komponenty bez stanu działają jako Server Components w Next.js; tylko te, które potrzebują przeglądarki (przełącznik motywu), mają `"use client"`.
- Zestaw odpowiada komponentom CSS: `Nav`, `IconButton`, `Button`, `InputGroup` (pole z przyciskiem), `Chip` / `ChipGroup`, `ProductCard`, `Fab` z plakietką, `PageTitle` z akcentem, `ThemeToggle`. Elementy przekazują dalej natywne atrybuty (`ref`, `className`, `aria-*`), a linki mogą być renderowane jako `next/link` (wzorzec `asChild` lub prop `as`, do wyboru wykonawcy).
- Dostępność: pełna obsługa klawiatury, widoczny focus, `aria-pressed` dla chipów, etykiety dla przycisków z samą ikoną.
- Build: `tsup` do ESM + deklaracji typów w `dist/react/`. Testy: Vitest + Testing Library.

## Struktura repo

```
tokens/            źródło DTCG (color, type, space, radius, effect, motion)
src/css/           base.css (reset, typografia), components/*.css
src/react/         komponenty React (TypeScript) i ich testy
fonts/             Space Grotesk, Space Mono (woff2 + licencje)
dist/              wynik builda: tokens.css, jb4rt.css (wszystko razem), tokens.json, react/
preview/           strona podglądu obu motywów
docs/              ten dokument, zasady użycia
```

Build: `npm run build` (Style Dictionary + złożenie CSS). `dist/` jest commitowany, żeby instalacja z GitHuba i aplikacja Toolbox nie potrzebowały budowania. Podgląd można później wystawić pod `design.jb4rt.com` na Cloudflare Pages.

## Sprawdzenie

- Build przechodzi, a `dist/` zgadza się z tokenami (skrypt w CI lub `npm test`).
- Testy komponentów React (render, warianty, klawiatura, atrybuty ARIA) przechodzą, a paczka importuje się w świeżym projekcie Next.js bez błędów.
- Kontrast tekstu do tła i `on-accent` na `accent` co najmniej WCAG AA.
- Podgląd porównany wizualnie ze zrzutem Toolboxa i stroną Blog w obu motywach.

## Do decyzji wykonawcy

Dokładna skala rozmiarów tekstu i odstępów (odczytana z eksportów), wartości szkła w motywie jasnym, cienie, nazwy klas poszczególnych komponentów.
