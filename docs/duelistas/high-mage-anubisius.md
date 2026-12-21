# High Mage Anubisius

> Fonte de dados: `packages/data/data/duelists/high-mage-anubisius.json` · Entrada no roster: `high-mage-anubisius`

| Campo | Valor |
|---|---|
| Id no FM | 24 |
| Mão no original | 16 cartas (contexto histórico) |
| Dificuldade | `hard` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/high-mage-anubisius.png` (arte temática, ver limitação) |

## Identidade e dificuldade

High Mage Anubisius (id 24) é o High Mage do santuário da floresta no `duelistinfo`. É uma variante única. A dificuldade `hard` segue o critério dos High Mages: (1) a posição; (2) `HandSize = 16`; (3) o pool — Perfectly Ultimate Great Moth (3500), Great Moth (2600), Javelin Beetle (2450) e Rabid Horseman (2000), todos com peso 48, além de Forest, Beast Fangs, Vile Germs e Mystical Moon (72).

`hard` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 16` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #56 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de chifres dourados sobre capuz verde-escuro, broche de folha e cajado de orbe verde, diante de uma floresta em silhueta sob céu crepuscular — tema do Forest do seu pool. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao High Mage Anubisius original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/high-mage-anubisius.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

167 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `003` | Hitotsu-me Giant | Beast-Warrior 1200/1000 | 4 |
| `010` | Blackland Fire Dragon | Dragon 1500/800 | 4 |
| `014` | Battle Steer | Beast-Warrior 1800/1300 | 32 |
| `023` | The Wicked Worm Beast | Beast 1400/700 | 4 |
| `025` | Horn Imp | Fiend 1300/1000 | 4 |
| `026` | Battle Ox | Beast-Warrior 1700/1000 | 16 |
| `027` | Beaver Warrior | Beast-Warrior 1200/1500 | 16 |
| `028` | Rock Ogre Grotto #1 | Rock 800/1200 | 4 |
| `030` | Zombie Warrior | Zombie 1200/900 | 4 |
| `034` | Saggi the Dark Clown | Spellcaster 600/1500 | 4 |
| `040` | Dragon Piper | Pyro 200/1800 | 4 |
| `046` | Griffore | Beast 1200/1500 | 16 |
| `049` | Big Insect | Insect 1200/1500 | 16 |
| `052` | Hercules Beetle | Insect 1500/2000 | 32 |
| `053` | Killer Needle | Insect 1200/1000 | 4 |
| `054` | Gokibore | Insect 1200/1400 | 16 |
| `055` | Giant Flea | Insect 1500/1200 | 16 |
| `057` | Great Moth | Insect 2600/2500 | 48 |
| `059` | Mammoth Graveyard | Dinosaur 1200/800 | 4 |
| `060` | Great White | Fish 1600/800 | 4 |
| `061` | Wolf | Beast 1200/800 | 4 |
| `064` | Tiger Axe | Beast-Warrior 1300/1100 | 4 |
| `065` | Silver Fang | Beast 1200/800 | 4 |
| `067` | Perfectly Ultimate Great Moth | Insect 3500/3000 | 48 |
| `068` | Garoozis | Beast-Warrior 1800/1500 | 32 |
| `072` | Cocoon of Evolution | Insect 0/2000 | 4 |
| `076` | Krokodilus | Reptile 1100/1200 | 4 |
| `080` | Uraby | Dinosaur 1500/800 | 4 |
| `091` | Mystic Horseman | Beast 1300/1550 | 16 |
| `092` | Rabid Horseman | Beast-Warrior 2000/1700 | 48 |
| `103` | Job-Change Mirror | Fiend 800/1300 | 4 |
| `109` | Goddess with the Third Eye | Fairy 1200/1000 | 4 |
| `110` | Hero of the East | Warrior 1100/1000 | 4 |
| `112` | That Which Feeds on Life | Fiend 1200/1000 | 4 |
| `115` | Kamion Wizard | Spellcaster 1300/1100 | 4 |
| `118` | Supporter in the Shadows | Warrior 1000/1000 | 4 |
| `119` | Trial of Nightmares | Fiend 1300/900 | 4 |
| `120` | Dream Clown | Warrior 1200/900 | 4 |
| `121` | Sleeping Lion | Beast 700/1700 | 4 |
| `132` | The 13th Grave | Zombie 1200/900 | 4 |
| `138` | Dragon Statue | Warrior 1100/900 | 4 |
| `140` | Toad Master | Aqua 1000/1000 | 4 |
| `141` | Spiked Snail | Insect 700/1300 | 4 |
| `146` | Temple of Skulls | Zombie 900/1300 | 4 |
| `153` | Dokuroizo the Grim Reaper | Zombie 900/1200 | 4 |
| `162` | Tainted Wisdom | Fiend 1250/800 | 4 |
| `163` | Lisark | Beast 1300/1300 | 16 |
| `164` | Lord of Zemia | Fiend 1300/1000 | 4 |
| `165` | The Judgement Hand | Warrior 1400/700 | 4 |
| `169` | Dark King of the Abyss | Fiend 1200/800 | 4 |
| `171` | Big Eye | Fiend 1200/1000 | 4 |
| `172` | Armaill | Warrior 700/1300 | 4 |
| `181` | Dark Shade | Fiend 1000/1000 | 4 |
| `196` | Arma Knight | Aqua 1000/1200 | 4 |
| `201` | Frenzied Panda | Beast 1200/1000 | 4 |
| `219` | Solitude | Beast-Warrior 1050/1000 | 4 |
| `220` | Masked Sorcerer | Spellcaster 900/1400 | 4 |
| `221` | Kumootoko | Insect 700/1400 | 4 |
| `225` | Fiend Sword | Warrior 1400/800 | 4 |
| `231` | Wood Clown | Warrior 800/1200 | 4 |
| `233` | Dark Titan of Terror | Fiend 1300/1100 | 4 |
| `234` | Beautiful Headhuntress | Warrior 1600/800 | 4 |
| `235` | Wodan the Resident of the Forest | Warrior 900/1200 | 4 |
| `236` | Guardian of the Labyrinth | Warrior 1000/1200 | 4 |
| `241` | Dark Assailant | Zombie 1200/1200 | 4 |
| `246` | One Who Hunts Souls | Beast-Warrior 1100/1000 | 4 |
| `248` | Master & Expert | Beast 1200/1000 | 4 |
| `250` | Hyo | Warrior 800/1200 | 4 |
| `251` | Enchanting Mermaid | Fish 1200/900 | 4 |
| `252` | Nekogal #1 | Beast 1100/900 | 4 |
| `255` | Prevent Rat | Beast 500/2000 | 4 |
| `256` | Dimensional Warrior | Warrior 1200/1000 | 4 |
| `257` | Stone Armadiller | Rock 800/1200 | 4 |
| `258` | Beastking of the Swamps | Aqua 1000/1100 | 4 |
| `259` | Ancient Sorcerer | Spellcaster 1000/1300 | 4 |
| `262` | The Little Swordsman of Aile | Warrior 800/1300 | 4 |
| `263` | Rock Ogre Grotto #2 | Rock 700/1400 | 4 |
| `269` | Versago the Destroyer | Fiend 1100/900 | 4 |
| `272` | Mavelus | Winged Beast 1300/900 | 4 |
| `273` | Ancient Tree of Enlightenment | Plant 600/1500 | 4 |
| `274` | Green Phantom King | Plant 500/1600 | 4 |
| `276` | Ray & Temperature | Fairy 1000/1000 | 4 |
| `280` | Protector of the Throne | Warrior 800/1500 | 4 |
| `284` | Tao the Chanter | Spellcaster 1200/900 | 4 |
| `287` | Ogre of the Black Shadow | Beast-Warrior 1200/1400 | 16 |
| `288` | Dark Artist | Fiend 600/1400 | 4 |
| `290` | Moon Envoy | Warrior 1100/1000 | 4 |
| `291` | Fireyarou | Pyro 1300/1000 | 4 |
| `293` | Masaki the Legendary Swordsman | Warrior 1100/1100 | 4 |
| `294` | Dragoness the Wicked Knight | Warrior 1200/900 | 4 |
| `296` | One-eyed Shield Dragon | Dragon 700/1300 | 4 |
| `299` | Sonic Maid | Warrior 1200/900 | 4 |
| `304` | Axe of Despair | equipamento | 24 |
| `305` | Laser Cannon Armor | equipamento | 24 |
| `306` | Insect Armor with Laser Cannon | equipamento | 24 |
| `308` | Beast Fangs | equipamento | 72 |
| `310` | Vile Germs | equipamento | 72 |
| `319` | Mystical Moon | equipamento | 72 |
| `330` | Forest | magica | 72 |
| `348` | Swords of Revealing Light | magica | 24 |
| `354` | Stuffed Animal | Warrior 1200/900 | 4 |
| `361` | Flying Penguin | Aqua 1200/1000 | 4 |
| `363` | Fairy's Gift | Spellcaster 1400/1000 | 4 |
| `367` | Jirai Gumo | Insect 2200/100 | 4 |
| `375` | Dungeon Worm | Insect 1800/1500 | 32 |
| `381` | Toon Alligator | Reptile 800/1600 | 4 |
| `382` | Rude Kaiser | Beast-Warrior 1800/1600 | 32 |
| `384` | Dark Rabbit | Beast 1100/1500 | 16 |
| `403` | Leogun | Beast 1750/1550 | 32 |
| `404` | Tatsunootoshigo | Beast 1350/1600 | 16 |
| `406` | Yaiba Robo | Machine 1000/1300 | 4 |
| `414` | Shovel Crusher | Machine 900/1200 | 4 |
| `430` | Water Magician | Spellcaster 1400/1000 | 4 |
| `435` | Water Girl | Aqua 1250/1000 | 4 |
| `445` | Guardian of the Sea | Aqua 1300/1000 | 4 |
| `450` | Kappa Avenger | Aqua 1200/900 | 4 |
| `453` | Millennium Golem | Rock 2000/2200 | 48 |
| `455` | Barrel Rock | Rock 1000/1300 | 4 |
| `457` | Stone Ghost | Rock 1200/1000 | 4 |
| `473` | Vermillion Sparrow | Pyro 1900/1500 | 32 |
| `474` | Sea Kamen | Aqua 1100/1300 | 4 |
| `480` | Kuwagata α | Insect 1250/1000 | 4 |
| `483` | Garvas | Beast 2000/1700 | 48 |
| `487` | Flower Wolf | Beast 1800/1400 | 32 |
| `496` | Wilmee | Beast 1000/1200 | 4 |
| `502` | D. Human | Warrior 1300/1100 | 4 |
| `511` | Bean Soldier | Plant 1400/1300 | 16 |
| `514` | Brave Scizzar | Machine 1300/1000 | 4 |
| `528` | Togex | Beast 1600/1800 | 32 |
| `529` | Flame Cerebrus | Pyro 2100/1800 | 48 |
| `533` | Kwagar Hercules | Insect 1900/1700 | 48 |
| `535` | Kamakiriman | Insect 1150/1400 | 4 |
| `543` | Tongyo | Fish 1350/800 | 4 |
| `546` | Wow Warrior | Fish 1250/900 | 4 |
| `550` | Behegon | Aqua 1350/1000 | 4 |
| `552` | Winged Dragon #2 | Winged Beast 1200/1000 | 4 |
| `560` | Invader from Another Dimension | Fiend 950/1400 | 4 |
| `561` | Lesser Dragon | Dragon 1200/1000 | 4 |
| `566` | Yormungarde | Reptile 1200/900 | 4 |
| `567` | Darkworld Thorns | Plant 1200/900 | 4 |
| `570` | Trakadon | Dinosaur 1300/800 | 4 |
| `574` | Witch of the Black Forest | Spellcaster 1100/1200 | 4 |
| `575` | Ancient One of the Deep Forest | Beast 1800/1900 | 48 |
| `576` | Giant Scorpion of the Tundra | Insect 1100/1000 | 4 |
| `584` | Binding Chain | Fairy 1000/1100 | 4 |
| `587` | Mon Larvas | Beast 1300/1400 | 16 |
| `588` | Living Vase | Plant 900/1100 | 4 |
| `594` | Rose Spectre of Dunn | Plant 2000/1800 | 48 |
| `597` | Pale Beast | Beast 1500/1200 | 16 |
| `599` | Violent Rain | Aqua 1550/800 | 4 |
| `600` | Key Mace #2 | Fiend 1050/1200 | 4 |
| `601` | Tenderness | Fairy 700/1400 | 4 |
| `603` | Fairy Dragon | Dragon 1100/1200 | 4 |
| `607` | Great Bill | Beast 1250/1300 | 4 |
| `608` | Shining Friendship | Fairy 1300/1100 | 4 |
| `614` | Hunter Spider | Insect 1600/1400 | 32 |
| `615` | Armored Starfish | Aqua 850/1400 | 4 |
| `616` | Hourglass of Courage | Fairy 1100/1200 | 4 |
| `620` | Snakeyashi | Plant 1000/1200 | 4 |
| `627` | Nekogal #2 | Beast-Warrior 1900/2000 | 48 |
| `637` | Trent | Plant 1500/1800 | 32 |
| `638` | Queen of Autumn Leaves | Plant 1800/1500 | 32 |
| `643` | Disk Magician | Machine 1350/1000 | 4 |
| `647` | Hyosube | Aqua 1500/900 | 4 |
| `672` | Harpie's Feather Duster | magica | 24 |
| `678` | Revival of Sennen Genjin | ritual | 24 |
| `717` | Javelin Beetle | Insect 2450/2550 | 48 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 28 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Perfectly Ultimate Great Moth (3500) ×2, Javelin Beetle (2450) ×3, Flame Cerebrus (2100) ×2, e Forest (`330`) ×2 entra como terreno. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 3 | `014` | Battle Steer | Beast-Warrior 1800/1300 |
| 1 | `030` | Zombie Warrior | Zombie 1200/900 |
| 1 | `049` | Big Insect | Insect 1200/1500 |
| 2 | `067` | Perfectly Ultimate Great Moth | Insect 3500/3000 |
| 1 | `068` | Garoozis | Beast-Warrior 1800/1500 |
| 1 | `080` | Uraby | Dinosaur 1500/800 |
| 1 | `163` | Lisark | Beast 1300/1300 |
| 1 | `169` | Dark King of the Abyss | Fiend 1200/800 |
| 1 | `262` | The Little Swordsman of Aile | Warrior 800/1300 |
| 1 | `291` | Fireyarou | Pyro 1300/1000 |
| 1 | `304` | Axe of Despair | equipamento |
| 1 | `306` | Insect Armor with Laser Cannon | equipamento |
| 2 | `308` | Beast Fangs | equipamento |
| 2 | `310` | Vile Germs | equipamento |
| 1 | `319` | Mystical Moon | equipamento |
| 2 | `330` | Forest | magica |
| 2 | `453` | Millennium Golem | Rock 2000/2200 |
| 1 | `473` | Vermillion Sparrow | Pyro 1900/1500 |
| 1 | `528` | Togex | Beast 1600/1800 |
| 2 | `529` | Flame Cerebrus | Pyro 2100/1800 |
| 2 | `533` | Kwagar Hercules | Insect 1900/1700 |
| 1 | `575` | Ancient One of the Deep Forest | Beast 1800/1900 |
| 2 | `614` | Hunter Spider | Insect 1600/1400 |
| 1 | `627` | Nekogal #2 | Beast-Warrior 1900/2000 |
| 1 | `637` | Trent | Plant 1500/1800 |
| 1 | `638` | Queen of Autumn Leaves | Plant 1800/1500 |
| 1 | `672` | Harpie's Feather Duster | magica |
| 3 | `717` | Javelin Beetle | Insect 2450/2550 |

30 monstros, 7 equipamentos e 3 mágicas, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (77 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 24 |
| `008` | Mushroom Man | 24 |
| `010` | Blackland Fire Dragon | 24 |
| `013` | Tyhone | 24 |
| `019` | Right Arm of the Forbidden One | 6 |
| `025` | Horn Imp | 24 |
| `041` | Celtic Guardian | 24 |
| `044` | Rogue Doll | 24 |
| `049` | Big Insect | 72 |
| `050` | Basic Insect | 72 |
| `053` | Killer Needle | 102 |
| `054` | Gokibore | 102 |
| `055` | Giant Flea | 72 |
| `070` | Fiend Kraken | 26 |
| `077` | Grappler | 26 |
| `080` | Uraby | 26 |
| `109` | Goddess with the Third Eye | 26 |
| `115` | Kamion Wizard | 26 |
| `116` | Nightmare Scorpion | 26 |
| `119` | Trial of Nightmares | 26 |
| `121` | Sleeping Lion | 26 |
| `125` | Faith Bird | 22 |
| `141` | Spiked Snail | 22 |
| `149` | Lord of the Lamp | 22 |
| `157` | Firegrass | 22 |
| `158` | Man Eater | 22 |
| `164` | Lord of Zemia | 22 |
| `166` | Mysterious Puppeteer | 22 |
| `171` | Big Eye | 22 |
| `180` | Arlownay | 22 |
| `186` | Fiend Refrection #2 | 22 |
| `193` | Turtle Tiger | 22 |
| `194` | Terra the Terrible | 22 |
| `196` | Arma Knight | 22 |
| `201` | Frenzied Panda | 22 |
| `209` | Winged Cleaver | 22 |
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
| `330` | Forest | 36 |
| `367` | Jirai Gumo | 2 |
| `406` | Yaiba Robo | 22 |
| `412` | Giga-tech Wolf | 22 |
| `459` | Tripwire Beast | 22 |
| `476` | Ganigumo | 22 |
| `477` | Alinsection | 22 |
| `478` | Insect Soldiers of the Sky | 22 |
| `479` | Cockroach Knight | 22 |
| `496` | Wilmee | 22 |
| `501` | Man-eater Bug | 22 |
| `506` | Gale Dogra | 22 |
| `510` | Laughing Flower | 22 |
| `511` | Bean Soldier | 22 |
| `514` | Brave Scizzar | 22 |
| `534` | Minar | 22 |
| `552` | Winged Dragon #2 | 22 |
| `567` | Darkworld Thorns | 22 |
| `576` | Giant Scorpion of the Tundra | 22 |
| `579` | Abyss Flower | 22 |
| `589` | Tentacle Plant | 22 |
| `608` | Shining Friendship | 22 |
| `609` | Bladefly | 22 |
| `620` | Snakeyashi | 42 |
| `638` | Queen of Autumn Leaves | 22 |
| `643` | Disk Magician | 22 |

### sa-pow (78 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 24 |
| `008` | Mushroom Man | 24 |
| `010` | Blackland Fire Dragon | 24 |
| `013` | Tyhone | 24 |
| `019` | Right Arm of the Forbidden One | 6 |
| `025` | Horn Imp | 24 |
| `041` | Celtic Guardian | 24 |
| `044` | Rogue Doll | 24 |
| `049` | Big Insect | 72 |
| `050` | Basic Insect | 72 |
| `053` | Killer Needle | 102 |
| `054` | Gokibore | 102 |
| `055` | Giant Flea | 72 |
| `070` | Fiend Kraken | 24 |
| `077` | Grappler | 24 |
| `080` | Uraby | 24 |
| `109` | Goddess with the Third Eye | 24 |
| `115` | Kamion Wizard | 24 |
| `116` | Nightmare Scorpion | 24 |
| `119` | Trial of Nightmares | 24 |
| `121` | Sleeping Lion | 24 |
| `125` | Faith Bird | 22 |
| `141` | Spiked Snail | 22 |
| `149` | Lord of the Lamp | 22 |
| `157` | Firegrass | 22 |
| `158` | Man Eater | 22 |
| `164` | Lord of Zemia | 22 |
| `166` | Mysterious Puppeteer | 22 |
| `171` | Big Eye | 22 |
| `180` | Arlownay | 22 |
| `186` | Fiend Refrection #2 | 22 |
| `193` | Turtle Tiger | 22 |
| `194` | Terra the Terrible | 22 |
| `196` | Arma Knight | 22 |
| `201` | Frenzied Panda | 22 |
| `209` | Winged Cleaver | 22 |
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
| `330` | Forest | 30 |
| `367` | Jirai Gumo | 2 |
| `406` | Yaiba Robo | 22 |
| `412` | Giga-tech Wolf | 22 |
| `459` | Tripwire Beast | 22 |
| `476` | Ganigumo | 22 |
| `477` | Alinsection | 22 |
| `478` | Insect Soldiers of the Sky | 22 |
| `479` | Cockroach Knight | 22 |
| `496` | Wilmee | 22 |
| `501` | Man-eater Bug | 22 |
| `506` | Gale Dogra | 22 |
| `510` | Laughing Flower | 22 |
| `511` | Bean Soldier | 22 |
| `514` | Brave Scizzar | 22 |
| `534` | Minar | 22 |
| `552` | Winged Dragon #2 | 22 |
| `567` | Darkworld Thorns | 22 |
| `576` | Giant Scorpion of the Tundra | 22 |
| `579` | Abyss Flower | 22 |
| `589` | Tentacle Plant | 22 |
| `594` | Rose Spectre of Dunn | 22 |
| `608` | Shining Friendship | 22 |
| `609` | Bladefly | 22 |
| `620` | Snakeyashi | 42 |
| `638` | Queen of Autumn Leaves | 22 |
| `643` | Disk Magician | 22 |

### sa-tec (82 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 21 |
| `008` | Mushroom Man | 21 |
| `010` | Blackland Fire Dragon | 21 |
| `013` | Tyhone | 21 |
| `019` | Right Arm of the Forbidden One | 5 |
| `025` | Horn Imp | 21 |
| `041` | Celtic Guardian | 21 |
| `044` | Rogue Doll | 21 |
| `049` | Big Insect | 66 |
| `050` | Basic Insect | 66 |
| `053` | Killer Needle | 93 |
| `054` | Gokibore | 93 |
| `055` | Giant Flea | 66 |
| `070` | Fiend Kraken | 21 |
| `077` | Grappler | 21 |
| `080` | Uraby | 21 |
| `109` | Goddess with the Third Eye | 21 |
| `115` | Kamion Wizard | 21 |
| `116` | Nightmare Scorpion | 21 |
| `119` | Trial of Nightmares | 21 |
| `121` | Sleeping Lion | 21 |
| `125` | Faith Bird | 20 |
| `141` | Spiked Snail | 20 |
| `149` | Lord of the Lamp | 20 |
| `157` | Firegrass | 20 |
| `158` | Man Eater | 20 |
| `164` | Lord of Zemia | 20 |
| `166` | Mysterious Puppeteer | 20 |
| `171` | Big Eye | 20 |
| `180` | Arlownay | 20 |
| `186` | Fiend Refrection #2 | 20 |
| `193` | Turtle Tiger | 20 |
| `194` | Terra the Terrible | 20 |
| `196` | Arma Knight | 20 |
| `201` | Frenzied Panda | 20 |
| `209` | Winged Cleaver | 20 |
| `220` | Masked Sorcerer | 20 |
| `221` | Kumootoko | 20 |
| `225` | Fiend Sword | 20 |
| `233` | Dark Titan of Terror | 20 |
| `236` | Guardian of the Labyrinth | 20 |
| `248` | Master & Expert | 20 |
| `255` | Prevent Rat | 20 |
| `256` | Dimensional Warrior | 20 |
| `259` | Ancient Sorcerer | 20 |
| `272` | Mavelus | 20 |
| `273` | Ancient Tree of Enlightenment | 20 |
| `274` | Green Phantom King | 20 |
| `280` | Protector of the Throne | 20 |
| `291` | Fireyarou | 20 |
| `293` | Masaki the Legendary Swordsman | 20 |
| `305` | Laser Cannon Armor | 36 |
| `306` | Insect Armor with Laser Cannon | 36 |
| `325` | Machine Conversion Factory | 36 |
| `330` | Forest | 36 |
| `406` | Yaiba Robo | 20 |
| `412` | Giga-tech Wolf | 20 |
| `459` | Tripwire Beast | 20 |
| `476` | Ganigumo | 20 |
| `477` | Alinsection | 20 |
| `478` | Insect Soldiers of the Sky | 20 |
| `479` | Cockroach Knight | 20 |
| `496` | Wilmee | 20 |
| `501` | Man-eater Bug | 20 |
| `506` | Gale Dogra | 20 |
| `510` | Laughing Flower | 20 |
| `511` | Bean Soldier | 20 |
| `514` | Brave Scizzar | 20 |
| `534` | Minar | 20 |
| `552` | Winged Dragon #2 | 20 |
| `567` | Darkworld Thorns | 20 |
| `576` | Giant Scorpion of the Tundra | 20 |
| `579` | Abyss Flower | 20 |
| `589` | Tentacle Plant | 20 |
| `608` | Shining Friendship | 20 |
| `609` | Bladefly | 20 |
| `620` | Snakeyashi | 42 |
| `643` | Disk Magician | 20 |
| `662` | Eradicating Aerosol | 40 |
| `683` | Bear Trap | 26 |
| `684` | Invisible Wire | 26 |
| `688` | Bad Reaction to Simochi | 26 |

## Comportamento e perfil de IA

O pool é temático de Insect, Beast e Beast-Warrior, com Forest como terreno e equipamentos das mesmas classes. O estilo observável é jogar Forest, equipar e atacar com monstros reforçados. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":true,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. A única alteração é `playsFieldSpells: true`: a amostra canônica contém Forest (`330`) ×2, um terreno do próprio pool; a IA pode jogá-lo quando as regras e a prioridade de ações existentes permitirem.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original. A dificuldade não modifica essas regras.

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

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 24`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=24 --id=high-mage-anubisius --difficulty=hard
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
