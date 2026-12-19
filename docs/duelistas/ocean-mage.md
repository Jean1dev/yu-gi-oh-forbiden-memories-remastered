# Ocean Mage

> Fonte de dados: `packages/data/data/duelists/ocean-mage.json` · Entrada no roster: `ocean-mage`

| Campo | Valor |
|---|---|
| Id no FM | 21 |
| Mão no original | 14 cartas (contexto histórico) |
| Dificuldade | `medium` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/ocean-mage.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Ocean Mage (id 21) é o primeiro dos magos elementais no `duelistinfo`, antes de High Mage Secmeton. É uma variante única. A dificuldade `medium` segue: (1) a posição como mago elemental, o mesmo patamar de Forest Mage e Meadow Mage (`medium`); (2) `HandSize = 14`, igual a eles; (3) o pool — Umi (160/2048) e Eternal Draught (120) como cartas mais pesadas, com Kairyu-shin, Akihiron, Roaring Ocean Snake e Man-eating Black Shark (1700–2100) em peso 48.

`medium` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 14` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #53 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura encapuzada de manto azul-petróleo com broche em onda e cajado de orbe ciano, diante do mar noturno sob lua cheia — tema do Umi do seu pool. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Ocean Mage original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/ocean-mage.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

87 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `051` | Armored Lizard | Reptile 1500/1200 | 16 |
| `060` | Great White | Fish 1600/800 | 8 |
| `070` | Fiend Kraken | Aqua 1200/1400 | 8 |
| `071` | Jellyfish | Aqua 1200/1500 | 8 |
| `073` | Kairyu-Shin | Sea Serpent 1800/1500 | 48 |
| `076` | Krokodilus | Reptile 1100/1200 | 8 |
| `077` | Grappler | Reptile 1300/1200 | 8 |
| `089` | Catapult Turtle | Aqua 1000/2000 | 40 |
| `131` | Octoberser | Aqua 1600/1400 | 48 |
| `140` | Toad Master | Aqua 1000/1000 | 8 |
| `150` | Akihiron | Aqua 1700/1400 | 48 |
| `177` | Monsturtle | Aqua 800/1000 | 2 |
| `193` | Turtle Tiger | Aqua 1000/1500 | 8 |
| `196` | Arma Knight | Aqua 1000/1200 | 8 |
| `199` | Penguin Knight | Aqua 900/800 | 2 |
| `205` | Dorover | Aqua 900/800 | 2 |
| `206` | Twin Long Rods #1 | Aqua 900/700 | 2 |
| `223` | Roaring Ocean Snake | Aqua 2100/1800 | 48 |
| `230` | Rare Fish | Fish 1500/1200 | 16 |
| `243` | Water Element | Aqua 900/700 | 2 |
| `247` | Root Water | Fish 900/800 | 2 |
| `249` | Water Omotics | Aqua 1400/1200 | 16 |
| `251` | Enchanting Mermaid | Fish 1200/900 | 8 |
| `258` | Beastking of the Swamps | Aqua 1000/1100 | 8 |
| `270` | Wetha | Aqua 1000/900 | 2 |
| `334` | Umi | magica | 160 |
| `348` | Swords of Revealing Light | magica | 48 |
| `353` | Takriminos | Sea Serpent 1500/1200 | 16 |
| `361` | Flying Penguin | Aqua 1200/1000 | 8 |
| `381` | Toon Alligator | Reptile 800/1600 | 8 |
| `400` | Emperor of the Land and Sea | Reptile 1800/1500 | 48 |
| `425` | Thunder Dragon | Thunder 1600/1500 | 48 |
| `430` | Water Magician | Spellcaster 1400/1000 | 8 |
| `431` | Ice Water | Aqua 1150/900 | 8 |
| `432` | Waterdragon Fairy | Aqua 1100/700 | 2 |
| `435` | Water Girl | Aqua 1250/1000 | 8 |
| `436` | White Dolphin | Fish 500/400 | 48 |
| `437` | Deepsea Shark | Fish 1900/1600 | 48 |
| `439` | Bottom Dweller | Fish 1650/1700 | 48 |
| `440` | 7 Colored Fish | Fish 1800/800 | 16 |
| `441` | Mech Bass | Machine 1800/1500 | 48 |
| `443` | Sea King Dragon | Sea Serpent 2000/1700 | 48 |
| `445` | Guardian of the Sea | Aqua 1300/1000 | 8 |
| `446` | Aqua Snake | Aqua 1050/900 | 2 |
| `447` | Giant Red Seasnake | Aqua 1800/800 | 16 |
| `448` | Spike Seadra | Sea Serpent 1600/1300 | 16 |
| `449` | 30,000-Year White Turtle | Aqua 1250/2100 | 48 |
| `450` | Kappa Avenger | Aqua 1200/900 | 8 |
| `458` | Kaminari Attack | Thunder 1900/1400 | 48 |
| `459` | Tripwire Beast | Thunder 1200/1300 | 8 |
| `460` | Bolt Escargot | Thunder 1400/1500 | 16 |
| `461` | Bolt Penguin | Thunder 1100/800 | 8 |
| `462` | The Immortal of Thunder | Thunder 1500/1300 | 16 |
| `463` | Electric Snake | Thunder 800/900 | 6 |
| `474` | Sea Kamen | Aqua 1100/1300 | 8 |
| `494` | Rainbow Marine Mermaid | Fish 1550/1700 | 48 |
| `497` | Yado Karu | Aqua 900/1700 | 16 |
| `503` | Turtle Raccoon | Aqua 700/900 | 8 |
| `507` | Crazy Fish | Fish 1600/1200 | 16 |
| `518` | Boulder Tortoise | Aqua 1450/2200 | 48 |
| `519` | Fire Kraken | Aqua 1600/1500 | 48 |
| `520` | Turtle Bird | Aqua 1900/1700 | 48 |
| `542` | Misairuzame | Fish 1400/1600 | 48 |
| `543` | Tongyo | Fish 1350/800 | 8 |
| `546` | Wow Warrior | Fish 1250/900 | 8 |
| `550` | Behegon | Aqua 1350/1000 | 8 |
| `565` | Man-eating Black Shark | Fish 2100/1300 | 48 |
| `566` | Yormungarde | Reptile 1200/900 | 8 |
| `569` | Drooling Lizard | Reptile 900/800 | 8 |
| `583` | Weather Report | Aqua 950/1500 | 8 |
| `590` | Beaked Snake | Reptile 800/900 | 8 |
| `593` | Giant Turtle Who Feeds on Flames | Aqua 1400/1800 | 48 |
| `599` | Violent Rain | Aqua 1550/800 | 8 |
| `605` | Liquid Beast | Aqua 950/800 | 8 |
| `610` | Electric Lizard | Thunder 850/800 | 48 |
| `615` | Armored Starfish | Aqua 850/1400 | 8 |
| `617` | Marine Beast | Fish 1700/1600 | 48 |
| `624` | High Tide Gyojin | Aqua 1650/1300 | 16 |
| `625` | Fairy of the Fountain | Aqua 1600/1100 | 16 |
| `626` | Amazon of the Seas | Fish 1300/1400 | 16 |
| `630` | Ancient Lizard Warrior | Reptile 1400/1100 | 8 |
| `634` | Night Lizard | Aqua 1150/1300 | 8 |
| `639` | Amphibious Bugroth | Aqua 1850/1300 | 48 |
| `646` | Gruesome Goo | Aqua 1300/700 | 8 |
| `647` | Hyosube | Aqua 1500/900 | 8 |
| `664` | Eternal Draught | magica | 120 |
| `700` | Fortress Whale's Oath | ritual | 48 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 27 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Man-eating Black Shark (2100) ×3, Roaring Ocean Snake (2100) ×2, Amphibious Bugroth (1850) ×1, e Umi (`334`) ×2 entra como terreno. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `051` | Armored Lizard | Reptile 1500/1200 |
| 2 | `070` | Fiend Kraken | Aqua 1200/1400 |
| 1 | `073` | Kairyu-Shin | Sea Serpent 1800/1500 |
| 1 | `089` | Catapult Turtle | Aqua 1000/2000 |
| 2 | `223` | Roaring Ocean Snake | Aqua 2100/1800 |
| 1 | `230` | Rare Fish | Fish 1500/1200 |
| 1 | `249` | Water Omotics | Aqua 1400/1200 |
| 2 | `334` | Umi | magica |
| 1 | `400` | Emperor of the Land and Sea | Reptile 1800/1500 |
| 1 | `425` | Thunder Dragon | Thunder 1600/1500 |
| 1 | `430` | Water Magician | Spellcaster 1400/1000 |
| 3 | `436` | White Dolphin | Fish 500/400 |
| 1 | `440` | 7 Colored Fish | Fish 1800/800 |
| 2 | `441` | Mech Bass | Machine 1800/1500 |
| 1 | `445` | Guardian of the Sea | Aqua 1300/1000 |
| 1 | `448` | Spike Seadra | Sea Serpent 1600/1300 |
| 2 | `503` | Turtle Raccoon | Aqua 700/900 |
| 1 | `518` | Boulder Tortoise | Aqua 1450/2200 |
| 1 | `543` | Tongyo | Fish 1350/800 |
| 1 | `546` | Wow Warrior | Fish 1250/900 |
| 3 | `565` | Man-eating Black Shark | Fish 2100/1300 |
| 1 | `593` | Giant Turtle Who Feeds on Flames | Aqua 1400/1800 |
| 1 | `626` | Amazon of the Seas | Fish 1300/1400 |
| 1 | `630` | Ancient Lizard Warrior | Reptile 1400/1100 |
| 1 | `639` | Amphibious Bugroth | Aqua 1850/1300 |
| 3 | `664` | Eternal Draught | magica |
| 3 | `700` | Fortress Whale's Oath | ritual |

32 monstros, 5 mágicas e 3 rituais, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (112 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `005` | Ryu-kishin | 12 |
| `008` | Mushroom Man | 12 |
| `020` | Left Arm of the Forbidden One | 6 |
| `029` | Mountain Warrior | 12 |
| `045` | Oscillo Hero #2 | 12 |
| `048` | Sangan | 12 |
| `050` | Basic Insect | 12 |
| `070` | Fiend Kraken | 56 |
| `071` | Jellyfish | 56 |
| `077` | Grappler | 24 |
| `096` | Armored Zombie | 12 |
| `097` | Dragon Zombie | 12 |
| `098` | Clown Zombie | 12 |
| `101` | Wings of Wicked Flame | 12 |
| `107` | Kageningen | 12 |
| `108` | Graveyard and the Hand of Invitation | 12 |
| `122` | Yamatano Dragon Scroll | 12 |
| `129` | Nemuriko | 12 |
| `134` | Mystical Capture Chain | 12 |
| `135` | Fiend's Hand | 12 |
| `139` | Blue-eyed Silver Zombie | 12 |
| `140` | Toad Master | 24 |
| `144` | Djinn the Watcher of the Wind | 12 |
| `145` | The Bewitching Phantom Thief | 12 |
| `147` | Monster Egg | 12 |
| `148` | The Shadow Who Controls the Dark | 12 |
| `152` | The Melting Red Shadow | 38 |
| `154` | Fire Reaper | 12 |
| `156` | Hard Armor | 12 |
| `157` | Firegrass | 12 |
| `158` | Man Eater | 12 |
| `159` | Dig Beak | 12 |
| `160` | M-warrior #1 | 12 |
| `161` | M-warrior #2 | 12 |
| `173` | Dark Prisoner | 12 |
| `176` | Fire Eye | 12 |
| `177` | Monsturtle | 24 |
| `179` | Phantom Dewan | 12 |
| `182` | Masked Clown | 12 |
| `183` | Lucky Trinket | 12 |
| `184` | Genin | 12 |
| `187` | Gate Deeg | 12 |
| `189` | Fusionist | 12 |
| `191` | LALA Li-oon | 12 |
| `193` | Turtle Tiger | 24 |
| `195` | Doron | 12 |
| `196` | Arma Knight | 24 |
| `198` | Happy Lover | 12 |
| `199` | Penguin Knight | 24 |
| `200` | Petit Dragon | 12 |
| `203` | Phantom Ghost | 12 |
| `205` | Dorover | 24 |
| `206` | Twin Long Rods #1 | 38 |
| `208` | Petit Angel | 12 |
| `209` | Winged Cleaver | 12 |
| `211` | Kaminarikozou | 12 |
| `212` | Meotoko | 12 |
| `214` | Kagemusha of the Blue Flame | 12 |
| `218` | Two-mouth Darkruler | 12 |
| `222` | Midnight Fiend | 12 |
| `224` | Trap Master | 12 |
| `227` | Hitodenchak | 38 |
| `229` | Hourglass of Life | 12 |
| `230` | Rare Fish | 24 |
| `232` | Madjinn Gunn | 12 |
| `239` | Vishwar Randi | 12 |
| `240` | The Drdek | 12 |
| `242` | Candle of Fate | 12 |
| `243` | Water Element | 40 |
| `245` | Meda Bat | 12 |
| `247` | Root Water | 24 |
| `251` | Enchanting Mermaid | 24 |
| `254` | Embryonic Beast | 12 |
| `258` | Beastking of the Swamps | 24 |
| `261` | Wicked Mirror | 12 |
| `265` | The Furious Sea King | 40 |
| `266` | Princess of Tsurugi | 12 |
| `267` | Unknown Warrior of Fiend | 12 |
| `268` | Sectarian of Secrets | 12 |
| `270` | Wetha | 24 |
| `271` | Megirus Light | 12 |
| `277` | Gorgon Egg | 12 |
| `285` | Serpent Marauder | 40 |
| `292` | Psychic Kappa | 40 |
| `334` | Umi | 30 |
| `420` | Cyber-Stein | 12 |
| `421` | Cyber Commander | 12 |
| `432` | Waterdragon Fairy | 24 |
| `446` | Aqua Snake | 26 |
| `451` | Kanikabuto | 40 |
| `452` | Zarigun | 40 |
| `476` | Ganigumo | 12 |
| `490` | Needle Ball | 12 |
| `492` | Hoshiningen | 12 |
| `503` | Turtle Raccoon | 40 |
| `506` | Gale Dogra | 12 |
| `510` | Laughing Flower | 12 |
| `524` | Star Boy | 24 |
| `534` | Minar | 12 |
| `536` | Mechaleon | 40 |
| `540` | Skelengel | 12 |
| `544` | Dharma Cannon | 12 |
| `549` | Frog the Jam | 40 |
| `556` | The Wandering Doomed | 12 |
| `569` | Drooling Lizard | 24 |
| `590` | Beaked Snake | 24 |
| `591` | Morphing Jar | 12 |
| `602` | Penguin Soldier | 40 |
| `604` | Obese Marmot of Nefariousness | 12 |
| `605` | Liquid Beast | 24 |
| `606` | Twin Long Rods 2 | 40 |
| `609` | Bladefly | 12 |

### sa-pow (120 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `005` | Ryu-kishin | 12 |
| `008` | Mushroom Man | 12 |
| `020` | Left Arm of the Forbidden One | 6 |
| `029` | Mountain Warrior | 12 |
| `045` | Oscillo Hero #2 | 12 |
| `048` | Sangan | 12 |
| `050` | Basic Insect | 12 |
| `070` | Fiend Kraken | 52 |
| `071` | Jellyfish | 52 |
| `073` | Kairyu-Shin | 52 |
| `077` | Grappler | 24 |
| `089` | Catapult Turtle | 24 |
| `096` | Armored Zombie | 12 |
| `097` | Dragon Zombie | 12 |
| `098` | Clown Zombie | 12 |
| `101` | Wings of Wicked Flame | 12 |
| `107` | Kageningen | 12 |
| `108` | Graveyard and the Hand of Invitation | 12 |
| `122` | Yamatano Dragon Scroll | 12 |
| `129` | Nemuriko | 12 |
| `131` | Octoberser | 26 |
| `134` | Mystical Capture Chain | 12 |
| `135` | Fiend's Hand | 12 |
| `139` | Blue-eyed Silver Zombie | 12 |
| `140` | Toad Master | 24 |
| `144` | Djinn the Watcher of the Wind | 12 |
| `145` | The Bewitching Phantom Thief | 12 |
| `147` | Monster Egg | 12 |
| `148` | The Shadow Who Controls the Dark | 12 |
| `150` | Akihiron | 26 |
| `152` | The Melting Red Shadow | 34 |
| `154` | Fire Reaper | 12 |
| `156` | Hard Armor | 12 |
| `157` | Firegrass | 12 |
| `158` | Man Eater | 12 |
| `159` | Dig Beak | 12 |
| `160` | M-warrior #1 | 12 |
| `161` | M-warrior #2 | 12 |
| `173` | Dark Prisoner | 12 |
| `176` | Fire Eye | 12 |
| `177` | Monsturtle | 24 |
| `179` | Phantom Dewan | 12 |
| `182` | Masked Clown | 12 |
| `183` | Lucky Trinket | 12 |
| `184` | Genin | 12 |
| `187` | Gate Deeg | 10 |
| `189` | Fusionist | 10 |
| `191` | LALA Li-oon | 10 |
| `193` | Turtle Tiger | 22 |
| `195` | Doron | 10 |
| `196` | Arma Knight | 22 |
| `198` | Happy Lover | 10 |
| `199` | Penguin Knight | 22 |
| `200` | Petit Dragon | 10 |
| `203` | Phantom Ghost | 10 |
| `205` | Dorover | 22 |
| `206` | Twin Long Rods #1 | 34 |
| `208` | Petit Angel | 10 |
| `209` | Winged Cleaver | 10 |
| `211` | Kaminarikozou | 10 |
| `212` | Meotoko | 10 |
| `214` | Kagemusha of the Blue Flame | 10 |
| `218` | Two-mouth Darkruler | 10 |
| `222` | Midnight Fiend | 10 |
| `223` | Roaring Ocean Snake | 24 |
| `224` | Trap Master | 10 |
| `227` | Hitodenchak | 34 |
| `229` | Hourglass of Life | 10 |
| `230` | Rare Fish | 22 |
| `232` | Madjinn Gunn | 10 |
| `239` | Vishwar Randi | 10 |
| `240` | The Drdek | 10 |
| `242` | Candle of Fate | 10 |
| `243` | Water Element | 34 |
| `245` | Meda Bat | 10 |
| `247` | Root Water | 22 |
| `251` | Enchanting Mermaid | 22 |
| `254` | Embryonic Beast | 10 |
| `258` | Beastking of the Swamps | 22 |
| `261` | Wicked Mirror | 10 |
| `265` | The Furious Sea King | 34 |
| `266` | Princess of Tsurugi | 10 |
| `267` | Unknown Warrior of Fiend | 10 |
| `268` | Sectarian of Secrets | 10 |
| `270` | Wetha | 22 |
| `271` | Megirus Light | 10 |
| `277` | Gorgon Egg | 10 |
| `285` | Serpent Marauder | 34 |
| `292` | Psychic Kappa | 34 |
| `334` | Umi | 30 |
| `400` | Emperor of the Land and Sea | 24 |
| `420` | Cyber-Stein | 10 |
| `421` | Cyber Commander | 10 |
| `432` | Waterdragon Fairy | 22 |
| `442` | Aqua Dragon | 2 |
| `443` | Sea King Dragon | 24 |
| `446` | Aqua Snake | 22 |
| `451` | Kanikabuto | 34 |
| `452` | Zarigun | 34 |
| `476` | Ganigumo | 10 |
| `490` | Needle Ball | 10 |
| `492` | Hoshiningen | 10 |
| `503` | Turtle Raccoon | 34 |
| `506` | Gale Dogra | 10 |
| `510` | Laughing Flower | 10 |
| `524` | Star Boy | 22 |
| `534` | Minar | 10 |
| `536` | Mechaleon | 34 |
| `540` | Skelengel | 10 |
| `544` | Dharma Cannon | 10 |
| `549` | Frog the Jam | 34 |
| `556` | The Wandering Doomed | 10 |
| `569` | Drooling Lizard | 22 |
| `590` | Beaked Snake | 22 |
| `591` | Morphing Jar | 10 |
| `602` | Penguin Soldier | 34 |
| `604` | Obese Marmot of Nefariousness | 10 |
| `605` | Liquid Beast | 22 |
| `606` | Twin Long Rods 2 | 34 |
| `609` | Bladefly | 10 |

### sa-tec (122 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `005` | Ryu-kishin | 12 |
| `008` | Mushroom Man | 12 |
| `020` | Left Arm of the Forbidden One | 6 |
| `029` | Mountain Warrior | 12 |
| `045` | Oscillo Hero #2 | 12 |
| `048` | Sangan | 12 |
| `050` | Basic Insect | 12 |
| `070` | Fiend Kraken | 50 |
| `071` | Jellyfish | 50 |
| `077` | Grappler | 22 |
| `096` | Armored Zombie | 12 |
| `097` | Dragon Zombie | 12 |
| `098` | Clown Zombie | 12 |
| `101` | Wings of Wicked Flame | 12 |
| `107` | Kageningen | 12 |
| `108` | Graveyard and the Hand of Invitation | 12 |
| `122` | Yamatano Dragon Scroll | 12 |
| `129` | Nemuriko | 12 |
| `134` | Mystical Capture Chain | 12 |
| `135` | Fiend's Hand | 12 |
| `139` | Blue-eyed Silver Zombie | 12 |
| `140` | Toad Master | 22 |
| `144` | Djinn the Watcher of the Wind | 12 |
| `145` | The Bewitching Phantom Thief | 12 |
| `147` | Monster Egg | 12 |
| `148` | The Shadow Who Controls the Dark | 12 |
| `152` | The Melting Red Shadow | 36 |
| `154` | Fire Reaper | 12 |
| `156` | Hard Armor | 12 |
| `157` | Firegrass | 12 |
| `158` | Man Eater | 12 |
| `159` | Dig Beak | 12 |
| `160` | M-warrior #1 | 12 |
| `161` | M-warrior #2 | 12 |
| `173` | Dark Prisoner | 12 |
| `176` | Fire Eye | 12 |
| `177` | Monsturtle | 22 |
| `179` | Phantom Dewan | 12 |
| `182` | Masked Clown | 12 |
| `183` | Lucky Trinket | 12 |
| `184` | Genin | 12 |
| `187` | Gate Deeg | 10 |
| `189` | Fusionist | 10 |
| `191` | LALA Li-oon | 10 |
| `193` | Turtle Tiger | 20 |
| `195` | Doron | 10 |
| `196` | Arma Knight | 20 |
| `198` | Happy Lover | 10 |
| `199` | Penguin Knight | 20 |
| `200` | Petit Dragon | 10 |
| `203` | Phantom Ghost | 10 |
| `205` | Dorover | 20 |
| `206` | Twin Long Rods #1 | 34 |
| `208` | Petit Angel | 10 |
| `209` | Winged Cleaver | 10 |
| `211` | Kaminarikozou | 10 |
| `212` | Meotoko | 10 |
| `214` | Kagemusha of the Blue Flame | 10 |
| `218` | Two-mouth Darkruler | 10 |
| `222` | Midnight Fiend | 10 |
| `224` | Trap Master | 10 |
| `227` | Hitodenchak | 34 |
| `229` | Hourglass of Life | 10 |
| `230` | Rare Fish | 20 |
| `232` | Madjinn Gunn | 10 |
| `239` | Vishwar Randi | 10 |
| `240` | The Drdek | 10 |
| `242` | Candle of Fate | 10 |
| `243` | Water Element | 34 |
| `245` | Meda Bat | 10 |
| `247` | Root Water | 20 |
| `251` | Enchanting Mermaid | 20 |
| `254` | Embryonic Beast | 10 |
| `258` | Beastking of the Swamps | 20 |
| `261` | Wicked Mirror | 10 |
| `265` | The Furious Sea King | 34 |
| `266` | Princess of Tsurugi | 10 |
| `267` | Unknown Warrior of Fiend | 10 |
| `268` | Sectarian of Secrets | 10 |
| `270` | Wetha | 20 |
| `271` | Megirus Light | 10 |
| `277` | Gorgon Egg | 10 |
| `285` | Serpent Marauder | 34 |
| `292` | Psychic Kappa | 34 |
| `308` | Beast Fangs | 24 |
| `309` | Steel Shell | 24 |
| `324` | Invigoration | 24 |
| `328` | Power of Kaishin | 24 |
| `334` | Umi | 30 |
| `337` | Raigeki | 36 |
| `346` | Ookazi | 24 |
| `420` | Cyber-Stein | 10 |
| `421` | Cyber Commander | 10 |
| `432` | Waterdragon Fairy | 20 |
| `446` | Aqua Snake | 20 |
| `451` | Kanikabuto | 34 |
| `452` | Zarigun | 34 |
| `476` | Ganigumo | 10 |
| `490` | Needle Ball | 10 |
| `492` | Hoshiningen | 10 |
| `503` | Turtle Raccoon | 34 |
| `506` | Gale Dogra | 10 |
| `510` | Laughing Flower | 10 |
| `524` | Star Boy | 20 |
| `534` | Minar | 10 |
| `536` | Mechaleon | 34 |
| `540` | Skelengel | 10 |
| `544` | Dharma Cannon | 10 |
| `549` | Frog the Jam | 34 |
| `556` | The Wandering Doomed | 10 |
| `569` | Drooling Lizard | 20 |
| `590` | Beaked Snake | 20 |
| `591` | Morphing Jar | 10 |
| `602` | Penguin Soldier | 34 |
| `604` | Obese Marmot of Nefariousness | 10 |
| `605` | Liquid Beast | 20 |
| `606` | Twin Long Rods 2 | 34 |
| `609` | Bladefly | 10 |
| `664` | Eternal Draught | 24 |
| `682` | Eatgaboon | 20 |
| `683` | Bear Trap | 20 |
| `687` | Goblin Fan | 20 |

## Comportamento e perfil de IA

O pool é temático de Aqua, Fish e Thunder, com Umi como terreno dominante. O estilo observável é jogar Umi e atacar com monstros aquáticos reforçados. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":true,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. A única alteração é `playsFieldSpells: true`: a amostra canônica contém Umi (`334`) ×2, um terreno do próprio pool; a IA pode jogá-lo quando as regras e a prioridade de ações existentes permitirem.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original; Fortress Whale's Oath (ritual) fica inerte no motor atual. A dificuldade não modifica essas regras.

### Partida observada

Teste de integração com motor real e catálogo selado: seed `2`, pausa zero, jogador com os 14 monstros de menor ataque (até três cópias, 40 cartas), passando fases.

| Critério | Resultado |
|---|---|
| Início | `in_progress` |
| Ações recusadas / incidentes | 0 / 0 |
| Ações da CPU | 43 |
| Maior sequência da CPU num turno | 11 |
| Invocações / ataques | 5 / 5 |
| Retorno ao jogador | Sim, antes de 100 ações |
| Desfecho do motor | `decisive`, `P2`, `lp_depleted` |

Nenhuma rendição ou resultado artificial foi usado.

## Fontes e reprodução

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 21`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=21 --id=ocean-mage --difficulty=medium
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
