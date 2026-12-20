 # Warhammer  40k Battle Tracker

    Ta prosta stronka służy do prowadzenia i przyjemnej gry w świecie Warhammer.

 ## Live Demo

    https://bartosz2701.github.io/warhammer-battle-tracker/

 ## Główne funkcje

- **Licznik tur i faz gry:** Śledzenie aktualnej tury (`1–5`) oraz przełączanie 5 faz 
    rozgrywki   
    (Dowodzenia, Ruchu, Strzelania, Szarży, Walki).
- **Panel dwóch graczy:** Niezależne naliczanie Punktów Zwycięstwa (VP) oraz Punktów 
    Dowodzenia 
    (CP) z blokadą przed ujemnymi wartościami.
- **Wirtualna kostka K6:** Szybki rzutnik kości z przełączanym modyfikatorem `+1 do 
    trafienia` i wyborem ilości kości do rzutu plus podgląd kości wyrzuconych.
- **Reset bitwy:** Przywrócenie całej planszy i liczników do stanu początkowego jednym 
    kliknięciem.
- **RWD / Mobile:** Dopasowanie widoku pod ekrany smartfonów (RWD / Mobile First).
- **Nazwy graczy i frakcji:** Możliwość wpisania własnych nazw graczy oraz wyboru frakcji.
- **LoacalStorage:** Zapisywanie aktualnego stanu bitwy w `localStorage` (odporność na odświeżenie strony).
- **Lista jednostek na planszy i licznik żyć (Wounds):** Dodawanie jednostek, odejmowanie ran oraz usuwanie zniszczonych oddziałów.
- **Licznik punktów armii na żywo:** Automatyczne zliczanie łącznej wartości wystawionej armii oraz punktów żywych oddziałów w czasie rzeczywistym dla obu graczy.
- **Zegar szachowy (Chess Clock):** Dwa niezależne stopery odmierzające czas gry każdego z graczy.
- **Dziennik bitwy (Battle Log):** Automatyczna historia zdobytych punktów i wydarzeń w poszczególnych turach.
- **Raport Końcowy Bitwy (Battle Summary Modal):** Przycisk zakończenia meczu zatrzymujący zegary szachowe, automatycznie wyłaniający zwycięzcę (lub remis) na podstawie punktów VP oraz podsumowujący ocalałe punkty armii obu graczy.

 ## Technologie i narzędzia

- **HTML5** (semantyczna struktura, atrybuty `data-*`)
- **CSS3** (CSS Grid, Flexbox, Dark Mode UI)
- **JavaScript (Vanilla JS)** (manipulacja DOM, obsługa zdarzeń)
- **Web Crypto API** (losowanie kostek (crypto.getRandomValues))
- **Visual Studio Code** & **Git / GitHub**


 ## Plany na przyszłość (RoadMap)

- **Baza kart jednostek (JSON):** Wyszukiwarka statystyk jednostek i profili broni.

## Flow chart

```mermaid
flowchart TD
    Start([START: Otwarcie strony]) --> Load[Pobierz dane z localStorage]
    Load --> CheckData{Czy istnieją zapisane dane?}
    CheckData -- TAK --> Restore[Odtwórz stan: tury, punkty, jednostki, czas, log]
    CheckData -- NIE --> Default[Ustaw wartości startowe: Tura 1, VP=0, Czas=90:00]
    Restore --> Render[Wyrenderuj widok na ekranie]
    Default --> Render
    Render --> Wait([Oczekiwanie na akcję gracza])
    Wait --> Action1[Zmiana VP / CP]
    Wait --> Action2[Obrażenia jednostki]
    Wait --> Action3[Rzut kośćmi]
    Action1 --> CheckZero{Wynik >= 0?}
    CheckZero -- TAK --> Save[Zaktualizuj DOM + zapisz w localStorage]
    Action2 --> CheckDead{Rany === 0?}
    CheckDead -- TAK --> Cross[Przekreśl + wpis do Dziennika] --> Save
    CheckDead -- NIE --> Save
    Action3 --> Crypto[Losowanie Web Crypto API] --> Save
```

# Warhammer 40k Battle Tracker

This simple web application is designed to make playing games in the Warhammer universe straightforward and enjoyable.

## Live Demo

https://bartosz2701.github.io/warhammer-battle-tracker/

## Key Features

- **Turn and Phase Tracker:** Keep track of the current turn (`1–5`) and cycle through the 5 phases of gameplay 
  (Command, Movement, Shooting, Charge, and Fight).
- **Two-Player Panel:** Independently track Victory Points (VP) and Command Points (CP), with safeguards to   prevent negative values.
- **Virtual D6 Dice Roller:** A quick dice roller featuring a toggleable `+1 to hit` modifier, an option to  select the number of dice to roll, and a display of the rolled dice. 
- **Battle Reset:** Reset the entire board and all counters to their initial state with a single click.
- **RWD / Mobile:** Optimize the layout for smartphones (RWD / Mobile-First design).
- **Player and faction name:** Add the ability to enter custom player names and select factions.
- **LocalStorage:** Save the current battle state to `localStorage` (to persist data across page refreshes).
- **Active Unit Roster & Wound Tracker:** Adding units to the board, tracking remaining wounds, and removing destroyed units.
- **Live Army Points Counter:** Automatically calculates total deployed army points and surviving points in real time for both players.
- **Chess Clock & Match Timer:** Dual player countdown timers for tournament-style play.
- **Battle Log:** Automatic history tracking of scored points and key events per turn.
-**Battle Summary Modal:** Finish-match modal that stops active chess clocks, automatically determines the winner (or draw) based on VP scores, and displays surviving army points for both players.


## Technologies and Tools

- **HTML5** (semantic structure, `data-*` attributes)
- **CSS3** (CSS Grid, Flexbox, Dark Mode UI)
- **JavaScript (Vanilla JS)** (DOM manipulation, event handling)
- **Web Crypto API** (crypto.getRandomValues)
- **Visual Studio Code** & **Git / GitHub**


## Future Plans (Roadmap)

- **Unit Datasheet Database (JSON):** Searchable unit stats and weapon profiles.

## Flow Chart

```mermaid
flowchart TD
    Start([START: Page Load]) --> Load[Read data from localStorage]
    Load --> CheckData{Saved state exists?}
    CheckData -- YES --> Restore[Restore state: turn, scores, units, clock, log]
    CheckData -- NO --> Default[Set defaults: Turn 1, VP=0, Clock=90:00]
    Restore --> Render[Render UI on screen]
    Default --> Render
    Render --> Wait([Wait for user action])
    Wait --> Action1[VP / CP Change]
    Wait --> Action2[Unit Damage]
    Wait --> Action3[Dice Roll]
    Action1 --> CheckZero{Score >= 0?}
    CheckZero -- YES --> Save[Update DOM + save to localStorage]
    Action2 --> CheckDead{Wounds === 0?}
    CheckDead -- YES --> Cross[Cross out + add Battle Log entry] --> Save
    CheckDead -- NO --> Save
    Action3 --> Crypto[Web Crypto API roll] --> Save
```