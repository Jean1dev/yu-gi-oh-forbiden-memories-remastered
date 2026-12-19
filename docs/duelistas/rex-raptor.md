# Rex Raptor

> Fonte de dados: `packages/data/data/duelists/rex-raptor.json` · Entrada no roster: `rex-raptor`

| Campo | Valor |
|---|---|
| Id no FM | 9 |
| Mão no original | 8 cartas (contexto histórico) |
| Dificuldade | `medium` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/rex-raptor.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Rex Raptor (id 9) abre o bloco de duelistas modernos do `duelistinfo`, logo depois de Heishin. É uma variante única. A dificuldade `medium` segue: (1) a posição como o primeiro torneio da campanha após o salto no tempo; (2) `HandSize = 8`; (3) o pool — mais de 80 cartas com núcleo de 600–750 ATK e picos raros como Uraby (1500, peso 1) e Clown Zombie (1350, peso 24). O pool é fraco em ATK, mas o salto de mão em relação aos aldeões justifica não ser `easy`.

`medium` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 8` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #41 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de cabelo em pontas na sombra, manto vermelho-ferrugem com broche em estrela, diante de dunas de um deserto com uma pirâmide ao fundo sob sol forte — tema do Wasteland do seu pool. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Rex Raptor original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/rex-raptor.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

83 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `008` | Mushroom Man | Plant 800/600 | 16 |
| `050` | Basic Insect | Insect 500/700 | 32 |
| `059` | Mammoth Graveyard | Dinosaur 1200/800 | 1 |
| `075` | Man-eating Plant | Plant 800/600 | 16 |
| `080` | Uraby | Dinosaur 1500/800 | 1 |
| `098` | Clown Zombie | Zombie 1350/0 | 24 |
| `101` | Wings of Wicked Flame | Pyro 700/600 | 32 |
| `102` | Mask of Darkness | Fiend 900/400 | 32 |
| `104` | Curtain of the Dark Ones | Spellcaster 600/500 | 32 |
| `105` | Tomozaurus | Dinosaur 500/400 | 16 |
| `107` | Kageningen | Warrior 800/600 | 16 |
| `122` | Yamatano Dragon Scroll | Dragon 900/300 | 32 |
| `130` | Weather Control | Fairy 600/400 | 16 |
| `134` | Mystical Capture Chain | Fairy 700/700 | 16 |
| `135` | Fiend's Hand | Zombie 600/600 | 32 |
| `137` | Mystery Hand | Fiend 500/500 | 16 |
| `145` | The Bewitching Phantom Thief | Spellcaster 700/700 | 16 |
| `152` | The Melting Red Shadow | Aqua 500/700 | 32 |
| `154` | Fire Reaper | Zombie 700/500 | 32 |
| `157` | Firegrass | Plant 700/600 | 32 |
| `158` | Man Eater | Plant 800/600 | 16 |
| `159` | Dig Beak | Beast 500/800 | 32 |
| `174` | Hurricail | Spellcaster 900/200 | 32 |
| `176` | Fire Eye | Pyro 800/600 | 16 |
| `179` | Phantom Dewan | Spellcaster 700/600 | 32 |
| `182` | Masked Clown | Warrior 500/700 | 32 |
| `183` | Lucky Trinket | Spellcaster 600/800 | 16 |
| `185` | Eyearmor | Warrior 600/500 | 32 |
| `191` | LALA Li-oon | Thunder 600/600 | 32 |
| `195` | Doron | Warrior 900/500 | 16 |
| `198` | Happy Lover | Fairy 800/500 | 30 |
| `200` | Petit Dragon | Dragon 600/700 | 30 |
| `202` | Air Marmot of Nefariousness | Beast 400/600 | 16 |
| `203` | Phantom Ghost | Zombie 600/800 | 16 |
| `207` | Droll Bird | Winged Beast 600/500 | 30 |
| `209` | Winged Cleaver | Insect 700/700 | 16 |
| `210` | Hinotama Soul | Pyro 600/500 | 30 |
| `211` | Kaminarikozou | Thunder 700/600 | 30 |
| `212` | Meotoko | Beast 700/600 | 30 |
| `214` | Kagemusha of the Blue Flame | Warrior 800/400 | 32 |
| `218` | Two-mouth Darkruler | Dinosaur 900/700 | 4 |
| `222` | Midnight Fiend | Fiend 800/600 | 16 |
| `227` | Hitodenchak | Aqua 600/700 | 30 |
| `229` | Hourglass of Life | Fairy 700/600 | 30 |
| `232` | Madjinn Gunn | Fiend 600/800 | 16 |
| `237` | Haniwa | Rock 500/500 | 16 |
| `238` | Yashinoki | Plant 800/600 | 16 |
| `242` | Candle of Fate | Fiend 600/600 | 32 |
| `245` | Meda Bat | Fiend 800/400 | 32 |
| `254` | Embryonic Beast | Fiend 500/750 | 32 |
| `261` | Wicked Mirror | Fiend 700/600 | 30 |
| `268` | Sectarian of Secrets | Spellcaster 700/500 | 32 |
| `285` | Serpent Marauder | Reptile 700/600 | 30 |
| `292` | Psychic Kappa | Aqua 400/1000 | 16 |
| `326` | Raise Body Heat | equipamento | 64 |
| `331` | Wasteland | magica | 40 |
| `420` | Cyber-Stein | Machine 700/500 | 32 |
| `452` | Zarigun | Aqua 600/700 | 30 |
| `476` | Ganigumo | Insect 600/800 | 16 |
| `486` | Boo Koo | Spellcaster 650/500 | 32 |
| `492` | Hoshiningen | Fairy 500/700 | 32 |
| `501` | Man-eater Bug | Insect 450/600 | 24 |
| `506` | Gale Dogra | Insect 650/600 | 32 |
| `510` | Laughing Flower | Plant 900/500 | 16 |
| `524` | Star Boy | Aqua 550/500 | 24 |
| `536` | Mechaleon | Reptile 800/600 | 16 |
| `537` | Mega Thunderball | Thunder 750/600 | 24 |
| `540` | Skelengel | Fairy 900/400 | 30 |
| `544` | Dharma Cannon | Machine 900/500 | 16 |
| `549` | Frog the Jam | Aqua 700/500 | 36 |
| `556` | The Wandering Doomed | Zombie 800/600 | 16 |
| `562` | Needle Worm | Insect 750/600 | 24 |
| `568` | Anthrosaurus | Dinosaur 1000/850 | 2 |
| `570` | Trakadon | Dinosaur 1300/800 | 1 |
| `573` | Little D | Dinosaur 1100/700 | 1 |
| `579` | Abyss Flower | Plant 750/400 | 34 |
| `589` | Tentacle Plant | Plant 500/600 | 30 |
| `591` | Morphing Jar | Rock 700/600 | 30 |
| `598` | Little Chimera | Beast 600/550 | 34 |
| `602` | Penguin Soldier | Aqua 750/500 | 34 |
| `609` | Bladefly | Insect 600/700 | 30 |
| `611` | Hiro's Shadow Scout | Fiend 650/500 | 34 |
| `628` | Witch's Apprentice | Spellcaster 550/500 | 24 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 33 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Clown Zombie (1350) ×1, Hurricail (900) ×2, Happy Lover (800) ×1. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `008` | Mushroom Man | Plant 800/600 |
| 2 | `050` | Basic Insect | Insect 500/700 |
| 1 | `098` | Clown Zombie | Zombie 1350/0 |
| 1 | `101` | Wings of Wicked Flame | Pyro 700/600 |
| 1 | `134` | Mystical Capture Chain | Fairy 700/700 |
| 1 | `135` | Fiend's Hand | Zombie 600/600 |
| 1 | `137` | Mystery Hand | Fiend 500/500 |
| 1 | `152` | The Melting Red Shadow | Aqua 500/700 |
| 2 | `174` | Hurricail | Spellcaster 900/200 |
| 1 | `183` | Lucky Trinket | Spellcaster 600/800 |
| 1 | `191` | LALA Li-oon | Thunder 600/600 |
| 1 | `198` | Happy Lover | Fairy 800/500 |
| 1 | `200` | Petit Dragon | Dragon 600/700 |
| 1 | `202` | Air Marmot of Nefariousness | Beast 400/600 |
| 1 | `203` | Phantom Ghost | Zombie 600/800 |
| 1 | `211` | Kaminarikozou | Thunder 700/600 |
| 1 | `212` | Meotoko | Beast 700/600 |
| 1 | `214` | Kagemusha of the Blue Flame | Warrior 800/400 |
| 1 | `227` | Hitodenchak | Aqua 600/700 |
| 1 | `229` | Hourglass of Life | Fairy 700/600 |
| 2 | `285` | Serpent Marauder | Reptile 700/600 |
| 1 | `326` | Raise Body Heat | equipamento |
| 2 | `486` | Boo Koo | Spellcaster 650/500 |
| 1 | `492` | Hoshiningen | Fairy 500/700 |
| 2 | `501` | Man-eater Bug | Insect 450/600 |
| 1 | `524` | Star Boy | Aqua 550/500 |
| 2 | `579` | Abyss Flower | Plant 750/400 |
| 1 | `589` | Tentacle Plant | Plant 500/600 |
| 1 | `598` | Little Chimera | Beast 600/550 |
| 1 | `602` | Penguin Soldier | Aqua 750/500 |
| 1 | `609` | Bladefly | Insect 600/700 |
| 2 | `611` | Hiro's Shadow Scout | Fiend 650/500 |
| 1 | `628` | Witch's Apprentice | Spellcaster 550/500 |

39 monstros e 1 equipamento, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (100 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `005` | Ryu-kishin | 19 |
| `008` | Mushroom Man | 19 |
| `019` | Right Arm of the Forbidden One | 6 |
| `029` | Mountain Warrior | 19 |
| `045` | Oscillo Hero #2 | 19 |
| `047` | Torike | 19 |
| `048` | Sangan | 19 |
| `096` | Armored Zombie | 19 |
| `097` | Dragon Zombie | 19 |
| `100` | Battle Warrior | 19 |
| `105` | Tomozaurus | 38 |
| `107` | Kageningen | 19 |
| `108` | Graveyard and the Hand of Invitation | 19 |
| `113` | Dark Gray | 19 |
| `114` | White Magical Hat | 19 |
| `116` | Nightmare Scorpion | 19 |
| `129` | Nemuriko | 19 |
| `134` | Mystical Capture Chain | 19 |
| `139` | Blue-eyed Silver Zombie | 19 |
| `143` | Necrolancer the Timelord | 19 |
| `144` | Djinn the Watcher of the Wind | 19 |
| `145` | The Bewitching Phantom Thief | 19 |
| `147` | Monster Egg | 19 |
| `148` | The Shadow Who Controls the Dark | 19 |
| `155` | Larvas | 19 |
| `156` | Hard Armor | 19 |
| `158` | Man Eater | 19 |
| `160` | M-warrior #1 | 19 |
| `161` | M-warrior #2 | 19 |
| `173` | Dark Prisoner | 19 |
| `175` | Ancient Brain | 19 |
| `176` | Fire Eye | 19 |
| `177` | Monsturtle | 19 |
| `178` | Claw Reacher | 19 |
| `180` | Arlownay | 19 |
| `183` | Lucky Trinket | 19 |
| `184` | Genin | 19 |
| `187` | Gate Deeg | 19 |
| `188` | Synchar | 19 |
| `189` | Fusionist | 19 |
| `190` | Akakieisu | 19 |
| `195` | Doron | 19 |
| `199` | Penguin Knight | 19 |
| `203` | Phantom Ghost | 19 |
| `205` | Dorover | 19 |
| `206` | Twin Long Rods #1 | 19 |
| `208` | Petit Angel | 19 |
| `209` | Winged Cleaver | 19 |
| `215` | Flame Ghost | 19 |
| `218` | Two-mouth Darkruler | 52 |
| `222` | Midnight Fiend | 19 |
| `224` | Trap Master | 19 |
| `226` | Skull Stalker | 19 |
| `232` | Madjinn Gunn | 19 |
| `239` | Vishwar Randi | 19 |
| `240` | The Drdek | 19 |
| `243` | Water Element | 19 |
| `247` | Root Water | 19 |
| `253` | Angelwitch | 19 |
| `264` | Wing Egg Elf | 19 |
| `265` | The Furious Sea King | 19 |
| `266` | Princess of Tsurugi | 19 |
| `267` | Unknown Warrior of Fiend | 19 |
| `271` | Megirus Light | 19 |
| `277` | Gorgon Egg | 19 |
| `282` | Mystical Sheep #2 | 19 |
| `283` | Holograh | 19 |
| `292` | Psychic Kappa | 19 |
| `298` | Wicked Dragon with the Ersatz Head | 19 |
| `300` | Kurama | 19 |
| `308` | Beast Fangs | 19 |
| `331` | Wasteland | 48 |
| `332` | Mountain | 48 |
| `417` | Blast Juggler | 19 |
| `421` | Cyber Commander | 19 |
| `432` | Waterdragon Fairy | 19 |
| `451` | Kanikabuto | 19 |
| `463` | Electric Snake | 19 |
| `476` | Ganigumo | 19 |
| `477` | Alinsection | 19 |
| `478` | Insect Soldiers of the Sky | 19 |
| `479` | Cockroach Knight | 19 |
| `481` | Burglar | 19 |
| `490` | Needle Ball | 19 |
| `503` | Turtle Raccoon | 19 |
| `510` | Laughing Flower | 19 |
| `534` | Minar | 19 |
| `536` | Mechaleon | 19 |
| `538` | Niwatori | 19 |
| `544` | Dharma Cannon | 19 |
| `556` | The Wandering Doomed | 19 |
| `568` | Anthrosaurus | 36 |
| `569` | Drooling Lizard | 19 |
| `573` | Little D | 52 |
| `585` | Mechanical Snail | 19 |
| `590` | Beaked Snake | 19 |
| `604` | Obese Marmot of Nefariousness | 19 |
| `605` | Liquid Beast | 19 |
| `606` | Twin Long Rods 2 | 19 |
| `682` | Eatgaboon | 20 |

### sa-pow (102 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `005` | Ryu-kishin | 18 |
| `008` | Mushroom Man | 18 |
| `019` | Right Arm of the Forbidden One | 6 |
| `029` | Mountain Warrior | 18 |
| `032` | Two-headed King Rex | 70 |
| `045` | Oscillo Hero #2 | 18 |
| `047` | Torike | 18 |
| `048` | Sangan | 18 |
| `059` | Mammoth Graveyard | 36 |
| `080` | Uraby | 72 |
| `081` | Crawling Dragon #2 | 72 |
| `096` | Armored Zombie | 16 |
| `097` | Dragon Zombie | 16 |
| `100` | Battle Warrior | 17 |
| `105` | Tomozaurus | 36 |
| `107` | Kageningen | 16 |
| `108` | Graveyard and the Hand of Invitation | 16 |
| `113` | Dark Gray | 17 |
| `114` | White Magical Hat | 17 |
| `116` | Nightmare Scorpion | 17 |
| `129` | Nemuriko | 17 |
| `134` | Mystical Capture Chain | 17 |
| `139` | Blue-eyed Silver Zombie | 17 |
| `143` | Necrolancer the Timelord | 17 |
| `144` | Djinn the Watcher of the Wind | 17 |
| `145` | The Bewitching Phantom Thief | 17 |
| `147` | Monster Egg | 17 |
| `148` | The Shadow Who Controls the Dark | 17 |
| `155` | Larvas | 17 |
| `156` | Hard Armor | 17 |
| `158` | Man Eater | 17 |
| `160` | M-warrior #1 | 17 |
| `161` | M-warrior #2 | 17 |
| `173` | Dark Prisoner | 17 |
| `175` | Ancient Brain | 17 |
| `176` | Fire Eye | 17 |
| `177` | Monsturtle | 17 |
| `178` | Claw Reacher | 17 |
| `180` | Arlownay | 17 |
| `183` | Lucky Trinket | 17 |
| `184` | Genin | 17 |
| `187` | Gate Deeg | 17 |
| `188` | Synchar | 17 |
| `189` | Fusionist | 17 |
| `190` | Akakieisu | 17 |
| `195` | Doron | 17 |
| `199` | Penguin Knight | 17 |
| `203` | Phantom Ghost | 17 |
| `205` | Dorover | 17 |
| `206` | Twin Long Rods #1 | 17 |
| `208` | Petit Angel | 17 |
| `209` | Winged Cleaver | 17 |
| `215` | Flame Ghost | 17 |
| `218` | Two-mouth Darkruler | 52 |
| `222` | Midnight Fiend | 17 |
| `224` | Trap Master | 17 |
| `226` | Skull Stalker | 17 |
| `232` | Madjinn Gunn | 17 |
| `239` | Vishwar Randi | 17 |
| `240` | The Drdek | 17 |
| `243` | Water Element | 17 |
| `247` | Root Water | 17 |
| `253` | Angelwitch | 17 |
| `264` | Wing Egg Elf | 17 |
| `265` | The Furious Sea King | 17 |
| `266` | Princess of Tsurugi | 17 |
| `267` | Unknown Warrior of Fiend | 17 |
| `271` | Megirus Light | 17 |
| `277` | Gorgon Egg | 17 |
| `282` | Mystical Sheep #2 | 17 |
| `283` | Holograh | 17 |
| `292` | Psychic Kappa | 17 |
| `298` | Wicked Dragon with the Ersatz Head | 17 |
| `300` | Kurama | 17 |
| `331` | Wasteland | 34 |
| `332` | Mountain | 34 |
| `417` | Blast Juggler | 17 |
| `421` | Cyber Commander | 17 |
| `432` | Waterdragon Fairy | 17 |
| `451` | Kanikabuto | 17 |
| `463` | Electric Snake | 17 |
| `476` | Ganigumo | 17 |
| `477` | Alinsection | 17 |
| `478` | Insect Soldiers of the Sky | 17 |
| `479` | Cockroach Knight | 17 |
| `481` | Burglar | 17 |
| `490` | Needle Ball | 17 |
| `503` | Turtle Raccoon | 17 |
| `510` | Laughing Flower | 17 |
| `534` | Minar | 17 |
| `536` | Mechaleon | 17 |
| `538` | Niwatori | 17 |
| `544` | Dharma Cannon | 17 |
| `556` | The Wandering Doomed | 17 |
| `568` | Anthrosaurus | 35 |
| `569` | Drooling Lizard | 17 |
| `573` | Little D | 52 |
| `585` | Mechanical Snail | 17 |
| `590` | Beaked Snake | 17 |
| `604` | Obese Marmot of Nefariousness | 17 |
| `605` | Liquid Beast | 17 |
| `606` | Twin Long Rods 2 | 17 |

### sa-tec (106 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `005` | Ryu-kishin | 18 |
| `008` | Mushroom Man | 18 |
| `019` | Right Arm of the Forbidden One | 6 |
| `029` | Mountain Warrior | 18 |
| `045` | Oscillo Hero #2 | 18 |
| `047` | Torike | 18 |
| `048` | Sangan | 18 |
| `096` | Armored Zombie | 16 |
| `097` | Dragon Zombie | 16 |
| `100` | Battle Warrior | 16 |
| `105` | Tomozaurus | 32 |
| `107` | Kageningen | 16 |
| `108` | Graveyard and the Hand of Invitation | 16 |
| `113` | Dark Gray | 16 |
| `114` | White Magical Hat | 16 |
| `116` | Nightmare Scorpion | 16 |
| `129` | Nemuriko | 16 |
| `134` | Mystical Capture Chain | 16 |
| `139` | Blue-eyed Silver Zombie | 16 |
| `143` | Necrolancer the Timelord | 16 |
| `144` | Djinn the Watcher of the Wind | 16 |
| `145` | The Bewitching Phantom Thief | 16 |
| `147` | Monster Egg | 16 |
| `148` | The Shadow Who Controls the Dark | 16 |
| `155` | Larvas | 16 |
| `156` | Hard Armor | 16 |
| `158` | Man Eater | 16 |
| `160` | M-warrior #1 | 16 |
| `161` | M-warrior #2 | 16 |
| `173` | Dark Prisoner | 16 |
| `175` | Ancient Brain | 16 |
| `176` | Fire Eye | 16 |
| `177` | Monsturtle | 16 |
| `178` | Claw Reacher | 16 |
| `180` | Arlownay | 16 |
| `183` | Lucky Trinket | 16 |
| `184` | Genin | 16 |
| `187` | Gate Deeg | 16 |
| `188` | Synchar | 16 |
| `189` | Fusionist | 16 |
| `190` | Akakieisu | 16 |
| `195` | Doron | 16 |
| `199` | Penguin Knight | 16 |
| `203` | Phantom Ghost | 16 |
| `205` | Dorover | 16 |
| `206` | Twin Long Rods #1 | 16 |
| `208` | Petit Angel | 16 |
| `209` | Winged Cleaver | 16 |
| `215` | Flame Ghost | 16 |
| `218` | Two-mouth Darkruler | 48 |
| `222` | Midnight Fiend | 16 |
| `224` | Trap Master | 16 |
| `226` | Skull Stalker | 16 |
| `232` | Madjinn Gunn | 16 |
| `239` | Vishwar Randi | 16 |
| `240` | The Drdek | 16 |
| `243` | Water Element | 16 |
| `247` | Root Water | 16 |
| `253` | Angelwitch | 16 |
| `264` | Wing Egg Elf | 16 |
| `265` | The Furious Sea King | 16 |
| `266` | Princess of Tsurugi | 16 |
| `267` | Unknown Warrior of Fiend | 16 |
| `271` | Megirus Light | 16 |
| `277` | Gorgon Egg | 16 |
| `282` | Mystical Sheep #2 | 16 |
| `283` | Holograh | 16 |
| `292` | Psychic Kappa | 16 |
| `298` | Wicked Dragon with the Ersatz Head | 16 |
| `300` | Kurama | 16 |
| `308` | Beast Fangs | 36 |
| `324` | Invigoration | 36 |
| `326` | Raise Body Heat | 36 |
| `331` | Wasteland | 64 |
| `332` | Mountain | 64 |
| `417` | Blast Juggler | 16 |
| `421` | Cyber Commander | 16 |
| `432` | Waterdragon Fairy | 16 |
| `451` | Kanikabuto | 16 |
| `463` | Electric Snake | 16 |
| `476` | Ganigumo | 16 |
| `477` | Alinsection | 16 |
| `478` | Insect Soldiers of the Sky | 16 |
| `479` | Cockroach Knight | 16 |
| `481` | Burglar | 16 |
| `490` | Needle Ball | 16 |
| `503` | Turtle Raccoon | 16 |
| `510` | Laughing Flower | 16 |
| `534` | Minar | 16 |
| `536` | Mechaleon | 16 |
| `538` | Niwatori | 16 |
| `544` | Dharma Cannon | 16 |
| `556` | The Wandering Doomed | 16 |
| `568` | Anthrosaurus | 26 |
| `569` | Drooling Lizard | 16 |
| `573` | Little D | 52 |
| `585` | Mechanical Snail | 16 |
| `590` | Beaked Snake | 16 |
| `604` | Obese Marmot of Nefariousness | 16 |
| `605` | Liquid Beast | 16 |
| `606` | Twin Long Rods 2 | 16 |
| `679` | Novox's Prayer | 32 |
| `682` | Eatgaboon | 36 |
| `683` | Bear Trap | 48 |
| `690` | Fake Trap | 32 |
| `699` | Revival of Skeleton Rider | 32 |

## Comportamento e perfil de IA

O pool é disperso entre Fiend, Spellcaster, Aqua e Plant, com Raise Body Heat (64/2048) e Wasteland (40/2048) como cartas mais pesadas — terreno e equipamento de Dinosaur, coerentes com o tema do personagem. O estilo observável é invocar o melhor monstro, jogar terreno e equipar. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":false,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. `playsFieldSpells: false` também é o default e é coerente com a amostra canônica, que não contém nenhum terreno (o pool tem terreno, mas a seed não o sorteou).

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original. A dificuldade não modifica essas regras.

### Partida observada

Teste de integração com motor real e catálogo selado: seed `2`, pausa zero, jogador com os 14 monstros de menor ataque (até três cópias, 40 cartas), passando fases.

| Critério | Resultado |
|---|---|
| Início | `in_progress` |
| Ações recusadas / incidentes | 0 / 0 |
| Ações da CPU | 68 |
| Maior sequência da CPU num turno | 13 |
| Invocações / ataques | 5 / 11 |
| Retorno ao jogador | Sim, antes de 100 ações |
| Desfecho do motor | `decisive`, `P2`, `lp_depleted` |

Nenhuma rendição ou resultado artificial foi usado.

## Fontes e reprodução

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 9`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=9 --id=rex-raptor --difficulty=medium
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
