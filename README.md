# jb4rt-design

Wspólny system designu projektów jb4rt (strona główna, CMP checker, Toolbox): tokeny, style CSS i komponenty React. Wygląd pochodzi ze stron Toolbox i Blog w Figmie; kolory są dostosowane do WCAG 2.2 AA.

## Instalacja

Paczka nie jest w npm; instaluje się konkretną wersję prosto z GitHuba:

```sh
npm i github:kubabart34/jb4rt-design#v0.1.0
```

Nowa wersja = nowy tag. Projekt przechodzi na nią świadomie, zmieniając tag w `package.json`.

## Next.js

```tsx
// app/layout.tsx
import "jb4rt-design/css";
import { themeInitScript } from "jb4rt-design/react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript() }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

```tsx
import Link from "next/link";
import { Download } from "lucide-react";
import { Button, InputGroup, PageTitle, ProductCard, ThemeToggle } from "jb4rt-design/react";

<PageTitle>Pobierz wideo</PageTitle>
<InputGroup aria-label="Link do filmu" placeholder="Wklej link do filmu..." action={<Button icon={Download}>Pobierz</Button>} />
<ProductCard index={1} title="MacBook Air M5" meta={["Apple", "Tech"]} href="/p/1" linkAs={Link} />
<Button asChild variant="primary"><Link href="/">Start</Link></Button>
```

Wymaga `react` 18 lub 19 i `lucide-react` (ikony). Wszystkie komponenty poza `ThemeToggle` działają jako Server Components.

Komponenty: `Nav`, `Button`, `IconButton`, `InputGroup`, `Chip`, `ChipGroup`, `ProductCard`, `Fab`, `PageTitle`, `ThemeToggle`, oraz `cx` i `themeInitScript`.

## Czysty HTML (np. aplikacja Toolbox)

Skopiuj `dist/jb4rt.css` i katalog `fonts/` obok siebie (`dist/` i `fonts/` w tym samym folderze nadrzędnym) i używaj klas:

```html
<link rel="stylesheet" href="dist/jb4rt.css">
<button class="jb-button jb-button--primary" type="button">Pobierz</button>
<button class="jb-chip" type="button" aria-pressed="true">Najlepsza</button>
```

Wszystkie klasy i warianty są na stronie podglądu.

## Motyw

Domyślnie ciemny. `data-theme="light"` lub `"dark"` na `<html>` wymusza motyw; bez atrybutu strona idzie za ustawieniem systemu. Same zmienne: `jb4rt-design/tokens.css`, wartości w JS: `jb4rt-design/tokens.json`.

## Praca nad paczką

```sh
npm ci
npm run build        # tokeny, fonty, CSS, React, podgląd
npm test             # tokeny, kontrast WCAG, CSS, komponenty React
npm run lint:css
npm run typecheck
npm run smoke:next   # instalacja paczki w świeżym projekcie Next.js 16 i next build
npm run preview      # http://127.0.0.1:5180/preview/
```

Tokeny edytuje się w `tokens/*.json` (format W3C Design Tokens), style w `src/css/`, komponenty w `src/react/`. `dist/` jest commitowany, bo instalacja z GitHuba go nie buduje; CI sprawdza, że jest aktualny.

## Zmiany względem Figmy (WCAG 2.2 AA)

| Rola | Figma | Teraz | Kontrast (najgorszy przypadek) |
|---|---|---|---|
| Jasny `text-muted` | `#737373` (4.2:1 na `#F2F2F2`) | `#5E5E5E` (z Figmy) | 5.4:1 na `#EBEBEB` |
| Jasny `text-subtle` | `#9A9A9A` (2.5:1) | `#666666` | 4.8:1 na `#EBEBEB` |
| Ciemny `text-subtle` | `#737373` (4.0:1 na `#0F0F0F`) | `#8A8A8A` (z Figmy Toolbox) | 4.6:1 na `#222222` |
| Jasny `accent-text` | `#146EF5` (4.1:1 na `#F2F2F2`) | `#0F62E6` | 4.5:1 na `#EBEBEB` |
| Ciemny `accent-text` | `#146EF5` (4.2:1 na `#0F0F0F`) | `#4D8EF7` | 5.0:1 na `#222222` |
| Jasny `border-strong` (pola) | `#E0E0E0` / `#A3A3A3` | `#8A8A8A` | 3.1:1 na `#F2F2F2` |
| Ciemny `border-strong` (pola) | `#262626` | `#666666` | 3.1:1 na `#181818` |

`accent` (`#146EF5`) zostaje bez zmian jako tło przycisków (biały tekst 4.6:1) i w dużych nagłówkach. Ozdobne linie (`border`) zostają jak w Figmie. Przyciski i chipy mają widoczny tekst, więc zostają przy szklanej ramce; mocniejsza ramka jest tylko na polach (WCAG 1.4.11). Szkło w ciemnym motywie jest prawie nieprzezroczyste (`rgba(15,15,15,0.72)` zamiast bieli 6%), żeby tekst w pasku był czytelny także nad jasnymi zdjęciami.
