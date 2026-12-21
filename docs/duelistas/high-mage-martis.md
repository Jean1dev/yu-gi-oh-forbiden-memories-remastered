# High Mage Martis

> Fonte de dados: `packages/data/data/duelists/high-mage-martis.json` · Entrada no roster: `high-mage-martis`

| Campo | Valor |
|---|---|
| Id no FM | 28 |
| Mão no original | 16 cartas (contexto histórico) |
| Dificuldade | `hard` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/high-mage-martis.png` (arte temática, ver limitação) |

## Identidade e dificuldade

High Mage Martis (id 28) é o High Mage do santuário do deserto no `duelistinfo`. É uma variante única. A dificuldade `hard` segue o critério dos High Mages: (1) a posição; (2) `HandSize = 16`; (3) o pool — Zoa (2600), Summoned Skull e Dark Magician (2500), todos com peso 32, Dokurorider (1900, 40), Violet Crystal (72) e Wasteland (64).

`hard` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 16` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #60 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de chifres dourados sobre capuz bordô, broche em sol e cajado de orbe laranja, diante de dunas e de uma pirâmide sob céu de fogo — tema do Wasteland do seu pool. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao High Mage Martis original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/high-mage-martis.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

120 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `002` | Mystical Elf | Spellcaster 800/2000 | 2 |
| `003` | Hitotsu-me Giant | Beast-Warrior 1200/1000 | 8 |
| `006` | Feral Imp | Fiend 1300/1400 | 8 |
| `011` | Sword Arm of Dragon | Dinosaur 1750/2030 | 32 |
| `022` | Summoned Skull | Fiend 2500/1200 | 32 |
| `023` | The Wicked Worm Beast | Beast 1400/700 | 8 |
| `025` | Horn Imp | Fiend 1300/1000 | 8 |
| `026` | Battle Ox | Beast-Warrior 1700/1000 | 12 |
| `028` | Rock Ogre Grotto #1 | Rock 800/1200 | 2 |
| `030` | Zombie Warrior | Zombie 1200/900 | 8 |
| `032` | Two-headed King Rex | Dinosaur 1600/1200 | 24 |
| `033` | Judge Man | Warrior 2200/1500 | 32 |
| `034` | Saggi the Dark Clown | Spellcaster 600/1500 | 2 |
| `035` | Dark Magician | Spellcaster 2500/2100 | 32 |
| `036` | The Snake Hair | Zombie 1500/1200 | 24 |
| `042` | Illusionist Faceless Mage | Spellcaster 1200/2200 | 8 |
| `044` | Rogue Doll | Spellcaster 1600/1000 | 12 |
| `059` | Mammoth Graveyard | Dinosaur 1200/800 | 8 |
| `074` | Giant Soldier of Stone | Rock 1300/2000 | 8 |
| `077` | Grappler | Reptile 1300/1200 | 8 |
| `079` | Megazowler | Dinosaur 1800/2000 | 32 |
| `080` | Uraby | Dinosaur 1500/800 | 24 |
| `081` | Crawling Dragon #2 | Dinosaur 1600/1200 | 24 |
| `083` | Castle of Dark Illusions | Fiend 920/1930 | 2 |
| `084` | Reaper of the Cards | Fiend 1380/1930 | 8 |
| `085` | King of Yamimakai | Fiend 2000/1530 | 12 |
| `086` | Barox | Fiend 1380/1530 | 8 |
| `087` | Dark Chimera | Fiend 1610/1460 | 12 |
| `088` | Metal Guardian | Fiend 1150/2150 | 8 |
| `090` | Gyakutenno Megami | Fairy 1800/2000 | 32 |
| `091` | Mystic Horseman | Beast 1300/1550 | 8 |
| `092` | Rabid Horseman | Beast-Warrior 2000/1700 | 12 |
| `095` | Crass Clown | Fiend 1350/1400 | 8 |
| `099` | Pumpking the King of Ghosts | Zombie 1800/2000 | 24 |
| `103` | Job-Change Mirror | Fiend 800/1300 | 2 |
| `106` | Spirit of the Winds | Spellcaster 1700/1400 | 12 |
| `112` | That Which Feeds on Life | Fiend 1200/1000 | 8 |
| `115` | Kamion Wizard | Spellcaster 1300/1100 | 8 |
| `119` | Trial of Nightmares | Fiend 1300/900 | 8 |
| `128` | LaMoon | Spellcaster 1200/1700 | 8 |
| `132` | The 13th Grave | Zombie 1200/900 | 8 |
| `136` | Witty Phantom | Fiend 1400/1300 | 8 |
| `146` | Temple of Skulls | Zombie 900/1300 | 2 |
| `149` | Lord of the Lamp | Fiend 1400/1200 | 8 |
| `153` | Dokuroizo the Grim Reaper | Zombie 900/1200 | 2 |
| `162` | Tainted Wisdom | Fiend 1250/800 | 8 |
| `164` | Lord of Zemia | Fiend 1300/1000 | 8 |
| `169` | Dark King of the Abyss | Fiend 1200/800 | 8 |
| `171` | Big Eye | Fiend 1200/1000 | 8 |
| `181` | Dark Shade | Fiend 1000/1000 | 8 |
| `194` | Terra the Terrible | Fiend 1200/1300 | 8 |
| `204` | Mabarrel | Fiend 1700/1400 | 12 |
| `213` | Aqua Madoor | Spellcaster 1200/2000 | 8 |
| `216` | Dryad | Spellcaster 1200/1400 | 8 |
| `220` | Masked Sorcerer | Spellcaster 900/1400 | 2 |
| `233` | Dark Titan of Terror | Fiend 1300/1100 | 8 |
| `241` | Dark Assailant | Zombie 1200/1200 | 8 |
| `257` | Stone Armadiller | Rock 800/1200 | 2 |
| `259` | Ancient Sorcerer | Spellcaster 1000/1300 | 8 |
| `263` | Rock Ogre Grotto #2 | Rock 700/1400 | 2 |
| `269` | Versago the Destroyer | Fiend 1100/900 | 8 |
| `281` | Mystic Clown | Fiend 1500/1000 | 12 |
| `284` | Tao the Chanter | Spellcaster 1200/900 | 8 |
| `288` | Dark Artist | Fiend 600/1400 | 2 |
| `322` | Violet Crystal | equipamento | 72 |
| `324` | Invigoration | equipamento | 48 |
| `326` | Raise Body Heat | equipamento | 48 |
| `331` | Wasteland | magica | 64 |
| `342` | Dian Keto the Cure Master | magica | 40 |
| `351` | Yaranzo | Zombie 1300/1500 | 8 |
| `363` | Fairy's Gift | Spellcaster 1400/1000 | 8 |
| `366` | Labyrinth Wall | Rock 0/3000 | 32 |
| `368` | Shadow Ghoul | Zombie 1600/1300 | 24 |
| `372` | Kazejin | Spellcaster 2400/2200 | 32 |
| `377` | Ryu-kishin Powered | Fiend 1600/1200 | 12 |
| `378` | Swordstalker | Warrior 2000/1600 | 32 |
| `379` | La Jinn the Mystical Genie | Fiend 1800/1000 | 12 |
| `385` | Bickuribox | Fiend 2300/2000 | 32 |
| `391` | Zoa | Fiend 2600/1900 | 32 |
| `401` | Ushi Oni | Fiend 2150/1950 | 32 |
| `426` | Stone D. | Rock 2000/2300 | 32 |
| `433` | Ancient Elf | Spellcaster 1450/1200 | 8 |
| `453` | Millennium Golem | Rock 2000/2200 | 32 |
| `454` | Destroyer Golem | Rock 1500/1000 | 24 |
| `455` | Barrel Rock | Rock 1000/1300 | 8 |
| `456` | Minomushi Warrior | Warrior 1300/1200 | 8 |
| `457` | Stone Ghost | Rock 1200/1000 | 8 |
| `470` | Magical Ghost | Zombie 1300/1400 | 8 |
| `471` | Soul Hunter | Fiend 2200/1800 | 32 |
| `472` | Air Eater | Fiend 2100/1600 | 32 |
| `482` | Pragtical | Dinosaur 1900/1500 | 32 |
| `493` | Maha Vailo | Spellcaster 1550/1400 | 12 |
| `495` | Musician King | Spellcaster 1750/1500 | 32 |
| `498` | Morinphen | Fiend 1550/1300 | 12 |
| `500` | Dragon Seeker | Fiend 2100/2000 | 32 |
| `509` | Bracchio-raidus | Dinosaur 2200/2000 | 32 |
| `515` | The Statue of Easter Island | Rock 1100/1400 | 8 |
| `517` | Sand Stone | Rock 1300/1600 | 8 |
| `523` | The Bistro Butcher | Fiend 1800/1000 | 12 |
| `525` | Spirit of the Mountain | Spellcaster 1300/1800 | 8 |
| `526` | Neck Hunter | Fiend 1750/1900 | 32 |
| `531` | Mystical Sand | Rock 2100/1700 | 32 |
| `532` | Gemini Elf | Spellcaster 1900/900 | 12 |
| `545` | Skelgon | Zombie 1700/1900 | 32 |
| `551` | Dark Elf | Spellcaster 2000/800 | 12 |
| `560` | Invader from Another Dimension | Fiend 950/1400 | 2 |
| `564` | Great Mammoth of Goldfine | Zombie 2200/1800 | 32 |
| `570` | Trakadon | Dinosaur 1300/800 | 8 |
| `574` | Witch of the Black Forest | Spellcaster 1100/1200 | 8 |
| `578` | Leo Wizard | Spellcaster 1350/1200 | 8 |
| `596` | Ghoul with an Appetite | Zombie 1600/1200 | 24 |
| `600` | Key Mace #2 | Fiend 1050/1200 | 8 |
| `619` | Rock Spirit | Spellcaster 1650/1900 | 32 |
| `622` | Ill Witch | Spellcaster 1600/1500 | 32 |
| `623` | The Thing That Hides In the Mud | Rock 1200/1300 | 8 |
| `631` | Maiden of the Moonlight | Spellcaster 1500/1300 | 12 |
| `632` | Stone Ogre Grotto | Rock 1600/1500 | 32 |
| `650` | Whiptail Crow | Fiend 1650/1600 | 32 |
| `672` | Harpie's Feather Duster | magica | 40 |
| `719` | Dokurorider | Zombie 1900/1850 | 40 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 29 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Dragon Seeker (2100) ×2, Dokurorider (1900) ×2, Megazowler (1800) ×1, e Wasteland (`331`) ×3 entra como terreno. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `003` | Hitotsu-me Giant | Beast-Warrior 1200/1000 |
| 2 | `011` | Sword Arm of Dragon | Dinosaur 1750/2030 |
| 1 | `023` | The Wicked Worm Beast | Beast 1400/700 |
| 1 | `030` | Zombie Warrior | Zombie 1200/900 |
| 1 | `077` | Grappler | Reptile 1300/1200 |
| 1 | `079` | Megazowler | Dinosaur 1800/2000 |
| 1 | `080` | Uraby | Dinosaur 1500/800 |
| 1 | `081` | Crawling Dragon #2 | Dinosaur 1600/1200 |
| 1 | `106` | Spirit of the Winds | Spellcaster 1700/1400 |
| 1 | `112` | That Which Feeds on Life | Fiend 1200/1000 |
| 1 | `204` | Mabarrel | Fiend 1700/1400 |
| 1 | `269` | Versago the Destroyer | Fiend 1100/900 |
| 3 | `322` | Violet Crystal | equipamento |
| 1 | `324` | Invigoration | equipamento |
| 3 | `331` | Wasteland | magica |
| 2 | `366` | Labyrinth Wall | Rock 0/3000 |
| 2 | `433` | Ancient Elf | Spellcaster 1450/1200 |
| 1 | `454` | Destroyer Golem | Rock 1500/1000 |
| 2 | `495` | Musician King | Spellcaster 1750/1500 |
| 1 | `498` | Morinphen | Fiend 1550/1300 |
| 2 | `500` | Dragon Seeker | Fiend 2100/2000 |
| 1 | `526` | Neck Hunter | Fiend 1750/1900 |
| 2 | `596` | Ghoul with an Appetite | Zombie 1600/1200 |
| 1 | `622` | Ill Witch | Spellcaster 1600/1500 |
| 1 | `631` | Maiden of the Moonlight | Spellcaster 1500/1300 |
| 1 | `632` | Stone Ogre Grotto | Rock 1600/1500 |
| 1 | `650` | Whiptail Crow | Fiend 1650/1600 |
| 1 | `672` | Harpie's Feather Duster | magica |
| 2 | `719` | Dokurorider | Zombie 1900/1850 |

32 monstros, 4 mágicas e 4 equipamentos, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (142 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 12 |
| `004` | Baby Dragon | 12 |
| `005` | Ryu-kishin | 26 |
| `006` | Feral Imp | 12 |
| `020` | Left Arm of the Forbidden One | 6 |
| `023` | The Wicked Worm Beast | 12 |
| `025` | Horn Imp | 12 |
| `026` | Battle Ox | 12 |
| `029` | Mountain Warrior | 12 |
| `034` | Saggi the Dark Clown | 26 |
| `040` | Dragon Piper | 12 |
| `042` | Illusionist Faceless Mage | 12 |
| `044` | Rogue Doll | 12 |
| `047` | Torike | 12 |
| `048` | Sangan | 26 |
| `059` | Mammoth Graveyard | 12 |
| `061` | Wolf | 12 |
| `065` | Silver Fang | 12 |
| `077` | Grappler | 12 |
| `083` | Castle of Dark Illusions | 12 |
| `086` | Barox | 12 |
| `087` | Dark Chimera | 12 |
| `091` | Mystic Horseman | 12 |
| `095` | Crass Clown | 12 |
| `097` | Dragon Zombie | 12 |
| `100` | Battle Warrior | 12 |
| `103` | Job-Change Mirror | 12 |
| `104` | Curtain of the Dark Ones | 12 |
| `106` | Spirit of the Winds | 12 |
| `108` | Graveyard and the Hand of Invitation | 12 |
| `113` | Dark Gray | 12 |
| `114` | White Magical Hat | 26 |
| `115` | Kamion Wizard | 12 |
| `116` | Nightmare Scorpion | 12 |
| `118` | Supporter in the Shadows | 12 |
| `119` | Trial of Nightmares | 12 |
| `129` | Nemuriko | 12 |
| `133` | Charubin the Fire Knight | 12 |
| `136` | Witty Phantom | 12 |
| `138` | Dragon Statue | 12 |
| `139` | Blue-eyed Silver Zombie | 12 |
| `140` | Toad Master | 12 |
| `141` | Spiked Snail | 12 |
| `142` | Flame Manipulator | 26 |
| `143` | Necrolancer the Timelord | 26 |
| `144` | Djinn the Watcher of the Wind | 26 |
| `145` | The Bewitching Phantom Thief | 12 |
| `148` | The Shadow Who Controls the Dark | 12 |
| `149` | Lord of the Lamp | 12 |
| `155` | Larvas | 12 |
| `162` | Tainted Wisdom | 12 |
| `164` | Lord of Zemia | 12 |
| `169` | Dark King of the Abyss | 26 |
| `171` | Big Eye | 12 |
| `172` | Armaill | 12 |
| `173` | Dark Prisoner | 26 |
| `174` | Hurricail | 12 |
| `175` | Ancient Brain | 26 |
| `177` | Monsturtle | 12 |
| `178` | Claw Reacher | 26 |
| `179` | Phantom Dewan | 12 |
| `180` | Arlownay | 12 |
| `181` | Dark Shade | 26 |
| `183` | Lucky Trinket | 12 |
| `184` | Genin | 12 |
| `188` | Synchar | 12 |
| `189` | Fusionist | 12 |
| `190` | Akakieisu | 26 |
| `194` | Terra the Terrible | 12 |
| `199` | Penguin Knight | 12 |
| `204` | Mabarrel | 12 |
| `205` | Dorover | 12 |
| `206` | Twin Long Rods #1 | 12 |
| `213` | Aqua Madoor | 12 |
| `215` | Flame Ghost | 12 |
| `218` | Two-mouth Darkruler | 12 |
| `220` | Masked Sorcerer | 12 |
| `222` | Midnight Fiend | 12 |
| `224` | Trap Master | 12 |
| `226` | Skull Stalker | 12 |
| `228` | Wood Remains | 12 |
| `231` | Wood Clown | 12 |
| `232` | Madjinn Gunn | 12 |
| `233` | Dark Titan of Terror | 12 |
| `239` | Vishwar Randi | 12 |
| `240` | The Drdek | 12 |
| `242` | Candle of Fate | 12 |
| `243` | Water Element | 12 |
| `244` | Dissolverock | 12 |
| `245` | Meda Bat | 12 |
| `247` | Root Water | 12 |
| `250` | Hyo | 12 |
| `253` | Angelwitch | 24 |
| `254` | Embryonic Beast | 12 |
| `257` | Stone Armadiller | 12 |
| `259` | Ancient Sorcerer | 12 |
| `260` | Lunar Queen Elzaim | 12 |
| `261` | Wicked Mirror | 12 |
| `264` | Wing Egg Elf | 12 |
| `266` | Princess of Tsurugi | 12 |
| `268` | Sectarian of Secrets | 12 |
| `269` | Versago the Destroyer | 24 |
| `270` | Wetha | 12 |
| `271` | Megirus Light | 12 |
| `276` | Ray & Temperature | 12 |
| `277` | Gorgon Egg | 24 |
| `279` | King Fog | 24 |
| `282` | Mystical Sheep #2 | 12 |
| `283` | Holograh | 12 |
| `295` | Bio Plant | 24 |
| `296` | One-eyed Shield Dragon | 12 |
| `298` | Wicked Dragon with the Ersatz Head | 12 |
| `331` | Wasteland | 34 |
| `379` | La Jinn the Mystical Genie | 24 |
| `417` | Blast Juggler | 12 |
| `432` | Waterdragon Fairy | 12 |
| `446` | Aqua Snake | 12 |
| `461` | Bolt Penguin | 12 |
| `463` | Electric Snake | 12 |
| `477` | Alinsection | 12 |
| `478` | Insect Soldiers of the Sky | 12 |
| `479` | Cockroach Knight | 12 |
| `481` | Burglar | 12 |
| `486` | Boo Koo | 12 |
| `490` | Needle Ball | 12 |
| `503` | Turtle Raccoon | 12 |
| `534` | Minar | 12 |
| `538` | Niwatori | 12 |
| `568` | Anthrosaurus | 12 |
| `569` | Drooling Lizard | 12 |
| `573` | Little D | 12 |
| `585` | Mechanical Snail | 12 |
| `590` | Beaked Snake | 12 |
| `605` | Liquid Beast | 12 |
| `611` | Hiro's Shadow Scout | 12 |
| `612` | Lady of Faith | 24 |
| `650` | Whiptail Crow | 12 |
| `682` | Eatgaboon | 18 |
| `683` | Bear Trap | 18 |
| `687` | Goblin Fan | 18 |
| `693` | Contruct of Mask | 34 |
| `695` | Puppet Ritual | 34 |

### sa-pow (149 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 12 |
| `004` | Baby Dragon | 12 |
| `005` | Ryu-kishin | 26 |
| `006` | Feral Imp | 12 |
| `020` | Left Arm of the Forbidden One | 6 |
| `023` | The Wicked Worm Beast | 12 |
| `025` | Horn Imp | 12 |
| `026` | Battle Ox | 12 |
| `029` | Mountain Warrior | 12 |
| `033` | Judge Man | 12 |
| `034` | Saggi the Dark Clown | 25 |
| `040` | Dragon Piper | 12 |
| `042` | Illusionist Faceless Mage | 12 |
| `044` | Rogue Doll | 12 |
| `047` | Torike | 12 |
| `048` | Sangan | 25 |
| `059` | Mammoth Graveyard | 12 |
| `061` | Wolf | 12 |
| `065` | Silver Fang | 12 |
| `077` | Grappler | 12 |
| `083` | Castle of Dark Illusions | 12 |
| `084` | Reaper of the Cards | 12 |
| `085` | King of Yamimakai | 12 |
| `086` | Barox | 12 |
| `087` | Dark Chimera | 12 |
| `088` | Metal Guardian | 12 |
| `090` | Gyakutenno Megami | 12 |
| `091` | Mystic Horseman | 12 |
| `095` | Crass Clown | 12 |
| `097` | Dragon Zombie | 12 |
| `100` | Battle Warrior | 12 |
| `103` | Job-Change Mirror | 12 |
| `104` | Curtain of the Dark Ones | 12 |
| `106` | Spirit of the Winds | 12 |
| `108` | Graveyard and the Hand of Invitation | 12 |
| `113` | Dark Gray | 12 |
| `114` | White Magical Hat | 25 |
| `115` | Kamion Wizard | 12 |
| `116` | Nightmare Scorpion | 12 |
| `118` | Supporter in the Shadows | 12 |
| `119` | Trial of Nightmares | 12 |
| `129` | Nemuriko | 12 |
| `133` | Charubin the Fire Knight | 12 |
| `136` | Witty Phantom | 12 |
| `138` | Dragon Statue | 12 |
| `139` | Blue-eyed Silver Zombie | 12 |
| `140` | Toad Master | 12 |
| `141` | Spiked Snail | 12 |
| `142` | Flame Manipulator | 25 |
| `143` | Necrolancer the Timelord | 25 |
| `144` | Djinn the Watcher of the Wind | 25 |
| `145` | The Bewitching Phantom Thief | 12 |
| `148` | The Shadow Who Controls the Dark | 12 |
| `149` | Lord of the Lamp | 12 |
| `155` | Larvas | 12 |
| `162` | Tainted Wisdom | 12 |
| `164` | Lord of Zemia | 12 |
| `169` | Dark King of the Abyss | 25 |
| `171` | Big Eye | 12 |
| `172` | Armaill | 12 |
| `173` | Dark Prisoner | 25 |
| `174` | Hurricail | 12 |
| `175` | Ancient Brain | 25 |
| `177` | Monsturtle | 12 |
| `178` | Claw Reacher | 25 |
| `179` | Phantom Dewan | 12 |
| `180` | Arlownay | 12 |
| `181` | Dark Shade | 25 |
| `183` | Lucky Trinket | 12 |
| `184` | Genin | 12 |
| `188` | Synchar | 12 |
| `189` | Fusionist | 12 |
| `190` | Akakieisu | 25 |
| `194` | Terra the Terrible | 12 |
| `199` | Penguin Knight | 12 |
| `204` | Mabarrel | 12 |
| `205` | Dorover | 12 |
| `206` | Twin Long Rods #1 | 12 |
| `213` | Aqua Madoor | 12 |
| `215` | Flame Ghost | 12 |
| `218` | Two-mouth Darkruler | 12 |
| `220` | Masked Sorcerer | 12 |
| `222` | Midnight Fiend | 12 |
| `224` | Trap Master | 12 |
| `226` | Skull Stalker | 12 |
| `228` | Wood Remains | 12 |
| `231` | Wood Clown | 12 |
| `232` | Madjinn Gunn | 12 |
| `233` | Dark Titan of Terror | 12 |
| `239` | Vishwar Randi | 12 |
| `240` | The Drdek | 12 |
| `242` | Candle of Fate | 12 |
| `243` | Water Element | 12 |
| `244` | Dissolverock | 12 |
| `245` | Meda Bat | 12 |
| `247` | Root Water | 12 |
| `250` | Hyo | 12 |
| `253` | Angelwitch | 24 |
| `254` | Embryonic Beast | 12 |
| `257` | Stone Armadiller | 12 |
| `259` | Ancient Sorcerer | 12 |
| `260` | Lunar Queen Elzaim | 12 |
| `261` | Wicked Mirror | 12 |
| `264` | Wing Egg Elf | 12 |
| `266` | Princess of Tsurugi | 12 |
| `268` | Sectarian of Secrets | 12 |
| `269` | Versago the Destroyer | 24 |
| `270` | Wetha | 12 |
| `271` | Megirus Light | 12 |
| `276` | Ray & Temperature | 12 |
| `277` | Gorgon Egg | 24 |
| `279` | King Fog | 24 |
| `282` | Mystical Sheep #2 | 12 |
| `283` | Holograh | 12 |
| `295` | Bio Plant | 24 |
| `296` | One-eyed Shield Dragon | 12 |
| `298` | Wicked Dragon with the Ersatz Head | 12 |
| `331` | Wasteland | 30 |
| `378` | Swordstalker | 6 |
| `379` | La Jinn the Mystical Genie | 24 |
| `391` | Zoa | 12 |
| `401` | Ushi Oni | 12 |
| `417` | Blast Juggler | 12 |
| `432` | Waterdragon Fairy | 12 |
| `446` | Aqua Snake | 12 |
| `461` | Bolt Penguin | 12 |
| `463` | Electric Snake | 12 |
| `471` | Soul Hunter | 12 |
| `472` | Air Eater | 12 |
| `477` | Alinsection | 12 |
| `478` | Insect Soldiers of the Sky | 12 |
| `479` | Cockroach Knight | 12 |
| `481` | Burglar | 12 |
| `486` | Boo Koo | 12 |
| `490` | Needle Ball | 12 |
| `500` | Dragon Seeker | 12 |
| `503` | Turtle Raccoon | 12 |
| `526` | Neck Hunter | 12 |
| `534` | Minar | 12 |
| `538` | Niwatori | 12 |
| `568` | Anthrosaurus | 12 |
| `569` | Drooling Lizard | 12 |
| `573` | Little D | 12 |
| `585` | Mechanical Snail | 12 |
| `590` | Beaked Snake | 12 |
| `605` | Liquid Beast | 12 |
| `611` | Hiro's Shadow Scout | 12 |
| `612` | Lady of Faith | 24 |
| `650` | Whiptail Crow | 12 |

### sa-tec (144 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 12 |
| `004` | Baby Dragon | 12 |
| `005` | Ryu-kishin | 25 |
| `006` | Feral Imp | 12 |
| `020` | Left Arm of the Forbidden One | 6 |
| `023` | The Wicked Worm Beast | 12 |
| `025` | Horn Imp | 12 |
| `026` | Battle Ox | 12 |
| `029` | Mountain Warrior | 12 |
| `034` | Saggi the Dark Clown | 25 |
| `040` | Dragon Piper | 12 |
| `042` | Illusionist Faceless Mage | 12 |
| `044` | Rogue Doll | 12 |
| `047` | Torike | 12 |
| `048` | Sangan | 25 |
| `059` | Mammoth Graveyard | 12 |
| `061` | Wolf | 12 |
| `065` | Silver Fang | 12 |
| `077` | Grappler | 12 |
| `083` | Castle of Dark Illusions | 12 |
| `086` | Barox | 12 |
| `091` | Mystic Horseman | 12 |
| `095` | Crass Clown | 12 |
| `097` | Dragon Zombie | 12 |
| `100` | Battle Warrior | 12 |
| `103` | Job-Change Mirror | 12 |
| `104` | Curtain of the Dark Ones | 12 |
| `108` | Graveyard and the Hand of Invitation | 12 |
| `113` | Dark Gray | 12 |
| `114` | White Magical Hat | 25 |
| `115` | Kamion Wizard | 12 |
| `116` | Nightmare Scorpion | 12 |
| `118` | Supporter in the Shadows | 12 |
| `119` | Trial of Nightmares | 12 |
| `129` | Nemuriko | 12 |
| `133` | Charubin the Fire Knight | 12 |
| `136` | Witty Phantom | 12 |
| `138` | Dragon Statue | 12 |
| `139` | Blue-eyed Silver Zombie | 12 |
| `140` | Toad Master | 12 |
| `141` | Spiked Snail | 12 |
| `142` | Flame Manipulator | 25 |
| `143` | Necrolancer the Timelord | 25 |
| `144` | Djinn the Watcher of the Wind | 25 |
| `145` | The Bewitching Phantom Thief | 12 |
| `148` | The Shadow Who Controls the Dark | 12 |
| `149` | Lord of the Lamp | 12 |
| `155` | Larvas | 12 |
| `162` | Tainted Wisdom | 12 |
| `164` | Lord of Zemia | 12 |
| `169` | Dark King of the Abyss | 25 |
| `171` | Big Eye | 12 |
| `172` | Armaill | 12 |
| `173` | Dark Prisoner | 25 |
| `174` | Hurricail | 12 |
| `175` | Ancient Brain | 25 |
| `177` | Monsturtle | 12 |
| `178` | Claw Reacher | 25 |
| `179` | Phantom Dewan | 12 |
| `180` | Arlownay | 12 |
| `181` | Dark Shade | 25 |
| `183` | Lucky Trinket | 12 |
| `184` | Genin | 12 |
| `188` | Synchar | 12 |
| `189` | Fusionist | 12 |
| `190` | Akakieisu | 25 |
| `194` | Terra the Terrible | 12 |
| `199` | Penguin Knight | 12 |
| `205` | Dorover | 12 |
| `206` | Twin Long Rods #1 | 12 |
| `215` | Flame Ghost | 12 |
| `218` | Two-mouth Darkruler | 12 |
| `220` | Masked Sorcerer | 12 |
| `222` | Midnight Fiend | 12 |
| `224` | Trap Master | 12 |
| `226` | Skull Stalker | 12 |
| `228` | Wood Remains | 10 |
| `231` | Wood Clown | 10 |
| `232` | Madjinn Gunn | 10 |
| `233` | Dark Titan of Terror | 10 |
| `239` | Vishwar Randi | 10 |
| `240` | The Drdek | 10 |
| `242` | Candle of Fate | 10 |
| `243` | Water Element | 10 |
| `244` | Dissolverock | 10 |
| `245` | Meda Bat | 10 |
| `247` | Root Water | 10 |
| `250` | Hyo | 10 |
| `253` | Angelwitch | 20 |
| `254` | Embryonic Beast | 10 |
| `257` | Stone Armadiller | 10 |
| `259` | Ancient Sorcerer | 10 |
| `260` | Lunar Queen Elzaim | 10 |
| `261` | Wicked Mirror | 10 |
| `264` | Wing Egg Elf | 10 |
| `266` | Princess of Tsurugi | 10 |
| `268` | Sectarian of Secrets | 10 |
| `269` | Versago the Destroyer | 20 |
| `270` | Wetha | 10 |
| `271` | Megirus Light | 10 |
| `276` | Ray & Temperature | 10 |
| `277` | Gorgon Egg | 20 |
| `279` | King Fog | 20 |
| `282` | Mystical Sheep #2 | 10 |
| `283` | Holograh | 10 |
| `295` | Bio Plant | 20 |
| `296` | One-eyed Shield Dragon | 10 |
| `298` | Wicked Dragon with the Ersatz Head | 10 |
| `303` | Dark Energy | 24 |
| `321` | Malevolent Nuzzler | 25 |
| `323` | Book of Secret Arts | 25 |
| `331` | Wasteland | 32 |
| `346` | Ookazi | 25 |
| `379` | La Jinn the Mystical Genie | 20 |
| `417` | Blast Juggler | 10 |
| `432` | Waterdragon Fairy | 10 |
| `446` | Aqua Snake | 10 |
| `461` | Bolt Penguin | 10 |
| `463` | Electric Snake | 10 |
| `477` | Alinsection | 10 |
| `478` | Insect Soldiers of the Sky | 10 |
| `479` | Cockroach Knight | 10 |
| `481` | Burglar | 10 |
| `486` | Boo Koo | 10 |
| `490` | Needle Ball | 10 |
| `503` | Turtle Raccoon | 10 |
| `534` | Minar | 10 |
| `538` | Niwatori | 10 |
| `568` | Anthrosaurus | 10 |
| `569` | Drooling Lizard | 10 |
| `573` | Little D | 10 |
| `585` | Mechanical Snail | 10 |
| `590` | Beaked Snake | 10 |
| `605` | Liquid Beast | 10 |
| `611` | Hiro's Shadow Scout | 10 |
| `612` | Lady of Faith | 20 |
| `676` | Commencement Dance | 25 |
| `682` | Eatgaboon | 25 |
| `683` | Bear Trap | 25 |
| `684` | Invisible Wire | 25 |
| `687` | Goblin Fan | 25 |
| `688` | Bad Reaction to Simochi | 25 |
| `693` | Contruct of Mask | 36 |
| `695` | Puppet Ritual | 36 |

## Comportamento e perfil de IA

O pool é temático de Fiend, Spellcaster, Rock e Zombie, com Wasteland como terreno e magias de suporte (Invigoration, Raise Body Heat, Dian Keto). O estilo observável é jogar Wasteland, equipar e atacar. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":true,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. A única alteração é `playsFieldSpells: true`: a amostra canônica contém Wasteland (`331`) ×3, um terreno do próprio pool; a IA pode jogá-lo quando as regras e a prioridade de ações existentes permitirem.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original. A dificuldade não modifica essas regras.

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

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 28`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=28 --id=high-mage-martis --difficulty=hard
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
