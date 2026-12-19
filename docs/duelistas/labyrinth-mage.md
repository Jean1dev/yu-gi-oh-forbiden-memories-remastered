# Labyrinth Mage

> Fonte de dados: `packages/data/data/duelists/labyrinth-mage.json` · Entrada no roster: `labyrinth-mage`

| Campo | Valor |
|---|---|
| Id no FM | 31 |
| Mão no original | 16 cartas (contexto histórico) |
| Dificuldade | `hard` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/labyrinth-mage.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Labyrinth Mage (id 31) é o mago do labirinto no `duelistinfo`, depois dos High Mages e antes de Seto 2nd. É uma variante única. A dificuldade `hard` segue: (1) a posição no trecho final, depois de todos os santuários; (2) `HandSize = 16`, igual aos High Mages; (3) o pool — Gate Guardian (3750), Twin-headed Thunder Dragon (2800), Sanga of the Thunder (2600) e Labyrinth Tank (2400), todos com peso 48, além de Stain Storm (120) e quatro armadilhas.

`hard` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 16` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #63 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de capuz cinza-pedra com broche em losango e cajado de orbe roxo, diante de paredes de tijolos de um labirinto em tons de pedra. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Labyrinth Mage original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/labyrinth-mage.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

93 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `028` | Rock Ogre Grotto #1 | Rock 800/1200 | 12 |
| `030` | Zombie Warrior | Zombie 1200/900 | 12 |
| `036` | The Snake Hair | Zombie 1500/1200 | 12 |
| `051` | Armored Lizard | Reptile 1500/1200 | 12 |
| `070` | Fiend Kraken | Aqua 1200/1400 | 12 |
| `071` | Jellyfish | Aqua 1200/1500 | 12 |
| `074` | Giant Soldier of Stone | Rock 1300/2000 | 24 |
| `076` | Krokodilus | Reptile 1100/1200 | 12 |
| `077` | Grappler | Reptile 1300/1200 | 12 |
| `089` | Catapult Turtle | Aqua 1000/2000 | 24 |
| `099` | Pumpking the King of Ghosts | Zombie 1800/2000 | 24 |
| `131` | Octoberser | Aqua 1600/1400 | 24 |
| `132` | The 13th Grave | Zombie 1200/900 | 12 |
| `140` | Toad Master | Aqua 1000/1000 | 12 |
| `146` | Temple of Skulls | Zombie 900/1300 | 12 |
| `150` | Akihiron | Aqua 1700/1400 | 24 |
| `153` | Dokuroizo the Grim Reaper | Zombie 900/1200 | 12 |
| `193` | Turtle Tiger | Aqua 1000/1500 | 12 |
| `196` | Arma Knight | Aqua 1000/1200 | 12 |
| `223` | Roaring Ocean Snake | Aqua 2100/1800 | 24 |
| `241` | Dark Assailant | Zombie 1200/1200 | 12 |
| `249` | Water Omotics | Aqua 1400/1200 | 12 |
| `257` | Stone Armadiller | Rock 800/1200 | 12 |
| `258` | Beastking of the Swamps | Aqua 1000/1100 | 12 |
| `263` | Rock Ogre Grotto #2 | Rock 700/1400 | 12 |
| `320` | Stop Defense | magica | 48 |
| `351` | Yaranzo | Zombie 1300/1500 | 12 |
| `361` | Flying Penguin | Aqua 1200/1000 | 12 |
| `366` | Labyrinth Wall | Rock 0/3000 | 24 |
| `367` | Jirai Gumo | Insect 2200/100 | 12 |
| `368` | Shadow Ghoul | Zombie 1600/1300 | 12 |
| `369` | Wall Shadow | Warrior 1600/3000 | 48 |
| `370` | Labyrinth Tank | Machine 2400/2400 | 48 |
| `371` | Sanga of the Thunder | Thunder 2600/2200 | 48 |
| `372` | Kazejin | Spellcaster 2400/2200 | 48 |
| `373` | Suijin | Aqua 2500/2400 | 48 |
| `374` | Gate Guardian | Warrior 3750/3400 | 48 |
| `375` | Dungeon Worm | Insect 1800/1500 | 24 |
| `376` | Monster Tamer | Warrior 1800/1600 | 24 |
| `381` | Toon Alligator | Reptile 800/1600 | 12 |
| `400` | Emperor of the Land and Sea | Reptile 1800/1500 | 24 |
| `425` | Thunder Dragon | Thunder 1600/1500 | 24 |
| `426` | Stone D. | Rock 2000/2300 | 48 |
| `430` | Water Magician | Spellcaster 1400/1000 | 12 |
| `431` | Ice Water | Aqua 1150/900 | 12 |
| `435` | Water Girl | Aqua 1250/1000 | 12 |
| `445` | Guardian of the Sea | Aqua 1300/1000 | 12 |
| `447` | Giant Red Seasnake | Aqua 1800/800 | 12 |
| `449` | 30,000-Year White Turtle | Aqua 1250/2100 | 24 |
| `450` | Kappa Avenger | Aqua 1200/900 | 12 |
| `453` | Millennium Golem | Rock 2000/2200 | 48 |
| `454` | Destroyer Golem | Rock 1500/1000 | 12 |
| `455` | Barrel Rock | Rock 1000/1300 | 12 |
| `456` | Minomushi Warrior | Warrior 1300/1200 | 12 |
| `457` | Stone Ghost | Rock 1200/1000 | 12 |
| `458` | Kaminari Attack | Thunder 1900/1400 | 24 |
| `459` | Tripwire Beast | Thunder 1200/1300 | 12 |
| `460` | Bolt Escargot | Thunder 1400/1500 | 12 |
| `462` | The Immortal of Thunder | Thunder 1500/1300 | 12 |
| `470` | Magical Ghost | Zombie 1300/1400 | 12 |
| `474` | Sea Kamen | Aqua 1100/1300 | 12 |
| `497` | Yado Karu | Aqua 900/1700 | 12 |
| `515` | The Statue of Easter Island | Rock 1100/1400 | 12 |
| `517` | Sand Stone | Rock 1300/1600 | 12 |
| `518` | Boulder Tortoise | Aqua 1450/2200 | 24 |
| `519` | Fire Kraken | Aqua 1600/1500 | 24 |
| `520` | Turtle Bird | Aqua 1900/1700 | 24 |
| `531` | Mystical Sand | Rock 2100/1700 | 24 |
| `545` | Skelgon | Zombie 1700/1900 | 24 |
| `550` | Behegon | Aqua 1350/1000 | 12 |
| `564` | Great Mammoth of Goldfine | Zombie 2200/1800 | 48 |
| `566` | Yormungarde | Reptile 1200/900 | 12 |
| `583` | Weather Report | Aqua 950/1500 | 12 |
| `593` | Giant Turtle Who Feeds on Flames | Aqua 1400/1800 | 24 |
| `596` | Ghoul with an Appetite | Zombie 1600/1200 | 12 |
| `599` | Violent Rain | Aqua 1550/800 | 12 |
| `613` | Twin-headed Thunder Dragon | Thunder 2800/2100 | 48 |
| `615` | Armored Starfish | Aqua 850/1400 | 12 |
| `623` | The Thing That Hides In the Mud | Rock 1200/1300 | 12 |
| `624` | High Tide Gyojin | Aqua 1650/1300 | 12 |
| `625` | Fairy of the Fountain | Aqua 1600/1100 | 12 |
| `630` | Ancient Lizard Warrior | Reptile 1400/1100 | 12 |
| `632` | Stone Ogre Grotto | Rock 1600/1500 | 24 |
| `634` | Night Lizard | Aqua 1150/1300 | 12 |
| `639` | Amphibious Bugroth | Aqua 1850/1300 | 24 |
| `646` | Gruesome Goo | Aqua 1300/700 | 12 |
| `647` | Hyosube | Aqua 1500/900 | 12 |
| `652` | Magical Labyrinth | equipamento | 24 |
| `655` | Cursebreaker | magica | 24 |
| `660` | Stain Storm | magica | 120 |
| `685` | Acid Trap Hole | armadilha | 64 |
| `689` | Reverse Trap | armadilha | 64 |
| `690` | Fake Trap | armadilha | 60 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 26 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Gate Guardian (3750) ×2, Twin-headed Thunder Dragon (2800) ×3, Sanga of the Thunder (2600) ×1. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `028` | Rock Ogre Grotto #1 | Rock 800/1200 |
| 2 | `036` | The Snake Hair | Zombie 1500/1200 |
| 1 | `074` | Giant Soldier of Stone | Rock 1300/2000 |
| 1 | `077` | Grappler | Reptile 1300/1200 |
| 2 | `196` | Arma Knight | Aqua 1000/1200 |
| 1 | `241` | Dark Assailant | Zombie 1200/1200 |
| 1 | `258` | Beastking of the Swamps | Aqua 1000/1100 |
| 2 | `369` | Wall Shadow | Warrior 1600/3000 |
| 1 | `371` | Sanga of the Thunder | Thunder 2600/2200 |
| 1 | `372` | Kazejin | Spellcaster 2400/2200 |
| 1 | `373` | Suijin | Aqua 2500/2400 |
| 2 | `374` | Gate Guardian | Warrior 3750/3400 |
| 1 | `375` | Dungeon Worm | Insect 1800/1500 |
| 3 | `426` | Stone D. | Rock 2000/2300 |
| 1 | `447` | Giant Red Seasnake | Aqua 1800/800 |
| 1 | `449` | 30,000-Year White Turtle | Aqua 1250/2100 |
| 2 | `518` | Boulder Tortoise | Aqua 1450/2200 |
| 1 | `531` | Mystical Sand | Rock 2100/1700 |
| 1 | `596` | Ghoul with an Appetite | Zombie 1600/1200 |
| 1 | `599` | Violent Rain | Aqua 1550/800 |
| 3 | `613` | Twin-headed Thunder Dragon | Thunder 2800/2100 |
| 1 | `632` | Stone Ogre Grotto | Rock 1600/1500 |
| 3 | `660` | Stain Storm | magica |
| 1 | `685` | Acid Trap Hole | armadilha |
| 2 | `689` | Reverse Trap | armadilha |
| 3 | `690` | Fake Trap | armadilha |

31 monstros, 6 armadilhas e 3 mágicas, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (130 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `010` | Blackland Fire Dragon | 16 |
| `019` | Right Arm of the Forbidden One | 6 |
| `023` | The Wicked Worm Beast | 16 |
| `025` | Horn Imp | 16 |
| `030` | Zombie Warrior | 40 |
| `034` | Saggi the Dark Clown | 16 |
| `036` | The Snake Hair | 16 |
| `040` | Dragon Piper | 16 |
| `045` | Oscillo Hero #2 | 16 |
| `053` | Killer Needle | 16 |
| `059` | Mammoth Graveyard | 16 |
| `061` | Wolf | 16 |
| `065` | Silver Fang | 16 |
| `070` | Fiend Kraken | 16 |
| `071` | Jellyfish | 16 |
| `074` | Giant Soldier of Stone | 14 |
| `080` | Uraby | 16 |
| `089` | Catapult Turtle | 14 |
| `096` | Armored Zombie | 16 |
| `097` | Dragon Zombie | 16 |
| `098` | Clown Zombie | 16 |
| `103` | Job-Change Mirror | 16 |
| `108` | Graveyard and the Hand of Invitation | 16 |
| `109` | Goddess with the Third Eye | 16 |
| `110` | Hero of the East | 16 |
| `115` | Kamion Wizard | 16 |
| `118` | Supporter in the Shadows | 16 |
| `119` | Trial of Nightmares | 16 |
| `120` | Dream Clown | 16 |
| `121` | Sleeping Lion | 16 |
| `131` | Octoberser | 14 |
| `132` | The 13th Grave | 38 |
| `135` | Fiend's Hand | 16 |
| `138` | Dragon Statue | 16 |
| `139` | Blue-eyed Silver Zombie | 16 |
| `140` | Toad Master | 38 |
| `141` | Spiked Snail | 14 |
| `150` | Akihiron | 12 |
| `152` | The Melting Red Shadow | 14 |
| `154` | Fire Reaper | 14 |
| `162` | Tainted Wisdom | 14 |
| `164` | Lord of Zemia | 14 |
| `169` | Dark King of the Abyss | 14 |
| `171` | Big Eye | 14 |
| `172` | Armaill | 14 |
| `177` | Monsturtle | 14 |
| `181` | Dark Shade | 14 |
| `191` | LALA Li-oon | 14 |
| `193` | Turtle Tiger | 14 |
| `196` | Arma Knight | 30 |
| `199` | Penguin Knight | 14 |
| `201` | Frenzied Panda | 14 |
| `203` | Phantom Ghost | 14 |
| `205` | Dorover | 14 |
| `206` | Twin Long Rods #1 | 14 |
| `211` | Kaminarikozou | 14 |
| `215` | Flame Ghost | 14 |
| `219` | Solitude | 14 |
| `220` | Masked Sorcerer | 14 |
| `221` | Kumootoko | 14 |
| `225` | Fiend Sword | 14 |
| `227` | Hitodenchak | 14 |
| `228` | Wood Remains | 14 |
| `231` | Wood Clown | 14 |
| `233` | Dark Titan of Terror | 14 |
| `236` | Guardian of the Labyrinth | 14 |
| `237` | Haniwa | 14 |
| `243` | Water Element | 14 |
| `244` | Dissolverock | 14 |
| `246` | One Who Hunts Souls | 14 |
| `248` | Master & Expert | 14 |
| `250` | Hyo | 14 |
| `251` | Enchanting Mermaid | 14 |
| `256` | Dimensional Warrior | 14 |
| `257` | Stone Armadiller | 30 |
| `258` | Beastking of the Swamps | 30 |
| `259` | Ancient Sorcerer | 14 |
| `262` | The Little Swordsman of Aile | 14 |
| `263` | Rock Ogre Grotto #2 | 30 |
| `265` | The Furious Sea King | 14 |
| `269` | Versago the Destroyer | 14 |
| `270` | Wetha | 14 |
| `272` | Mavelus | 14 |
| `273` | Ancient Tree of Enlightenment | 14 |
| `274` | Green Phantom King | 14 |
| `276` | Ray & Temperature | 14 |
| `280` | Protector of the Throne | 14 |
| `290` | Moon Envoy | 14 |
| `291` | Fireyarou | 14 |
| `292` | Psychic Kappa | 14 |
| `293` | Masaki the Legendary Swordsman | 14 |
| `294` | Dragoness the Wicked Knight | 14 |
| `296` | One-eyed Shield Dragon | 14 |
| `335` | Yami | 36 |
| `366` | Labyrinth Wall | 30 |
| `368` | Shadow Ghoul | 30 |
| `375` | Dungeon Worm | 2 |
| `376` | Monster Tamer | 12 |
| `406` | Yaiba Robo | 16 |
| `414` | Shovel Crusher | 16 |
| `425` | Thunder Dragon | 12 |
| `432` | Waterdragon Fairy | 14 |
| `446` | Aqua Snake | 14 |
| `451` | Kanikabuto | 14 |
| `452` | Zarigun | 14 |
| `459` | Tripwire Beast | 14 |
| `460` | Bolt Escargot | 14 |
| `461` | Bolt Penguin | 14 |
| `462` | The Immortal of Thunder | 14 |
| `463` | Electric Snake | 14 |
| `496` | Wilmee | 14 |
| `503` | Turtle Raccoon | 14 |
| `514` | Brave Scizzar | 14 |
| `524` | Star Boy | 14 |
| `549` | Frog the Jam | 14 |
| `552` | Winged Dragon #2 | 14 |
| `556` | The Wandering Doomed | 14 |
| `567` | Darkworld Thorns | 14 |
| `576` | Giant Scorpion of the Tundra | 14 |
| `584` | Binding Chain | 14 |
| `591` | Morphing Jar | 14 |
| `601` | Tenderness | 14 |
| `602` | Penguin Soldier | 14 |
| `605` | Liquid Beast | 14 |
| `606` | Twin Long Rods 2 | 14 |
| `608` | Shining Friendship | 14 |
| `620` | Snakeyashi | 14 |
| `629` | Armored Rat | 14 |
| `642` | Mystical Sheep #1 | 14 |
| `643` | Disk Magician | 14 |

### sa-pow (138 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `010` | Blackland Fire Dragon | 15 |
| `019` | Right Arm of the Forbidden One | 6 |
| `023` | The Wicked Worm Beast | 15 |
| `025` | Horn Imp | 15 |
| `030` | Zombie Warrior | 30 |
| `034` | Saggi the Dark Clown | 15 |
| `036` | The Snake Hair | 15 |
| `040` | Dragon Piper | 15 |
| `045` | Oscillo Hero #2 | 14 |
| `053` | Killer Needle | 15 |
| `059` | Mammoth Graveyard | 15 |
| `061` | Wolf | 15 |
| `065` | Silver Fang | 15 |
| `070` | Fiend Kraken | 15 |
| `071` | Jellyfish | 15 |
| `074` | Giant Soldier of Stone | 16 |
| `080` | Uraby | 14 |
| `089` | Catapult Turtle | 16 |
| `096` | Armored Zombie | 14 |
| `097` | Dragon Zombie | 14 |
| `098` | Clown Zombie | 14 |
| `099` | Pumpking the King of Ghosts | 18 |
| `103` | Job-Change Mirror | 15 |
| `108` | Graveyard and the Hand of Invitation | 15 |
| `109` | Goddess with the Third Eye | 15 |
| `110` | Hero of the East | 15 |
| `115` | Kamion Wizard | 15 |
| `118` | Supporter in the Shadows | 15 |
| `119` | Trial of Nightmares | 15 |
| `120` | Dream Clown | 15 |
| `121` | Sleeping Lion | 15 |
| `131` | Octoberser | 16 |
| `132` | The 13th Grave | 30 |
| `135` | Fiend's Hand | 14 |
| `138` | Dragon Statue | 15 |
| `139` | Blue-eyed Silver Zombie | 15 |
| `140` | Toad Master | 30 |
| `141` | Spiked Snail | 14 |
| `150` | Akihiron | 14 |
| `152` | The Melting Red Shadow | 14 |
| `154` | Fire Reaper | 14 |
| `162` | Tainted Wisdom | 14 |
| `164` | Lord of Zemia | 14 |
| `169` | Dark King of the Abyss | 14 |
| `171` | Big Eye | 14 |
| `172` | Armaill | 14 |
| `177` | Monsturtle | 14 |
| `181` | Dark Shade | 14 |
| `191` | LALA Li-oon | 14 |
| `193` | Turtle Tiger | 14 |
| `196` | Arma Knight | 28 |
| `199` | Penguin Knight | 14 |
| `201` | Frenzied Panda | 14 |
| `203` | Phantom Ghost | 14 |
| `205` | Dorover | 14 |
| `206` | Twin Long Rods #1 | 14 |
| `211` | Kaminarikozou | 14 |
| `215` | Flame Ghost | 14 |
| `219` | Solitude | 14 |
| `220` | Masked Sorcerer | 14 |
| `221` | Kumootoko | 14 |
| `223` | Roaring Ocean Snake | 16 |
| `225` | Fiend Sword | 14 |
| `227` | Hitodenchak | 13 |
| `228` | Wood Remains | 13 |
| `231` | Wood Clown | 14 |
| `233` | Dark Titan of Terror | 14 |
| `236` | Guardian of the Labyrinth | 14 |
| `237` | Haniwa | 14 |
| `243` | Water Element | 14 |
| `244` | Dissolverock | 14 |
| `246` | One Who Hunts Souls | 14 |
| `248` | Master & Expert | 14 |
| `250` | Hyo | 14 |
| `251` | Enchanting Mermaid | 14 |
| `256` | Dimensional Warrior | 14 |
| `257` | Stone Armadiller | 28 |
| `258` | Beastking of the Swamps | 28 |
| `259` | Ancient Sorcerer | 14 |
| `262` | The Little Swordsman of Aile | 14 |
| `263` | Rock Ogre Grotto #2 | 28 |
| `265` | The Furious Sea King | 14 |
| `269` | Versago the Destroyer | 14 |
| `270` | Wetha | 13 |
| `272` | Mavelus | 13 |
| `273` | Ancient Tree of Enlightenment | 13 |
| `274` | Green Phantom King | 13 |
| `276` | Ray & Temperature | 13 |
| `280` | Protector of the Throne | 13 |
| `290` | Moon Envoy | 13 |
| `291` | Fireyarou | 13 |
| `292` | Psychic Kappa | 13 |
| `293` | Masaki the Legendary Swordsman | 13 |
| `294` | Dragoness the Wicked Knight | 13 |
| `296` | One-eyed Shield Dragon | 13 |
| `335` | Yami | 30 |
| `366` | Labyrinth Wall | 28 |
| `368` | Shadow Ghoul | 28 |
| `370` | Labyrinth Tank | 1 |
| `375` | Dungeon Worm | 1 |
| `376` | Monster Tamer | 14 |
| `406` | Yaiba Robo | 13 |
| `414` | Shovel Crusher | 13 |
| `425` | Thunder Dragon | 14 |
| `426` | Stone D. | 16 |
| `432` | Waterdragon Fairy | 13 |
| `446` | Aqua Snake | 13 |
| `451` | Kanikabuto | 13 |
| `452` | Zarigun | 13 |
| `453` | Millennium Golem | 16 |
| `459` | Tripwire Beast | 13 |
| `460` | Bolt Escargot | 13 |
| `461` | Bolt Penguin | 13 |
| `462` | The Immortal of Thunder | 13 |
| `463` | Electric Snake | 13 |
| `496` | Wilmee | 13 |
| `503` | Turtle Raccoon | 13 |
| `514` | Brave Scizzar | 13 |
| `524` | Star Boy | 13 |
| `531` | Mystical Sand | 16 |
| `549` | Frog the Jam | 13 |
| `552` | Winged Dragon #2 | 13 |
| `556` | The Wandering Doomed | 13 |
| `564` | Great Mammoth of Goldfine | 16 |
| `567` | Darkworld Thorns | 13 |
| `576` | Giant Scorpion of the Tundra | 13 |
| `584` | Binding Chain | 13 |
| `591` | Morphing Jar | 13 |
| `601` | Tenderness | 13 |
| `602` | Penguin Soldier | 13 |
| `605` | Liquid Beast | 13 |
| `606` | Twin Long Rods 2 | 13 |
| `608` | Shining Friendship | 13 |
| `613` | Twin-headed Thunder Dragon | 16 |
| `620` | Snakeyashi | 13 |
| `629` | Armored Rat | 13 |
| `642` | Mystical Sheep #1 | 14 |
| `643` | Disk Magician | 14 |

### sa-tec (138 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `010` | Blackland Fire Dragon | 14 |
| `019` | Right Arm of the Forbidden One | 5 |
| `023` | The Wicked Worm Beast | 14 |
| `025` | Horn Imp | 14 |
| `030` | Zombie Warrior | 30 |
| `034` | Saggi the Dark Clown | 14 |
| `036` | The Snake Hair | 14 |
| `040` | Dragon Piper | 14 |
| `045` | Oscillo Hero #2 | 14 |
| `053` | Killer Needle | 14 |
| `059` | Mammoth Graveyard | 14 |
| `061` | Wolf | 14 |
| `065` | Silver Fang | 14 |
| `070` | Fiend Kraken | 14 |
| `071` | Jellyfish | 14 |
| `080` | Uraby | 14 |
| `096` | Armored Zombie | 14 |
| `097` | Dragon Zombie | 14 |
| `098` | Clown Zombie | 14 |
| `103` | Job-Change Mirror | 14 |
| `108` | Graveyard and the Hand of Invitation | 14 |
| `109` | Goddess with the Third Eye | 14 |
| `110` | Hero of the East | 14 |
| `115` | Kamion Wizard | 14 |
| `118` | Supporter in the Shadows | 14 |
| `119` | Trial of Nightmares | 14 |
| `120` | Dream Clown | 14 |
| `121` | Sleeping Lion | 14 |
| `132` | The 13th Grave | 30 |
| `135` | Fiend's Hand | 14 |
| `138` | Dragon Statue | 14 |
| `139` | Blue-eyed Silver Zombie | 14 |
| `140` | Toad Master | 30 |
| `141` | Spiked Snail | 13 |
| `152` | The Melting Red Shadow | 13 |
| `154` | Fire Reaper | 13 |
| `162` | Tainted Wisdom | 13 |
| `164` | Lord of Zemia | 13 |
| `169` | Dark King of the Abyss | 13 |
| `171` | Big Eye | 13 |
| `172` | Armaill | 13 |
| `177` | Monsturtle | 13 |
| `181` | Dark Shade | 13 |
| `191` | LALA Li-oon | 13 |
| `193` | Turtle Tiger | 13 |
| `196` | Arma Knight | 28 |
| `199` | Penguin Knight | 13 |
| `201` | Frenzied Panda | 13 |
| `203` | Phantom Ghost | 13 |
| `205` | Dorover | 13 |
| `206` | Twin Long Rods #1 | 13 |
| `211` | Kaminarikozou | 13 |
| `215` | Flame Ghost | 13 |
| `219` | Solitude | 13 |
| `220` | Masked Sorcerer | 13 |
| `221` | Kumootoko | 13 |
| `225` | Fiend Sword | 13 |
| `227` | Hitodenchak | 13 |
| `228` | Wood Remains | 13 |
| `231` | Wood Clown | 13 |
| `233` | Dark Titan of Terror | 13 |
| `236` | Guardian of the Labyrinth | 13 |
| `237` | Haniwa | 13 |
| `243` | Water Element | 13 |
| `244` | Dissolverock | 13 |
| `246` | One Who Hunts Souls | 13 |
| `248` | Master & Expert | 13 |
| `250` | Hyo | 13 |
| `251` | Enchanting Mermaid | 13 |
| `256` | Dimensional Warrior | 13 |
| `257` | Stone Armadiller | 28 |
| `258` | Beastking of the Swamps | 28 |
| `259` | Ancient Sorcerer | 13 |
| `262` | The Little Swordsman of Aile | 13 |
| `263` | Rock Ogre Grotto #2 | 28 |
| `265` | The Furious Sea King | 13 |
| `269` | Versago the Destroyer | 13 |
| `270` | Wetha | 13 |
| `272` | Mavelus | 13 |
| `273` | Ancient Tree of Enlightenment | 13 |
| `274` | Green Phantom King | 13 |
| `276` | Ray & Temperature | 13 |
| `280` | Protector of the Throne | 13 |
| `290` | Moon Envoy | 13 |
| `291` | Fireyarou | 13 |
| `292` | Psychic Kappa | 13 |
| `293` | Masaki the Legendary Swordsman | 13 |
| `294` | Dragoness the Wicked Knight | 13 |
| `296` | One-eyed Shield Dragon | 13 |
| `304` | Axe of Despair | 24 |
| `305` | Laser Cannon Armor | 24 |
| `316` | Electro-whip | 12 |
| `319` | Mystical Moon | 12 |
| `321` | Malevolent Nuzzler | 24 |
| `326` | Raise Body Heat | 24 |
| `335` | Yami | 36 |
| `338` | Mooyan Curry | 12 |
| `339` | Red Medicine | 12 |
| `340` | Goblin's Secret Remedy | 12 |
| `345` | Final Flame | 12 |
| `368` | Shadow Ghoul | 28 |
| `406` | Yaiba Robo | 13 |
| `414` | Shovel Crusher | 13 |
| `432` | Waterdragon Fairy | 13 |
| `446` | Aqua Snake | 13 |
| `451` | Kanikabuto | 13 |
| `452` | Zarigun | 13 |
| `459` | Tripwire Beast | 13 |
| `460` | Bolt Escargot | 13 |
| `461` | Bolt Penguin | 13 |
| `462` | The Immortal of Thunder | 12 |
| `463` | Electric Snake | 12 |
| `496` | Wilmee | 12 |
| `503` | Turtle Raccoon | 12 |
| `514` | Brave Scizzar | 12 |
| `524` | Star Boy | 12 |
| `549` | Frog the Jam | 12 |
| `552` | Winged Dragon #2 | 12 |
| `556` | The Wandering Doomed | 12 |
| `567` | Darkworld Thorns | 12 |
| `576` | Giant Scorpion of the Tundra | 12 |
| `584` | Binding Chain | 12 |
| `591` | Morphing Jar | 12 |
| `601` | Tenderness | 12 |
| `602` | Penguin Soldier | 12 |
| `605` | Liquid Beast | 12 |
| `606` | Twin Long Rods 2 | 12 |
| `608` | Shining Friendship | 12 |
| `620` | Snakeyashi | 12 |
| `629` | Armored Rat | 12 |
| `642` | Mystical Sheep #1 | 13 |
| `643` | Disk Magician | 13 |
| `652` | Magical Labyrinth | 24 |
| `655` | Cursebreaker | 24 |
| `683` | Bear Trap | 24 |
| `684` | Invisible Wire | 24 |
| `687` | Goblin Fan | 24 |
| `688` | Bad Reaction to Simochi | 24 |

## Comportamento e perfil de IA

O pool é temático de Aqua, Rock e Zombie com muita armadilha (Acid Trap Hole, Reverse Trap, Fake Trap) e Stain Storm; não há terreno. O estilo observável é de deck defensivo com monstros fortes raros. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":false,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. `playsFieldSpells: false` também é o default e é coerente com a amostra canônica, que não contém nenhum terreno.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original; as armadilhas (Acid Trap Hole, Reverse Trap, Fake Trap) dependem do suporte de armadilhas existente. A dificuldade não modifica essas regras.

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

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 31`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=31 --id=labyrinth-mage --difficulty=hard
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
