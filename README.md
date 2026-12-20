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


 ## Technologie i narzędzia

- **HTML5** (semantyczna struktura, atrybuty `data-*`)
- **CSS3** (CSS Grid, Flexbox, Dark Mode UI)
- **JavaScript (Vanilla JS)** (manipulacja DOM, obsługa zdarzeń)
- **Web Crypto API** (losowanie kostek (crypto.getRandomValues))
- **Visual Studio Code** & **Git / GitHub**


 ## Plany na przyszłość (RoadMap)

- **Baza kart jednostek (JSON):** Wyszukiwarka statystyk jednostek i profili broni.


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


## Technologies and Tools

- **HTML5** (semantic structure, `data-*` attributes)
- **CSS3** (CSS Grid, Flexbox, Dark Mode UI)
- **JavaScript (Vanilla JS)** (DOM manipulation, event handling)
- **Web Crypto API** (crypto.getRandomValues)
- **Visual Studio Code** & **Git / GitHub**


## Future Plans (Roadmap)

- **Unit Datasheet Database (JSON):** Searchable unit stats and weapon profiles.