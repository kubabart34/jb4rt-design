---
version: alpha
name: jb4rt
description: Wspólny wygląd jb4rt.com, CMP checkera i Toolboxa. Noc, jedno niebieskie światło, duży tytuł i spokojna reszta.
colors:
  primary: "#146EF5"
  primary-hover: "#0F62E6"
  primary-text: "#4D8EF7"
  on-primary: "#FFFFFF"
  background: "#0F0F0F"
  surface: "#181818"
  surface-raised: "#222222"
  border: "#262626"
  border-strong: "#666666"
  text: "#F2F2F2"
  text-muted: "#A3A3A3"
  text-subtle: "#8A8A8A"
  night:
    background: "#05070D"
    glow: "#0B2C66"
    text: "#F2F2F2"
    text-soft: "#DFE5EF"
    text-muted: "#CBD3E0"
    bright: "#FFFFFF"
    tag-status: "#0E274F"
    on-tag-status: "#B4D1FF"
    tag-type: "#122039"
    on-tag-type: "#C3D3EC"
    tag-tech: "#0C172A"
    on-tag-tech: "#8FB3E8"
    tag-where: "#080F1C"
    on-tag-where: "#7F9FCB"
typography:
  hero:
    fontFamily: Space Grotesk
    fontSize: 92px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -0.045em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 76px
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: -0.03em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 46px
    fontWeight: 400
    lineHeight: 1.14
    letterSpacing: -0.03em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Inter
    fontSize: 21px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: -0.011em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.011em
  label:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.45
  sm:
    hero:
      fontFamily: Space Grotesk
      fontSize: 44px
      fontWeight: 500
      lineHeight: 1
      letterSpacing: -0.045em
    headline-lg:
      fontFamily: Space Grotesk
      fontSize: 40px
      fontWeight: 700
      lineHeight: 1.06
      letterSpacing: -0.03em
    headline-md:
      fontFamily: Space Grotesk
      fontSize: 30px
      fontWeight: 400
      lineHeight: 1.14
      letterSpacing: -0.03em
    body-lg:
      fontFamily: Inter
      fontSize: 18px
      fontWeight: 400
      lineHeight: 1.55
      letterSpacing: -0.011em
rounded:
  square: 3px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  gutter: 58px
  sm-screen:
    gutter: 20px
motion:
  control:
    duration: 250ms
    timingFunction: ease
  title-reveal:
    duration: 1000ms
    delay: 55ms
    timingFunction: cubic-bezier(0.2, 0.7, 0.1, 1)
components:
  button-square:
    backgroundColor: "{colors.night.background}"
    textColor: "{colors.night.text}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    height: 44px
    padding: 16px
  button-square-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    height: 40px
    padding: 20px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  main-field:
    backgroundColor: "{colors.night.background}"
    textColor: "{colors.night.bright}"
    rounded: "{rounded.square}"
    height: 76px
  tag-status:
    backgroundColor: "{colors.night.tag-status}"
    textColor: "{colors.night.on-tag-status}"
    rounded: "{rounded.square}"
  tag-type:
    backgroundColor: "{colors.night.tag-type}"
    textColor: "{colors.night.on-tag-type}"
    rounded: "{rounded.square}"
  tag-tech:
    backgroundColor: "{colors.night.tag-tech}"
    textColor: "{colors.night.on-tag-tech}"
    rounded: "{rounded.square}"
  tag-where:
    backgroundColor: "{colors.night.tag-where}"
    textColor: "{colors.night.on-tag-where}"
    rounded: "{rounded.square}"
---

# jb4rt

Ten plik mówi, jak projektować i pisać w rodzinie jb4rt. Czytają go ludzie i narzędzia AI. Dokładne wartości i komponenty są w paczce `jb4rt-design` (`jb4rt-design/css`, `jb4rt-design/react`). Gdy plik i paczka się różnią, wygrywa paczka, a plik trzeba poprawić.

## Overview

Portfolio i narzędzia jednej osoby, nie strona agencji ani startupu. Odbiorca ma w kilka sekund zrozumieć, co to jest i co może tu zrobić.

Całą charakterystyczność niesie **jedna rzecz: wolne niebieskie światło w ciemności** (`Beams`). Reszta jest cicha: duży tytuł po lewej, krótki tekst, cienkie linie, proste kąty. W jednym widoku jest najwyżej jeden taki element. Jeśli coś ma dodać „efektu”, a światło już jest, usuń to.

Kolejność decyzji przy nowym ekranie:

1. Jakie jedno zadanie ma tu odbiorca? Tytuł i główna kontrolka służą tylko temu.
2. Czy jest prawdziwa treść? Bez niej nie projektuj. Nie wymyślaj liczb, opinii ani logotypów.
3. Czy paczka ma już taki element? Użyj go.
4. Dopiero potem rysuj coś nowego i dopisz to tutaj.

## Colors

Prawie czarne tło, jasny tekst i jeden akcent.

- **Akcent `#146EF5`:** najechanie, wybrana opcja, pasek postępu, zaznaczona zakładka. Jest rzadki, dlatego działa. Jako mały tekst jest za ciemny, wtedy użyj `primary-text`.
- **Noc `#05070D`:** tło pod światłem, zawsze ciemne, także w jasnym motywie.
- **Strona `#0F0F0F`:** wszystko poniżej światła. Światło gaśnie dokładnie w ten kolor.
- **Tagi:** cztery ciche odcienie niebieskiego dla statusu, typu, technologii i miejsca. Nie są klikalne, więc nie mają ramki ani koloru przycisku.

Nie ma drugiego akcentu, fioletu, tęczowych gradientów ani osobnego koloru dla każdej sekcji. Gradient służy tylko do wygaszenia światła lub zdjęcia w tło. Powagę problemu pokazują słowa i liczba, a nie czerwony, żółty i zielony.

Paczka ma też jasny motyw. Strona główna, CMP checker i Toolbox są tylko ciemne.

## Typography

- **Space Grotesk:** tytuły, nazwy i duże liczby. Ciasny odstęp liter jest częścią wyglądu.
- **Inter:** cały dłuższy i drobny tekst.
- **Space Mono:** tylko prawdziwe dane techniczne, np. nazwa ciasteczka albo adres żądania. Nigdy jako ozdobna etykieta.

Rozmiary rosną płynnie między wartością `sm` a podstawową (`clamp()` w CSS). Zdania i nagłówki zapisuj normalnie, bez WERSALIKÓW i bez Wielkich Liter W Każdym Słowie. Wiersz tekstu ma najwyżej około 38em.

Nagłówek sekcji składa się z dwóch części: zwykłej i pogrubionej („Aplikacje i strony, **które zbudowałem.**”). Pogrubiona część niesie sens zdania. Nie pogrubiaj przypadkowego słowa i nie dawaj mu innego koloru, kursywy ani gradientu.

## Layout

- Wszystko jest wyrównane do lewej. Wyśrodkowane są tylko linki w górnym pasku.
- Pierwszy ekran: światło na całą wysokość, na dole tytuł po lewej i krótki opis po prawej (`1fr` i `25em`). Główne pole narzędzia leży pod nimi na całą szerokość.
- Dalej wiersze w proporcji 5:7: po lewej nagłówek, po prawej treść. Między wierszami cienka linia.
- Listę rób jako wiersze z linią, a nie siatkę kart. Karta jest tylko dla rzeczy, w którą się wchodzi, np. projektu w sliderze.
- Dwie pionowe linie po bokach trzymają całą stronę razem. Klasa `.rails` i rozmiary nagłówków podstron są na razie w CSS stron, a nie w paczce.
- Odstępy bierz ze skali `--jb-space-*`. Bliskie sobie rzeczy mają 8–24 px, sekcje 48–120 px.
- Zmiana układu przy 900 px i 640 px. Poniżej 640 px wszystko jest w jednej kolumnie. Strona działa od 320 px bez przewijania w bok.

## Elevation & Depth

Głębię daje światło za treścią, nie cień pod pudełkiem. Kolejność ważności pokazują rozmiar, odstęp i cienka linia.

Bez cieni pod elementami, kolorowych poświat i kart w kartach. Rozmycie (`backdrop-filter`) ma jedno zadanie: czytelny tekst w pasku i w polu nad ruchomym światłem.

## Shapes

Róg ma 3 px (`--jb-radius-square`) na przyciskach, polach, tagach i kartach projektów. Kółko jest tylko kropką statusu.

Paczka zawiera też starsze, zaokrąglone elementy z projektu Toolbox w Figmie (`Nav`, `Chip`, `ProductCard`, `Fab`, pigułkowe rogi `Button` i `InputGroup`). W obecnym wyglądzie ich nie mieszaj: `Button` i `InputGroup` dostają `border-radius: var(--jb-radius-square)`.

## Motion

- **Światło** płynie wolno i lekko idzie za myszką. Na pierwszym ekranie ma przycisk pauzy, w kartach rusza się po najechaniu, w stopce staje samo przed upływem pięciu sekund.
- **Tytuł strony** wjeżdża raz, słowo po słowie. To jedyne wejście na ekranie, które ma zwracać uwagę.
- **Kontrolki** zmieniają kolor w 180–350 ms. Nie rosną, nie podskakują i nie świecą.
- Nie dodawaj nowych animacji „pojawia się przy przewijaniu” do każdej sekcji. Ruch ma coś wyjaśniać: co się otworzyło, przesunęło albo skończyło.
- Przy `prefers-reduced-motion` światło stoi, a tekst jest od razu widoczny. Treść nie może zniknąć, gdy skrypt się nie załaduje.

## Voice & Content Strategy

Pisz tak, jak Kuba powiedziałby to znajomemu przy komputerze: prosto, konkretnie, bez sprzedawania.

- **Najpierw co to robi, potem jak.** „Przerób plik bez wysyłania go w sieć.”, a nie „Nowoczesne podejście do plików”.
- **Konkret zamiast przymiotnika.** „546,5 MB, pobiera się raz” mówi więcej niż „lekki i szybki”.
- **Test podmiany:** wstaw w zdanie nazwę innego produktu. Jeśli nadal pasuje, zdanie jest puste. Usuń je albo dopisz fakt.
- **Przycisk mówi, co się stanie:** „Sprawdź”, „Pobierz”, „Otwórz Toolbox”. To samo słowo zostaje w całym procesie.
- **Błąd mówi, co się stało i co zrobić.** Bez przepraszania i bez „Ups!”.
- **Granice mów wprost.** „To ocena techniczna, a nie opinia prawna.”
- **Tylko prawda.** Status „Działa” dopiero, gdy adres odpowiada. Żadnych zmyślonych liczb, opinii i klientów. Grafika z AI jest podpisana jako ilustracja.
- W aplikacjach mów do odbiorcy na „Ty”, na stronie głównej pisz w pierwszej osobie. Formy obejmujące wszystkich, bez „drogi użytkowniku”.
- Polskie cudzysłowy „ ”, przecinek w liczbach (1,5 MB), spacja nierozdzielająca po jednoliterowych słowach w tytułach i krótkich opisach. Wersja angielska jest napisana po angielsku, a nie przetłumaczona słowo w słowo.

## Components

| Element | Kiedy | Zasady |
|---|---|---|
| `TopBar` | zawsze | znak, najwyżej trzy linki, z prawej kontakt lub język |
| `LightHero`, `Beams` | pierwszy ekran | jeden na początku strony, tytuł do trzech linii, opis do trzech linii. Światło wraca tylko w kartach projektów i w stopce |
| `jb-square`, `jb-square--text` | domyślny przycisk | 44 px, przezroczysty z linią, niebieski po najechaniu |
| `Button variant="primary"` | jedna najważniejsza akcja | najwyżej jeden widoczny naraz |
| Pole główne (`InputGroup`) | wejście do narzędzia | 76 px (w paczce jest 60 px, strony ustawiają większe), przycisk w środku pola, podpowiedź pod spodem |
| `Tags` | fakty o projekcie | najwyżej jeden rząd na komputerze, nieklikalne |
| Lista z liniami | narzędzia, kroki, zakres | nazwa, jedno zdanie, linia |
| `LightFooter` | koniec strony | pytanie i jedno ogromne słowo-link |

Ikony: tylko Lucide, 18 px, kreska 1,75. Ikona pomaga rozpoznać akcję. Nie stawiaj jej nad każdym nagłówkiem. Emoji nie są ikonami.

Zdjęcia projektów pokazują prawdziwy ekran produktu na ciemnym stole, z przezroczystym tłem i światłem na żywo za przedmiotem.

Każdy interaktywny element ma stany: zwykły, najechanie, fokus, zajęty, nieaktywny i błąd. Widok ma też stan pusty i stan „nie udało się”.

**Dostępność (WCAG 2.2 AA):** tekst co najmniej 4,5:1, liczone na najjaśniejszym miejscu światła. Fokus jest zawsze widoczny: niebieski na stronie, biały nad światłem. Cel dotyku ma 44 px na telefonie, a nigdzie nie mniej niż 24 px. Komunikat błędu jest powiązany z polem. Zapisany wyjątek: spokojna ramka pola `#262626` ma mniej niż 3:1.

## Do's and Don'ts

### Zasada ogólna

„AI slop” to zbiór domyślnych wyborów, których nikt świadomie nie podjął. Jedna cecha z listy niczego nie dowodzi. Kilka naraz sprawia, że strona wygląda jak tysiąc innych. Dlatego przy każdym elemencie trzeba umieć odpowiedzieć: **dlaczego tak, właśnie tutaj?** „Bo ładnie” i „bo tak się robi” oznacza, że element wypada.

### Wygląd: nie rób

| Cecha AI slopu | U nas zamiast tego |
|---|---|
| Fiolet, indygo i róż, gradient w tekście lub na przycisku | jeden niebieski i gładkie przyciski |
| Wyśrodkowany hero, plakietka nad tytułem, dwa przyciski obok siebie | tytuł po lewej na dole, jedna główna kontrolka |
| Trzy lub sześć równych kart: ikona, tytuł, dwa zdania | lista z liniami albo jeden konkretny przykład |
| Mały napis WERSALIKAMI nad każdym nagłówkiem | sam nagłówek |
| Numery 01, 02, 03 dla ozdoby | numery tylko przy prawdziwej kolejności kroków |
| Pasek „10 000+ klientów”, „99,9%” | prawdziwy fakt ze źródłem albo nic |
| Kolorowy pasek z lewej lub z góry karty i komunikatu | odstęp, linia na całą szerokość, zwykły tekst |
| Kolorowa poświata i cień pod każdym pudełkiem | brak cienia |
| Szkło jako ozdoba, karta w karcie | rozmycie tylko dla czytelności, jeden poziom ramki |
| Emoji zamiast ikon, strzałka „→” w każdym linku | Lucide tam, gdzie pomaga, słowo mówiące, co się stanie |
| Kilka podobnych szarości i rozmiarów 13, 14, 15, 16 px | tylko wartości z paczki |
| Blady szary tekst na ciemnym tle | `text-muted` i wyżej |
| Wjazd i zanikanie każdej sekcji, karta rosnąca pod myszką | jeden ruch z powodem |
| Kremowe tło, szeryfowy tytuł i terakota | to nowszy szablon AI, też nie nasz |
| Zdjęcia stockowe, plastikowe grafiki 3D, uśmiechnięty zespół | prawdziwy ekran, prawdziwe zdjęcie Kuby |

### Nasze świadome wyjątki

Te cechy też bywają na listach AI slopu. Zostają, bo mają powód. Nie dokładaj do nich kolejnych.

- **Space Grotesk i Inter.** Oba kroje są częstym wyborem modeli AI. Zostały wybrane w projekcie Figma i są wspólne dla trzech produktów. Charakter ma więc dawać skala, ciasny skład i kompozycja, a nie sam krój.
- **Stały ciemny motyw.** Bez niego nie ma światła. Warunek: tekst jest jasny i kontrastowy.
- **Duże niebieskie światło.** To znak rozpoznawczy, własny shader i jedyny efekt na stronie.
- **Pogrubiona część nagłówka.** Niesie sens zdania i zawsze jest budowana tak samo.
- **Cienkie linie i ostre rogi.** Zastępują karty i cienie, nie są do nich dodatkiem.

### Teksty: nie pisz

- **Fałszywy kontrast:** „To nie jest X, to Y”, „nie tylko…, ale też…”, „bez X, bez Y, po prostu Z”. Napisz od razu Y. Zwykłe przeczenie, które podaje fakt, jest w porządku.
- **Trójki z przyzwyczajenia:** „szybko, prosto i bezpiecznie”. Wymień tyle rzeczy, ile naprawdę jest.
- **Puste wstępy i zakończenia:** „W dzisiejszym dynamicznym świecie”, „Warto zauważyć, że”, „Podsumowując”.
- **Zapowiedź zamiast treści:** „Prawda jest taka:”, „I tu zaczyna się najlepsze”, pytanie zadane tylko po to, by od razu na nie odpowiedzieć.
- **Napompowane słowa:** innowacyjny, kompleksowy, holistyczny, kluczowy, rewolucyjny, bezproblemowy, nowa era, odkryj, odblokuj, przenieś na wyższy poziom.
- **Ważność bez faktu:** „podkreślając znaczenie”, „eksperci twierdzą”, „wielu użytkowników”.
- **Kalki z angielskiego:** „dedykowane rozwiązanie”, „adresować problem”, „w oparciu o”, „dostarczać wartość”.
- **Formatowanie zamiast myśli:** pogrubienie w co drugim zdaniu, lista tam, gdzie wystarczy zdanie.
- **Pauzy „—” w co drugim zdaniu.** Sam zakaz pauz nie pomaga: tekst z samych krótkich zdań i przecinków też brzmi jak maszyna. Mieszaj długość zdań, a dwukropka i nawiasu używaj tam, gdzie pasują.

### Kontrola przed oddaniem

1. Zasłoń logo. Czy nadal widać, że to jb4rt, a nie dowolny startup?
2. Policz cechy z tabeli „nie rób”. Każdą usuń albo dopisz jej powód. Cztery lub więcej oznacza powrót do projektu.
3. Usuń jeden ozdobny element. Jeśli nikt by nie zauważył, zostaw usunięty.
4. Przeczytaj teksty na głos i zrób test podmiany.
5. Sprawdź każdą liczbę, status i obietnicę.
6. Obejrzyj prawdziwą stronę: 390 px, 1440 px, sama klawiatura, ograniczony ruch, długa treść, błąd i pusty stan.
7. Porównaj zrzut obok jb4rt.com. Ma wyglądać jak rodzeństwo, nie jak kopia.

### Skąd ta lista

Stan na 24.12.2026. To obserwacje i praktyka, nie twarda nauka. Cechy szybko się zmieniają, więc sprawdź listę co kilka miesięcy.

- [Adrian Krebs](https://adriankrebs.ch/blog/design-slop/): 1590 stron z Show HN sprawdzonych skryptem pod kątem 16 cech. 22% miało co najmniej cztery. Autor ocenia błąd na 5–10%.
- [Anthropic](https://claude.com/blog/improving-frontend-design-through-skills): bez wskazówek modele wybierają to, co najczęstsze w danych. Po zakazie Intera uciekają często w Space Grotesk.
- [StrictThemes](https://strictthemes.com/guides/ai-slop-ui-tells/): dziesięć cech wyglądu i to, które da się zmierzyć. Autor sprzedaje motywy.
- [Wikipedia, Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing): cechy tekstów z przykładami. Nadmiar pauz jest tam już wśród sygnałów historycznych.
- [prompty.pl](https://prompty.pl/po-czym-rozpoznac-ze-tekst-zostal-napisany-przez-ai/): polskie przykłady. Autor sam zaznacza, że brakuje badań polskich słów.
