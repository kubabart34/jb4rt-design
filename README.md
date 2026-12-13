# jb4rt-design

Wspólny system designu projektów jb4rt: tokeny, style CSS i komponenty React.

## Zmiany względem Figmy (WCAG 2.2 AA)

| Rola | Figma | Teraz | Kontrast (najgorszy przypadek) |
|---|---|---|---|
| Jasny `text-muted` | `#737373` (4.2:1 na `#F2F2F2`) | `#5E5E5E` (z Figmy) | 5.4:1 na `#EBEBEB` |
| Jasny `text-subtle` | `#9A9A9A` (2.5:1) | `#666666` | 4.8:1 na `#EBEBEB` |
| Ciemny `text-subtle` | `#737373` (4.0:1 na `#0F0F0F`) | `#8A8A8A` (z Figmy Toolbox) | 4.6:1 na `#222222` |
| Jasny `accent-text` | `#146EF5` (4.1:1 na `#F2F2F2`) | `#0F62E6` | 4.5:1 na `#EBEBEB` |
| Ciemny `accent-text` | `#146EF5` (4.2:1 na `#0F0F0F`) | `#4D8EF7` | 5.0:1 na `#222222` |
| Jasny `border-strong` (pola, chipy) | `#E0E0E0` / `#A3A3A3` | `#8A8A8A` | 3.1:1 na `#F2F2F2` |
| Ciemny `border-strong` (pola, chipy) | `#262626` | `#666666` | 3.1:1 na `#181818` |

`accent` (`#146EF5`) zostaje bez zmian jako tło przycisków (biały tekst 4.6:1) i w dużych nagłówkach. Ozdobne linie (`border`) zostają jak w Figmie.
