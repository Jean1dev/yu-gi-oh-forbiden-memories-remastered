# Weevil Underwood

> Fonte de dados: `packages/data/data/duelists/weevil-underwood.json` · Entrada no roster: `weevil-underwood`

| Campo | Valor |
|---|---|
| Id no FM | 10 |
| Mão no original | 8 cartas (contexto histórico) |
| Dificuldade | `medium` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/weevil-underwood.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Weevil Underwood (id 10) segue Rex Raptor no `duelistinfo`. É uma variante única. A dificuldade `medium` segue: (1) a posição no torneio inicial da campanha moderna; (2) `HandSize = 8`; (3) o pool — 157 cartas com núcleo Insect, Killer Needle (1200, peso 72) e Jirai Gumo (2200, peso 48) como pico frequente, além de Forest (48/2048) e as armaduras de inseto.

`medium` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 8` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #42 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura encapuzada de manto verde-musgo com broche de folha, diante de uma floresta escura em silhueta sob céu esverdeado — tema do Forest do seu pool. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Weevil Underwood original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/weevil-underwood.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

157 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `003` | Hitotsu-me Giant | Beast-Warrior 1200/1000 | 16 |
| `008` | Mushroom Man | Plant 800/600 | 1 |
| `010` | Blackland Fire Dragon | Dragon 1500/800 | 16 |
| `023` | The Wicked Worm Beast | Beast 1400/700 | 16 |
| `025` | Horn Imp | Fiend 1300/1000 | 16 |
| `028` | Rock Ogre Grotto #1 | Rock 800/1200 | 8 |
| `030` | Zombie Warrior | Zombie 1200/900 | 12 |
| `034` | Saggi the Dark Clown | Spellcaster 600/1500 | 12 |
| `040` | Dragon Piper | Pyro 200/1800 | 8 |
| `050` | Basic Insect | Insect 500/700 | 1 |
| `053` | Killer Needle | Insect 1200/1000 | 72 |
| `056` | Larvae Moth | Insect 500/400 | 32 |
| `059` | Mammoth Graveyard | Dinosaur 1200/800 | 8 |
| `060` | Great White | Fish 1600/800 | 8 |
| `061` | Wolf | Beast 1200/800 | 8 |
| `064` | Tiger Axe | Beast-Warrior 1300/1100 | 8 |
| `065` | Silver Fang | Beast 1200/800 | 8 |
| `072` | Cocoon of Evolution | Insect 0/2000 | 32 |
| `075` | Man-eating Plant | Plant 800/600 | 1 |
| `076` | Krokodilus | Reptile 1100/1200 | 12 |
| `080` | Uraby | Dinosaur 1500/800 | 12 |
| `103` | Job-Change Mirror | Fiend 800/1300 | 12 |
| `109` | Goddess with the Third Eye | Fairy 1200/1000 | 16 |
| `110` | Hero of the East | Warrior 1100/1000 | 12 |
| `112` | That Which Feeds on Life | Fiend 1200/1000 | 16 |
| `115` | Kamion Wizard | Spellcaster 1300/1100 | 8 |
| `116` | Nightmare Scorpion | Insect 900/800 | 1 |
| `118` | Supporter in the Shadows | Warrior 1000/1000 | 8 |
| `119` | Trial of Nightmares | Fiend 1300/900 | 16 |
| `120` | Dream Clown | Warrior 1200/900 | 12 |
| `121` | Sleeping Lion | Beast 700/1700 | 8 |
| `123` | Dark Plant | Plant 300/400 | 1 |
| `132` | The 13th Grave | Zombie 1200/900 | 12 |
| `138` | Dragon Statue | Warrior 1100/900 | 8 |
| `140` | Toad Master | Aqua 1000/1000 | 8 |
| `141` | Spiked Snail | Insect 700/1300 | 24 |
| `146` | Temple of Skulls | Zombie 900/1300 | 16 |
| `153` | Dokuroizo the Grim Reaper | Zombie 900/1200 | 12 |
| `157` | Firegrass | Plant 700/600 | 1 |
| `158` | Man Eater | Plant 800/600 | 1 |
| `162` | Tainted Wisdom | Fiend 1250/800 | 12 |
| `164` | Lord of Zemia | Fiend 1300/1000 | 12 |
| `165` | The Judgement Hand | Warrior 1400/700 | 12 |
| `169` | Dark King of the Abyss | Fiend 1200/800 | 8 |
| `171` | Big Eye | Fiend 1200/1000 | 16 |
| `172` | Armaill | Warrior 700/1300 | 8 |
| `180` | Arlownay | Plant 800/1000 | 2 |
| `181` | Dark Shade | Fiend 1000/1000 | 8 |
| `196` | Arma Knight | Aqua 1000/1200 | 16 |
| `201` | Frenzied Panda | Beast 1200/1000 | 16 |
| `209` | Winged Cleaver | Insect 700/700 | 1 |
| `219` | Solitude | Beast-Warrior 1050/1000 | 12 |
| `220` | Masked Sorcerer | Spellcaster 900/1400 | 12 |
| `221` | Kumootoko | Insect 700/1400 | 48 |
| `225` | Fiend Sword | Warrior 1400/800 | 16 |
| `231` | Wood Clown | Warrior 800/1200 | 8 |
| `233` | Dark Titan of Terror | Fiend 1300/1100 | 8 |
| `234` | Beautiful Headhuntress | Warrior 1600/800 | 8 |
| `235` | Wodan the Resident of the Forest | Warrior 900/1200 | 12 |
| `236` | Guardian of the Labyrinth | Warrior 1000/1200 | 16 |
| `238` | Yashinoki | Plant 800/600 | 1 |
| `241` | Dark Assailant | Zombie 1200/1200 | 8 |
| `246` | One Who Hunts Souls | Beast-Warrior 1100/1000 | 12 |
| `248` | Master & Expert | Beast 1200/1000 | 16 |
| `250` | Hyo | Warrior 800/1200 | 8 |
| `251` | Enchanting Mermaid | Fish 1200/900 | 12 |
| `252` | Nekogal #1 | Beast 1100/900 | 8 |
| `256` | Dimensional Warrior | Warrior 1200/1000 | 16 |
| `257` | Stone Armadiller | Rock 800/1200 | 8 |
| `258` | Beastking of the Swamps | Aqua 1000/1100 | 12 |
| `259` | Ancient Sorcerer | Spellcaster 1000/1300 | 12 |
| `262` | The Little Swordsman of Aile | Warrior 800/1300 | 12 |
| `263` | Rock Ogre Grotto #2 | Rock 700/1400 | 12 |
| `269` | Versago the Destroyer | Fiend 1100/900 | 8 |
| `272` | Mavelus | Winged Beast 1300/900 | 16 |
| `273` | Ancient Tree of Enlightenment | Plant 600/1500 | 48 |
| `274` | Green Phantom King | Plant 500/1600 | 48 |
| `276` | Ray & Temperature | Fairy 1000/1000 | 8 |
| `278` | Petit Moth | Insect 300/200 | 1 |
| `280` | Protector of the Throne | Warrior 800/1500 | 12 |
| `284` | Tao the Chanter | Spellcaster 1200/900 | 12 |
| `288` | Dark Artist | Fiend 600/1400 | 8 |
| `290` | Moon Envoy | Warrior 1100/1000 | 12 |
| `291` | Fireyarou | Pyro 1300/1000 | 12 |
| `293` | Masaki the Legendary Swordsman | Warrior 1100/1100 | 16 |
| `294` | Dragoness the Wicked Knight | Warrior 1200/900 | 12 |
| `296` | One-eyed Shield Dragon | Dragon 700/1300 | 8 |
| `299` | Sonic Maid | Warrior 1200/900 | 12 |
| `305` | Laser Cannon Armor | equipamento | 50 |
| `306` | Insect Armor with Laser Cannon | equipamento | 50 |
| `330` | Forest | magica | 48 |
| `354` | Stuffed Animal | Warrior 1200/900 | 12 |
| `361` | Flying Penguin | Aqua 1200/1000 | 16 |
| `363` | Fairy's Gift | Spellcaster 1400/1000 | 8 |
| `367` | Jirai Gumo | Insect 2200/100 | 48 |
| `381` | Toon Alligator | Reptile 800/1600 | 8 |
| `397` | Leghul | Insect 300/350 | 1 |
| `406` | Yaiba Robo | Machine 1000/1300 | 12 |
| `414` | Shovel Crusher | Machine 900/1200 | 12 |
| `430` | Water Magician | Spellcaster 1400/1000 | 8 |
| `431` | Ice Water | Aqua 1150/900 | 12 |
| `435` | Water Girl | Aqua 1250/1000 | 16 |
| `445` | Guardian of the Sea | Aqua 1300/1000 | 12 |
| `450` | Kappa Avenger | Aqua 1200/900 | 12 |
| `455` | Barrel Rock | Rock 1000/1300 | 12 |
| `457` | Stone Ghost | Rock 1200/1000 | 16 |
| `474` | Sea Kamen | Aqua 1100/1300 | 8 |
| `476` | Ganigumo | Insect 600/800 | 1 |
| `477` | Alinsection | Insect 950/700 | 1 |
| `478` | Insect Soldiers of the Sky | Insect 1000/800 | 2 |
| `479` | Cockroach Knight | Insect 800/900 | 1 |
| `480` | Kuwagata α | Insect 1250/1000 | 48 |
| `485` | Korogashi | Insect 550/400 | 1 |
| `488` | Rainbow Flower | Plant 400/500 | 1 |
| `489` | Barrel Lily | Plant 1100/600 | 1 |
| `496` | Wilmee | Beast 1000/1200 | 16 |
| `499` | Kattapillar | Insect 250/300 | 1 |
| `501` | Man-eater Bug | Insect 450/600 | 1 |
| `502` | D. Human | Warrior 1300/1100 | 8 |
| `506` | Gale Dogra | Insect 650/600 | 1 |
| `510` | Laughing Flower | Plant 900/500 | 1 |
| `514` | Brave Scizzar | Machine 1300/1000 | 12 |
| `534` | Minar | Insect 800/750 | 1 |
| `543` | Tongyo | Fish 1350/800 | 16 |
| `546` | Wow Warrior | Fish 1250/900 | 16 |
| `547` | Griggle | Plant 350/300 | 1 |
| `550` | Behegon | Aqua 1350/1000 | 12 |
| `552` | Winged Dragon #2 | Winged Beast 1200/1000 | 16 |
| `553` | Mushroom Man #2 | Warrior 1250/800 | 12 |
| `560` | Invader from Another Dimension | Fiend 950/1400 | 12 |
| `561` | Lesser Dragon | Dragon 1200/1000 | 16 |
| `562` | Needle Worm | Insect 750/600 | 1 |
| `566` | Yormungarde | Reptile 1200/900 | 12 |
| `567` | Darkworld Thorns | Plant 1200/900 | 48 |
| `570` | Trakadon | Dinosaur 1300/800 | 12 |
| `574` | Witch of the Black Forest | Spellcaster 1100/1200 | 12 |
| `576` | Giant Scorpion of the Tundra | Insect 1100/1000 | 48 |
| `579` | Abyss Flower | Plant 750/400 | 1 |
| `580` | Patrol Robo | Machine 1100/1900 | 8 |
| `584` | Binding Chain | Fairy 1000/1100 | 12 |
| `588` | Living Vase | Plant 900/1100 | 24 |
| `589` | Tentacle Plant | Plant 500/600 | 1 |
| `599` | Violent Rain | Aqua 1550/800 | 12 |
| `600` | Key Mace #2 | Fiend 1050/1200 | 16 |
| `601` | Tenderness | Fairy 700/1400 | 12 |
| `603` | Fairy Dragon | Dragon 1100/1200 | 12 |
| `608` | Shining Friendship | Fairy 1300/1100 | 8 |
| `609` | Bladefly | Insect 600/700 | 1 |
| `615` | Armored Starfish | Aqua 850/1400 | 16 |
| `616` | Hourglass of Courage | Fairy 1100/1200 | 12 |
| `620` | Snakeyashi | Plant 1000/1200 | 48 |
| `629` | Armored Rat | Beast 950/1100 | 12 |
| `640` | Acid Crawler | Insect 900/700 | 1 |
| `642` | Mystical Sheep #1 | Beast 1150/900 | 12 |
| `643` | Disk Magician | Machine 1350/1000 | 12 |
| `646` | Gruesome Goo | Aqua 1300/700 | 8 |
| `647` | Hyosube | Aqua 1500/900 | 8 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 36 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Jirai Gumo (2200) ×1, Blackland Fire Dragon (1500) ×2, Hyosube (1500) ×1, e Forest (`330`) ×1 entra como terreno. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `003` | Hitotsu-me Giant | Beast-Warrior 1200/1000 |
| 2 | `010` | Blackland Fire Dragon | Dragon 1500/800 |
| 1 | `034` | Saggi the Dark Clown | Spellcaster 600/1500 |
| 1 | `053` | Killer Needle | Insect 1200/1000 |
| 1 | `072` | Cocoon of Evolution | Insect 0/2000 |
| 1 | `076` | Krokodilus | Reptile 1100/1200 |
| 1 | `109` | Goddess with the Third Eye | Fairy 1200/1000 |
| 1 | `112` | That Which Feeds on Life | Fiend 1200/1000 |
| 1 | `158` | Man Eater | Plant 800/600 |
| 1 | `162` | Tainted Wisdom | Fiend 1250/800 |
| 1 | `219` | Solitude | Beast-Warrior 1050/1000 |
| 1 | `221` | Kumootoko | Insect 700/1400 |
| 1 | `233` | Dark Titan of Terror | Fiend 1300/1100 |
| 1 | `236` | Guardian of the Labyrinth | Warrior 1000/1200 |
| 1 | `246` | One Who Hunts Souls | Beast-Warrior 1100/1000 |
| 1 | `248` | Master & Expert | Beast 1200/1000 |
| 1 | `269` | Versago the Destroyer | Fiend 1100/900 |
| 1 | `272` | Mavelus | Winged Beast 1300/900 |
| 1 | `273` | Ancient Tree of Enlightenment | Plant 600/1500 |
| 1 | `274` | Green Phantom King | Plant 500/1600 |
| 1 | `280` | Protector of the Throne | Warrior 800/1500 |
| 1 | `330` | Forest | magica |
| 1 | `354` | Stuffed Animal | Warrior 1200/900 |
| 1 | `367` | Jirai Gumo | Insect 2200/100 |
| 1 | `477` | Alinsection | Insect 950/700 |
| 2 | `480` | Kuwagata α | Insect 1250/1000 |
| 2 | `496` | Wilmee | Beast 1000/1200 |
| 1 | `552` | Winged Dragon #2 | Winged Beast 1200/1000 |
| 2 | `576` | Giant Scorpion of the Tundra | Insect 1100/1000 |
| 1 | `588` | Living Vase | Plant 900/1100 |
| 1 | `601` | Tenderness | Fairy 700/1400 |
| 1 | `615` | Armored Starfish | Aqua 850/1400 |
| 1 | `620` | Snakeyashi | Plant 1000/1200 |
| 1 | `629` | Armored Rat | Beast 950/1100 |
| 1 | `642` | Mystical Sheep #1 | Beast 1150/900 |
| 1 | `647` | Hyosube | Aqua 1500/900 |

39 monstros e 1 mágica, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (71 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 33 |
| `008` | Mushroom Man | 33 |
| `010` | Blackland Fire Dragon | 33 |
| `019` | Right Arm of the Forbidden One | 6 |
| `025` | Horn Imp | 33 |
| `050` | Basic Insect | 84 |
| `053` | Killer Needle | 120 |
| `077` | Grappler | 33 |
| `080` | Uraby | 33 |
| `109` | Goddess with the Third Eye | 33 |
| `115` | Kamion Wizard | 33 |
| `116` | Nightmare Scorpion | 33 |
| `119` | Trial of Nightmares | 33 |
| `121` | Sleeping Lion | 33 |
| `123` | Dark Plant | 33 |
| `141` | Spiked Snail | 26 |
| `157` | Firegrass | 26 |
| `158` | Man Eater | 26 |
| `164` | Lord of Zemia | 26 |
| `166` | Mysterious Puppeteer | 26 |
| `171` | Big Eye | 26 |
| `180` | Arlownay | 26 |
| `186` | Fiend Refrection #2 | 26 |
| `193` | Turtle Tiger | 26 |
| `194` | Terra the Terrible | 26 |
| `196` | Arma Knight | 26 |
| `201` | Frenzied Panda | 26 |
| `209` | Winged Cleaver | 26 |
| `220` | Masked Sorcerer | 26 |
| `221` | Kumootoko | 26 |
| `225` | Fiend Sword | 26 |
| `233` | Dark Titan of Terror | 26 |
| `236` | Guardian of the Labyrinth | 26 |
| `248` | Master & Expert | 26 |
| `255` | Prevent Rat | 26 |
| `256` | Dimensional Warrior | 26 |
| `259` | Ancient Sorcerer | 26 |
| `272` | Mavelus | 26 |
| `273` | Ancient Tree of Enlightenment | 26 |
| `274` | Green Phantom King | 26 |
| `280` | Protector of the Throne | 26 |
| `291` | Fireyarou | 26 |
| `293` | Masaki the Legendary Swordsman | 26 |
| `330` | Forest | 30 |
| `367` | Jirai Gumo | 2 |
| `397` | Leghul | 26 |
| `406` | Yaiba Robo | 26 |
| `459` | Tripwire Beast | 26 |
| `476` | Ganigumo | 26 |
| `477` | Alinsection | 26 |
| `478` | Insect Soldiers of the Sky | 26 |
| `479` | Cockroach Knight | 26 |
| `485` | Korogashi | 26 |
| `488` | Rainbow Flower | 26 |
| `496` | Wilmee | 26 |
| `501` | Man-eater Bug | 26 |
| `506` | Gale Dogra | 26 |
| `510` | Laughing Flower | 26 |
| `514` | Brave Scizzar | 26 |
| `534` | Minar | 26 |
| `547` | Griggle | 26 |
| `552` | Winged Dragon #2 | 26 |
| `567` | Darkworld Thorns | 26 |
| `576` | Giant Scorpion of the Tundra | 26 |
| `579` | Abyss Flower | 26 |
| `589` | Tentacle Plant | 26 |
| `608` | Shining Friendship | 26 |
| `609` | Bladefly | 26 |
| `620` | Snakeyashi | 42 |
| `643` | Disk Magician | 26 |
| `683` | Bear Trap | 16 |

### sa-pow (81 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 20 |
| `008` | Mushroom Man | 21 |
| `010` | Blackland Fire Dragon | 20 |
| `013` | Tyhone | 26 |
| `019` | Right Arm of the Forbidden One | 6 |
| `025` | Horn Imp | 20 |
| `041` | Celtic Guardian | 26 |
| `044` | Rogue Doll | 26 |
| `049` | Big Insect | 72 |
| `050` | Basic Insect | 68 |
| `053` | Killer Needle | 95 |
| `054` | Gokibore | 98 |
| `055` | Giant Flea | 72 |
| `070` | Fiend Kraken | 26 |
| `077` | Grappler | 22 |
| `080` | Uraby | 22 |
| `109` | Goddess with the Third Eye | 22 |
| `115` | Kamion Wizard | 22 |
| `116` | Nightmare Scorpion | 21 |
| `119` | Trial of Nightmares | 22 |
| `121` | Sleeping Lion | 22 |
| `123` | Dark Plant | 22 |
| `125` | Faith Bird | 26 |
| `141` | Spiked Snail | 20 |
| `149` | Lord of the Lamp | 26 |
| `157` | Firegrass | 20 |
| `158` | Man Eater | 20 |
| `164` | Lord of Zemia | 22 |
| `166` | Mysterious Puppeteer | 22 |
| `171` | Big Eye | 22 |
| `180` | Arlownay | 20 |
| `186` | Fiend Refrection #2 | 22 |
| `193` | Turtle Tiger | 22 |
| `194` | Terra the Terrible | 22 |
| `196` | Arma Knight | 22 |
| `201` | Frenzied Panda | 22 |
| `209` | Winged Cleaver | 20 |
| `220` | Masked Sorcerer | 22 |
| `221` | Kumootoko | 22 |
| `225` | Fiend Sword | 22 |
| `233` | Dark Titan of Terror | 22 |
| `236` | Guardian of the Labyrinth | 22 |
| `248` | Master & Expert | 22 |
| `255` | Prevent Rat | 22 |
| `256` | Dimensional Warrior | 22 |
| `259` | Ancient Sorcerer | 22 |
| `272` | Mavelus | 22 |
| `273` | Ancient Tree of Enlightenment | 22 |
| `274` | Green Phantom King | 22 |
| `280` | Protector of the Throne | 22 |
| `291` | Fireyarou | 22 |
| `293` | Masaki the Legendary Swordsman | 22 |
| `330` | Forest | 24 |
| `367` | Jirai Gumo | 5 |
| `397` | Leghul | 20 |
| `406` | Yaiba Robo | 22 |
| `412` | Giga-tech Wolf | 24 |
| `459` | Tripwire Beast | 22 |
| `476` | Ganigumo | 20 |
| `477` | Alinsection | 20 |
| `478` | Insect Soldiers of the Sky | 20 |
| `479` | Cockroach Knight | 20 |
| `485` | Korogashi | 20 |
| `488` | Rainbow Flower | 20 |
| `496` | Wilmee | 22 |
| `501` | Man-eater Bug | 20 |
| `506` | Gale Dogra | 20 |
| `510` | Laughing Flower | 20 |
| `511` | Bean Soldier | 24 |
| `514` | Brave Scizzar | 22 |
| `534` | Minar | 20 |
| `547` | Griggle | 20 |
| `552` | Winged Dragon #2 | 22 |
| `567` | Darkworld Thorns | 22 |
| `576` | Giant Scorpion of the Tundra | 22 |
| `579` | Abyss Flower | 20 |
| `589` | Tentacle Plant | 20 |
| `608` | Shining Friendship | 22 |
| `609` | Bladefly | 20 |
| `620` | Snakeyashi | 44 |
| `643` | Disk Magician | 22 |

### sa-tec (48 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `008` | Mushroom Man | 48 |
| `019` | Right Arm of the Forbidden One | 4 |
| `050` | Basic Insect | 250 |
| `116` | Nightmare Scorpion | 40 |
| `123` | Dark Plant | 40 |
| `141` | Spiked Snail | 42 |
| `157` | Firegrass | 40 |
| `158` | Man Eater | 40 |
| `180` | Arlownay | 40 |
| `209` | Winged Cleaver | 40 |
| `305` | Laser Cannon Armor | 60 |
| `306` | Insect Armor with Laser Cannon | 60 |
| `310` | Vile Germs | 32 |
| `325` | Machine Conversion Factory | 32 |
| `330` | Forest | 60 |
| `336` | Dark Hole | 32 |
| `338` | Mooyan Curry | 32 |
| `339` | Red Medicine | 32 |
| `340` | Goblin's Secret Remedy | 32 |
| `343` | Sparks | 32 |
| `344` | Hinotama | 32 |
| `345` | Final Flame | 32 |
| `350` | Dark-piercing Light | 32 |
| `397` | Leghul | 24 |
| `476` | Ganigumo | 42 |
| `477` | Alinsection | 42 |
| `478` | Insect Soldiers of the Sky | 42 |
| `479` | Cockroach Knight | 42 |
| `485` | Korogashi | 42 |
| `488` | Rainbow Flower | 42 |
| `501` | Man-eater Bug | 42 |
| `506` | Gale Dogra | 42 |
| `510` | Laughing Flower | 42 |
| `534` | Minar | 42 |
| `547` | Griggle | 42 |
| `579` | Abyss Flower | 42 |
| `589` | Tentacle Plant | 42 |
| `609` | Bladefly | 42 |
| `662` | Eradicating Aerosol | 64 |
| `666` | Yamadron Ritual | 32 |
| `677` | Hamburger Recipe | 32 |
| `683` | Bear Trap | 32 |
| `684` | Invisible Wire | 32 |
| `688` | Bad Reaction to Simochi | 32 |
| `690` | Fake Trap | 32 |
| `693` | Contruct of Mask | 32 |
| `695` | Puppet Ritual | 32 |
| `699` | Revival of Skeleton Rider | 32 |

## Comportamento e perfil de IA

O pool é temático de Insect e Plant, com Forest como terreno e as duas Laser Cannon Armor entre as cartas mais pesadas. O estilo observável é invocar insetos, jogar Forest e equipar a armadura quando possível. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":true,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. A única alteração é `playsFieldSpells: true`: a amostra canônica contém Forest (`330`) ×1, um terreno do próprio pool; a IA pode jogá-lo quando as regras e a prioridade de ações existentes permitirem.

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

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 10`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=10 --id=weevil-underwood --difficulty=medium
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
