# High Mage Secmeton

> Fonte de dados: `packages/data/data/duelists/high-mage-secmeton.json` · Entrada no roster: `high-mage-secmeton`

| Campo | Valor |
|---|---|
| Id no FM | 22 |
| Mão no original | 16 cartas (contexto histórico) |
| Dificuldade | `hard` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/high-mage-secmeton.png` (arte temática, ver limitação) |

## Identidade e dificuldade

High Mage Secmeton (id 22) é o primeiro High Mage do `duelistinfo`, guardião do santuário do mar. É uma variante única. A dificuldade `hard` segue o mesmo critério de High Mage Atenza: (1) a posição como High Mage; (2) `HandSize = 16`; (3) o pool — Crab Turtle (2550, peso 48), Dark Magician e Suijin (2500, peso 40), com Power of Kaishin, Umi e vários equipamentos entre as cartas mais pesadas.

`hard` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 16` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #54 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de coroa dourada sobre capuz azul-marinho, broche em onda e cajado de orbe azul, diante do mar ao entardecer, com halo azul-claro. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao High Mage Secmeton original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/high-mage-secmeton.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

145 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `002` | Mystical Elf | Spellcaster 800/2000 | 8 |
| `014` | Battle Steer | Beast-Warrior 1800/1300 | 24 |
| `032` | Two-headed King Rex | Dinosaur 1600/1200 | 8 |
| `034` | Saggi the Dark Clown | Spellcaster 600/1500 | 2 |
| `035` | Dark Magician | Spellcaster 2500/2100 | 40 |
| `042` | Illusionist Faceless Mage | Spellcaster 1200/2200 | 24 |
| `044` | Rogue Doll | Spellcaster 1600/1000 | 8 |
| `060` | Great White | Fish 1600/800 | 2 |
| `070` | Fiend Kraken | Aqua 1200/1400 | 8 |
| `071` | Jellyfish | Aqua 1200/1500 | 8 |
| `073` | Kairyu-Shin | Sea Serpent 1800/1500 | 24 |
| `078` | Axe Raider | Warrior 1700/1150 | 8 |
| `081` | Crawling Dragon #2 | Dinosaur 1600/1200 | 4 |
| `083` | Castle of Dark Illusions | Fiend 920/1930 | 2 |
| `086` | Barox | Fiend 1380/1530 | 2 |
| `087` | Dark Chimera | Fiend 1610/1460 | 24 |
| `089` | Catapult Turtle | Aqua 1000/2000 | 24 |
| `090` | Gyakutenno Megami | Fairy 1800/2000 | 32 |
| `091` | Mystic Horseman | Beast 1300/1550 | 2 |
| `093` | Zanki | Warrior 1500/1700 | 24 |
| `094` | Crawling Dragon | Dragon 1600/1400 | 24 |
| `106` | Spirit of the Winds | Spellcaster 1700/1400 | 24 |
| `109` | Goddess with the Third Eye | Fairy 1200/1000 | 2 |
| `111` | Doma The Angel of Silence | Fairy 1600/1400 | 24 |
| `115` | Kamion Wizard | Spellcaster 1300/1100 | 2 |
| `124` | Ancient Tool | Machine 1700/1400 | 24 |
| `126` | Orion the Battle King | Fairy 1800/1500 | 24 |
| `127` | Ansatsu | Warrior 1700/1200 | 2 |
| `128` | LaMoon | Spellcaster 1200/1700 | 2 |
| `131` | Octoberser | Aqua 1600/1400 | 24 |
| `140` | Toad Master | Aqua 1000/1000 | 2 |
| `150` | Akihiron | Aqua 1700/1400 | 24 |
| `170` | Spirit of the Harp | Fairy 800/2000 | 2 |
| `193` | Turtle Tiger | Aqua 1000/1500 | 2 |
| `196` | Arma Knight | Aqua 1000/1200 | 2 |
| `204` | Mabarrel | Fiend 1700/1400 | 24 |
| `213` | Aqua Madoor | Spellcaster 1200/2000 | 24 |
| `216` | Dryad | Spellcaster 1200/1400 | 2 |
| `220` | Masked Sorcerer | Spellcaster 900/1400 | 2 |
| `223` | Roaring Ocean Snake | Aqua 2100/1800 | 32 |
| `230` | Rare Fish | Fish 1500/1200 | 2 |
| `249` | Water Omotics | Aqua 1400/1200 | 2 |
| `251` | Enchanting Mermaid | Fish 1200/900 | 2 |
| `258` | Beastking of the Swamps | Aqua 1000/1100 | 2 |
| `259` | Ancient Sorcerer | Spellcaster 1000/1300 | 2 |
| `276` | Ray & Temperature | Fairy 1000/1000 | 2 |
| `284` | Tao the Chanter | Spellcaster 1200/900 | 2 |
| `311` | Black Pendant | equipamento | 40 |
| `315` | Dragon Treasure | equipamento | 40 |
| `323` | Book of Secret Arts | equipamento | 40 |
| `328` | Power of Kaishin | equipamento | 80 |
| `334` | Umi | magica | 72 |
| `337` | Raigeki | magica | 40 |
| `351` | Yaranzo | Zombie 1300/1500 | 2 |
| `352` | Kanan the Swordmistress | Warrior 1400/1400 | 2 |
| `353` | Takriminos | Sea Serpent 1500/1200 | 2 |
| `361` | Flying Penguin | Aqua 1200/1000 | 2 |
| `362` | Millennium Shield | Warrior 0/3000 | 24 |
| `363` | Fairy's Gift | Spellcaster 1400/1000 | 2 |
| `366` | Labyrinth Wall | Rock 0/3000 | 24 |
| `368` | Shadow Ghoul | Zombie 1600/1300 | 2 |
| `372` | Kazejin | Spellcaster 2400/2200 | 40 |
| `373` | Suijin | Aqua 2500/2400 | 40 |
| `377` | Ryu-kishin Powered | Fiend 1600/1200 | 2 |
| `379` | La Jinn the Mystical Genie | Fiend 1800/1000 | 2 |
| `396` | Ocubeam | Fairy 1550/1650 | 24 |
| `404` | Tatsunootoshigo | Beast 1350/1600 | 2 |
| `405` | Saber Slasher | Machine 1450/1500 | 2 |
| `413` | Cyber Soldier | Machine 1500/1700 | 24 |
| `425` | Thunder Dragon | Thunder 1600/1500 | 24 |
| `430` | Water Magician | Spellcaster 1400/1000 | 2 |
| `431` | Ice Water | Aqua 1150/900 | 2 |
| `433` | Ancient Elf | Spellcaster 1450/1200 | 2 |
| `435` | Water Girl | Aqua 1250/1000 | 2 |
| `437` | Deepsea Shark | Fish 1900/1600 | 24 |
| `439` | Bottom Dweller | Fish 1650/1700 | 24 |
| `440` | 7 Colored Fish | Fish 1800/800 | 2 |
| `441` | Mech Bass | Machine 1800/1500 | 24 |
| `442` | Aqua Dragon | Sea Serpent 2250/1900 | 40 |
| `443` | Sea King Dragon | Sea Serpent 2000/1700 | 32 |
| `445` | Guardian of the Sea | Aqua 1300/1000 | 2 |
| `447` | Giant Red Seasnake | Aqua 1800/800 | 2 |
| `448` | Spike Seadra | Sea Serpent 1600/1300 | 2 |
| `449` | 30,000-Year White Turtle | Aqua 1250/2100 | 24 |
| `450` | Kappa Avenger | Aqua 1200/900 | 2 |
| `458` | Kaminari Attack | Thunder 1900/1400 | 24 |
| `459` | Tripwire Beast | Thunder 1200/1300 | 2 |
| `460` | Bolt Escargot | Thunder 1400/1500 | 2 |
| `462` | The Immortal of Thunder | Thunder 1500/1300 | 2 |
| `468` | Queen Bird | Winged Beast 1200/2000 | 24 |
| `474` | Sea Kamen | Aqua 1100/1300 | 2 |
| `487` | Flower Wolf | Beast 1800/1400 | 24 |
| `491` | Peacock | Winged Beast 1700/1500 | 24 |
| `493` | Maha Vailo | Spellcaster 1550/1400 | 2 |
| `494` | Rainbow Marine Mermaid | Fish 1550/1700 | 24 |
| `495` | Musician King | Spellcaster 1750/1500 | 24 |
| `497` | Yado Karu | Aqua 900/1700 | 2 |
| `498` | Morinphen | Fiend 1550/1300 | 2 |
| `507` | Crazy Fish | Fish 1600/1200 | 2 |
| `508` | Cyber Saurus | Machine 1800/1400 | 24 |
| `517` | Sand Stone | Rock 1300/1600 | 2 |
| `518` | Boulder Tortoise | Aqua 1450/2200 | 32 |
| `519` | Fire Kraken | Aqua 1600/1500 | 24 |
| `520` | Turtle Bird | Aqua 1900/1700 | 32 |
| `523` | The Bistro Butcher | Fiend 1800/1000 | 2 |
| `525` | Spirit of the Mountain | Spellcaster 1300/1800 | 24 |
| `532` | Gemini Elf | Spellcaster 1900/900 | 2 |
| `542` | Misairuzame | Fish 1400/1600 | 24 |
| `543` | Tongyo | Fish 1350/800 | 2 |
| `546` | Wow Warrior | Fish 1250/900 | 2 |
| `550` | Behegon | Aqua 1350/1000 | 2 |
| `551` | Dark Elf | Spellcaster 2000/800 | 2 |
| `557` | Steel Ogre Grotto #1 | Machine 1400/1800 | 24 |
| `565` | Man-eating Black Shark | Fish 2100/1300 | 24 |
| `574` | Witch of the Black Forest | Spellcaster 1100/1200 | 2 |
| `578` | Leo Wizard | Spellcaster 1350/1200 | 2 |
| `582` | Dark Witch | Fairy 1800/1700 | 24 |
| `583` | Weather Report | Aqua 950/1500 | 2 |
| `584` | Binding Chain | Fairy 1000/1100 | 2 |
| `593` | Giant Turtle Who Feeds on Flames | Aqua 1400/1800 | 24 |
| `596` | Ghoul with an Appetite | Zombie 1600/1200 | 2 |
| `599` | Violent Rain | Aqua 1550/800 | 2 |
| `601` | Tenderness | Fairy 700/1400 | 2 |
| `608` | Shining Friendship | Fairy 1300/1100 | 2 |
| `614` | Hunter Spider | Insect 1600/1400 | 24 |
| `615` | Armored Starfish | Aqua 850/1400 | 2 |
| `616` | Hourglass of Courage | Fairy 1100/1200 | 2 |
| `617` | Marine Beast | Fish 1700/1600 | 24 |
| `619` | Rock Spirit | Spellcaster 1650/1900 | 24 |
| `621` | Succubus Knight | Warrior 1650/1300 | 2 |
| `622` | Ill Witch | Spellcaster 1600/1500 | 24 |
| `624` | High Tide Gyojin | Aqua 1650/1300 | 24 |
| `625` | Fairy of the Fountain | Aqua 1600/1100 | 2 |
| `626` | Amazon of the Seas | Fish 1300/1400 | 2 |
| `631` | Maiden of the Moonlight | Spellcaster 1500/1300 | 2 |
| `632` | Stone Ogre Grotto | Rock 1600/1500 | 24 |
| `633` | Winged Egg of New Life | Fairy 1400/1700 | 24 |
| `636` | Blue-winged Crown | Winged Beast 1600/1200 | 2 |
| `639` | Amphibious Bugroth | Aqua 1850/1300 | 24 |
| `641` | Invader of the Throne | Warrior 1350/1700 | 24 |
| `646` | Gruesome Goo | Aqua 1300/700 | 2 |
| `647` | Hyosube | Aqua 1500/900 | 2 |
| `648` | Machine Attacker | Machine 1600/1300 | 2 |
| `672` | Harpie's Feather Duster | magica | 40 |
| `710` | Crab Turtle | Aqua 2550/2500 | 48 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 29 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Crab Turtle (2550) ×3, Suijin (2500) ×1, Turtle Bird (1900) ×2, e Umi (`334`) ×2 entra como terreno. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 3 | `014` | Battle Steer | Beast-Warrior 1800/1300 |
| 1 | `042` | Illusionist Faceless Mage | Spellcaster 1200/2200 |
| 1 | `060` | Great White | Fish 1600/800 |
| 1 | `093` | Zanki | Warrior 1500/1700 |
| 1 | `094` | Crawling Dragon | Dragon 1600/1400 |
| 1 | `106` | Spirit of the Winds | Spellcaster 1700/1400 |
| 1 | `115` | Kamion Wizard | Spellcaster 1300/1100 |
| 2 | `213` | Aqua Madoor | Spellcaster 1200/2000 |
| 1 | `315` | Dragon Treasure | equipamento |
| 1 | `323` | Book of Secret Arts | equipamento |
| 2 | `328` | Power of Kaishin | equipamento |
| 2 | `334` | Umi | magica |
| 1 | `362` | Millennium Shield | Warrior 0/3000 |
| 2 | `366` | Labyrinth Wall | Rock 0/3000 |
| 1 | `373` | Suijin | Aqua 2500/2400 |
| 1 | `396` | Ocubeam | Fairy 1550/1650 |
| 2 | `449` | 30,000-Year White Turtle | Aqua 1250/2100 |
| 1 | `468` | Queen Bird | Winged Beast 1200/2000 |
| 2 | `518` | Boulder Tortoise | Aqua 1450/2200 |
| 1 | `519` | Fire Kraken | Aqua 1600/1500 |
| 2 | `520` | Turtle Bird | Aqua 1900/1700 |
| 1 | `557` | Steel Ogre Grotto #1 | Machine 1400/1800 |
| 1 | `619` | Rock Spirit | Spellcaster 1650/1900 |
| 1 | `621` | Succubus Knight | Warrior 1650/1300 |
| 1 | `631` | Maiden of the Moonlight | Spellcaster 1500/1300 |
| 1 | `633` | Winged Egg of New Life | Fairy 1400/1700 |
| 1 | `641` | Invader of the Throne | Warrior 1350/1700 |
| 1 | `672` | Harpie's Feather Duster | magica |
| 3 | `710` | Crab Turtle | Aqua 2550/2500 |

33 monstros, 4 equipamentos e 3 mágicas, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (58 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 33 |
| `014` | Battle Steer | 35 |
| `020` | Left Arm of the Forbidden One | 7 |
| `034` | Saggi the Dark Clown | 33 |
| `044` | Rogue Doll | 33 |
| `087` | Dark Chimera | 35 |
| `089` | Catapult Turtle | 35 |
| `093` | Zanki | 35 |
| `104` | Curtain of the Dark Ones | 33 |
| `106` | Spirit of the Winds | 76 |
| `109` | Goddess with the Third Eye | 33 |
| `114` | White Magical Hat | 33 |
| `115` | Kamion Wizard | 33 |
| `124` | Ancient Tool | 35 |
| `129` | Nemuriko | 33 |
| `130` | Weather Control | 33 |
| `131` | Octoberser | 35 |
| `134` | Mystical Capture Chain | 33 |
| `142` | Flame Manipulator | 33 |
| `143` | Necrolancer the Timelord | 33 |
| `144` | Djinn the Watcher of the Wind | 33 |
| `145` | The Bewitching Phantom Thief | 33 |
| `150` | Akihiron | 35 |
| `170` | Spirit of the Harp | 33 |
| `174` | Hurricail | 33 |
| `179` | Phantom Dewan | 33 |
| `183` | Lucky Trinket | 33 |
| `184` | Genin | 33 |
| `190` | Akakieisu | 33 |
| `198` | Happy Lover | 33 |
| `204` | Mabarrel | 35 |
| `208` | Petit Angel | 33 |
| `213` | Aqua Madoor | 76 |
| `220` | Masked Sorcerer | 33 |
| `229` | Hourglass of Life | 33 |
| `253` | Angelwitch | 33 |
| `259` | Ancient Sorcerer | 33 |
| `260` | Lunar Queen Elzaim | 33 |
| `264` | Wing Egg Elf | 33 |
| `268` | Sectarian of Secrets | 33 |
| `276` | Ray & Temperature | 33 |
| `334` | Umi | 48 |
| `366` | Labyrinth Wall | 33 |
| `413` | Cyber Soldier | 33 |
| `425` | Thunder Dragon | 33 |
| `468` | Queen Bird | 33 |
| `486` | Boo Koo | 33 |
| `491` | Peacock | 33 |
| `492` | Hoshiningen | 33 |
| `508` | Cyber Saurus | 33 |
| `513` | Guardian of the Throne Room | 33 |
| `540` | Skelengel | 33 |
| `584` | Binding Chain | 33 |
| `601` | Tenderness | 33 |
| `608` | Shining Friendship | 33 |
| `612` | Lady of Faith | 33 |
| `633` | Winged Egg of New Life | 76 |
| `650` | Whiptail Crow | 33 |

### sa-pow (78 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 25 |
| `012` | Swamp Battleguard | 25 |
| `014` | Battle Steer | 25 |
| `015` | Flame Swordsman | 25 |
| `020` | Left Arm of the Forbidden One | 6 |
| `034` | Saggi the Dark Clown | 25 |
| `042` | Illusionist Faceless Mage | 52 |
| `044` | Rogue Doll | 25 |
| `068` | Garoozis | 25 |
| `073` | Kairyu-Shin | 25 |
| `074` | Giant Soldier of Stone | 25 |
| `084` | Reaper of the Cards | 25 |
| `087` | Dark Chimera | 25 |
| `088` | Metal Guardian | 25 |
| `089` | Catapult Turtle | 25 |
| `090` | Gyakutenno Megami | 25 |
| `093` | Zanki | 25 |
| `104` | Curtain of the Dark Ones | 25 |
| `106` | Spirit of the Winds | 52 |
| `109` | Goddess with the Third Eye | 25 |
| `114` | White Magical Hat | 25 |
| `115` | Kamion Wizard | 25 |
| `124` | Ancient Tool | 25 |
| `126` | Orion the Battle King | 52 |
| `129` | Nemuriko | 25 |
| `130` | Weather Control | 25 |
| `131` | Octoberser | 25 |
| `134` | Mystical Capture Chain | 25 |
| `142` | Flame Manipulator | 25 |
| `143` | Necrolancer the Timelord | 25 |
| `144` | Djinn the Watcher of the Wind | 25 |
| `145` | The Bewitching Phantom Thief | 25 |
| `150` | Akihiron | 25 |
| `170` | Spirit of the Harp | 25 |
| `174` | Hurricail | 25 |
| `179` | Phantom Dewan | 25 |
| `183` | Lucky Trinket | 25 |
| `184` | Genin | 25 |
| `190` | Akakieisu | 25 |
| `198` | Happy Lover | 25 |
| `204` | Mabarrel | 25 |
| `208` | Petit Angel | 25 |
| `213` | Aqua Madoor | 52 |
| `220` | Masked Sorcerer | 25 |
| `229` | Hourglass of Life | 25 |
| `253` | Angelwitch | 25 |
| `259` | Ancient Sorcerer | 25 |
| `260` | Lunar Queen Elzaim | 25 |
| `264` | Wing Egg Elf | 25 |
| `268` | Sectarian of Secrets | 25 |
| `276` | Ray & Temperature | 25 |
| `286` | Gatekeeper | 25 |
| `334` | Umi | 30 |
| `366` | Labyrinth Wall | 25 |
| `376` | Monster Tamer | 25 |
| `383` | Parrot Dragon | 2 |
| `400` | Emperor of the Land and Sea | 25 |
| `403` | Leogun | 25 |
| `413` | Cyber Soldier | 25 |
| `425` | Thunder Dragon | 25 |
| `441` | Mech Bass | 25 |
| `464` | Wing Eagle | 25 |
| `468` | Queen Bird | 25 |
| `486` | Boo Koo | 25 |
| `491` | Peacock | 25 |
| `492` | Hoshiningen | 25 |
| `508` | Cyber Saurus | 25 |
| `513` | Guardian of the Throne Room | 25 |
| `528` | Togex | 25 |
| `540` | Skelengel | 25 |
| `582` | Dark Witch | 25 |
| `584` | Binding Chain | 25 |
| `601` | Tenderness | 25 |
| `608` | Shining Friendship | 25 |
| `612` | Lady of Faith | 25 |
| `633` | Winged Egg of New Life | 52 |
| `638` | Queen of Autumn Leaves | 25 |
| `650` | Whiptail Crow | 25 |

### sa-tec (51 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 42 |
| `020` | Left Arm of the Forbidden One | 4 |
| `034` | Saggi the Dark Clown | 42 |
| `044` | Rogue Doll | 42 |
| `104` | Curtain of the Dark Ones | 42 |
| `109` | Goddess with the Third Eye | 42 |
| `114` | White Magical Hat | 42 |
| `115` | Kamion Wizard | 42 |
| `129` | Nemuriko | 42 |
| `130` | Weather Control | 42 |
| `134` | Mystical Capture Chain | 44 |
| `142` | Flame Manipulator | 44 |
| `143` | Necrolancer the Timelord | 44 |
| `144` | Djinn the Watcher of the Wind | 44 |
| `145` | The Bewitching Phantom Thief | 44 |
| `170` | Spirit of the Harp | 44 |
| `174` | Hurricail | 44 |
| `179` | Phantom Dewan | 44 |
| `183` | Lucky Trinket | 44 |
| `184` | Genin | 44 |
| `190` | Akakieisu | 44 |
| `198` | Happy Lover | 44 |
| `208` | Petit Angel | 44 |
| `220` | Masked Sorcerer | 44 |
| `229` | Hourglass of Life | 44 |
| `253` | Angelwitch | 44 |
| `259` | Ancient Sorcerer | 44 |
| `260` | Lunar Queen Elzaim | 44 |
| `264` | Wing Egg Elf | 44 |
| `268` | Sectarian of Secrets | 44 |
| `276` | Ray & Temperature | 44 |
| `311` | Black Pendant | 32 |
| `312` | Silver Bow and Arrow | 32 |
| `323` | Book of Secret Arts | 32 |
| `334` | Umi | 48 |
| `350` | Dark-piercing Light | 32 |
| `486` | Boo Koo | 44 |
| `492` | Hoshiningen | 44 |
| `540` | Skelengel | 44 |
| `584` | Binding Chain | 44 |
| `601` | Tenderness | 44 |
| `608` | Shining Friendship | 44 |
| `612` | Lady of Faith | 44 |
| `653` | Warrior Elimination | 32 |
| `661` | Crush Card | 2 |
| `665` | Curse of Millennium Shield | 32 |
| `666` | Yamadron Ritual | 64 |
| `672` | Harpie's Feather Duster | 32 |
| `684` | Invisible Wire | 32 |
| `685` | Acid Trap Hole | 32 |
| `688` | Bad Reaction to Simochi | 32 |

## Comportamento e perfil de IA

O pool é temático de Aqua e Spellcaster, com Umi como terreno e muitos equipamentos (Power of Kaishin, Black Pendant, Book of Secret Arts). O estilo observável é jogar Umi, equipar e atacar. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":true,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. A única alteração é `playsFieldSpells: true`: a amostra canônica contém Umi (`334`) ×2, um terreno do próprio pool; a IA pode jogá-lo quando as regras e a prioridade de ações existentes permitirem.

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

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 22`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=22 --id=high-mage-secmeton --difficulty=hard
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
