# Desert Mage

> Fonte de dados: `packages/data/data/duelists/desert-mage.json` · Entrada no roster: `desert-mage`

| Campo | Valor |
|---|---|
| Id no FM | 27 |
| Mão no original | 14 cartas (contexto histórico) |
| Dificuldade | `medium` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/desert-mage.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Desert Mage (id 27) é o mago elemental do deserto no `duelistinfo`. É uma variante única. A dificuldade `medium` segue o critério dos magos elementais: (1) a posição; (2) `HandSize = 14`; (3) o pool — Wasteland (160/2048), Eternal Rest e Breath of Light (128), com Bracchio-raidus, Great Mammoth of Goldfine e Mystical Sand (2100–2200) em peso 40.

`medium` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 14` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #59 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de turbante areia e manto ocre com broche em sol, diante de dunas e de uma pirâmide sob sol forte — tema do Wasteland do seu pool. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Desert Mage original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/desert-mage.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

58 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `011` | Sword Arm of Dragon | Dinosaur 1750/2030 | 40 |
| `028` | Rock Ogre Grotto #1 | Rock 800/1200 | 20 |
| `030` | Zombie Warrior | Zombie 1200/900 | 20 |
| `032` | Two-headed King Rex | Dinosaur 1600/1200 | 40 |
| `036` | The Snake Hair | Zombie 1500/1200 | 40 |
| `059` | Mammoth Graveyard | Dinosaur 1200/800 | 20 |
| `074` | Giant Soldier of Stone | Rock 1300/2000 | 20 |
| `079` | Megazowler | Dinosaur 1800/2000 | 40 |
| `080` | Uraby | Dinosaur 1500/800 | 40 |
| `081` | Crawling Dragon #2 | Dinosaur 1600/1200 | 40 |
| `096` | Armored Zombie | Zombie 1500/0 | 40 |
| `097` | Dragon Zombie | Zombie 1600/0 | 40 |
| `099` | Pumpking the King of Ghosts | Zombie 1800/2000 | 40 |
| `108` | Graveyard and the Hand of Invitation | Zombie 700/900 | 20 |
| `132` | The 13th Grave | Zombie 1200/900 | 20 |
| `139` | Blue-eyed Silver Zombie | Zombie 900/700 | 20 |
| `146` | Temple of Skulls | Zombie 900/1300 | 20 |
| `153` | Dokuroizo the Grim Reaper | Zombie 900/1200 | 20 |
| `215` | Flame Ghost | Zombie 1000/800 | 20 |
| `218` | Two-mouth Darkruler | Dinosaur 900/700 | 20 |
| `228` | Wood Remains | Zombie 1000/900 | 20 |
| `241` | Dark Assailant | Zombie 1200/1200 | 20 |
| `244` | Dissolverock | Rock 900/1000 | 20 |
| `257` | Stone Armadiller | Rock 800/1200 | 20 |
| `263` | Rock Ogre Grotto #2 | Rock 700/1400 | 20 |
| `331` | Wasteland | magica | 160 |
| `348` | Swords of Revealing Light | magica | 48 |
| `351` | Yaranzo | Zombie 1300/1500 | 20 |
| `359` | Three-legged Zombies | Zombie 1100/800 | 20 |
| `366` | Labyrinth Wall | Rock 0/3000 | 40 |
| `368` | Shadow Ghoul | Zombie 1600/1300 | 40 |
| `454` | Destroyer Golem | Rock 1500/1000 | 40 |
| `455` | Barrel Rock | Rock 1000/1300 | 20 |
| `456` | Minomushi Warrior | Warrior 1300/1200 | 20 |
| `457` | Stone Ghost | Rock 1200/1000 | 20 |
| `470` | Magical Ghost | Zombie 1300/1400 | 20 |
| `479` | Cockroach Knight | Insect 800/900 | 20 |
| `482` | Pragtical | Dinosaur 1900/1500 | 40 |
| `485` | Korogashi | Insect 550/400 | 20 |
| `505` | Prisman | Rock 800/1000 | 20 |
| `509` | Bracchio-raidus | Dinosaur 2200/2000 | 40 |
| `515` | The Statue of Easter Island | Rock 1100/1400 | 20 |
| `517` | Sand Stone | Rock 1300/1600 | 20 |
| `531` | Mystical Sand | Rock 2100/1700 | 40 |
| `539` | Corroding Shark | Zombie 110/700 | 20 |
| `545` | Skelgon | Zombie 1700/1900 | 40 |
| `564` | Great Mammoth of Goldfine | Zombie 2200/1800 | 40 |
| `568` | Anthrosaurus | Dinosaur 1000/850 | 20 |
| `570` | Trakadon | Dinosaur 1300/800 | 20 |
| `573` | Little D | Dinosaur 1100/700 | 20 |
| `596` | Ghoul with an Appetite | Zombie 1600/1200 | 40 |
| `623` | The Thing That Hides In the Mud | Rock 1200/1300 | 20 |
| `632` | Stone Ogre Grotto | Rock 1600/1500 | 40 |
| `656` | Eternal Rest | magica | 128 |
| `663` | Breath of Light | magica | 128 |
| `688` | Bad Reaction to Simochi | armadilha | 60 |
| `690` | Fake Trap | armadilha | 60 |
| `699` | Revival of Skeleton Rider | ritual | 64 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 26 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Bracchio-raidus (2200) ×1, Mystical Sand (2100) ×1, Sword Arm of Dragon (1750) ×3, e Wasteland (`331`) ×3 entra como terreno. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 3 | `011` | Sword Arm of Dragon | Dinosaur 1750/2030 |
| 2 | `032` | Two-headed King Rex | Dinosaur 1600/1200 |
| 1 | `080` | Uraby | Dinosaur 1500/800 |
| 1 | `081` | Crawling Dragon #2 | Dinosaur 1600/1200 |
| 2 | `096` | Armored Zombie | Zombie 1500/0 |
| 1 | `139` | Blue-eyed Silver Zombie | Zombie 900/700 |
| 1 | `146` | Temple of Skulls | Zombie 900/1300 |
| 1 | `241` | Dark Assailant | Zombie 1200/1200 |
| 1 | `263` | Rock Ogre Grotto #2 | Rock 700/1400 |
| 3 | `331` | Wasteland | magica |
| 1 | `348` | Swords of Revealing Light | magica |
| 2 | `351` | Yaranzo | Zombie 1300/1500 |
| 1 | `359` | Three-legged Zombies | Zombie 1100/800 |
| 1 | `368` | Shadow Ghoul | Zombie 1600/1300 |
| 1 | `454` | Destroyer Golem | Rock 1500/1000 |
| 1 | `509` | Bracchio-raidus | Dinosaur 2200/2000 |
| 1 | `515` | The Statue of Easter Island | Rock 1100/1400 |
| 1 | `531` | Mystical Sand | Rock 2100/1700 |
| 1 | `570` | Trakadon | Dinosaur 1300/800 |
| 1 | `573` | Little D | Dinosaur 1100/700 |
| 3 | `596` | Ghoul with an Appetite | Zombie 1600/1200 |
| 1 | `656` | Eternal Rest | magica |
| 3 | `663` | Breath of Light | magica |
| 1 | `688` | Bad Reaction to Simochi | armadilha |
| 2 | `690` | Fake Trap | armadilha |
| 3 | `699` | Revival of Skeleton Rider | ritual |

26 monstros, 8 mágicas, 3 armadilhas e 3 rituais, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (100 cartas)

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
| `080` | Uraby | 64 |
| `081` | Crawling Dragon #2 | 64 |
| `096` | Armored Zombie | 18 |
| `097` | Dragon Zombie | 18 |
| `100` | Battle Warrior | 18 |
| `107` | Kageningen | 18 |
| `108` | Graveyard and the Hand of Invitation | 18 |
| `113` | Dark Gray | 18 |
| `114` | White Magical Hat | 18 |
| `116` | Nightmare Scorpion | 18 |
| `129` | Nemuriko | 18 |
| `134` | Mystical Capture Chain | 18 |
| `139` | Blue-eyed Silver Zombie | 18 |
| `143` | Necrolancer the Timelord | 18 |
| `144` | Djinn the Watcher of the Wind | 18 |
| `145` | The Bewitching Phantom Thief | 18 |
| `147` | Monster Egg | 18 |
| `148` | The Shadow Who Controls the Dark | 18 |
| `155` | Larvas | 18 |
| `156` | Hard Armor | 18 |
| `158` | Man Eater | 18 |
| `160` | M-warrior #1 | 18 |
| `161` | M-warrior #2 | 18 |
| `173` | Dark Prisoner | 18 |
| `175` | Ancient Brain | 18 |
| `176` | Fire Eye | 18 |
| `177` | Monsturtle | 18 |
| `178` | Claw Reacher | 18 |
| `180` | Arlownay | 18 |
| `183` | Lucky Trinket | 18 |
| `184` | Genin | 18 |
| `187` | Gate Deeg | 18 |
| `188` | Synchar | 18 |
| `189` | Fusionist | 18 |
| `190` | Akakieisu | 18 |
| `195` | Doron | 18 |
| `199` | Penguin Knight | 18 |
| `203` | Phantom Ghost | 18 |
| `205` | Dorover | 18 |
| `206` | Twin Long Rods #1 | 18 |
| `208` | Petit Angel | 18 |
| `209` | Winged Cleaver | 18 |
| `215` | Flame Ghost | 18 |
| `218` | Two-mouth Darkruler | 48 |
| `222` | Midnight Fiend | 18 |
| `224` | Trap Master | 18 |
| `226` | Skull Stalker | 18 |
| `232` | Madjinn Gunn | 18 |
| `239` | Vishwar Randi | 18 |
| `240` | The Drdek | 18 |
| `243` | Water Element | 18 |
| `247` | Root Water | 18 |
| `253` | Angelwitch | 18 |
| `264` | Wing Egg Elf | 18 |
| `265` | The Furious Sea King | 18 |
| `266` | Princess of Tsurugi | 18 |
| `267` | Unknown Warrior of Fiend | 18 |
| `271` | Megirus Light | 18 |
| `277` | Gorgon Egg | 18 |
| `282` | Mystical Sheep #2 | 18 |
| `283` | Holograh | 18 |
| `292` | Psychic Kappa | 18 |
| `298` | Wicked Dragon with the Ersatz Head | 18 |
| `331` | Wasteland | 30 |
| `332` | Mountain | 30 |
| `417` | Blast Juggler | 18 |
| `421` | Cyber Commander | 18 |
| `432` | Waterdragon Fairy | 18 |
| `451` | Kanikabuto | 18 |
| `463` | Electric Snake | 18 |
| `476` | Ganigumo | 18 |
| `477` | Alinsection | 18 |
| `478` | Insect Soldiers of the Sky | 18 |
| `479` | Cockroach Knight | 18 |
| `481` | Burglar | 18 |
| `490` | Needle Ball | 18 |
| `503` | Turtle Raccoon | 18 |
| `510` | Laughing Flower | 18 |
| `534` | Minar | 18 |
| `536` | Mechaleon | 18 |
| `538` | Niwatori | 18 |
| `544` | Dharma Cannon | 18 |
| `556` | The Wandering Doomed | 18 |
| `568` | Anthrosaurus | 32 |
| `569` | Drooling Lizard | 18 |
| `573` | Little D | 48 |
| `585` | Mechanical Snail | 18 |
| `590` | Beaked Snake | 18 |
| `604` | Obese Marmot of Nefariousness | 18 |
| `605` | Liquid Beast | 18 |
| `606` | Twin Long Rods 2 | 18 |

### sa-pow (103 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `005` | Ryu-kishin | 18 |
| `008` | Mushroom Man | 18 |
| `011` | Sword Arm of Dragon | 80 |
| `019` | Right Arm of the Forbidden One | 6 |
| `029` | Mountain Warrior | 18 |
| `032` | Two-headed King Rex | 66 |
| `045` | Oscillo Hero #2 | 18 |
| `047` | Torike | 18 |
| `048` | Sangan | 18 |
| `059` | Mammoth Graveyard | 34 |
| `079` | Megazowler | 80 |
| `080` | Uraby | 64 |
| `081` | Crawling Dragon #2 | 64 |
| `096` | Armored Zombie | 16 |
| `097` | Dragon Zombie | 16 |
| `100` | Battle Warrior | 16 |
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
| `218` | Two-mouth Darkruler | 52 |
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
| `331` | Wasteland | 32 |
| `332` | Mountain | 32 |
| `382` | Rude Kaiser | 2 |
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
| `568` | Anthrosaurus | 32 |
| `569` | Drooling Lizard | 16 |
| `573` | Little D | 52 |
| `585` | Mechanical Snail | 16 |
| `590` | Beaked Snake | 16 |
| `604` | Obese Marmot of Nefariousness | 16 |
| `605` | Liquid Beast | 16 |
| `606` | Twin Long Rods 2 | 16 |

### sa-tec (106 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `005` | Ryu-kishin | 16 |
| `008` | Mushroom Man | 16 |
| `019` | Right Arm of the Forbidden One | 4 |
| `029` | Mountain Warrior | 16 |
| `032` | Two-headed King Rex | 64 |
| `045` | Oscillo Hero #2 | 16 |
| `047` | Torike | 16 |
| `048` | Sangan | 16 |
| `059` | Mammoth Graveyard | 32 |
| `080` | Uraby | 62 |
| `081` | Crawling Dragon #2 | 62 |
| `096` | Armored Zombie | 16 |
| `097` | Dragon Zombie | 16 |
| `100` | Battle Warrior | 16 |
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
| `218` | Two-mouth Darkruler | 52 |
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
| `308` | Beast Fangs | 26 |
| `324` | Invigoration | 26 |
| `326` | Raise Body Heat | 26 |
| `331` | Wasteland | 50 |
| `332` | Mountain | 50 |
| `346` | Ookazi | 24 |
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
| `568` | Anthrosaurus | 30 |
| `569` | Drooling Lizard | 16 |
| `573` | Little D | 52 |
| `585` | Mechanical Snail | 16 |
| `590` | Beaked Snake | 16 |
| `604` | Obese Marmot of Nefariousness | 16 |
| `605` | Liquid Beast | 16 |
| `606` | Twin Long Rods 2 | 16 |
| `682` | Eatgaboon | 24 |
| `683` | Bear Trap | 24 |

## Comportamento e perfil de IA

O pool é temático de Zombie, Rock e Dinosaur, com Wasteland como terreno dominante e armadilhas/magias de suporte. O estilo observável é jogar Wasteland e atacar com monstros reforçados. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":true,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. A única alteração é `playsFieldSpells: true`: a amostra canônica contém Wasteland (`331`) ×3, um terreno do próprio pool; a IA pode jogá-lo quando as regras e a prioridade de ações existentes permitirem.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original; Revival of Skeleton Rider (ritual) fica inerte no motor atual; as armadilhas (Bad Reaction to Simochi, Fake Trap) dependem do suporte de armadilhas existente. A dificuldade não modifica essas regras.

### Partida observada

Teste de integração com motor real e catálogo selado: seed `2`, pausa zero, jogador com os 14 monstros de menor ataque (até três cópias, 40 cartas), passando fases.

| Critério | Resultado |
|---|---|
| Início | `in_progress` |
| Ações recusadas / incidentes | 0 / 0 |
| Ações da CPU | 32 |
| Maior sequência da CPU num turno | 9 |
| Invocações / ataques | 4 / 4 |
| Retorno ao jogador | Sim, antes de 100 ações |
| Desfecho do motor | `decisive`, `P2`, `lp_depleted` |

Nenhuma rendição ou resultado artificial foi usado.

## Fontes e reprodução

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 27`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=27 --id=desert-mage --difficulty=medium
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
