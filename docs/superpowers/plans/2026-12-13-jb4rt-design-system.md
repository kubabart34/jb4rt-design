# jb4rt-design: plan budowy

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Paczka `jb4rt-design` z tokenami, stylami CSS, komponentami React i stroną podglądu, zgodna z wyglądem stron Toolbox i Blog z Figmy.

**Architecture:** Tokeny DTCG w `tokens/` → Style Dictionary → `dist/tokens.css`. Style bazowe i komponenty w `src/css/` składane do `dist/jb4rt.css`. Komponenty React w `src/react/` tylko składają klasy CSS `jb-*` i są budowane przez tsup do `dist/react/`. `dist/` jest commitowany.

**Tech Stack:** Node 24, npm, Style Dictionary 4, TypeScript 5, tsup, Vitest + @testing-library/react + jsdom, React 19 (peer 18–19), lucide-react (peer), @fontsource-variable/space-grotesk, @fontsource/space-mono, stylelint.

**Spec:** `docs/superpowers/specs/2026-12-13-jb4rt-design-system-design.md`

**Źródła wyglądu:** `C:\Users\kubab\Documents\jbart-claude\figma\toolbox.svg`, `blog.svg` (otwieraj w przeglądarce; tekst to krzywe) i zrzut Toolboxa z rozmowy (szkło, którego SVG nie oddaje).

## Global Constraints

- Akcent `#146EF5`, `on-accent` `#FFFFFF`, w obu motywach.
- Motyw: `:root` = ciemny; `[data-theme="light"]` = jasny; bez atrybutu `@media (prefers-color-scheme: light)` stosuje jasny do `:root:not([data-theme])`.
- Wartości kolorów ról dokładnie jak w tabeli w specyfikacji (sekcja „Tokeny”).
- Zaokrąglenia: `sm 10px`, `md 12px`, `lg 16px`, `xl 20px`, `pill 999px`. Animacje: `180ms ease`.
- Font: Space Grotesk (zmienny 300–700), letter-spacing nagłówki `-0.03em`, tekst `-0.01em`; etykiety: Space Mono 400. Fonty z pakietów fontsource kopiowane do `fonts/`, nigdy z CDN.
- Zmienne CSS z prefiksem `--jb-`, klasy z prefiksem `jb-` w notacji BEM (`jb-button--primary`, `jb-chip__count`).
- W `src/css/components/` żadnych literałów kolorów: tylko `var(--jb-…)` (wymusza stylelint).
- Ikony: Lucide. W CSS brak ikon; w React ikona przekazywana jako komponent `LucideIcon`.
- Komponenty bez stanu bez `"use client"`; `ThemeToggle` z `"use client"`.
- WCAG 2.2 AA według sekcji „WCAG” w specyfikacji: każdy tekst ≥ 4.5:1 na `bg`, `surface`, `surface-2` w obu motywach (także `text-subtle` i placeholder); `on-accent` na `accent`/`accent-hover` ≥ 4.5:1; `accent-text` ≥ 4.5:1; `border-strong` i `focus` ≥ 3:1. Gdzie wartość z Figmy nie przechodzi, najbliższy odcień tej samej barwy, który przechodzi, i wpis w README „Zmiany względem Figmy”.
- Cele dotykowe ≥ 24×24 px, widoczny `:focus-visible`, animacje wyłączane przy `prefers-reduced-motion: reduce`.

## Review Focus

- **Długie treści:** długa nazwa produktu w `ProductCard` i długi tekst w chipie mają się zawijać lub ucinać wielokropkiem, nie rozpychać siatki. Test w zadaniu 3 (podgląd) i klasa `jb-truncate`.
- **Wąski ekran (360 px):** pasek nawigacji, `InputGroup` i rząd chipów nie wychodzą poza ekran; chipy zawijają się. Sprawdzenie w zadaniu 5.
- **Brak obsługi `backdrop-filter`:** szkło ma nieprzezroczyste tło zastępcze (`@supports not (backdrop-filter: …)`). Zadanie 3.
- **Przełącznik motywu bez JS / przed hydracją:** strona ma motyw z `prefers-color-scheme`, a `ThemeToggle` nie zmienia go przy pierwszym renderze (brak migania). Test w zadaniu 4.
- **Przycisk z samą ikoną bez etykiety:** `IconButton` wymaga propa `label` (TypeScript) i ustawia `aria-label`. Test w zadaniu 4.

---

### Task 1: Szkielet repo i tokeny

**Files:**
- Create: `package.json`, `.gitignore`, `.gitattributes` (`* text=auto eol=lf`), `tokens/color.json`, `tokens/theme-dark.json`, `tokens/theme-light.json`, `tokens/radius.json`, `tokens/space.json`, `tokens/type.json`, `tokens/effect.json`, `tokens/motion.json`, `scripts/build-tokens.mjs`, `vitest.config.ts`
- Test: `tests/tokens.test.ts`, `tests/contrast.test.ts`

**Interfaces:**
- Produces: `dist/tokens.css` ze zmiennymi `--jb-color-{bg,surface,surface-2,border,border-strong,text,text-muted,text-subtle,accent,accent-hover,accent-text,on-accent,focus,glass-fill,glass-border}`, `--jb-radius-{sm,md,lg,xl,pill}`, `--jb-space-{1..12}` (4 px × n), `--jb-font-sans`, `--jb-font-mono`, `--jb-text-{xs,sm,md,lg,xl,2xl,3xl}`, `--jb-tracking-{tight,normal}`, `--jb-shadow-{sm,md}`, `--jb-blur-glass`, `--jb-duration`, `--jb-ease`; `dist/tokens.json` (płaski obiekt nazwa → wartość, osobno `dark` i `light`).
- Skrypty npm: `build:tokens`, `test`.

- [ ] **Step 1: `npm init`, zależności dev (style-dictionary@4, vitest, typescript), `"type": "module"`, `"engines": {"node": ">=24"}`**
- [ ] **Step 2: Napisz testy**
  - `tokens.test.ts`: po buildzie `dist/tokens.css` zawiera `--jb-color-accent: #146ef5` w `:root` i w `[data-theme="light"]`; `--jb-color-bg` = `#0f0f0f` w `:root` i `#f2f2f2` w `[data-theme="light"]`; blok `@media (prefers-color-scheme: light)` z `:root:not([data-theme])`; `--jb-radius-lg: 16px`; `--jb-tracking-tight: -0.03em`.
  - `contrast.test.ts`: z `dist/tokens.json` liczy kontrast WCAG w obu motywach; każde z `text`, `text-muted`, `text-subtle`, `accent-text` na każdym z `bg`, `surface`, `surface-2` ≥ 4.5; `on-accent` na `accent` i `accent-hover` ≥ 4.5; `border-strong` i `focus` na `bg` i `surface` ≥ 3.
- [ ] **Step 3: `npm test` → FAIL (brak `dist/`)**
- [ ] **Step 4: Tokeny DTCG i `scripts/build-tokens.mjs`** (dwa przebiegi Style Dictionary: motyw ciemny do selektora `:root`, jasny do `[data-theme="light"]` i do bloku media; formaty `css/variables` i `json/flat`). Skala tekstu i odstępów odczytana z eksportów; wartości spoza specyfikacji (accent-hover, cienie, szkło jasne) to decyzje wykonawcy, zapisane komentarzem `$description` w tokenie.
- [ ] **Step 5: `npm run build:tokens && npm test` → PASS.** Wartości z Figmy, które nie przechodzą, zastąp najbliższym przechodzącym odcieniem i wypisz każdą zmianę (stara → nowa, kontrast) do sekcji „Zmiany względem Figmy” w README oraz w podsumowaniu dla Jakuba.
- [ ] **Step 6: Commit** `Add design tokens and token build`

### Task 2: Fonty i style bazowe

**Files:**
- Create: `scripts/copy-fonts.mjs`, `src/css/fonts.css`, `src/css/base.css`, `scripts/build-css.mjs`, `.stylelintrc.json`
- Test: `tests/css-bundle.test.ts`

**Interfaces:**
- Consumes: `dist/tokens.css` (zadanie 1).
- Produces: `fonts/space-grotesk-latin-ext-wght-normal.woff2` (i `latin`), `fonts/space-mono-latin-ext-400-normal.woff2` (i `latin`), licencje OFL w `fonts/`; `dist/jb4rt.css` = tokens + fonts + base + components (w tej kolejności); skrypt `build` = `build:tokens` + `build:css` (+ `build:react` od zadania 4). Ścieżki fontów w `dist/jb4rt.css` względne (`../fonts/…`).
- Klasy pomocnicze w base: `jb-truncate`, `jb-mono` (Space Mono, wielkie litery, tracking `0.04em`), `jb-visually-hidden`.

- [ ] **Step 1: Test** `css-bundle.test.ts`: `dist/jb4rt.css` istnieje, zawiera `@font-face` z `font-family: "Space Grotesk"` i `"Space Mono"`, każdy `url(...)` wskazuje istniejący plik w `fonts/`, zawiera `.jb-truncate`, a `body` ma `letter-spacing: var(--jb-tracking-normal)`.
- [ ] **Step 2: `npm test` → FAIL**
- [ ] **Step 3: Zależności fontsource, `copy-fonts.mjs` (kopiuje tylko podzbiory `latin` i `latin-ext`, polskie znaki), `fonts.css`, `base.css`** (reset, `color-scheme`, tło/tekst z tokenów, nagłówki z `--jb-tracking-tight`, `:focus-visible` z obrysem 2 px w kolorze akcentu).
- [ ] **Step 4: `build-css.mjs`** łączy pliki w `dist/jb4rt.css`; stylelint z regułą `color-no-hex` i `color-named: never` dla `src/css/components/**`.
- [ ] **Step 5: `npm run build && npm test && npx stylelint "src/css/**/*.css"` → PASS**
- [ ] **Step 6: Commit** `Add fonts, base styles and CSS bundle`

### Task 3: Komponenty CSS

**Files:**
- Create: `src/css/components/{nav,button,icon-button,input-group,chip,product-card,fab,page-title}.css`
- Modify: `scripts/build-css.mjs` (dołącza wszystkie pliki z `components/` alfabetycznie)
- Test: dopisz do `tests/css-bundle.test.ts`

**Interfaces (klasy, z których korzysta zadanie 4 i podgląd):**
- `jb-nav` (szklany pasek, `jb-nav__brand`, `jb-nav__links`, `jb-nav__actions`; tło zastępcze w `@supports not (backdrop-filter: blur(1px))`)
- `jb-button` + `--primary` (akcent) / `--secondary` (szkło jak „Pobierz” w Toolboksie) / `--ghost`; `--sm`
- `jb-icon-button` (okrągły 40 px, ikona 20 px) + `--glass`
- `jb-input-group` (`__icon`, `__input`, `__action`, `__kbd` dla skrótu „/”), wysokość 60 px, `radius-pill`
- `jb-chip` + `[aria-pressed="true"]` jako stan zaznaczony, `jb-chip__count`; `jb-chip-group` (flex, `gap`, zawijanie)
- `jb-product-card` (`__media`, `__index` mono, `__link` strzałka, `__meta` mono, `__title` z `jb-truncate`), `radius-lg`
- `jb-fab` + `jb-fab__badge` (akcent)
- `jb-page-title` + `jb-page-title__accent` (kolor akcentu)

- [ ] **Step 1: Test:** każda z powyższych klas bazowych występuje w `dist/jb4rt.css`; plik zawiera `@supports not (backdrop-filter`.
- [ ] **Step 2: `npm test` → FAIL**
- [ ] **Step 3: Pliki CSS**, wymiary i odstępy z eksportów Figmy (np. pasek 60 px wysokości, chip 30 px, FAB 60 px z plakietką 19 px). Tylko zmienne `--jb-`.
- [ ] **Step 4: `npm run build && npm test && npx stylelint "src/css/**/*.css"` → PASS**
- [ ] **Step 5: Commit** `Add CSS components`

### Task 4: Komponenty React

**Files:**
- Create: `src/react/{index.ts,cx.ts,Nav.tsx,Button.tsx,IconButton.tsx,InputGroup.tsx,Chip.tsx,ProductCard.tsx,Fab.tsx,PageTitle.tsx,ThemeToggle.tsx}`, `tsconfig.json`, `tsup.config.ts`
- Test: `src/react/__tests__/*.test.tsx`

**Interfaces (eksport z `jb4rt-design/react`):**
- `cx(...parts: (string | false | null | undefined)[]): string`
- `Button(props: ButtonHTMLAttributes & { variant?: "primary" | "secondary" | "ghost"; size?: "md" | "sm"; icon?: LucideIcon; asChild?: boolean })` (domyślnie `secondary`, `md`); `asChild` przekazuje klasy do jedynego dziecka (np. `next/link`).
- `IconButton(props: ButtonHTMLAttributes & { icon: LucideIcon; label: string; glass?: boolean })`
- `InputGroup(props: { icon?: LucideIcon; shortcut?: string; action?: ReactNode } & InputHTMLAttributes)`; `ref` trafia na `<input>`.
- `Chip(props: { selected?: boolean; count?: number } & ButtonHTMLAttributes)`, `ChipGroup(props: { label?: string } & HTMLAttributes<HTMLDivElement>)` (`role="group"`, `aria-label`)
- `ProductCard(props: { index: number; title: string; meta: string[]; href: string; image?: ReactNode; linkAs?: ElementType })` (indeks formatowany do 3 cyfr, `meta` łączone `" · "`)
- `Fab(props: { icon: LucideIcon; label: string; badge?: number } & ButtonHTMLAttributes)`
- `PageTitle(props: { children: ReactNode; accent?: string; as?: "h1" | "h2" })` (słowo `accent` w tekście owinięte spanem akcentu)
- `Nav(props: { brand: ReactNode; links?: ReactNode; actions?: ReactNode })`
- `ThemeToggle(props: { storageKey?: string })` (`"use client"`, domyślnie `"jb-theme"`, ikony `Sun`/`Moon`)
- Wszystkie przekazują `ref`, `className` (doklejane przez `cx`) i pozostałe atrybuty.

- [ ] **Step 1: Zależności** (react, react-dom, lucide-react jako dev + peer `react: ^18 || ^19`, `lucide-react: >=0.400`; tsup, @testing-library/react, @testing-library/user-event, jsdom).
- [ ] **Step 2: Testy** (jeden plik na komponent), m.in.:
  - `Button` bez propów ma klasy `jb-button jb-button--secondary`; `variant="primary"` → `jb-button--primary`; `asChild` z `<a href="/x">` renderuje `<a class="jb-button …" href="/x">`.
  - `IconButton` ma `aria-label` równy `label`; bez `label` błąd typu (`// @ts-expect-error` w teście).
  - `Chip selected` ma `aria-pressed="true"`, `count={48}` renderuje `48` w `.jb-chip__count`; Spacja i Enter wywołują `onClick`.
  - `ProductCard index={1}` pokazuje `001`; `meta={["Apple","Tech"]}` → `Apple · Tech`; link ma `href`.
  - `InputGroup shortcut="/"` pokazuje `<kbd>/</kbd>`; `ref` wskazuje `HTMLInputElement`.
  - `PageTitle accent="naprawdę"` owija dokładnie to słowo w `.jb-page-title__accent`.
  - `Fab badge={1}` pokazuje plakietkę; `badge={0}` jej nie pokazuje.
  - `ThemeToggle`: pierwszy render nie zmienia `data-theme` na `<html>`; kliknięcie ustawia `data-theme` i zapisuje w `localStorage["jb-theme"]`; ma `aria-label`.
- [ ] **Step 3: `npm test` → FAIL**
- [ ] **Step 4: Implementacja komponentów, `tsup.config.ts`** (ESM, `dts: true`, `external: react, react-dom, lucide-react`, zachowanie `"use client"` w `ThemeToggle` przez banner na tym wejściu), skrypt `build:react` dołączony do `build`.
- [ ] **Step 5: `npm run build && npm test && npx tsc --noEmit` → PASS**
- [ ] **Step 6: Commit** `Add React components`

### Task 5: Strona podglądu

**Files:**
- Create: `preview/index.html`, `preview/preview.css`, `scripts/serve-preview.mjs` (prosty serwer statyczny na `127.0.0.1:5180`, serwuje katalog repo)
- Modify: `package.json` (skrypt `preview`)

**Interfaces:**
- Consumes: `dist/jb4rt.css`, klasy z zadania 3. Ikony Lucide jako wklejone SVG (strona bez builda).

- [ ] **Step 1: `preview/index.html`**: sekcje Kolory (wszystkie role), Typografia (skala, mono), Zaokrąglenia, oraz każdy komponent w każdym wariancie; przełącznik motywu; na górze odtworzony ekran Toolbox („Pobierz wideo”) i fragment Bloga (nagłówek z „naprawdę”, chipy z licznikiem, 4 karty, w tym jedna z bardzo długą nazwą).
- [ ] **Step 2: `npm run build && npm run preview`, otwórz w przeglądarce, porównaj ekran Toolbox ze zrzutem z Figmy i fragment Bloga z `blog.svg` w obu motywach.** Oczekiwane: te same proporcje, kolory i zaokrąglenia; rozbieżności poprawiasz w zadaniu 3 lub tokenach.
- [ ] **Step 3: Szerokość 360 px:** nic nie wychodzi poza ekran, chipy się zawijają, długa nazwa karty ucięta.
- [ ] **Step 4: Commit** `Add preview page`

### Task 6: Paczka, sprawdzenie w Next.js, CI i wydanie

**Files:**
- Modify: `package.json` (`name: "jb4rt-design"`, `version: "0.1.0"`, `exports`: `"./css": "./dist/jb4rt.css"`, `"./tokens.css": "./dist/tokens.css"`, `"./tokens.json": "./dist/tokens.json"`, `"./react": {types, import}`, `"./fonts/*": "./fonts/*"`; `files`: `dist`, `fonts`; `sideEffects: ["*.css"]`)
- Create: `README.md` (instalacja z GitHuba, import w Next.js, użycie w czystym HTML, zasady wersjonowania), `scripts/smoke-next.mjs`, `.github/workflows/ci.yml`
- Modify: `.gitignore` (nie ignoruje `dist/`)

- [ ] **Step 1: `scripts/smoke-next.mjs`**: `npm pack` → tworzy w katalogu tymczasowym minimalną aplikację Next 16 + React 19, instaluje paczkę z tarballa, strona importuje `jb4rt-design/css` i renderuje `Button`, `ProductCard` (Server Component) oraz `ThemeToggle`; uruchamia `next build`. Oczekiwane: build kończy się kodem 0.
- [ ] **Step 2: `node scripts/smoke-next.mjs` → PASS**
- [ ] **Step 3: CI**: `npm ci`, `npm run build`, `git diff --exit-code dist` (commitowany `dist/` aktualny), `npm test`, stylelint, `tsc --noEmit`.
- [ ] **Step 4: Commit** `Package exports, README, CI and Next.js smoke test`
- [ ] **Step 5: Zapytaj Jakuba o zgodę na publikację**, potem: `gh repo create jb4rt-design --public --source . --push`, `git tag v0.1.0`, `git push origin v0.1.0`. Sprawdź, że `npm i github:kubabart34/jb4rt-design#v0.1.0` instaluje się w świeżym katalogu.
