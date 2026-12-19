# Villager2

> Fonte de dados: `packages/data/data/duelists/villager2.json` · Entrada no roster: `villager2`

| Campo | Valor |
|---|---|
| Id no FM | 5 |
| Mão no original | 5 cartas (contexto histórico) |
| Dificuldade | `easy` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/villager2.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Villager2 (id 5) é o segundo aldeão do `duelistinfo`. É uma variante única e não foi agrupada com Villager1 nem Villager3. A dificuldade `easy` segue: (1) a posição no começo da campanha; (2) `HandSize = 5`, o mínimo do dump; (3) o pool — 165 cartas dispersas, com o grosso entre 600 e 1000 ATK; os picos são Dragon Zombie (1600, peso 44) e, raramente, Jirai Gumo (2200, peso 1). É mais variado que Villager1, mas sem núcleo forte.

`easy` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 5` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #37 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura encapuzada de manto verde-oliva com broche de folha, diante de casas de vilarejo à noite, com lua cheia e estrelas. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Villager2 original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/villager2.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

165 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `005` | Ryu-kishin | Fiend 1000/500 | 16 |
| `008` | Mushroom Man | Plant 800/600 | 10 |
| `009` | Shadow Specter | Zombie 500/200 | 1 |
| `024` | Skull Servant | Zombie 300/200 | 1 |
| `028` | Rock Ogre Grotto #1 | Rock 800/1200 | 1 |
| `029` | Mountain Warrior | Beast-Warrior 600/1000 | 20 |
| `030` | Zombie Warrior | Zombie 1200/900 | 1 |
| `045` | Oscillo Hero #2 | Thunder 1000/500 | 36 |
| `047` | Torike | Beast 1200/600 | 10 |
| `048` | Sangan | Fiend 1000/600 | 20 |
| `075` | Man-eating Plant | Plant 800/600 | 10 |
| `096` | Armored Zombie | Zombie 1500/0 | 36 |
| `097` | Dragon Zombie | Zombie 1600/0 | 44 |
| `098` | Clown Zombie | Zombie 1350/0 | 4 |
| `100` | Battle Warrior | Warrior 700/1000 | 16 |
| `107` | Kageningen | Warrior 800/600 | 10 |
| `108` | Graveyard and the Hand of Invitation | Zombie 700/900 | 44 |
| `113` | Dark Gray | Beast 800/900 | 16 |
| `114` | White Magical Hat | Spellcaster 1000/700 | 16 |
| `116` | Nightmare Scorpion | Insect 900/800 | 16 |
| `129` | Nemuriko | Spellcaster 800/700 | 16 |
| `132` | The 13th Grave | Zombie 1200/900 | 1 |
| `134` | Mystical Capture Chain | Fairy 700/700 | 10 |
| `135` | Fiend's Hand | Zombie 600/600 | 1 |
| `139` | Blue-eyed Silver Zombie | Zombie 900/700 | 44 |
| `140` | Toad Master | Aqua 1000/1000 | 1 |
| `143` | Necrolancer the Timelord | Spellcaster 800/900 | 16 |
| `144` | Djinn the Watcher of the Wind | Spellcaster 700/900 | 20 |
| `145` | The Bewitching Phantom Thief | Spellcaster 700/700 | 10 |
| `146` | Temple of Skulls | Zombie 900/1300 | 1 |
| `147` | Monster Egg | Warrior 600/900 | 16 |
| `148` | The Shadow Who Controls the Dark | Fiend 800/700 | 16 |
| `152` | The Melting Red Shadow | Aqua 500/700 | 1 |
| `153` | Dokuroizo the Grim Reaper | Zombie 900/1200 | 1 |
| `154` | Fire Reaper | Zombie 700/500 | 1 |
| `155` | Larvas | Beast 800/1000 | 10 |
| `156` | Hard Armor | Warrior 300/1200 | 16 |
| `158` | Man Eater | Plant 800/600 | 10 |
| `160` | M-warrior #1 | Warrior 1000/500 | 16 |
| `161` | M-warrior #2 | Warrior 500/1000 | 16 |
| `167` | Ancient Jar | Rock 400/200 | 1 |
| `173` | Dark Prisoner | Fiend 600/1000 | 20 |
| `175` | Ancient Brain | Fiend 1000/700 | 16 |
| `176` | Fire Eye | Pyro 800/600 | 10 |
| `177` | Monsturtle | Aqua 800/1000 | 20 |
| `178` | Claw Reacher | Fiend 1000/800 | 10 |
| `180` | Arlownay | Plant 800/1000 | 10 |
| `183` | Lucky Trinket | Spellcaster 600/800 | 10 |
| `184` | Genin | Spellcaster 600/900 | 16 |
| `187` | Gate Deeg | Beast 700/800 | 16 |
| `188` | Synchar | Beast 800/900 | 16 |
| `189` | Fusionist | Beast 900/700 | 20 |
| `190` | Akakieisu | Spellcaster 1000/800 | 10 |
| `191` | LALA Li-oon | Thunder 600/600 | 1 |
| `195` | Doron | Warrior 900/500 | 10 |
| `196` | Arma Knight | Aqua 1000/1200 | 1 |
| `197` | Mech Mole Zombie | Zombie 500/400 | 1 |
| `199` | Penguin Knight | Aqua 900/800 | 36 |
| `203` | Phantom Ghost | Zombie 600/800 | 20 |
| `205` | Dorover | Aqua 900/800 | 32 |
| `206` | Twin Long Rods #1 | Aqua 900/700 | 40 |
| `208` | Petit Angel | Fairy 600/900 | 16 |
| `209` | Winged Cleaver | Insect 700/700 | 8 |
| `211` | Kaminarikozou | Thunder 700/600 | 2 |
| `215` | Flame Ghost | Zombie 1000/800 | 16 |
| `218` | Two-mouth Darkruler | Dinosaur 900/700 | 16 |
| `222` | Midnight Fiend | Fiend 800/600 | 8 |
| `224` | Trap Master | Warrior 500/1100 | 16 |
| `226` | Skull Stalker | Warrior 900/800 | 16 |
| `227` | Hitodenchak | Aqua 600/700 | 2 |
| `228` | Wood Remains | Zombie 1000/900 | 2 |
| `232` | Madjinn Gunn | Fiend 600/800 | 8 |
| `237` | Haniwa | Rock 500/500 | 1 |
| `238` | Yashinoki | Plant 800/600 | 8 |
| `239` | Vishwar Randi | Warrior 900/700 | 16 |
| `240` | The Drdek | Fiend 700/800 | 16 |
| `241` | Dark Assailant | Zombie 1200/1200 | 1 |
| `243` | Water Element | Aqua 900/700 | 40 |
| `244` | Dissolverock | Rock 900/1000 | 20 |
| `247` | Root Water | Fish 900/800 | 16 |
| `253` | Angelwitch | Spellcaster 800/1000 | 8 |
| `257` | Stone Armadiller | Rock 800/1200 | 1 |
| `258` | Beastking of the Swamps | Aqua 1000/1100 | 1 |
| `263` | Rock Ogre Grotto #2 | Rock 700/1400 | 1 |
| `264` | Wing Egg Elf | Fairy 500/1300 | 8 |
| `265` | The Furious Sea King | Aqua 800/700 | 32 |
| `266` | Princess of Tsurugi | Warrior 900/700 | 16 |
| `267` | Unknown Warrior of Fiend | Warrior 1000/500 | 16 |
| `270` | Wetha | Aqua 1000/900 | 2 |
| `271` | Megirus Light | Fiend 900/600 | 16 |
| `277` | Gorgon Egg | Fiend 300/1300 | 16 |
| `282` | Mystical Sheep #2 | Beast 800/1000 | 8 |
| `283` | Holograh | Machine 1100/700 | 8 |
| `289` | Change Slime | Aqua 400/300 | 1 |
| `292` | Psychic Kappa | Aqua 400/1000 | 19 |
| `298` | Wicked Dragon with the Ersatz Head | Dragon 900/900 | 8 |
| `300` | Kurama | Winged Beast 800/800 | 19 |
| `339` | Red Medicine | magica | 32 |
| `345` | Final Flame | magica | 64 |
| `359` | Three-legged Zombies | Zombie 1100/800 | 3 |
| `361` | Flying Penguin | Aqua 1200/1000 | 1 |
| `367` | Jirai Gumo | Insect 2200/100 | 1 |
| `393` | Zone Eater | Aqua 250/200 | 1 |
| `398` | Ooguchi | Aqua 300/250 | 1 |
| `417` | Blast Juggler | Machine 800/900 | 16 |
| `421` | Cyber Commander | Machine 750/700 | 13 |
| `429` | Goddess of Whim | Fairy 950/700 | 18 |
| `430` | Water Magician | Spellcaster 1400/1000 | 1 |
| `431` | Ice Water | Aqua 1150/900 | 1 |
| `432` | Waterdragon Fairy | Aqua 1100/700 | 19 |
| `435` | Water Girl | Aqua 1250/1000 | 1 |
| `444` | Turu-Purun | Aqua 450/500 | 1 |
| `445` | Guardian of the Sea | Aqua 1300/1000 | 1 |
| `446` | Aqua Snake | Aqua 1050/900 | 1 |
| `450` | Kappa Avenger | Aqua 1200/900 | 1 |
| `451` | Kanikabuto | Aqua 650/900 | 41 |
| `452` | Zarigun | Aqua 600/700 | 3 |
| `455` | Barrel Rock | Rock 1000/1300 | 1 |
| `457` | Stone Ghost | Rock 1200/1000 | 1 |
| `461` | Bolt Penguin | Thunder 1100/800 | 3 |
| `463` | Electric Snake | Thunder 800/900 | 35 |
| `474` | Sea Kamen | Aqua 1100/1300 | 1 |
| `476` | Ganigumo | Insect 600/800 | 9 |
| `477` | Alinsection | Insect 950/700 | 18 |
| `478` | Insect Soldiers of the Sky | Insect 1000/800 | 9 |
| `479` | Cockroach Knight | Insect 800/900 | 16 |
| `481` | Burglar | Beast 850/800 | 18 |
| `484` | Ameba | Aqua 300/350 | 1 |
| `489` | Barrel Lily | Plant 1100/600 | 16 |
| `490` | Needle Ball | Fiend 750/700 | 13 |
| `503` | Turtle Raccoon | Aqua 700/900 | 43 |
| `505` | Prisman | Rock 800/1000 | 19 |
| `510` | Laughing Flower | Plant 900/500 | 9 |
| `516` | Muka Muka | Rock 600/300 | 1 |
| `524` | Star Boy | Aqua 550/500 | 1 |
| `534` | Minar | Insect 800/750 | 19 |
| `536` | Mechaleon | Reptile 800/600 | 9 |
| `537` | Mega Thunderball | Thunder 750/600 | 6 |
| `538` | Niwatori | Winged Beast 900/800 | 16 |
| `539` | Corroding Shark | Zombie 110/700 | 19 |
| `544` | Dharma Cannon | Machine 900/500 | 9 |
| `548` | Bone Mouse | Zombie 400/300 | 1 |
| `549` | Frog the Jam | Aqua 700/500 | 1 |
| `550` | Behegon | Aqua 1350/1000 | 1 |
| `556` | The Wandering Doomed | Zombie 800/600 | 19 |
| `558` | Pot the Trick | Rock 400/400 | 1 |
| `569` | Drooling Lizard | Reptile 900/800 | 16 |
| `573` | Little D | Dinosaur 1100/700 | 9 |
| `583` | Weather Report | Aqua 950/1500 | 1 |
| `585` | Mechanical Snail | Machine 800/1000 | 9 |
| `586` | Greenkappa | Warrior 650/900 | 18 |
| `590` | Beaked Snake | Reptile 800/900 | 16 |
| `591` | Morphing Jar | Rock 700/600 | 3 |
| `592` | Muse-A | Fairy 850/900 | 13 |
| `599` | Violent Rain | Aqua 1550/800 | 1 |
| `602` | Penguin Soldier | Aqua 750/500 | 1 |
| `604` | Obese Marmot of Nefariousness | Beast 750/800 | 18 |
| `605` | Liquid Beast | Aqua 950/800 | 28 |
| `606` | Twin Long Rods 2 | Aqua 850/700 | 41 |
| `610` | Electric Lizard | Thunder 850/800 | 41 |
| `615` | Armored Starfish | Aqua 850/1400 | 1 |
| `634` | Night Lizard | Aqua 1150/1300 | 1 |
| `640` | Acid Crawler | Insect 900/700 | 19 |
| `646` | Gruesome Goo | Aqua 1300/700 | 1 |
| `647` | Hyosube | Aqua 1500/900 | 1 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 34 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Dark Assailant (1200) ×1, Torike (1200) ×1, Ryu-kishin (1000) ×1. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `005` | Ryu-kishin | Fiend 1000/500 |
| 1 | `008` | Mushroom Man | Plant 800/600 |
| 1 | `029` | Mountain Warrior | Beast-Warrior 600/1000 |
| 1 | `047` | Torike | Beast 1200/600 |
| 1 | `048` | Sangan | Fiend 1000/600 |
| 1 | `108` | Graveyard and the Hand of Invitation | Zombie 700/900 |
| 1 | `113` | Dark Gray | Beast 800/900 |
| 1 | `116` | Nightmare Scorpion | Insect 900/800 |
| 1 | `134` | Mystical Capture Chain | Fairy 700/700 |
| 1 | `156` | Hard Armor | Warrior 300/1200 |
| 1 | `158` | Man Eater | Plant 800/600 |
| 1 | `177` | Monsturtle | Aqua 800/1000 |
| 1 | `187` | Gate Deeg | Beast 700/800 |
| 1 | `189` | Fusionist | Beast 900/700 |
| 2 | `199` | Penguin Knight | Aqua 900/800 |
| 1 | `203` | Phantom Ghost | Zombie 600/800 |
| 1 | `209` | Winged Cleaver | Insect 700/700 |
| 1 | `215` | Flame Ghost | Zombie 1000/800 |
| 1 | `222` | Midnight Fiend | Fiend 800/600 |
| 1 | `239` | Vishwar Randi | Warrior 900/700 |
| 1 | `241` | Dark Assailant | Zombie 1200/1200 |
| 2 | `300` | Kurama | Winged Beast 800/800 |
| 1 | `345` | Final Flame | magica |
| 2 | `451` | Kanikabuto | Aqua 650/900 |
| 1 | `463` | Electric Snake | Thunder 800/900 |
| 2 | `476` | Ganigumo | Insect 600/800 |
| 1 | `490` | Needle Ball | Fiend 750/700 |
| 2 | `556` | The Wandering Doomed | Zombie 800/600 |
| 1 | `586` | Greenkappa | Warrior 650/900 |
| 1 | `602` | Penguin Soldier | Aqua 750/500 |
| 1 | `605` | Liquid Beast | Aqua 950/800 |
| 1 | `606` | Twin Long Rods 2 | Aqua 850/700 |
| 2 | `610` | Electric Lizard | Thunder 850/800 |
| 1 | `640` | Acid Crawler | Insect 900/700 |

39 monstros e 1 mágica, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (82 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `009` | Shadow Specter | 26 |
| `019` | Right Arm of the Forbidden One | 12 |
| `024` | Skull Servant | 26 |
| `040` | Dragon Piper | 26 |
| `045` | Oscillo Hero #2 | 26 |
| `061` | Wolf | 26 |
| `065` | Silver Fang | 26 |
| `096` | Armored Zombie | 26 |
| `097` | Dragon Zombie | 26 |
| `098` | Clown Zombie | 26 |
| `102` | Mask of Darkness | 12 |
| `108` | Graveyard and the Hand of Invitation | 26 |
| `118` | Supporter in the Shadows | 26 |
| `135` | Fiend's Hand | 26 |
| `138` | Dragon Statue | 26 |
| `139` | Blue-eyed Silver Zombie | 26 |
| `140` | Toad Master | 26 |
| `141` | Spiked Snail | 26 |
| `152` | The Melting Red Shadow | 26 |
| `154` | Fire Reaper | 26 |
| `162` | Tainted Wisdom | 26 |
| `167` | Ancient Jar | 26 |
| `169` | Dark King of the Abyss | 26 |
| `172` | Armaill | 26 |
| `177` | Monsturtle | 26 |
| `181` | Dark Shade | 26 |
| `191` | LALA Li-oon | 26 |
| `197` | Mech Mole Zombie | 26 |
| `199` | Penguin Knight | 26 |
| `203` | Phantom Ghost | 26 |
| `205` | Dorover | 26 |
| `206` | Twin Long Rods #1 | 26 |
| `211` | Kaminarikozou | 26 |
| `215` | Flame Ghost | 26 |
| `219` | Solitude | 26 |
| `227` | Hitodenchak | 26 |
| `228` | Wood Remains | 26 |
| `231` | Wood Clown | 26 |
| `237` | Haniwa | 26 |
| `238` | Yashinoki | 12 |
| `243` | Water Element | 26 |
| `244` | Dissolverock | 26 |
| `250` | Hyo | 26 |
| `257` | Stone Armadiller | 26 |
| `259` | Ancient Sorcerer | 26 |
| `262` | The Little Swordsman of Aile | 26 |
| `265` | The Furious Sea King | 26 |
| `269` | Versago the Destroyer | 26 |
| `270` | Wetha | 26 |
| `276` | Ray & Temperature | 26 |
| `289` | Change Slime | 26 |
| `292` | Psychic Kappa | 26 |
| `296` | One-eyed Shield Dragon | 26 |
| `304` | Axe of Despair | 30 |
| `335` | Yami | 60 |
| `393` | Zone Eater | 26 |
| `394` | Steel Scorpion | 12 |
| `398` | Ooguchi | 26 |
| `432` | Waterdragon Fairy | 26 |
| `444` | Turu-Purun | 26 |
| `446` | Aqua Snake | 26 |
| `451` | Kanikabuto | 26 |
| `452` | Zarigun | 26 |
| `461` | Bolt Penguin | 26 |
| `463` | Electric Snake | 26 |
| `484` | Ameba | 25 |
| `503` | Turtle Raccoon | 25 |
| `516` | Muka Muka | 25 |
| `524` | Star Boy | 25 |
| `548` | Bone Mouse | 25 |
| `549` | Frog the Jam | 25 |
| `556` | The Wandering Doomed | 25 |
| `558` | Pot the Trick | 25 |
| `586` | Greenkappa | 12 |
| `591` | Morphing Jar | 25 |
| `592` | Muse-A | 12 |
| `602` | Penguin Soldier | 25 |
| `605` | Liquid Beast | 25 |
| `606` | Twin Long Rods 2 | 25 |
| `610` | Electric Lizard | 2 |
| `629` | Armored Rat | 25 |
| `642` | Mystical Sheep #1 | 25 |

### sa-pow (133 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `009` | Shadow Specter | 15 |
| `010` | Blackland Fire Dragon | 15 |
| `019` | Right Arm of the Forbidden One | 6 |
| `023` | The Wicked Worm Beast | 15 |
| `024` | Skull Servant | 15 |
| `025` | Horn Imp | 15 |
| `030` | Zombie Warrior | 30 |
| `034` | Saggi the Dark Clown | 15 |
| `036` | The Snake Hair | 15 |
| `040` | Dragon Piper | 15 |
| `045` | Oscillo Hero #2 | 15 |
| `053` | Killer Needle | 15 |
| `059` | Mammoth Graveyard | 15 |
| `061` | Wolf | 15 |
| `065` | Silver Fang | 15 |
| `080` | Uraby | 15 |
| `096` | Armored Zombie | 15 |
| `097` | Dragon Zombie | 15 |
| `098` | Clown Zombie | 15 |
| `102` | Mask of Darkness | 10 |
| `103` | Job-Change Mirror | 15 |
| `108` | Graveyard and the Hand of Invitation | 15 |
| `109` | Goddess with the Third Eye | 15 |
| `110` | Hero of the East | 15 |
| `115` | Kamion Wizard | 15 |
| `118` | Supporter in the Shadows | 15 |
| `119` | Trial of Nightmares | 15 |
| `120` | Dream Clown | 15 |
| `121` | Sleeping Lion | 15 |
| `132` | The 13th Grave | 30 |
| `135` | Fiend's Hand | 15 |
| `138` | Dragon Statue | 15 |
| `139` | Blue-eyed Silver Zombie | 15 |
| `140` | Toad Master | 30 |
| `141` | Spiked Snail | 15 |
| `152` | The Melting Red Shadow | 15 |
| `154` | Fire Reaper | 15 |
| `162` | Tainted Wisdom | 15 |
| `164` | Lord of Zemia | 15 |
| `167` | Ancient Jar | 15 |
| `169` | Dark King of the Abyss | 15 |
| `171` | Big Eye | 15 |
| `172` | Armaill | 15 |
| `177` | Monsturtle | 15 |
| `181` | Dark Shade | 15 |
| `191` | LALA Li-oon | 15 |
| `196` | Arma Knight | 30 |
| `197` | Mech Mole Zombie | 15 |
| `199` | Penguin Knight | 15 |
| `201` | Frenzied Panda | 15 |
| `203` | Phantom Ghost | 15 |
| `205` | Dorover | 15 |
| `206` | Twin Long Rods #1 | 15 |
| `211` | Kaminarikozou | 15 |
| `215` | Flame Ghost | 15 |
| `219` | Solitude | 15 |
| `220` | Masked Sorcerer | 15 |
| `221` | Kumootoko | 15 |
| `225` | Fiend Sword | 15 |
| `227` | Hitodenchak | 15 |
| `228` | Wood Remains | 15 |
| `231` | Wood Clown | 15 |
| `233` | Dark Titan of Terror | 15 |
| `236` | Guardian of the Labyrinth | 15 |
| `237` | Haniwa | 15 |
| `238` | Yashinoki | 10 |
| `243` | Water Element | 15 |
| `244` | Dissolverock | 15 |
| `246` | One Who Hunts Souls | 15 |
| `248` | Master & Expert | 15 |
| `250` | Hyo | 15 |
| `251` | Enchanting Mermaid | 15 |
| `256` | Dimensional Warrior | 15 |
| `257` | Stone Armadiller | 30 |
| `258` | Beastking of the Swamps | 30 |
| `259` | Ancient Sorcerer | 15 |
| `262` | The Little Swordsman of Aile | 15 |
| `263` | Rock Ogre Grotto #2 | 30 |
| `265` | The Furious Sea King | 15 |
| `269` | Versago the Destroyer | 15 |
| `270` | Wetha | 15 |
| `272` | Mavelus | 15 |
| `273` | Ancient Tree of Enlightenment | 15 |
| `274` | Green Phantom King | 15 |
| `276` | Ray & Temperature | 15 |
| `280` | Protector of the Throne | 15 |
| `289` | Change Slime | 15 |
| `290` | Moon Envoy | 15 |
| `291` | Fireyarou | 15 |
| `292` | Psychic Kappa | 15 |
| `293` | Masaki the Legendary Swordsman | 15 |
| `294` | Dragoness the Wicked Knight | 15 |
| `296` | One-eyed Shield Dragon | 15 |
| `335` | Yami | 24 |
| `393` | Zone Eater | 14 |
| `394` | Steel Scorpion | 10 |
| `398` | Ooguchi | 15 |
| `406` | Yaiba Robo | 15 |
| `414` | Shovel Crusher | 15 |
| `432` | Waterdragon Fairy | 15 |
| `444` | Turu-Purun | 15 |
| `446` | Aqua Snake | 15 |
| `451` | Kanikabuto | 15 |
| `452` | Zarigun | 15 |
| `461` | Bolt Penguin | 15 |
| `463` | Electric Snake | 15 |
| `484` | Ameba | 15 |
| `496` | Wilmee | 15 |
| `503` | Turtle Raccoon | 15 |
| `514` | Brave Scizzar | 15 |
| `516` | Muka Muka | 15 |
| `524` | Star Boy | 15 |
| `548` | Bone Mouse | 15 |
| `549` | Frog the Jam | 15 |
| `552` | Winged Dragon #2 | 15 |
| `556` | The Wandering Doomed | 15 |
| `558` | Pot the Trick | 15 |
| `567` | Darkworld Thorns | 14 |
| `576` | Giant Scorpion of the Tundra | 14 |
| `584` | Binding Chain | 14 |
| `586` | Greenkappa | 10 |
| `591` | Morphing Jar | 14 |
| `592` | Muse-A | 10 |
| `601` | Tenderness | 14 |
| `602` | Penguin Soldier | 14 |
| `605` | Liquid Beast | 14 |
| `606` | Twin Long Rods 2 | 14 |
| `608` | Shining Friendship | 14 |
| `610` | Electric Lizard | 2 |
| `620` | Snakeyashi | 14 |
| `629` | Armored Rat | 14 |
| `642` | Mystical Sheep #1 | 14 |
| `643` | Disk Magician | 14 |

### sa-tec (83 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `009` | Shadow Specter | 25 |
| `019` | Right Arm of the Forbidden One | 12 |
| `024` | Skull Servant | 25 |
| `045` | Oscillo Hero #2 | 25 |
| `096` | Armored Zombie | 25 |
| `097` | Dragon Zombie | 25 |
| `098` | Clown Zombie | 25 |
| `102` | Mask of Darkness | 12 |
| `108` | Graveyard and the Hand of Invitation | 25 |
| `135` | Fiend's Hand | 25 |
| `139` | Blue-eyed Silver Zombie | 25 |
| `152` | The Melting Red Shadow | 23 |
| `154` | Fire Reaper | 23 |
| `167` | Ancient Jar | 23 |
| `177` | Monsturtle | 23 |
| `191` | LALA Li-oon | 23 |
| `197` | Mech Mole Zombie | 23 |
| `199` | Penguin Knight | 23 |
| `203` | Phantom Ghost | 23 |
| `205` | Dorover | 23 |
| `206` | Twin Long Rods #1 | 23 |
| `211` | Kaminarikozou | 23 |
| `215` | Flame Ghost | 23 |
| `227` | Hitodenchak | 23 |
| `228` | Wood Remains | 23 |
| `237` | Haniwa | 23 |
| `238` | Yashinoki | 12 |
| `243` | Water Element | 23 |
| `244` | Dissolverock | 23 |
| `259` | Ancient Sorcerer | 23 |
| `262` | The Little Swordsman of Aile | 23 |
| `265` | The Furious Sea King | 23 |
| `270` | Wetha | 23 |
| `289` | Change Slime | 23 |
| `292` | Psychic Kappa | 23 |
| `304` | Axe of Despair | 32 |
| `305` | Laser Cannon Armor | 32 |
| `316` | Electro-whip | 32 |
| `319` | Mystical Moon | 32 |
| `321` | Malevolent Nuzzler | 32 |
| `326` | Raise Body Heat | 32 |
| `330` | Forest | 33 |
| `333` | Sogen | 33 |
| `335` | Yami | 33 |
| `336` | Dark Hole | 32 |
| `338` | Mooyan Curry | 34 |
| `339` | Red Medicine | 32 |
| `340` | Goblin's Secret Remedy | 32 |
| `345` | Final Flame | 32 |
| `350` | Dark-piercing Light | 32 |
| `393` | Zone Eater | 23 |
| `394` | Steel Scorpion | 12 |
| `398` | Ooguchi | 23 |
| `432` | Waterdragon Fairy | 23 |
| `444` | Turu-Purun | 23 |
| `446` | Aqua Snake | 23 |
| `451` | Kanikabuto | 23 |
| `452` | Zarigun | 23 |
| `461` | Bolt Penguin | 23 |
| `463` | Electric Snake | 23 |
| `484` | Ameba | 23 |
| `503` | Turtle Raccoon | 23 |
| `516` | Muka Muka | 23 |
| `524` | Star Boy | 23 |
| `548` | Bone Mouse | 23 |
| `549` | Frog the Jam | 23 |
| `556` | The Wandering Doomed | 23 |
| `558` | Pot the Trick | 23 |
| `586` | Greenkappa | 10 |
| `591` | Morphing Jar | 23 |
| `592` | Muse-A | 10 |
| `602` | Penguin Soldier | 23 |
| `605` | Liquid Beast | 23 |
| `606` | Twin Long Rods 2 | 23 |
| `610` | Electric Lizard | 2 |
| `652` | Magical Labyrinth | 32 |
| `655` | Cursebreaker | 32 |
| `683` | Bear Trap | 32 |
| `684` | Invisible Wire | 32 |
| `687` | Goblin Fan | 32 |
| `688` | Bad Reaction to Simochi | 32 |
| `690` | Fake Trap | 32 |
| `693` | Contruct of Mask | 32 |

## Comportamento e perfil de IA

O pool é enorme e disperso, puxado para Aqua e Zombie, com Final Flame como a carta mais pesada (64/2048). O estilo observável é de deck aleatório: invoca o melhor monstro disponível e queima pontos de vida quando pode; não há terreno. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":false,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. `playsFieldSpells: false` também é o default e é coerente com a amostra canônica, que não contém nenhum terreno.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original. A dificuldade não modifica essas regras.

### Partida observada

Teste de integração com motor real e catálogo selado: seed `2`, pausa zero, jogador com os 14 monstros de menor ataque (até três cópias, 40 cartas), passando fases.

| Critério | Resultado |
|---|---|
| Início | `in_progress` |
| Ações recusadas / incidentes | 0 / 0 |
| Ações da CPU | 57 |
| Maior sequência da CPU num turno | 12 |
| Invocações / ataques | 5 / 9 |
| Retorno ao jogador | Sim, antes de 100 ações |
| Desfecho do motor | `decisive`, `P2`, `lp_depleted` |

Nenhuma rendição ou resultado artificial foi usado.

## Fontes e reprodução

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 5`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=5 --id=villager2 --difficulty=easy
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
