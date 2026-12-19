# Shadi

> Fonte de dados: `packages/data/data/duelists/shadi.json` · Entrada no roster: `shadi`

| Campo | Valor |
|---|---|
| Id no FM | 13 |
| Mão no original | 12 cartas (contexto histórico) |
| Dificuldade | `medium` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/shadi.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Shadi (id 13) segue Bandit Keith no `duelistinfo`. É uma variante única. A dificuldade `medium` segue: (1) a posição no meio da campanha; (2) `HandSize = 12`; (3) o pool — 118 cartas quase todas Aqua de baixo ATK (Turu-Purun, Star Boy e White Dolphin, de 450–550, somam 364/2048), com Umi (48/2048) e picos raros de 1650–1800. O pool é fraco, mas a mão e a posição não justificam `easy`.

`medium` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 12` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #45 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de turbante branco e manto areia com broche em ankh, diante do mar ao crepúsculo, com halo dourado — tema místico do guardião dos itens. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Shadi original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/shadi.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

118 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `016` | Time Wizard | Spellcaster 500/400 | 32 |
| `050` | Basic Insect | Insect 500/700 | 20 |
| `051` | Armored Lizard | Reptile 1500/1200 | 1 |
| `060` | Great White | Fish 1600/800 | 1 |
| `070` | Fiend Kraken | Aqua 1200/1400 | 1 |
| `071` | Jellyfish | Aqua 1200/1500 | 1 |
| `076` | Krokodilus | Reptile 1100/1200 | 1 |
| `077` | Grappler | Reptile 1300/1200 | 1 |
| `104` | Curtain of the Dark Ones | Spellcaster 600/500 | 32 |
| `105` | Tomozaurus | Dinosaur 500/400 | 32 |
| `122` | Yamatano Dragon Scroll | Dragon 900/300 | 20 |
| `130` | Weather Control | Fairy 600/400 | 45 |
| `135` | Fiend's Hand | Zombie 600/600 | 20 |
| `137` | Mystery Hand | Fiend 500/500 | 45 |
| `140` | Toad Master | Aqua 1000/1000 | 1 |
| `152` | The Melting Red Shadow | Aqua 500/700 | 64 |
| `154` | Fire Reaper | Zombie 700/500 | 20 |
| `174` | Hurricail | Spellcaster 900/200 | 32 |
| `177` | Monsturtle | Aqua 800/1000 | 1 |
| `182` | Masked Clown | Warrior 500/700 | 20 |
| `185` | Eyearmor | Warrior 600/500 | 32 |
| `191` | LALA Li-oon | Thunder 600/600 | 20 |
| `193` | Turtle Tiger | Aqua 1000/1500 | 1 |
| `196` | Arma Knight | Aqua 1000/1200 | 1 |
| `197` | Mech Mole Zombie | Zombie 500/400 | 32 |
| `199` | Penguin Knight | Aqua 900/800 | 1 |
| `202` | Air Marmot of Nefariousness | Beast 400/600 | 40 |
| `205` | Dorover | Aqua 900/800 | 1 |
| `206` | Twin Long Rods #1 | Aqua 900/700 | 1 |
| `207` | Droll Bird | Winged Beast 600/500 | 32 |
| `210` | Hinotama Soul | Pyro 600/500 | 32 |
| `214` | Kagemusha of the Blue Flame | Warrior 800/400 | 20 |
| `227` | Hitodenchak | Aqua 600/700 | 16 |
| `230` | Rare Fish | Fish 1500/1200 | 1 |
| `237` | Haniwa | Rock 500/500 | 40 |
| `242` | Candle of Fate | Fiend 600/600 | 20 |
| `243` | Water Element | Aqua 900/700 | 1 |
| `245` | Meda Bat | Fiend 800/400 | 20 |
| `247` | Root Water | Fish 900/800 | 1 |
| `249` | Water Omotics | Aqua 1400/1200 | 1 |
| `251` | Enchanting Mermaid | Fish 1200/900 | 1 |
| `258` | Beastking of the Swamps | Aqua 1000/1100 | 1 |
| `265` | The Furious Sea King | Aqua 800/700 | 1 |
| `268` | Sectarian of Secrets | Spellcaster 700/500 | 20 |
| `270` | Wetha | Aqua 1000/900 | 1 |
| `285` | Serpent Marauder | Reptile 700/600 | 16 |
| `289` | Change Slime | Aqua 400/300 | 16 |
| `292` | Psychic Kappa | Aqua 400/1000 | 4 |
| `309` | Steel Shell | equipamento | 36 |
| `320` | Stop Defense | magica | 36 |
| `334` | Umi | magica | 48 |
| `340` | Goblin's Secret Remedy | magica | 36 |
| `353` | Takriminos | Sea Serpent 1500/1200 | 1 |
| `361` | Flying Penguin | Aqua 1200/1000 | 1 |
| `381` | Toon Alligator | Reptile 800/1600 | 1 |
| `393` | Zone Eater | Aqua 250/200 | 1 |
| `398` | Ooguchi | Aqua 300/250 | 1 |
| `410` | Mechanical Spider | Machine 400/500 | 32 |
| `420` | Cyber-Stein | Machine 700/500 | 20 |
| `422` | Jinzo #7 | Machine 500/400 | 32 |
| `430` | Water Magician | Spellcaster 1400/1000 | 1 |
| `431` | Ice Water | Aqua 1150/900 | 1 |
| `432` | Waterdragon Fairy | Aqua 1100/700 | 1 |
| `435` | Water Girl | Aqua 1250/1000 | 1 |
| `436` | White Dolphin | Fish 500/400 | 100 |
| `440` | 7 Colored Fish | Fish 1800/800 | 1 |
| `444` | Turu-Purun | Aqua 450/500 | 132 |
| `445` | Guardian of the Sea | Aqua 1300/1000 | 1 |
| `446` | Aqua Snake | Aqua 1050/900 | 1 |
| `447` | Giant Red Seasnake | Aqua 1800/800 | 1 |
| `448` | Spike Seadra | Sea Serpent 1600/1300 | 1 |
| `450` | Kappa Avenger | Aqua 1200/900 | 1 |
| `451` | Kanikabuto | Aqua 650/900 | 1 |
| `452` | Zarigun | Aqua 600/700 | 16 |
| `474` | Sea Kamen | Aqua 1100/1300 | 1 |
| `475` | Sinister Serpent | Reptile 300/250 | 1 |
| `484` | Ameba | Aqua 300/350 | 10 |
| `485` | Korogashi | Insect 550/400 | 40 |
| `486` | Boo Koo | Spellcaster 650/500 | 30 |
| `488` | Rainbow Flower | Plant 400/500 | 32 |
| `492` | Hoshiningen | Fairy 500/700 | 20 |
| `497` | Yado Karu | Aqua 900/1700 | 1 |
| `501` | Man-eater Bug | Insect 450/600 | 40 |
| `503` | Turtle Raccoon | Aqua 700/900 | 1 |
| `507` | Crazy Fish | Fish 1600/1200 | 1 |
| `516` | Muka Muka | Rock 600/300 | 32 |
| `524` | Star Boy | Aqua 550/500 | 132 |
| `536` | Mechaleon | Reptile 800/600 | 4 |
| `541` | Hane-Hane | Beast 450/500 | 40 |
| `543` | Tongyo | Fish 1350/800 | 1 |
| `546` | Wow Warrior | Fish 1250/900 | 1 |
| `549` | Frog the Jam | Aqua 700/500 | 64 |
| `550` | Behegon | Aqua 1350/1000 | 1 |
| `558` | Pot the Trick | Rock 400/400 | 20 |
| `563` | Wretched Ghost of the Attic | Fiend 550/400 | 40 |
| `566` | Yormungarde | Reptile 1200/900 | 1 |
| `569` | Drooling Lizard | Reptile 900/800 | 1 |
| `579` | Abyss Flower | Plant 750/400 | 30 |
| `583` | Weather Report | Aqua 950/1500 | 1 |
| `589` | Tentacle Plant | Plant 500/600 | 32 |
| `590` | Beaked Snake | Reptile 800/900 | 1 |
| `598` | Little Chimera | Beast 600/550 | 30 |
| `599` | Violent Rain | Aqua 1550/800 | 1 |
| `602` | Penguin Soldier | Aqua 750/500 | 30 |
| `605` | Liquid Beast | Aqua 950/800 | 1 |
| `606` | Twin Long Rods 2 | Aqua 850/700 | 1 |
| `611` | Hiro's Shadow Scout | Fiend 650/500 | 30 |
| `615` | Armored Starfish | Aqua 850/1400 | 1 |
| `624` | High Tide Gyojin | Aqua 1650/1300 | 1 |
| `625` | Fairy of the Fountain | Aqua 1600/1100 | 1 |
| `626` | Amazon of the Seas | Fish 1300/1400 | 1 |
| `628` | Witch's Apprentice | Spellcaster 550/500 | 40 |
| `630` | Ancient Lizard Warrior | Reptile 1400/1100 | 1 |
| `634` | Night Lizard | Aqua 1150/1300 | 1 |
| `644` | Flame Viper | Pyro 400/450 | 30 |
| `646` | Gruesome Goo | Aqua 1300/700 | 1 |
| `647` | Hyosube | Aqua 1500/900 | 1 |
| `655` | Cursebreaker | magica | 32 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 30 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Hurricail (900) ×1, Abyss Flower (750) ×2, Penguin Soldier (750) ×1, e Umi (`334`) ×1 entra como terreno. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 3 | `016` | Time Wizard | Spellcaster 500/400 |
| 1 | `104` | Curtain of the Dark Ones | Spellcaster 600/500 |
| 1 | `105` | Tomozaurus | Dinosaur 500/400 |
| 2 | `152` | The Melting Red Shadow | Aqua 500/700 |
| 1 | `154` | Fire Reaper | Zombie 700/500 |
| 1 | `174` | Hurricail | Spellcaster 900/200 |
| 1 | `197` | Mech Mole Zombie | Zombie 500/400 |
| 2 | `202` | Air Marmot of Nefariousness | Beast 400/600 |
| 1 | `227` | Hitodenchak | Aqua 600/700 |
| 1 | `242` | Candle of Fate | Fiend 600/600 |
| 1 | `268` | Sectarian of Secrets | Spellcaster 700/500 |
| 1 | `289` | Change Slime | Aqua 400/300 |
| 2 | `309` | Steel Shell | equipamento |
| 1 | `334` | Umi | magica |
| 2 | `340` | Goblin's Secret Remedy | magica |
| 1 | `410` | Mechanical Spider | Machine 400/500 |
| 1 | `422` | Jinzo #7 | Machine 500/400 |
| 1 | `436` | White Dolphin | Fish 500/400 |
| 1 | `452` | Zarigun | Aqua 600/700 |
| 1 | `475` | Sinister Serpent | Reptile 300/250 |
| 1 | `486` | Boo Koo | Spellcaster 650/500 |
| 3 | `524` | Star Boy | Aqua 550/500 |
| 1 | `541` | Hane-Hane | Beast 450/500 |
| 2 | `579` | Abyss Flower | Plant 750/400 |
| 1 | `598` | Little Chimera | Beast 600/550 |
| 1 | `602` | Penguin Soldier | Aqua 750/500 |
| 1 | `611` | Hiro's Shadow Scout | Fiend 650/500 |
| 1 | `628` | Witch's Apprentice | Spellcaster 550/500 |
| 1 | `644` | Flame Viper | Pyro 400/450 |
| 2 | `655` | Cursebreaker | magica |

33 monstros, 5 mágicas e 2 equipamentos, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (114 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `005` | Ryu-kishin | 12 |
| `008` | Mushroom Man | 12 |
| `020` | Left Arm of the Forbidden One | 8 |
| `029` | Mountain Warrior | 12 |
| `045` | Oscillo Hero #2 | 12 |
| `048` | Sangan | 12 |
| `050` | Basic Insect | 12 |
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
| `144` | Djinn the Watcher of the Wind | 12 |
| `145` | The Bewitching Phantom Thief | 12 |
| `147` | Monster Egg | 12 |
| `148` | The Shadow Who Controls the Dark | 12 |
| `152` | The Melting Red Shadow | 44 |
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
| `195` | Doron | 12 |
| `198` | Happy Lover | 12 |
| `199` | Penguin Knight | 20 |
| `200` | Petit Dragon | 12 |
| `203` | Phantom Ghost | 12 |
| `205` | Dorover | 20 |
| `206` | Twin Long Rods #1 | 44 |
| `208` | Petit Angel | 12 |
| `209` | Winged Cleaver | 12 |
| `211` | Kaminarikozou | 12 |
| `212` | Meotoko | 12 |
| `214` | Kagemusha of the Blue Flame | 12 |
| `218` | Two-mouth Darkruler | 12 |
| `222` | Midnight Fiend | 12 |
| `224` | Trap Master | 12 |
| `227` | Hitodenchak | 44 |
| `229` | Hourglass of Life | 12 |
| `232` | Madjinn Gunn | 12 |
| `239` | Vishwar Randi | 12 |
| `240` | The Drdek | 12 |
| `242` | Candle of Fate | 12 |
| `243` | Water Element | 44 |
| `245` | Meda Bat | 12 |
| `247` | Root Water | 22 |
| `254` | Embryonic Beast | 12 |
| `261` | Wicked Mirror | 12 |
| `265` | The Furious Sea King | 44 |
| `266` | Princess of Tsurugi | 12 |
| `267` | Unknown Warrior of Fiend | 12 |
| `268` | Sectarian of Secrets | 12 |
| `270` | Wetha | 28 |
| `271` | Megirus Light | 12 |
| `277` | Gorgon Egg | 12 |
| `285` | Serpent Marauder | 44 |
| `289` | Change Slime | 20 |
| `292` | Psychic Kappa | 44 |
| `300` | Kurama | 12 |
| `308` | Beast Fangs | 20 |
| `328` | Power of Kaishin | 20 |
| `334` | Umi | 44 |
| `393` | Zone Eater | 20 |
| `398` | Ooguchi | 22 |
| `420` | Cyber-Stein | 12 |
| `421` | Cyber Commander | 12 |
| `432` | Waterdragon Fairy | 22 |
| `436` | White Dolphin | 22 |
| `444` | Turu-Purun | 22 |
| `446` | Aqua Snake | 22 |
| `451` | Kanikabuto | 44 |
| `452` | Zarigun | 44 |
| `475` | Sinister Serpent | 22 |
| `476` | Ganigumo | 12 |
| `484` | Ameba | 22 |
| `490` | Needle Ball | 12 |
| `492` | Hoshiningen | 12 |
| `503` | Turtle Raccoon | 44 |
| `506` | Gale Dogra | 12 |
| `510` | Laughing Flower | 12 |
| `524` | Star Boy | 22 |
| `534` | Minar | 12 |
| `536` | Mechaleon | 44 |
| `540` | Skelengel | 12 |
| `544` | Dharma Cannon | 12 |
| `549` | Frog the Jam | 44 |
| `556` | The Wandering Doomed | 12 |
| `569` | Drooling Lizard | 22 |
| `590` | Beaked Snake | 22 |
| `591` | Morphing Jar | 12 |
| `602` | Penguin Soldier | 44 |
| `604` | Obese Marmot of Nefariousness | 12 |
| `605` | Liquid Beast | 22 |
| `606` | Twin Long Rods 2 | 44 |
| `609` | Bladefly | 12 |
| `682` | Eatgaboon | 20 |

### sa-pow (120 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `005` | Ryu-kishin | 10 |
| `008` | Mushroom Man | 12 |
| `020` | Left Arm of the Forbidden One | 8 |
| `029` | Mountain Warrior | 10 |
| `045` | Oscillo Hero #2 | 10 |
| `048` | Sangan | 10 |
| `050` | Basic Insect | 10 |
| `070` | Fiend Kraken | 54 |
| `071` | Jellyfish | 54 |
| `077` | Grappler | 24 |
| `096` | Armored Zombie | 10 |
| `097` | Dragon Zombie | 10 |
| `098` | Clown Zombie | 10 |
| `101` | Wings of Wicked Flame | 10 |
| `107` | Kageningen | 12 |
| `108` | Graveyard and the Hand of Invitation | 12 |
| `122` | Yamatano Dragon Scroll | 12 |
| `129` | Nemuriko | 12 |
| `134` | Mystical Capture Chain | 12 |
| `135` | Fiend's Hand | 12 |
| `139` | Blue-eyed Silver Zombie | 12 |
| `140` | Toad Master | 32 |
| `144` | Djinn the Watcher of the Wind | 12 |
| `145` | The Bewitching Phantom Thief | 12 |
| `147` | Monster Egg | 12 |
| `148` | The Shadow Who Controls the Dark | 12 |
| `152` | The Melting Red Shadow | 42 |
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
| `199` | Penguin Knight | 20 |
| `200` | Petit Dragon | 12 |
| `203` | Phantom Ghost | 12 |
| `205` | Dorover | 20 |
| `206` | Twin Long Rods #1 | 32 |
| `208` | Petit Angel | 12 |
| `209` | Winged Cleaver | 12 |
| `211` | Kaminarikozou | 12 |
| `212` | Meotoko | 12 |
| `214` | Kagemusha of the Blue Flame | 12 |
| `218` | Two-mouth Darkruler | 12 |
| `222` | Midnight Fiend | 12 |
| `224` | Trap Master | 12 |
| `227` | Hitodenchak | 32 |
| `229` | Hourglass of Life | 12 |
| `230` | Rare Fish | 24 |
| `232` | Madjinn Gunn | 12 |
| `239` | Vishwar Randi | 12 |
| `240` | The Drdek | 12 |
| `242` | Candle of Fate | 12 |
| `243` | Water Element | 32 |
| `245` | Meda Bat | 12 |
| `247` | Root Water | 20 |
| `251` | Enchanting Mermaid | 24 |
| `254` | Embryonic Beast | 12 |
| `258` | Beastking of the Swamps | 24 |
| `261` | Wicked Mirror | 12 |
| `265` | The Furious Sea King | 32 |
| `266` | Princess of Tsurugi | 12 |
| `267` | Unknown Warrior of Fiend | 12 |
| `268` | Sectarian of Secrets | 12 |
| `270` | Wetha | 20 |
| `271` | Megirus Light | 12 |
| `277` | Gorgon Egg | 12 |
| `285` | Serpent Marauder | 32 |
| `289` | Change Slime | 20 |
| `292` | Psychic Kappa | 32 |
| `300` | Kurama | 12 |
| `334` | Umi | 28 |
| `393` | Zone Eater | 20 |
| `398` | Ooguchi | 20 |
| `420` | Cyber-Stein | 12 |
| `421` | Cyber Commander | 12 |
| `432` | Waterdragon Fairy | 20 |
| `436` | White Dolphin | 20 |
| `444` | Turu-Purun | 20 |
| `446` | Aqua Snake | 20 |
| `451` | Kanikabuto | 32 |
| `452` | Zarigun | 32 |
| `475` | Sinister Serpent | 20 |
| `476` | Ganigumo | 12 |
| `484` | Ameba | 20 |
| `490` | Needle Ball | 12 |
| `492` | Hoshiningen | 12 |
| `503` | Turtle Raccoon | 32 |
| `506` | Gale Dogra | 12 |
| `510` | Laughing Flower | 12 |
| `524` | Star Boy | 20 |
| `534` | Minar | 12 |
| `536` | Mechaleon | 32 |
| `540` | Skelengel | 12 |
| `544` | Dharma Cannon | 12 |
| `549` | Frog the Jam | 32 |
| `556` | The Wandering Doomed | 12 |
| `569` | Drooling Lizard | 20 |
| `590` | Beaked Snake | 20 |
| `591` | Morphing Jar | 12 |
| `602` | Penguin Soldier | 32 |
| `604` | Obese Marmot of Nefariousness | 12 |
| `605` | Liquid Beast | 20 |
| `606` | Twin Long Rods 2 | 32 |
| `609` | Bladefly | 12 |

### sa-tec (122 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `005` | Ryu-kishin | 10 |
| `008` | Mushroom Man | 12 |
| `020` | Left Arm of the Forbidden One | 6 |
| `029` | Mountain Warrior | 12 |
| `045` | Oscillo Hero #2 | 12 |
| `048` | Sangan | 12 |
| `050` | Basic Insect | 12 |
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
| `144` | Djinn the Watcher of the Wind | 12 |
| `145` | The Bewitching Phantom Thief | 12 |
| `147` | Monster Egg | 12 |
| `148` | The Shadow Who Controls the Dark | 12 |
| `152` | The Melting Red Shadow | 32 |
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
| `195` | Doron | 12 |
| `198` | Happy Lover | 12 |
| `199` | Penguin Knight | 20 |
| `200` | Petit Dragon | 12 |
| `203` | Phantom Ghost | 12 |
| `205` | Dorover | 20 |
| `206` | Twin Long Rods #1 | 30 |
| `208` | Petit Angel | 12 |
| `209` | Winged Cleaver | 12 |
| `211` | Kaminarikozou | 12 |
| `212` | Meotoko | 12 |
| `214` | Kagemusha of the Blue Flame | 12 |
| `218` | Two-mouth Darkruler | 12 |
| `222` | Midnight Fiend | 12 |
| `224` | Trap Master | 12 |
| `227` | Hitodenchak | 30 |
| `229` | Hourglass of Life | 12 |
| `232` | Madjinn Gunn | 12 |
| `239` | Vishwar Randi | 12 |
| `240` | The Drdek | 12 |
| `242` | Candle of Fate | 12 |
| `243` | Water Element | 30 |
| `245` | Meda Bat | 12 |
| `247` | Root Water | 20 |
| `254` | Embryonic Beast | 12 |
| `261` | Wicked Mirror | 12 |
| `265` | The Furious Sea King | 32 |
| `266` | Princess of Tsurugi | 12 |
| `267` | Unknown Warrior of Fiend | 12 |
| `268` | Sectarian of Secrets | 12 |
| `270` | Wetha | 20 |
| `271` | Megirus Light | 12 |
| `277` | Gorgon Egg | 12 |
| `285` | Serpent Marauder | 32 |
| `289` | Change Slime | 20 |
| `292` | Psychic Kappa | 32 |
| `300` | Kurama | 12 |
| `308` | Beast Fangs | 24 |
| `309` | Steel Shell | 24 |
| `324` | Invigoration | 24 |
| `328` | Power of Kaishin | 24 |
| `334` | Umi | 36 |
| `337` | Raigeki | 36 |
| `393` | Zone Eater | 20 |
| `398` | Ooguchi | 20 |
| `420` | Cyber-Stein | 12 |
| `421` | Cyber Commander | 12 |
| `432` | Waterdragon Fairy | 20 |
| `436` | White Dolphin | 20 |
| `444` | Turu-Purun | 20 |
| `446` | Aqua Snake | 20 |
| `451` | Kanikabuto | 30 |
| `452` | Zarigun | 30 |
| `475` | Sinister Serpent | 20 |
| `476` | Ganigumo | 12 |
| `484` | Ameba | 20 |
| `490` | Needle Ball | 12 |
| `492` | Hoshiningen | 12 |
| `503` | Turtle Raccoon | 30 |
| `506` | Gale Dogra | 12 |
| `510` | Laughing Flower | 12 |
| `524` | Star Boy | 20 |
| `534` | Minar | 12 |
| `536` | Mechaleon | 30 |
| `540` | Skelengel | 12 |
| `544` | Dharma Cannon | 12 |
| `549` | Frog the Jam | 30 |
| `556` | The Wandering Doomed | 12 |
| `569` | Drooling Lizard | 20 |
| `590` | Beaked Snake | 20 |
| `591` | Morphing Jar | 12 |
| `602` | Penguin Soldier | 30 |
| `604` | Obese Marmot of Nefariousness | 12 |
| `605` | Liquid Beast | 20 |
| `606` | Twin Long Rods 2 | 30 |
| `609` | Bladefly | 12 |
| `664` | Eternal Draught | 40 |
| `682` | Eatgaboon | 24 |
| `683` | Bear Trap | 24 |
| `687` | Goblin Fan | 24 |
| `690` | Fake Trap | 24 |
| `693` | Contruct of Mask | 24 |

## Comportamento e perfil de IA

O pool é temático de Aqua com Umi como terreno; o estilo observável é encher o campo de monstros aquáticos e, quando possível, jogar Umi para reforçá-los. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":true,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. A única alteração é `playsFieldSpells: true`: a amostra canônica contém Umi (`334`) ×1, um terreno do próprio pool; a IA pode jogá-lo quando as regras e a prioridade de ações existentes permitirem.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original. A dificuldade não modifica essas regras.

### Partida observada

Teste de integração com motor real e catálogo selado: seed `2`, pausa zero, jogador com os 14 monstros de menor ataque (até três cópias, 40 cartas), passando fases.

| Critério | Resultado |
|---|---|
| Início | `in_progress` |
| Ações recusadas / incidentes | 0 / 0 |
| Ações da CPU | 80 |
| Maior sequência da CPU num turno | 13 |
| Invocações / ataques | 5 / 13 |
| Retorno ao jogador | Sim, antes de 100 ações |
| Desfecho do motor | `decisive`, `P2`, `lp_depleted` |

Nenhuma rendição ou resultado artificial foi usado.

## Fontes e reprodução

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 13`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=13 --id=shadi --difficulty=medium
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
