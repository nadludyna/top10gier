/**
 * PROJEKT ZALICZENIOWY - TECHNOLOGIE WEBOWE
 * Autor: nadludyna
 * Temat: Hall of Fame - Biblioteka Gier
 */

const GAMES = {
    fear: {
        title: "F.E.A.R.",
        art: "grafika/gry/fear.webp",
        meta: ["Horror FPS", "2005", "Monolith Productions"],
        review: "To nie jest zwykła strzelanka. To symulator Johna Wicka, który przypadkiem trafił na plan filmu 'The Ring'. AI przeciwników ma wyższe IQ niż ja podczas sesji egzaminacyjnej – flankują, rzucają granaty i krzyczą. Ale to nieważne, bo Ty masz slow-mo i możesz kopnąć każdego w twarz z półobrotu. Alma to jedyna dziewczyna, która przyprawia mnie o szybsze bicie serca... ze strachu.",
        pros: ["Slow-mo robi brrr", "Można robić wślizgi i kopać z wyskoku (Karate Kid style)", "Sztuczna Inteligencja mądrzejsza od gracza", "Strzelba (Shotgun) robi miazgę"],
        cons: ["Symulator szarych biurowych korytarzy", "Darmowy zawał serca w pakiecie z grą", "Drabiny są śmiertelne"],
        rating: "INTENSE",
        steam: "https://store.steampowered.com/app/21090/FEAR/"
    },
    ds: {
        title: "DARK SOULS: REMASTERED",
        art: "grafika/gry/ds.webp",
        meta: ["Dark Fantasy RPG", "2011/2018", "FromSoftware"],
        review: "Symulator zarządzania gniewem. Ta gra nauczyła mnie pokory, cierpliwości i dziesięciu nowych przekleństw w ciągu godziny. Wersja Remastered pozwala umierać w płynnych 60 klatkach na sekundę, co jest absolutnie piękne. Fabuła jest jak twoja wiedza na egzaminie – gdzieś tam głęboko jest, ale nikt nie wie gdzie. Pamiętaj: tutaj grawitacja zabija częściej niż bossowie. PRAISE THE SUN!",
        pros: ["Satysfakcja z wygranej (lepsza niż kawa)", "Solaire to najlepszy ziomek (Bro)", "Mapa świata to majstersztyk inżynierii", "\"Git Gud\" jako filozofia życiowa"],
        cons: ["Kamera to najtrudniejszy boss w grze", "Bed of Chaos (kto to projektował?)", "Budżet na nowe pady po rzuceniu starym o ścianę"],
        rating: "PRAISE THE SUN!",
        steam: "https://store.steampowered.com/app/570940/DARK_SOULS_REMASTERED/"
    },
    soma: {
        title: "SOMA",
        art: "grafika/gry/soma.webp",
        meta: ["Sci-Fi Horror", "2015", "Frictional Games"],
        review: "Czy jesteś prawdziwy? To nie jest zwykły horror, to 10-godzinny atak paniki egzystencjalnej pod wodą. Wchodzisz do gry, żeby bać się potworów, a wychodzisz bojąc się własnego odbicia w lustrze i tostera w kuchni. Fabuła jest tak gęsta, że rzut monetą (\"coin toss\") będzie ci się śnił po nocach. Simon myśli wolniej niż Internet Explorer, ale historia to absolutne arcydzieło.",
        pros: ["Fabuła ryje bainę (Top Tier)", "Klimat głębin (Thalassophobia w gratisie)", "Zakończenie, o którym myślisz tygodniami", "Catherine to najlepsza AI waifu"],
        cons: ["Symulator chodzenia (czasem nudno)", "Potwory bardziej irytują niż straszą", "Simon Jarret nie jest najostrzejszym ołówkiem"],
        rating: "DEEP AF",
        steam: "https://store.steampowered.com/app/282140/SOMA/"
    },
    neon_white: {
        title: "NEON WHITE",
        art: "grafika/gry/neon_white.webp",
        meta: ["Speedrun FPS", "2022", "Angel Matrix"],
        review: "Szybciej. Szybciej! To gra dla ludzi z ADHD. Biegniesz, strzelasz, używasz kart jako broni i umiejętności ruchu. Wszystko dzieje się w ułamkach sekund. Dialogi są tak \"cringe\", że aż śmieszne (anime styl), ale rozgrywka to czyste złoto. Uzależnia jak diabli.",
        pros: ["Gameplay Loop (Pętla rozgrywki)", "Muzyka (Machine Girl)", "Poczucie bycia Speedrunnerem"],
        cons: ["Dialogi bolą w zęby", "Fabuła jest bardzo... specyficzna"],
        rating: "GODSPEED BABY",
        steam: "https://store.steampowered.com/app/1533420/Neon_White/"
    },
    hades: {
        title: "HADES",
        art: "grafika/gry/hades.webp",
        meta: ["Roguelike", "2020", "Supergiant Games"],
        review: "Jeszcze tylko jedna próba... Symulator ucieczki z domu, gdzie twoim ojcem jest bóg podziemi. Umierasz, wracasz, gadasz z ludźmi, ulepszasz broń, umierasz znowu. Każda śmierć popycha fabułę do przodu. Oprawa graficzna jest przepiękna, a wszyscy bogowie są nieprzyzwoicie atrakcyjni.",
        pros: ["Styl graficzny", "System walki", "Dubbing (Voice Acting)"],
        cons: ["Ból kciuków od klepania w pada", "Za bardzo wciąga"],
        rating: "ADDICTING",
        steam: "https://store.steampowered.com/app/1145360/Hades/"
    },
    metro: {
        title: "METRO EXODUS",
        art: "grafika/gry/metro.webp",
        meta: ["FPS / Survival", "2019", "4A Games"],
        review: "Pociąg do wolności. Wyjeżdżamy z moskiewskiego metra i zwiedzamy postapokaliptyczną Rosję pociągiem Aurora. Grafika topi karty graficzne, a klimat jest tak gęsty, że trzeba go kroić bagnetem. Artem nadal nic nie mówi, co jest trochę dziwne, gdy żona wyznaje mu miłość, ale hej – strzela się wybornie.",
        pros: ["Oprawa wizualna (Ray Tracing)", "Otwarty świat (semi-open)", "Modyfikacja broni w plecaku"],
        cons: ["Milczący bohater", "Animacje twarzy czasem straszą"],
        rating: "CHILL AF",
        steam: "https://store.steampowered.com/app/412020/Metro_Exodus/"
    },
    sh2: {
        title: "SILENT HILL 2",
        art: "grafika/gry/sh2.webp",
        meta: ["Psychological Horror", "2001/2024", "Konami"],
        review: "We mgle widzę tylko smutek. James Sunderland dostaje list od żony, która nie żyje od trzech lat. Co robi? Jedzie do miasta pełnego potworów. Logiczne, prawda? Ta gra to nie jumpscare'y, to czysta depresja w formie kodu. Piramidogłowy to nie wróg, to metafora twoich niezaliczonych kolosów.",
        pros: ["Klimat gęstszy niż mgła w Krakowie", "Muzyka Akiry Yamaoki (Masterpiece)", "Fabuła, która niszczy psychicznie"],
        cons: ["Sterowanie (w oryginale) to drewno", "Poziom w szpitalu"],
        rating: "FOGGY",
        steam: "https://store.steampowered.com/app/2124490/SILENT_HILL_2/"
    },
    darkwood: {
        title: "DARKWOOD",
        art: "grafika/gry/darkwood.webp",
        meta: ["Survival Horror", "2017", "Acid Wizard Studio"],
        review: "Szanuj las. Bój się nocy. Polska gra, która udowadnia, że nie potrzebujesz grafiki 3D, żeby narobić w gacie. Widok z góry, brak jumpscare'ów (teoretycznie), a klimat taki, że boisz się wyjść do toalety we własnym domu. Dźwięk w tej grze to absolutne mistrzostwo świata.",
        pros: ["Polski Gamedev górą!", "Udźwiękowienie", "System dnia i nocy"],
        cons: ["Zbyt straszna (serio)", "Wysoki próg wejścia"],
        rating: "SPOOKY",
        steam: "https://store.steampowered.com/app/274520/Darkwood/"
    },
    nv: {
        title: "FALLOUT: New Vegas",
        art: "grafika/gry/nv.webp",
        meta: ["RPG", "2010", "Obsidian"],
        review: "Patrolowanie Mojave sprawia, że marzysz o nuklearnej zimie. Gra, w której kurier dostaje kulkę w łeb, a potem wstaje i podbija świat. Dialogi to złoto, wybory mają znaczenie, a silnik gry trzyma się na taśmie klejącej i modlitwach. Big Iron on his hip!",
        pros: ["Scenariusz i dialogi", "Swoboda działania", "Soundtrack (Radio New Vegas)"],
        cons: ["Crash to Desktop co 15 minut", "Wygląda jak ziemniak"],
        rating: "BLUE MOON...",
        steam: "https://store.steampowered.com/app/22490/Fallout_New_Vegas/"
    },
    hl1: {
        title: "HALF-LIFE",
        art: "grafika/gry/hl1.webp",
        meta: ["FPS", "1998", "Valve"],
        review: "Gordon Freeman. Człowiek, który spóźnił się do pracy i przypadkiem wywołał inwazję obcych. Gra, która zdefiniowała gatunek FPS. Brak cutscenek, czysta narracja przez środowisko i łom jako najlepsze narzędzie dyplomacji. Klasyka, którą trzeba znać.",
        pros: ["Rewolucyjna narracja", "Fizyka (jak na tamte czasy)", "Łom (Crowbar)"],
        cons: ["Poziomy Xen (platformówka FPS to błąd)", "Grafika trochę kłuje w oczy w 2025"],
        rating: "CLASSICS",
        steam: "https://store.steampowered.com/app/70/HalfLife/"
    }
};

document.addEventListener('DOMContentLoaded', () => {

    // Prawdziwa wysokość nagłówka (na telefonie zawija się do dwóch rzędów),
    // potrzebna, żeby pierwszy ekran ze strzałką mieścił się w oknie
    const headerEl = document.querySelector('.launcher-header');
    const syncHeaderOffset = () => {
        if (headerEl) {
            document.documentElement.style.setProperty('--header-offset', `${headerEl.offsetHeight}px`);
        }
    };
    syncHeaderOffset();
    window.addEventListener('resize', syncHeaderOffset);
    window.addEventListener('load', syncHeaderOffset);

    // =========================================================
    // 0. EFEKT PISANIA NA STRONIE GŁÓWNEJ (Intro Typing Effect)
    // =========================================================
    const introElement = document.getElementById('intro-text');
    if (introElement) {
        const textToType = "System gotowy. Wczytywanie najlepszej dziesiątki gier według mnie...";
        let index = 0;

        function typeWriter() {
            if (index < textToType.length) {
                introElement.textContent += textToType.charAt(index);
                index++;
                setTimeout(typeWriter, 50); 
            }
        }
        setTimeout(typeWriter, 500);
    }

    // =========================================================
    // 1. UCIEKAJĄCY KOT (Easter Egg)
    // =========================================================
    // Pikselowy kot: siedzi, macha ogonem, mruga; ucieka biegiem przed kursorem,
    // a zostawiony w spokoju zasypia. Śpiącego można pogłaskać (kod na dole pliku)
    initRunawayCat();

    // =========================================================
    // 2. OBSŁUGA NAGŁÓWKA I PRZYCISKU "DO GÓRY"
    // =========================================================
    const header = document.querySelector('.launcher-header');
    const backToTopBtn = document.getElementById('back-to-top');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        if (header) {
            if (currentScrollY > lastScrollY && currentScrollY > 50) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
        }

        if (backToTopBtn) {
            if (currentScrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }

        lastScrollY = currentScrollY;
    });

    if(backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // =========================================================
    // 3. OBSŁUGA FORMULARZA NEWSLETTERA (Wymagane przez projekt)
    // =========================================================
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const input = this.querySelector('input');
            if(input.value) {
                showNotification(`Dziękujemy! Adres ${input.value} został zapisany.`);
                input.value = '';
            }
        });
    }

    // =========================================================
    // 4. PODGLĄD GIER W MODALU (zamiast osobnych podstron)
    // =========================================================
    const modal = document.getElementById('game-modal');
    if (modal) {
        const artEl = document.getElementById('game-modal-art');
        const titleEl = document.getElementById('game-modal-title');
        const metaEl = document.getElementById('game-modal-meta');
        const reviewEl = document.getElementById('game-modal-review');
        const prosEl = document.getElementById('game-modal-pros');
        const consEl = document.getElementById('game-modal-cons');
        const ratingEl = document.getElementById('game-modal-rating');
        const steamEl = document.getElementById('game-modal-steam');
        const closeBtn = document.getElementById('game-modal-close');

        const fillList = (ul, items) => {
            ul.innerHTML = '';
            items.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                ul.appendChild(li);
            });
        };

        let openedFrom = null; // karta, z której otwarto podgląd: po zamknięciu wraca na nią fokus

        // opener: element, na który wraca fokus po zamknięciu (karta albo miniatura na górze)
        const openGame = (key, card, opener) => {
            const game = GAMES[key];
            if (!game) return;
            openedFrom = opener || card || null;

            // Kolor poziomu (szmaragd / diament / złoto) przechodzi na tytuł, ocenę i przycisk
            const tier = ['emerald', 'diamond', 'gold'].find(t => card && card.classList.contains(t)) || 'emerald';
            modal.dataset.tier = tier;

            artEl.style.setProperty('--art', `url('${game.art}')`); // tło (rozmyte) i sam obrazek biorą go z tej zmiennej
            titleEl.textContent = game.title;
            metaEl.innerHTML = '';
            game.meta.forEach(m => {
                const span = document.createElement('span');
                span.textContent = m;
                metaEl.appendChild(span);
            });
            reviewEl.textContent = game.review;
            fillList(prosEl, game.pros);
            fillList(consEl, game.cons);
            ratingEl.textContent = game.rating;
            steamEl.href = game.steam;

            modal.querySelectorAll('.game-sheet, .game-body').forEach(el => { el.scrollTop = 0; });
            modal.classList.add('open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            closeBtn.focus();
        };

        const closeModal = () => {
            modal.classList.remove('open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            if (openedFrom) openedFrom.focus({ preventScroll: true });
        };

        document.querySelectorAll('.game-card').forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                openGame(card.dataset.game, card);
            });
        });

        // Link do Steam w modalu dostaje adres dopiero po otwarciu gry,
        // więc powiadomienie podpinamy bezpośrednio pod ten przycisk
        steamEl.addEventListener('click', () => {
            showNotification('🚀 Otwieranie sklepu Steam...');
        });

        // =====================================================
        // 4a. "WCZYTYWANIE" BIBLIOTEKI NA PIERWSZYM EKRANIE
        // Miniatury wszystkich 10 gier zapalają się po kolei w kolorze swojego poziomu,
        // a gdy wszystkie są gotowe, strzałka w dół zaczyna świecić.
        // Kliknięcie miniatury od razu otwiera podgląd gry.
        // =====================================================
        const row = document.getElementById('loadout-row');
        const status = document.getElementById('loadout-status');
        if (row && status) {
            const cards = [...document.querySelectorAll('.game-card')];
            const thumbs = cards.map(card => {
                const tier = ['emerald', 'diamond', 'gold'].find(t => card.classList.contains(t));
                const img = card.querySelector('.card-img');
                const name = card.querySelector('h3')?.textContent || '';
                const thumb = document.createElement('button');
                thumb.className = 'loadout-thumb ' + tier;
                thumb.style.backgroundImage = img ? img.style.backgroundImage : '';
                thumb.title = name;
                thumb.setAttribute('aria-label', 'Podgląd: ' + name);
                thumb.addEventListener('click', () => openGame(card.dataset.game, card, thumb));
                row.appendChild(thumb);
                return thumb;
            });

            const total = thumbs.length;
            const finish = () => {
                thumbs.forEach(t => t.classList.add('loaded'));
                status.textContent = `Biblioteka gotowa: ${total}/${total}`;
                status.classList.add('done');
                document.querySelector('.scroll-down')?.classList.add('ready');
            };

            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                finish();
            } else {
                let loaded = 0;
                status.textContent = `Wczytano 0/${total}`;
                const step = () => {
                    thumbs[loaded].classList.add('loaded');
                    loaded++;
                    status.textContent = `Wczytano ${loaded}/${total}`;
                    if (loaded < total) setTimeout(step, 260);
                    else setTimeout(finish, 350);
                };
                setTimeout(step, 900); // startuje razem z efektem maszynopisu
            }
        }

        // Grafiki do podglądu gier ściągamy w tle, gdy strona już się wczytała:
        // wtedy po kliknięciu karty obrazek jest od razu, bez czekania
        window.addEventListener('load', () => {
            const preload = () => Object.values(GAMES).forEach(g => { new Image().src = g.art; });
            if ('requestIdleCallback' in window) requestIdleCallback(preload, { timeout: 2000 });
            else setTimeout(preload, 1000);
        });

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
        });
    }

    // Górny pas ornamentu leży w pustym miejscu nad profilem; gdy go brakuje (niski ekran), chowa się,
    // żeby nie wchodzić na awatar
    const hero = document.querySelector('.steam-hero');
    const ornTop = document.querySelector('.orn-top');
    const heroContent = document.querySelector('.hero-content');
    if (hero && ornTop && heroContent) {
        const placeOrnament = () => {
            ornTop.hidden = false;
            const free = heroContent.getBoundingClientRect().top - hero.getBoundingClientRect().top;
            ornTop.hidden = free < ornTop.offsetTop + ornTop.offsetHeight + 6;
        };
        placeOrnament();
        window.addEventListener('resize', placeOrnament);
        if (document.fonts) document.fonts.ready.then(placeOrnament);
    }

    // Scroll-down button -> smooth scroll to the first tier section
    const scrollBtn = document.querySelector('.scroll-down');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', () => {
            const nextSection = document.querySelector('.tier-box');
            if (nextSection) {
                // Przy przewijaniu w dół nagłówek się chowa, więc wystarczy mały odstęp
                const targetY = nextSection.getBoundingClientRect().top + window.scrollY - 16;
                window.scrollTo({ top: targetY, behavior: 'smooth' });
            } else {
                window.scrollTo({ top: window.scrollY + window.innerHeight, behavior: 'smooth' });
            }
        });
    }
});

// Funkcja wyświetlająca powiadomienia (Toast)
function showNotification(text) {
    const notification = document.createElement('div');
    notification.innerText = text;
    Object.assign(notification.style, {
        position: 'fixed', bottom: '20px', right: '20px',
        background: '#1a1a1a', color: '#fff', padding: '15px 25px',
        borderLeft: '4px solid #00ff88', zIndex: '10000',
        transform: 'translateY(100px)', transition: 'transform 0.3s ease',
        boxShadow: '0 5px 15px rgba(0,0,0,0.5)', 
        fontFamily: "'Rajdhani', sans-serif", fontWeight: 'bold',
        borderRadius: '4px'
    });
    document.body.appendChild(notification);
    
    requestAnimationFrame(() => {
        notification.style.transform = 'translateY(0)';
    });

    setTimeout(() => {
        notification.style.transform = 'translateY(100px)';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// =========================================================
// UCIEKAJĄCY KOT
// =========================================================
// Klatki w siatce pikseli: '#' to kot, 'e' to oczy, '.' to pusto. Kot patrzy w prawo,
// w lewo obraca go CSS. Klatki są wyrównane do prawego dolnego rogu ramki 20x14.
const CAT_FRAMES = {
    sit1: [
        '.........#....#.',
        '.........##..##.',
        '.........######.',
        '.........#e##e#.',
        '.........######.',
        '..........####..',
        '........######..',
        '.......#######..',
        '......########..',
        '..#...########..',
        '.#....########..',
        '.#....#########.',
        '..#...#########.',
        '...############.',
    ],
    sit2: [
        '.........#....#.',
        '.........##..##.',
        '.........######.',
        '.........#e##e#.',
        '.........######.',
        '..........####..',
        '........######..',
        '.......#######..',
        '......########..',
        '......########..',
        '......########..',
        '##....#########.',
        '..#...#########.',
        '...############.',
    ],
    blink: [
        '.........#....#.',
        '.........##..##.',
        '.........######.',
        '.........######.',
        '.........######.',
        '..........####..',
        '........######..',
        '.......#######..',
        '......########..',
        '..#...########..',
        '.#....########..',
        '.#....#########.',
        '..#...#########.',
        '...############.',
    ],
    alert: [
        '.##......#....#.',
        '.##......##..##.',
        '.##......######.',
        '.##......#e##e#.',
        '.##......######.',
        '..##......####..',
        '..##....######..',
        '...##..#######..',
        '....#.########..',
        '....##########..',
        '.....#########..',
        '......#########.',
        '......#########.',
        '......#########.',
    ],
    run1: [
        '..............#....#',
        '#.............##..##',
        '.#............######',
        '..#...........#e##e#',
        '...#################',
        '....###############.',
        '....##############..',
        '....#############...',
        '...##..........##...',
        '..##............##..',
        '.##..............##.',
        '##................##',
    ],
    run2: [
        '..............#....#',
        '..............##..##',
        '..............######',
        '##............#e##e#',
        '..##################',
        '....###############.',
        '....##############..',
        '....#############...',
        '.....##......##.....',
        '......##....##......',
        '.......##..##.......',
        '........#..#........',
    ],
    sleep1: [
        '.............#...#..',
        '.......####..##.##..',
        '.....########.#####.',
        '....##########ee###.',
        '...################.',
        '#.#################.',
        '#..################.',
        '.##################.',
    ],
    sleep2: [
        '.............#...#..',
        '.............##.##..',
        '......#######.#####.',
        '....##########ee###.',
        '...################.',
        '#.#################.',
        '#..################.',
        '.##################.',
    ],
};
const CAT_GRID = { w: 20, h: 14 };
// to samo serce co w HUD-zie nad profilem
const PIXEL_HEART = 'M1 0h2v1h1V0h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0V1h1z';

function catFramePaths(rows) {
    const dx = CAT_GRID.w - rows[0].length;
    const dy = CAT_GRID.h - rows.length;
    const paths = { '#': '', e: '' };
    rows.forEach((row, y) => {
        for (let x = 0; x < row.length;) {
            const c = row[x];
            let n = 1;
            while (row[x + n] === c) n++;
            if (c in paths) paths[c] += `M${x + dx} ${y + dy}h${n}v1h-${n}z`;
            x += n;
        }
    });
    return { body: paths['#'], eyes: paths.e };
}

function initRunawayCat() {
    const cat = document.getElementById('runaway-cat');
    if (!cat) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frames = {};
    for (const [name, rows] of Object.entries(CAT_FRAMES)) frames[name] = catFramePaths(rows);

    const NS = 'http://www.w3.org/2000/svg';
    const sprite = document.createElementNS(NS, 'svg');
    sprite.setAttribute('viewBox', `0 0 ${CAT_GRID.w} ${CAT_GRID.h}`);
    sprite.setAttribute('shape-rendering', 'crispEdges');
    sprite.classList.add('cat-sprite');
    const body = document.createElementNS(NS, 'path');
    const eyes = document.createElementNS(NS, 'path');
    body.classList.add('cat-body');
    eyes.classList.add('cat-eyes');
    sprite.append(body, eyes);
    cat.textContent = '';
    cat.appendChild(sprite);

    let current = '';
    const show = (name) => {
        if (name === current) return;
        current = name;
        body.setAttribute('d', frames[name].body);
        eyes.setAttribute('d', frames[name].eyes);
    };

    const SLEEP_AFTER = 9000;   // tyle spokoju i kot zasypia
    const SCARE_RADIUS = 110;   // tak blisko kursor może podejść do czuwającego kota
    const SPEED = 1500;         // px/s w biegu

    let state = 'idle';         // idle | alert | run | sleep | pet
    let x = 0, y = 0, facing = 1;
    let pointer = null;
    let tick = 0, blinkLeft = 0, timers = [];
    let sleepTimer = 0;

    const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
    const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
    const size = () => ({ w: cat.offsetWidth, h: cat.offsetHeight });

    const place = (nx, ny, ms = 0) => {
        x = nx; y = ny;
        cat.style.transitionDuration = ms + 'ms';
        cat.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    };
    const face = (dir) => {
        facing = dir;
        cat.classList.toggle('left', dir < 0);
    };
    const bounds = () => {
        const { w, h } = size();
        return { minX: 12, maxX: window.innerWidth - w - 12, minY: 100, maxY: window.innerHeight - h - 16 };
    };
    const clampIn = () => {
        const b = bounds();
        place(Math.min(Math.max(x, b.minX), b.maxX), Math.min(Math.max(y, b.minY), b.maxY));
    };

    // efekt nad kotem: "!", "z", serduszko albo "MISS"; znika sam po animacji
    const fx = (cls, content, ox, oy) => {
        const el = document.createElement('div');
        el.className = 'cat-fx ' + cls;
        el.setAttribute('aria-hidden', 'true');
        if (typeof content === 'string') el.textContent = content; else el.appendChild(content);
        el.style.left = ox + 'px';
        el.style.top = oy + 'px';
        document.body.appendChild(el);
        el.addEventListener('animationend', () => el.remove());
        if (still) setTimeout(() => el.remove(), 1200);
        return el;
    };
    const head = () => {
        const { w } = size();
        return { hx: x + (facing > 0 ? w * 0.6 : w * 0.4), hy: y };
    };

    // jeden zegar na wszystkie animacje klatek
    const animate = () => {
        tick++;
        if (still) return;
        if (state === 'run') show(tick % 2 ? 'run1' : 'run2');
        else if (state === 'idle') {
            if (blinkLeft > 0) blinkLeft--;
            else if (Math.random() < 0.012) blinkLeft = 2;
            show(blinkLeft ? 'blink' : (Math.floor(tick / 9) % 2 ? 'sit2' : 'sit1'));
        }
        else if (state === 'sleep' && tick % 12 === 0) {
            show(tick % 24 ? 'sleep1' : 'sleep2');
            const { hx, hy } = head();
            fx('cat-z', 'z', hx + facing * 10, hy - 4);
        }
    };
    setInterval(animate, 90);

    const scheduleSleep = () => {
        clearTimeout(sleepTimer);
        sleepTimer = setTimeout(fallAsleep, SLEEP_AFTER);
    };
    const toIdle = () => {
        state = 'idle';
        cat.classList.remove('sleeping');
        cat.title = 'Złap mnie, jeśli potrafisz';
        show('sit1');
        scheduleSleep();
        if (pointer && near(pointer)) later(() => flee(pointer), 120);
    };
    const fallAsleep = () => {
        if (state !== 'idle') return;
        state = 'sleep';
        cat.classList.add('sleeping');
        cat.title = 'Śpi. Można pogłaskać';
        show('sleep1');
    };

    const near = (p) => {
        const { w, h } = size();
        return Math.hypot(p.x - (x + w / 2), p.y - (y + h / 2)) < SCARE_RADIUS;
    };

    // ucieczka: "!" i podskok, potem bieg w miejsce daleko od kursora
    const flee = (from) => {
        if (state === 'run' || state === 'alert' || state === 'pet') return;
        clearTimers();
        clearTimeout(sleepTimer);
        state = 'alert';
        cat.classList.remove('sleeping');
        show('alert');
        const { hx, hy } = head();
        fx('cat-alert', '!', hx, hy - 6);

        later(() => {
            const b = bounds();
            const { w, h } = size();
            const picks = [];
            for (let i = 0; i < 10; i++) {
                const tx = b.minX + Math.random() * (b.maxX - b.minX);
                const ty = b.minY + Math.random() * (b.maxY - b.minY);
                // róg ze strzałką "do góry" omijamy
                if (tx + w > window.innerWidth - 110 && ty + h > window.innerHeight - 110) continue;
                picks.push({ tx, ty, d: Math.hypot(tx + w / 2 - from.x, ty + h / 2 - from.y) });
            }
            picks.sort((a, c) => c.d - a.d);
            const t = picks[Math.floor(Math.random() * Math.min(3, picks.length))] || { tx: b.minX, ty: b.maxY };
            const dist = Math.hypot(t.tx - x, t.ty - y);
            const ms = still ? 0 : Math.min(900, Math.max(260, (dist / SPEED) * 1000));
            face(t.tx >= x ? 1 : -1);
            state = 'run';
            show('run1');
            place(t.tx, t.ty, ms);
            later(toIdle, ms + 30);
        }, still ? 0 : 200);
    };

    // głaskanie śpiącego kota: serduszka, ostatnie serce w HUD-zie się napełnia, osiągnięcie
    const pet = () => {
        clearTimers();
        clearTimeout(sleepTimer);
        state = 'pet';
        cat.classList.remove('sleeping');
        show('blink');
        const { hx, hy } = head();
        [0, 260, 520].forEach((delay, i) => later(() => {
            const svg = document.createElementNS(NS, 'svg');
            svg.setAttribute('viewBox', '0 0 7 6');
            svg.setAttribute('shape-rendering', 'crispEdges');
            const p = document.createElementNS(NS, 'path');
            p.setAttribute('d', PIXEL_HEART);
            svg.appendChild(p);
            fx('cat-heart', svg, hx + (i - 1) * 12, hy - 2);
        }, delay));
        document.querySelector('.hp-last')?.classList.add('healed');
        unlockAchievement();
        later(toIdle, 2600);
    };

    const missOrPet = (e) => {
        e.preventDefault();
        if (state === 'sleep') return pet();
        if (state === 'idle') {
            const { w } = size();
            fx('cat-miss', 'MISS', x + w / 2, y - 4);
            flee({ x: e.clientX, y: e.clientY });
        }
    };

    cat.addEventListener('click', missOrPet);
    window.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        pointer = { x: e.clientX, y: e.clientY };
        if (state === 'idle' && near(pointer)) flee(pointer);
    }, { passive: true });
    document.addEventListener('mouseleave', () => { pointer = null; });
    window.addEventListener('resize', clampIn);

    // start w lewym dolnym rogu, jak dawniej
    show('sit1');
    const { h } = size();
    place(30, window.innerHeight - h - 30);
    cat.title = 'Złap mnie, jeśli potrafisz';
    scheduleSleep();
}

function unlockAchievement() {
    const KEY = 'top10gier:kocia-terapia';
    try {
        if (localStorage.getItem(KEY)) return;
        localStorage.setItem(KEY, '1');
    } catch (e) { /* bez localStorage osiągnięcie pokaże się przy każdej wizycie */ }

    const toast = document.createElement('div');
    toast.className = 'achievement';
    toast.setAttribute('role', 'status');
    toast.innerHTML = `
        <svg class="achievement-icon" viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true">
            <path d="${PIXEL_HEART}"/>
        </svg>
        <div class="achievement-text">
            <span class="achievement-kicker">Osiągnięcie odblokowane</span>
            <strong>Kocia terapia</strong>
            <span>Pogłaskano śpiącego kota. +1 HP</span>
            <span class="achievement-rare">Ma je 0,3% graczy</span>
        </div>`;
    document.body.appendChild(toast);
    requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 600);
    }, 5200);
}
