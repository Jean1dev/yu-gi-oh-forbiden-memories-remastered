# Villager3

> Fonte de dados: `packages/data/data/duelists/villager3.json` · Entrada no roster: `villager3`

| Campo | Valor |
|---|---|
| Id no FM | 6 |
| Mão no original | 5 cartas (contexto histórico) |
| Dificuldade | `easy` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/villager3.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Villager3 (id 6) é o terceiro aldeão do `duelistinfo`. É uma variante única e não foi agrupada com os outros aldeões. A dificuldade `easy` segue: (1) a posição no começo da campanha; (2) `HandSize = 5`, o mínimo do dump; (3) o pool — 169 cartas dispersas, com Flame Ghost, Waterdragon Fairy e Corroding Shark (1000–1100 ATK) como o núcleo mais pesado e Dragon Zombie (1600) com peso 20.

`easy` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 5` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #38 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura encapuzada de manto azul-ardósia com broche em onda, diante de casas de vilarejo junto a um céu de aurora, com halo azul-claro. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Villager3 original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/villager3.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

169 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `004` | Baby Dragon | Dragon 1200/700 | 18 |
| `009` | Shadow Specter | Zombie 500/200 | 1 |
| `024` | Skull Servant | Zombie 300/200 | 1 |
| `028` | Rock Ogre Grotto #1 | Rock 800/1200 | 20 |
| `029` | Mountain Warrior | Beast-Warrior 600/1000 | 10 |
| `030` | Zombie Warrior | Zombie 1200/900 | 4 |
| `040` | Dragon Piper | Pyro 200/1800 | 10 |
| `045` | Oscillo Hero #2 | Thunder 1000/500 | 4 |
| `047` | Torike | Beast 1200/600 | 20 |
| `048` | Sangan | Fiend 1000/600 | 10 |
| `059` | Mammoth Graveyard | Dinosaur 1200/800 | 10 |
| `061` | Wolf | Beast 1200/800 | 10 |
| `065` | Silver Fang | Beast 1200/800 | 10 |
| `096` | Armored Zombie | Zombie 1500/0 | 4 |
| `097` | Dragon Zombie | Zombie 1600/0 | 20 |
| `098` | Clown Zombie | Zombie 1350/0 | 1 |
| `100` | Battle Warrior | Warrior 700/1000 | 18 |
| `108` | Graveyard and the Hand of Invitation | Zombie 700/900 | 20 |
| `113` | Dark Gray | Beast 800/900 | 18 |
| `114` | White Magical Hat | Spellcaster 1000/700 | 18 |
| `116` | Nightmare Scorpion | Insect 900/800 | 18 |
| `118` | Supporter in the Shadows | Warrior 1000/1000 | 10 |
| `132` | The 13th Grave | Zombie 1200/900 | 4 |
| `133` | Charubin the Fire Knight | Pyro 1100/800 | 18 |
| `135` | Fiend's Hand | Zombie 600/600 | 1 |
| `138` | Dragon Statue | Warrior 1100/900 | 10 |
| `139` | Blue-eyed Silver Zombie | Zombie 900/700 | 20 |
| `140` | Toad Master | Aqua 1000/1000 | 20 |
| `141` | Spiked Snail | Insect 700/1300 | 10 |
| `142` | Flame Manipulator | Spellcaster 900/1000 | 18 |
| `143` | Necrolancer the Timelord | Spellcaster 800/900 | 18 |
| `144` | Djinn the Watcher of the Wind | Spellcaster 700/900 | 10 |
| `146` | Temple of Skulls | Zombie 900/1300 | 1 |
| `152` | The Melting Red Shadow | Aqua 500/700 | 1 |
| `153` | Dokuroizo the Grim Reaper | Zombie 900/1200 | 4 |
| `154` | Fire Reaper | Zombie 700/500 | 1 |
| `155` | Larvas | Beast 800/1000 | 20 |
| `167` | Ancient Jar | Rock 400/200 | 1 |
| `169` | Dark King of the Abyss | Fiend 1200/800 | 10 |
| `172` | Armaill | Warrior 700/1300 | 10 |
| `173` | Dark Prisoner | Fiend 600/1000 | 10 |
| `175` | Ancient Brain | Fiend 1000/700 | 18 |
| `177` | Monsturtle | Aqua 800/1000 | 40 |
| `178` | Claw Reacher | Fiend 1000/800 | 20 |
| `180` | Arlownay | Plant 800/1000 | 20 |
| `181` | Dark Shade | Fiend 1000/1000 | 10 |
| `188` | Synchar | Beast 800/900 | 18 |
| `189` | Fusionist | Beast 900/700 | 10 |
| `190` | Akakieisu | Spellcaster 1000/800 | 20 |
| `191` | LALA Li-oon | Thunder 600/600 | 1 |
| `196` | Arma Knight | Aqua 1000/1200 | 1 |
| `197` | Mech Mole Zombie | Zombie 500/400 | 1 |
| `199` | Penguin Knight | Aqua 900/800 | 38 |
| `203` | Phantom Ghost | Zombie 600/800 | 1 |
| `205` | Dorover | Aqua 900/800 | 38 |
| `206` | Twin Long Rods #1 | Aqua 900/700 | 20 |
| `211` | Kaminarikozou | Thunder 700/600 | 1 |
| `215` | Flame Ghost | Zombie 1000/800 | 46 |
| `218` | Two-mouth Darkruler | Dinosaur 900/700 | 8 |
| `224` | Trap Master | Warrior 500/1100 | 8 |
| `226` | Skull Stalker | Warrior 900/800 | 16 |
| `227` | Hitodenchak | Aqua 600/700 | 1 |
| `228` | Wood Remains | Zombie 1000/900 | 38 |
| `231` | Wood Clown | Warrior 800/1200 | 8 |
| `237` | Haniwa | Rock 500/500 | 1 |
| `239` | Vishwar Randi | Warrior 900/700 | 8 |
| `241` | Dark Assailant | Zombie 1200/1200 | 1 |
| `243` | Water Element | Aqua 900/700 | 20 |
| `244` | Dissolverock | Rock 900/1000 | 38 |
| `247` | Root Water | Fish 900/800 | 16 |
| `250` | Hyo | Warrior 800/1200 | 8 |
| `252` | Nekogal #1 | Beast 1100/900 | 8 |
| `253` | Angelwitch | Spellcaster 800/1000 | 20 |
| `257` | Stone Armadiller | Rock 800/1200 | 20 |
| `258` | Beastking of the Swamps | Aqua 1000/1100 | 2 |
| `260` | Lunar Queen Elzaim | Fairy 750/1100 | 16 |
| `263` | Rock Ogre Grotto #2 | Rock 700/1400 | 2 |
| `264` | Wing Egg Elf | Fairy 500/1300 | 20 |
| `265` | The Furious Sea King | Aqua 800/700 | 2 |
| `266` | Princess of Tsurugi | Warrior 900/700 | 8 |
| `269` | Versago the Destroyer | Fiend 1100/900 | 8 |
| `270` | Wetha | Aqua 1000/900 | 38 |
| `276` | Ray & Temperature | Fairy 1000/1000 | 8 |
| `277` | Gorgon Egg | Fiend 300/1300 | 8 |
| `279` | King Fog | Fiend 1000/900 | 16 |
| `282` | Mystical Sheep #2 | Beast 800/1000 | 20 |
| `283` | Holograh | Machine 1100/700 | 20 |
| `288` | Dark Artist | Fiend 600/1400 | 8 |
| `289` | Change Slime | Aqua 400/300 | 1 |
| `292` | Psychic Kappa | Aqua 400/1000 | 1 |
| `295` | Bio Plant | Fiend 600/1300 | 16 |
| `296` | One-eyed Shield Dragon | Dragon 700/1300 | 8 |
| `298` | Wicked Dragon with the Ersatz Head | Dragon 900/900 | 20 |
| `300` | Kurama | Winged Beast 800/800 | 8 |
| `339` | Red Medicine | magica | 64 |
| `345` | Final Flame | magica | 32 |
| `359` | Three-legged Zombies | Zombie 1100/800 | 38 |
| `361` | Flying Penguin | Aqua 1200/1000 | 1 |
| `367` | Jirai Gumo | Insect 2200/100 | 1 |
| `387` | Mystic Lamp | Spellcaster 400/300 | 2 |
| `393` | Zone Eater | Aqua 250/200 | 1 |
| `394` | Steel Scorpion | Machine 250/300 | 2 |
| `395` | Dancing Elf | Fairy 300/200 | 2 |
| `397` | Leghul | Insect 300/350 | 2 |
| `398` | Ooguchi | Aqua 300/250 | 1 |
| `399` | Swordsman from a Foreign Land | Warrior 250/250 | 2 |
| `402` | Monster Eye | Fiend 250/300 | 2 |
| `410` | Mechanical Spider | Machine 400/500 | 2 |
| `411` | Bat | Machine 300/350 | 2 |
| `417` | Blast Juggler | Machine 800/900 | 16 |
| `422` | Jinzo #7 | Machine 500/400 | 2 |
| `429` | Goddess of Whim | Fairy 950/700 | 12 |
| `430` | Water Magician | Spellcaster 1400/1000 | 1 |
| `431` | Ice Water | Aqua 1150/900 | 6 |
| `432` | Waterdragon Fairy | Aqua 1100/700 | 46 |
| `435` | Water Girl | Aqua 1250/1000 | 1 |
| `444` | Turu-Purun | Aqua 450/500 | 1 |
| `445` | Guardian of the Sea | Aqua 1300/1000 | 1 |
| `446` | Aqua Snake | Aqua 1050/900 | 30 |
| `450` | Kappa Avenger | Aqua 1200/900 | 2 |
| `451` | Kanikabuto | Aqua 650/900 | 6 |
| `452` | Zarigun | Aqua 600/700 | 1 |
| `455` | Barrel Rock | Rock 1000/1300 | 1 |
| `457` | Stone Ghost | Rock 1200/1000 | 1 |
| `461` | Bolt Penguin | Thunder 1100/800 | 38 |
| `463` | Electric Snake | Thunder 800/900 | 38 |
| `474` | Sea Kamen | Aqua 1100/1300 | 1 |
| `477` | Alinsection | Insect 950/700 | 12 |
| `478` | Insect Soldiers of the Sky | Insect 1000/800 | 20 |
| `479` | Cockroach Knight | Insect 800/900 | 16 |
| `481` | Burglar | Beast 850/800 | 12 |
| `484` | Ameba | Aqua 300/350 | 1 |
| `489` | Barrel Lily | Plant 1100/600 | 16 |
| `503` | Turtle Raccoon | Aqua 700/900 | 20 |
| `505` | Prisman | Rock 800/1000 | 46 |
| `516` | Muka Muka | Rock 600/300 | 1 |
| `524` | Star Boy | Aqua 550/500 | 1 |
| `530` | Eldeen | Spellcaster 950/1000 | 12 |
| `534` | Minar | Insect 800/750 | 8 |
| `537` | Mega Thunderball | Thunder 750/600 | 1 |
| `538` | Niwatori | Winged Beast 900/800 | 16 |
| `539` | Corroding Shark | Zombie 110/700 | 46 |
| `548` | Bone Mouse | Zombie 400/300 | 1 |
| `549` | Frog the Jam | Aqua 700/500 | 1 |
| `550` | Behegon | Aqua 1350/1000 | 1 |
| `556` | The Wandering Doomed | Zombie 800/600 | 1 |
| `558` | Pot the Trick | Rock 400/400 | 1 |
| `559` | Oscillo Hero | Warrior 1250/700 | 12 |
| `568` | Anthrosaurus | Dinosaur 1000/850 | 16 |
| `569` | Drooling Lizard | Reptile 900/800 | 16 |
| `573` | Little D | Dinosaur 1100/700 | 20 |
| `580` | Patrol Robo | Machine 1100/1900 | 8 |
| `583` | Weather Report | Aqua 950/1500 | 1 |
| `585` | Mechanical Snail | Machine 800/1000 | 20 |
| `588` | Living Vase | Plant 900/1100 | 8 |
| `590` | Beaked Snake | Reptile 800/900 | 16 |
| `591` | Morphing Jar | Rock 700/600 | 1 |
| `592` | Muse-A | Fairy 850/900 | 16 |
| `599` | Violent Rain | Aqua 1550/800 | 1 |
| `602` | Penguin Soldier | Aqua 750/500 | 1 |
| `605` | Liquid Beast | Aqua 950/800 | 44 |
| `606` | Twin Long Rods 2 | Aqua 850/700 | 6 |
| `610` | Electric Lizard | Thunder 850/800 | 30 |
| `612` | Lady of Faith | Spellcaster 1100/800 | 16 |
| `615` | Armored Starfish | Aqua 850/1400 | 1 |
| `634` | Night Lizard | Aqua 1150/1300 | 1 |
| `640` | Acid Crawler | Insect 900/700 | 8 |
| `646` | Gruesome Goo | Aqua 1300/700 | 20 |
| `647` | Hyosube | Aqua 1500/900 | 1 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 34 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Gruesome Goo (1300) ×1, Torike (1200) ×1, Baby Dragon (1200) ×1. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `004` | Baby Dragon | Dragon 1200/700 |
| 2 | `028` | Rock Ogre Grotto #1 | Rock 800/1200 |
| 1 | `047` | Torike | Beast 1200/600 |
| 1 | `061` | Wolf | Beast 1200/800 |
| 1 | `135` | Fiend's Hand | Zombie 600/600 |
| 1 | `138` | Dragon Statue | Warrior 1100/900 |
| 1 | `140` | Toad Master | Aqua 1000/1000 |
| 1 | `142` | Flame Manipulator | Spellcaster 900/1000 |
| 1 | `177` | Monsturtle | Aqua 800/1000 |
| 1 | `178` | Claw Reacher | Fiend 1000/800 |
| 1 | `199` | Penguin Knight | Aqua 900/800 |
| 1 | `205` | Dorover | Aqua 900/800 |
| 1 | `215` | Flame Ghost | Zombie 1000/800 |
| 1 | `218` | Two-mouth Darkruler | Dinosaur 900/700 |
| 1 | `226` | Skull Stalker | Warrior 900/800 |
| 1 | `228` | Wood Remains | Zombie 1000/900 |
| 1 | `244` | Dissolverock | Rock 900/1000 |
| 1 | `247` | Root Water | Fish 900/800 |
| 1 | `253` | Angelwitch | Spellcaster 800/1000 |
| 1 | `264` | Wing Egg Elf | Fairy 500/1300 |
| 1 | `269` | Versago the Destroyer | Fiend 1100/900 |
| 2 | `345` | Final Flame | magica |
| 1 | `359` | Three-legged Zombies | Zombie 1100/800 |
| 3 | `461` | Bolt Penguin | Thunder 1100/800 |
| 2 | `463` | Electric Snake | Thunder 800/900 |
| 1 | `489` | Barrel Lily | Plant 1100/600 |
| 2 | `568` | Anthrosaurus | Dinosaur 1000/850 |
| 1 | `580` | Patrol Robo | Machine 1100/1900 |
| 1 | `590` | Beaked Snake | Reptile 800/900 |
| 1 | `605` | Liquid Beast | Aqua 950/800 |
| 1 | `606` | Twin Long Rods 2 | Aqua 850/700 |
| 1 | `610` | Electric Lizard | Thunder 850/800 |
| 1 | `640` | Acid Crawler | Insect 900/700 |
| 1 | `646` | Gruesome Goo | Aqua 1300/700 |

38 monstros e 2 mágicas, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (102 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `004` | Baby Dragon | 18 |
| `009` | Shadow Specter | 18 |
| `020` | Left Arm of the Forbidden One | 8 |
| `024` | Skull Servant | 18 |
| `040` | Dragon Piper | 18 |
| `045` | Oscillo Hero #2 | 18 |
| `047` | Torike | 18 |
| `059` | Mammoth Graveyard | 18 |
| `061` | Wolf | 18 |
| `065` | Silver Fang | 18 |
| `096` | Armored Zombie | 18 |
| `097` | Dragon Zombie | 18 |
| `098` | Clown Zombie | 18 |
| `108` | Graveyard and the Hand of Invitation | 18 |
| `118` | Supporter in the Shadows | 18 |
| `133` | Charubin the Fire Knight | 18 |
| `135` | Fiend's Hand | 18 |
| `138` | Dragon Statue | 18 |
| `139` | Blue-eyed Silver Zombie | 18 |
| `140` | Toad Master | 36 |
| `141` | Spiked Snail | 18 |
| `142` | Flame Manipulator | 18 |
| `152` | The Melting Red Shadow | 18 |
| `154` | Fire Reaper | 18 |
| `155` | Larvas | 18 |
| `162` | Tainted Wisdom | 18 |
| `167` | Ancient Jar | 18 |
| `169` | Dark King of the Abyss | 18 |
| `172` | Armaill | 18 |
| `177` | Monsturtle | 24 |
| `178` | Claw Reacher | 18 |
| `180` | Arlownay | 18 |
| `181` | Dark Shade | 18 |
| `190` | Akakieisu | 18 |
| `191` | LALA Li-oon | 18 |
| `197` | Mech Mole Zombie | 18 |
| `199` | Penguin Knight | 18 |
| `203` | Phantom Ghost | 18 |
| `205` | Dorover | 18 |
| `206` | Twin Long Rods #1 | 18 |
| `211` | Kaminarikozou | 18 |
| `215` | Flame Ghost | 36 |
| `219` | Solitude | 18 |
| `227` | Hitodenchak | 18 |
| `228` | Wood Remains | 36 |
| `231` | Wood Clown | 18 |
| `237` | Haniwa | 18 |
| `243` | Water Element | 18 |
| `244` | Dissolverock | 36 |
| `250` | Hyo | 18 |
| `253` | Angelwitch | 18 |
| `257` | Stone Armadiller | 36 |
| `260` | Lunar Queen Elzaim | 18 |
| `262` | The Little Swordsman of Aile | 18 |
| `263` | Rock Ogre Grotto #2 | 36 |
| `264` | Wing Egg Elf | 18 |
| `265` | The Furious Sea King | 18 |
| `269` | Versago the Destroyer | 18 |
| `270` | Wetha | 36 |
| `276` | Ray & Temperature | 18 |
| `279` | King Fog | 18 |
| `282` | Mystical Sheep #2 | 18 |
| `283` | Holograh | 18 |
| `289` | Change Slime | 18 |
| `292` | Psychic Kappa | 18 |
| `295` | Bio Plant | 18 |
| `296` | One-eyed Shield Dragon | 18 |
| `298` | Wicked Dragon with the Ersatz Head | 18 |
| `304` | Axe of Despair | 24 |
| `335` | Yami | 48 |
| `393` | Zone Eater | 16 |
| `394` | Steel Scorpion | 16 |
| `398` | Ooguchi | 18 |
| `432` | Waterdragon Fairy | 36 |
| `444` | Turu-Purun | 18 |
| `446` | Aqua Snake | 36 |
| `451` | Kanikabuto | 18 |
| `452` | Zarigun | 18 |
| `461` | Bolt Penguin | 36 |
| `463` | Electric Snake | 18 |
| `478` | Insect Soldiers of the Sky | 18 |
| `484` | Ameba | 18 |
| `503` | Turtle Raccoon | 18 |
| `516` | Muka Muka | 18 |
| `524` | Star Boy | 18 |
| `548` | Bone Mouse | 18 |
| `549` | Frog the Jam | 18 |
| `556` | The Wandering Doomed | 18 |
| `558` | Pot the Trick | 18 |
| `568` | Anthrosaurus | 18 |
| `573` | Little D | 18 |
| `585` | Mechanical Snail | 18 |
| `588` | Living Vase | 16 |
| `591` | Morphing Jar | 18 |
| `592` | Muse-A | 16 |
| `602` | Penguin Soldier | 18 |
| `605` | Liquid Beast | 18 |
| `606` | Twin Long Rods 2 | 18 |
| `612` | Lady of Faith | 18 |
| `629` | Armored Rat | 18 |
| `642` | Mystical Sheep #1 | 18 |
| `652` | Magical Labyrinth | 26 |

### sa-pow (136 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `004` | Baby Dragon | 14 |
| `009` | Shadow Specter | 14 |
| `020` | Left Arm of the Forbidden One | 6 |
| `023` | The Wicked Worm Beast | 14 |
| `024` | Skull Servant | 14 |
| `030` | Zombie Warrior | 28 |
| `034` | Saggi the Dark Clown | 14 |
| `040` | Dragon Piper | 14 |
| `045` | Oscillo Hero #2 | 14 |
| `047` | Torike | 14 |
| `053` | Killer Needle | 14 |
| `059` | Mammoth Graveyard | 14 |
| `061` | Wolf | 14 |
| `065` | Silver Fang | 14 |
| `096` | Armored Zombie | 14 |
| `097` | Dragon Zombie | 14 |
| `098` | Clown Zombie | 14 |
| `103` | Job-Change Mirror | 14 |
| `108` | Graveyard and the Hand of Invitation | 14 |
| `109` | Goddess with the Third Eye | 14 |
| `110` | Hero of the East | 14 |
| `118` | Supporter in the Shadows | 14 |
| `119` | Trial of Nightmares | 14 |
| `120` | Dream Clown | 14 |
| `132` | The 13th Grave | 28 |
| `133` | Charubin the Fire Knight | 14 |
| `135` | Fiend's Hand | 14 |
| `138` | Dragon Statue | 14 |
| `139` | Blue-eyed Silver Zombie | 14 |
| `140` | Toad Master | 26 |
| `141` | Spiked Snail | 14 |
| `142` | Flame Manipulator | 14 |
| `152` | The Melting Red Shadow | 14 |
| `154` | Fire Reaper | 14 |
| `155` | Larvas | 14 |
| `162` | Tainted Wisdom | 14 |
| `167` | Ancient Jar | 14 |
| `169` | Dark King of the Abyss | 14 |
| `171` | Big Eye | 14 |
| `172` | Armaill | 13 |
| `177` | Monsturtle | 28 |
| `178` | Claw Reacher | 13 |
| `180` | Arlownay | 13 |
| `181` | Dark Shade | 13 |
| `190` | Akakieisu | 13 |
| `191` | LALA Li-oon | 13 |
| `196` | Arma Knight | 28 |
| `197` | Mech Mole Zombie | 13 |
| `199` | Penguin Knight | 13 |
| `201` | Frenzied Panda | 13 |
| `203` | Phantom Ghost | 13 |
| `205` | Dorover | 13 |
| `206` | Twin Long Rods #1 | 13 |
| `211` | Kaminarikozou | 13 |
| `215` | Flame Ghost | 28 |
| `219` | Solitude | 13 |
| `221` | Kumootoko | 13 |
| `225` | Fiend Sword | 13 |
| `227` | Hitodenchak | 13 |
| `228` | Wood Remains | 28 |
| `231` | Wood Clown | 13 |
| `236` | Guardian of the Labyrinth | 13 |
| `237` | Haniwa | 13 |
| `243` | Water Element | 13 |
| `244` | Dissolverock | 28 |
| `246` | One Who Hunts Souls | 13 |
| `248` | Master & Expert | 13 |
| `250` | Hyo | 13 |
| `251` | Enchanting Mermaid | 13 |
| `253` | Angelwitch | 13 |
| `256` | Dimensional Warrior | 13 |
| `257` | Stone Armadiller | 28 |
| `258` | Beastking of the Swamps | 28 |
| `260` | Lunar Queen Elzaim | 13 |
| `262` | The Little Swordsman of Aile | 13 |
| `263` | Rock Ogre Grotto #2 | 28 |
| `264` | Wing Egg Elf | 13 |
| `265` | The Furious Sea King | 13 |
| `269` | Versago the Destroyer | 13 |
| `270` | Wetha | 28 |
| `272` | Mavelus | 13 |
| `273` | Ancient Tree of Enlightenment | 13 |
| `274` | Green Phantom King | 13 |
| `276` | Ray & Temperature | 13 |
| `279` | King Fog | 13 |
| `282` | Mystical Sheep #2 | 13 |
| `283` | Holograh | 13 |
| `289` | Change Slime | 13 |
| `290` | Moon Envoy | 13 |
| `292` | Psychic Kappa | 13 |
| `293` | Masaki the Legendary Swordsman | 13 |
| `294` | Dragoness the Wicked Knight | 13 |
| `295` | Bio Plant | 13 |
| `296` | One-eyed Shield Dragon | 13 |
| `298` | Wicked Dragon with the Ersatz Head | 13 |
| `335` | Yami | 36 |
| `393` | Zone Eater | 13 |
| `394` | Steel Scorpion | 12 |
| `398` | Ooguchi | 13 |
| `414` | Shovel Crusher | 13 |
| `432` | Waterdragon Fairy | 28 |
| `444` | Turu-Purun | 13 |
| `446` | Aqua Snake | 28 |
| `451` | Kanikabuto | 13 |
| `452` | Zarigun | 13 |
| `461` | Bolt Penguin | 26 |
| `463` | Electric Snake | 13 |
| `478` | Insect Soldiers of the Sky | 13 |
| `484` | Ameba | 13 |
| `496` | Wilmee | 13 |
| `503` | Turtle Raccoon | 13 |
| `516` | Muka Muka | 13 |
| `524` | Star Boy | 13 |
| `548` | Bone Mouse | 13 |
| `549` | Frog the Jam | 13 |
| `552` | Winged Dragon #2 | 13 |
| `556` | The Wandering Doomed | 13 |
| `558` | Pot the Trick | 13 |
| `567` | Darkworld Thorns | 14 |
| `568` | Anthrosaurus | 13 |
| `573` | Little D | 13 |
| `576` | Giant Scorpion of the Tundra | 14 |
| `584` | Binding Chain | 14 |
| `585` | Mechanical Snail | 13 |
| `588` | Living Vase | 12 |
| `591` | Morphing Jar | 13 |
| `592` | Muse-A | 12 |
| `601` | Tenderness | 13 |
| `602` | Penguin Soldier | 13 |
| `605` | Liquid Beast | 13 |
| `606` | Twin Long Rods 2 | 13 |
| `612` | Lady of Faith | 13 |
| `620` | Snakeyashi | 14 |
| `629` | Armored Rat | 14 |
| `642` | Mystical Sheep #1 | 14 |
| `652` | Magical Labyrinth | 18 |

### sa-tec (101 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `004` | Baby Dragon | 15 |
| `009` | Shadow Specter | 15 |
| `020` | Left Arm of the Forbidden One | 4 |
| `024` | Skull Servant | 15 |
| `045` | Oscillo Hero #2 | 15 |
| `047` | Torike | 15 |
| `096` | Armored Zombie | 15 |
| `097` | Dragon Zombie | 15 |
| `098` | Clown Zombie | 17 |
| `108` | Graveyard and the Hand of Invitation | 17 |
| `133` | Charubin the Fire Knight | 17 |
| `135` | Fiend's Hand | 17 |
| `139` | Blue-eyed Silver Zombie | 17 |
| `140` | Toad Master | 20 |
| `142` | Flame Manipulator | 17 |
| `152` | The Melting Red Shadow | 17 |
| `154` | Fire Reaper | 17 |
| `155` | Larvas | 17 |
| `167` | Ancient Jar | 17 |
| `177` | Monsturtle | 26 |
| `178` | Claw Reacher | 16 |
| `180` | Arlownay | 16 |
| `190` | Akakieisu | 16 |
| `191` | LALA Li-oon | 16 |
| `197` | Mech Mole Zombie | 16 |
| `199` | Penguin Knight | 16 |
| `203` | Phantom Ghost | 16 |
| `205` | Dorover | 16 |
| `206` | Twin Long Rods #1 | 16 |
| `211` | Kaminarikozou | 16 |
| `215` | Flame Ghost | 26 |
| `227` | Hitodenchak | 16 |
| `228` | Wood Remains | 26 |
| `237` | Haniwa | 16 |
| `243` | Water Element | 16 |
| `244` | Dissolverock | 26 |
| `253` | Angelwitch | 16 |
| `260` | Lunar Queen Elzaim | 16 |
| `264` | Wing Egg Elf | 16 |
| `265` | The Furious Sea King | 16 |
| `270` | Wetha | 26 |
| `279` | King Fog | 16 |
| `282` | Mystical Sheep #2 | 16 |
| `283` | Holograh | 16 |
| `289` | Change Slime | 16 |
| `290` | Moon Envoy | 16 |
| `292` | Psychic Kappa | 16 |
| `295` | Bio Plant | 16 |
| `298` | Wicked Dragon with the Ersatz Head | 16 |
| `304` | Axe of Despair | 32 |
| `306` | Insect Armor with Laser Cannon | 32 |
| `317` | Cyber Shield | 32 |
| `319` | Mystical Moon | 32 |
| `321` | Malevolent Nuzzler | 32 |
| `326` | Raise Body Heat | 32 |
| `331` | Wasteland | 32 |
| `334` | Umi | 32 |
| `335` | Yami | 48 |
| `336` | Dark Hole | 32 |
| `338` | Mooyan Curry | 32 |
| `339` | Red Medicine | 32 |
| `340` | Goblin's Secret Remedy | 32 |
| `345` | Final Flame | 32 |
| `350` | Dark-piercing Light | 32 |
| `393` | Zone Eater | 16 |
| `394` | Steel Scorpion | 12 |
| `398` | Ooguchi | 16 |
| `432` | Waterdragon Fairy | 26 |
| `444` | Turu-Purun | 16 |
| `446` | Aqua Snake | 26 |
| `451` | Kanikabuto | 16 |
| `452` | Zarigun | 16 |
| `461` | Bolt Penguin | 26 |
| `463` | Electric Snake | 16 |
| `478` | Insect Soldiers of the Sky | 16 |
| `484` | Ameba | 16 |
| `503` | Turtle Raccoon | 16 |
| `516` | Muka Muka | 16 |
| `524` | Star Boy | 16 |
| `548` | Bone Mouse | 16 |
| `549` | Frog the Jam | 16 |
| `556` | The Wandering Doomed | 16 |
| `558` | Pot the Trick | 16 |
| `568` | Anthrosaurus | 16 |
| `573` | Little D | 16 |
| `585` | Mechanical Snail | 16 |
| `588` | Living Vase | 12 |
| `591` | Morphing Jar | 16 |
| `592` | Muse-A | 12 |
| `602` | Penguin Soldier | 16 |
| `605` | Liquid Beast | 16 |
| `606` | Twin Long Rods 2 | 16 |
| `612` | Lady of Faith | 16 |
| `652` | Magical Labyrinth | 26 |
| `655` | Cursebreaker | 23 |
| `683` | Bear Trap | 32 |
| `684` | Invisible Wire | 32 |
| `687` | Goblin Fan | 32 |
| `688` | Bad Reaction to Simochi | 32 |
| `690` | Fake Trap | 32 |
| `693` | Contruct of Mask | 32 |

## Comportamento e perfil de IA

O pool é amplo, com maioria Aqua e Zombie e Red Medicine como carta mais pesada (64/2048). O estilo observável é invocar o melhor monstro, curar com Red Medicine e trocar golpes; não há terreno. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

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
| Ações da CPU | 56 |
| Maior sequência da CPU num turno | 12 |
| Invocações / ataques | 5 / 8 |
| Retorno ao jogador | Sim, antes de 100 ações |
| Desfecho do motor | `decisive`, `P2`, `lp_depleted` |

Nenhuma rendição ou resultado artificial foi usado.

## Fontes e reprodução

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 6`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=6 --id=villager3 --difficulty=easy
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
