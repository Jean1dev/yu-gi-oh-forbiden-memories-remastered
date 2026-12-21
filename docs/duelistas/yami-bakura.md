# Yami Bakura

> Fonte de dados: `packages/data/data/duelists/yami-bakura.json` · Entrada no roster: `yami-bakura`

| Campo | Valor |
|---|---|
| Id no FM | 14 |
| Mão no original | 14 cartas (contexto histórico) |
| Dificuldade | `medium` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/yami-bakura.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Yami Bakura (id 14) segue Shadi no `duelistinfo`. É uma variante única. A dificuldade `medium` segue: (1) a posição no meio da campanha, antes de Pegasus/Isis/Kaiba; (2) `HandSize = 14`, igual a Forest Mage e Meadow Mage, também `medium`; (3) o pool — 128 cartas com núcleo de 1200–1700 ATK (Doma, Maha Vailo, Spirit of the Winds, Ill Witch) e picos como Dark Elf e Gemini Elf com peso 32.

`medium` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 14` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #46 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de cabelo longo e claro na sombra, manto azul-escuro com broche em olho, diante de colunas de santuário sob céu violeta, com cajado de orbe verde. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Yami Bakura original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/yami-bakura.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

128 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `002` | Mystical Elf | Spellcaster 800/2000 | 32 |
| `014` | Battle Steer | Beast-Warrior 1800/1300 | 24 |
| `016` | Time Wizard | Spellcaster 500/400 | 1 |
| `032` | Two-headed King Rex | Dinosaur 1600/1200 | 12 |
| `034` | Saggi the Dark Clown | Spellcaster 600/1500 | 1 |
| `042` | Illusionist Faceless Mage | Spellcaster 1200/2200 | 1 |
| `044` | Rogue Doll | Spellcaster 1600/1000 | 1 |
| `078` | Axe Raider | Warrior 1700/1150 | 16 |
| `081` | Crawling Dragon #2 | Dinosaur 1600/1200 | 12 |
| `083` | Castle of Dark Illusions | Fiend 920/1930 | 24 |
| `086` | Barox | Fiend 1380/1530 | 24 |
| `087` | Dark Chimera | Fiend 1610/1460 | 32 |
| `089` | Catapult Turtle | Aqua 1000/2000 | 32 |
| `091` | Mystic Horseman | Beast 1300/1550 | 16 |
| `093` | Zanki | Warrior 1500/1700 | 16 |
| `094` | Crawling Dragon | Dragon 1600/1400 | 32 |
| `104` | Curtain of the Dark Ones | Spellcaster 600/500 | 1 |
| `106` | Spirit of the Winds | Spellcaster 1700/1400 | 48 |
| `109` | Goddess with the Third Eye | Fairy 1200/1000 | 1 |
| `111` | Doma The Angel of Silence | Fairy 1600/1400 | 72 |
| `114` | White Magical Hat | Spellcaster 1000/700 | 1 |
| `115` | Kamion Wizard | Spellcaster 1300/1100 | 1 |
| `124` | Ancient Tool | Machine 1700/1400 | 24 |
| `126` | Orion the Battle King | Fairy 1800/1500 | 4 |
| `127` | Ansatsu | Warrior 1700/1200 | 16 |
| `128` | LaMoon | Spellcaster 1200/1700 | 48 |
| `129` | Nemuriko | Spellcaster 800/700 | 1 |
| `130` | Weather Control | Fairy 600/400 | 1 |
| `131` | Octoberser | Aqua 1600/1400 | 32 |
| `134` | Mystical Capture Chain | Fairy 700/700 | 1 |
| `142` | Flame Manipulator | Spellcaster 900/1000 | 1 |
| `143` | Necrolancer the Timelord | Spellcaster 800/900 | 1 |
| `144` | Djinn the Watcher of the Wind | Spellcaster 700/900 | 1 |
| `145` | The Bewitching Phantom Thief | Spellcaster 700/700 | 1 |
| `150` | Akihiron | Aqua 1700/1400 | 24 |
| `170` | Spirit of the Harp | Fairy 800/2000 | 32 |
| `174` | Hurricail | Spellcaster 900/200 | 1 |
| `179` | Phantom Dewan | Spellcaster 700/600 | 1 |
| `183` | Lucky Trinket | Spellcaster 600/800 | 1 |
| `184` | Genin | Spellcaster 600/900 | 1 |
| `190` | Akakieisu | Spellcaster 1000/800 | 1 |
| `192` | Key Mace | Fairy 400/300 | 1 |
| `198` | Happy Lover | Fairy 800/500 | 1 |
| `204` | Mabarrel | Fiend 1700/1400 | 24 |
| `208` | Petit Angel | Fairy 600/900 | 1 |
| `213` | Aqua Madoor | Spellcaster 1200/2000 | 32 |
| `216` | Dryad | Spellcaster 1200/1400 | 1 |
| `220` | Masked Sorcerer | Spellcaster 900/1400 | 1 |
| `229` | Hourglass of Life | Fairy 700/600 | 1 |
| `253` | Angelwitch | Spellcaster 800/1000 | 1 |
| `259` | Ancient Sorcerer | Spellcaster 1000/1300 | 1 |
| `260` | Lunar Queen Elzaim | Fairy 750/1100 | 1 |
| `264` | Wing Egg Elf | Fairy 500/1300 | 1 |
| `268` | Sectarian of Secrets | Spellcaster 700/500 | 1 |
| `276` | Ray & Temperature | Fairy 1000/1000 | 1 |
| `284` | Tao the Chanter | Spellcaster 1200/900 | 1 |
| `311` | Black Pendant | equipamento | 32 |
| `323` | Book of Secret Arts | equipamento | 32 |
| `335` | Yami | magica | 16 |
| `336` | Dark Hole | magica | 32 |
| `341` | Soul of the Pure | magica | 32 |
| `349` | Spellbinding Circle | magica | 80 |
| `351` | Yaranzo | Zombie 1300/1500 | 12 |
| `352` | Kanan the Swordmistress | Warrior 1400/1400 | 12 |
| `362` | Millennium Shield | Warrior 0/3000 | 32 |
| `363` | Fairy's Gift | Spellcaster 1400/1000 | 1 |
| `366` | Labyrinth Wall | Rock 0/3000 | 32 |
| `368` | Shadow Ghoul | Zombie 1600/1300 | 16 |
| `377` | Ryu-kishin Powered | Fiend 1600/1200 | 16 |
| `379` | La Jinn the Mystical Genie | Fiend 1800/1000 | 16 |
| `387` | Mystic Lamp | Spellcaster 400/300 | 1 |
| `395` | Dancing Elf | Fairy 300/200 | 1 |
| `396` | Ocubeam | Fairy 1550/1650 | 32 |
| `404` | Tatsunootoshigo | Beast 1350/1600 | 24 |
| `405` | Saber Slasher | Machine 1450/1500 | 24 |
| `413` | Cyber Soldier | Machine 1500/1700 | 16 |
| `425` | Thunder Dragon | Thunder 1600/1500 | 24 |
| `428` | Magician of Faith | Spellcaster 300/400 | 1 |
| `429` | Goddess of Whim | Fairy 950/700 | 1 |
| `433` | Ancient Elf | Spellcaster 1450/1200 | 1 |
| `448` | Spike Seadra | Sea Serpent 1600/1300 | 16 |
| `460` | Bolt Escargot | Thunder 1400/1500 | 16 |
| `462` | The Immortal of Thunder | Thunder 1500/1300 | 12 |
| `468` | Queen Bird | Winged Beast 1200/2000 | 16 |
| `486` | Boo Koo | Spellcaster 650/500 | 1 |
| `487` | Flower Wolf | Beast 1800/1400 | 16 |
| `491` | Peacock | Winged Beast 1700/1500 | 16 |
| `492` | Hoshiningen | Fairy 500/700 | 1 |
| `493` | Maha Vailo | Spellcaster 1550/1400 | 64 |
| `495` | Musician King | Spellcaster 1750/1500 | 8 |
| `498` | Morinphen | Fiend 1550/1300 | 16 |
| `507` | Crazy Fish | Fish 1600/1200 | 12 |
| `508` | Cyber Saurus | Machine 1800/1400 | 16 |
| `517` | Sand Stone | Rock 1300/1600 | 16 |
| `519` | Fire Kraken | Aqua 1600/1500 | 24 |
| `523` | The Bistro Butcher | Fiend 1800/1000 | 16 |
| `525` | Spirit of the Mountain | Spellcaster 1300/1800 | 48 |
| `530` | Eldeen | Spellcaster 950/1000 | 1 |
| `532` | Gemini Elf | Spellcaster 1900/900 | 32 |
| `540` | Skelengel | Fairy 900/400 | 1 |
| `542` | Misairuzame | Fish 1400/1600 | 32 |
| `551` | Dark Elf | Spellcaster 2000/800 | 32 |
| `557` | Steel Ogre Grotto #1 | Machine 1400/1800 | 16 |
| `574` | Witch of the Black Forest | Spellcaster 1100/1200 | 1 |
| `578` | Leo Wizard | Spellcaster 1350/1200 | 1 |
| `584` | Binding Chain | Fairy 1000/1100 | 1 |
| `592` | Muse-A | Fairy 850/900 | 1 |
| `593` | Giant Turtle Who Feeds on Flames | Aqua 1400/1800 | 16 |
| `596` | Ghoul with an Appetite | Zombie 1600/1200 | 16 |
| `601` | Tenderness | Fairy 700/1400 | 1 |
| `608` | Shining Friendship | Fairy 1300/1100 | 1 |
| `612` | Lady of Faith | Spellcaster 1100/800 | 1 |
| `614` | Hunter Spider | Insect 1600/1400 | 32 |
| `616` | Hourglass of Courage | Fairy 1100/1200 | 1 |
| `621` | Succubus Knight | Warrior 1650/1300 | 32 |
| `622` | Ill Witch | Spellcaster 1600/1500 | 48 |
| `624` | High Tide Gyojin | Aqua 1650/1300 | 32 |
| `628` | Witch's Apprentice | Spellcaster 550/500 | 1 |
| `631` | Maiden of the Moonlight | Spellcaster 1500/1300 | 32 |
| `632` | Stone Ogre Grotto | Rock 1600/1500 | 24 |
| `633` | Winged Egg of New Life | Fairy 1400/1700 | 48 |
| `636` | Blue-winged Crown | Winged Beast 1600/1200 | 16 |
| `639` | Amphibious Bugroth | Aqua 1850/1300 | 16 |
| `641` | Invader of the Throne | Warrior 1350/1700 | 32 |
| `648` | Machine Attacker | Machine 1600/1300 | 24 |
| `683` | Bear Trap | armadilha | 32 |
| `689` | Reverse Trap | armadilha | 32 |
| `690` | Fake Trap | armadilha | 32 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 29 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Dark Elf (2000) ×2, Gemini Elf (1900) ×2, La Jinn the Mystical Genie (1800) ×1. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 3 | `002` | Mystical Elf | Spellcaster 800/2000 |
| 1 | `078` | Axe Raider | Warrior 1700/1150 |
| 1 | `083` | Castle of Dark Illusions | Fiend 920/1930 |
| 3 | `106` | Spirit of the Winds | Spellcaster 1700/1400 |
| 1 | `111` | Doma The Angel of Silence | Fairy 1600/1400 |
| 2 | `131` | Octoberser | Aqua 1600/1400 |
| 1 | `204` | Mabarrel | Fiend 1700/1400 |
| 1 | `311` | Black Pendant | equipamento |
| 1 | `323` | Book of Secret Arts | equipamento |
| 2 | `336` | Dark Hole | magica |
| 1 | `341` | Soul of the Pure | magica |
| 1 | `351` | Yaranzo | Zombie 1300/1500 |
| 1 | `352` | Kanan the Swordmistress | Warrior 1400/1400 |
| 1 | `362` | Millennium Shield | Warrior 0/3000 |
| 1 | `377` | Ryu-kishin Powered | Fiend 1600/1200 |
| 1 | `379` | La Jinn the Mystical Genie | Fiend 1800/1000 |
| 2 | `493` | Maha Vailo | Spellcaster 1550/1400 |
| 1 | `498` | Morinphen | Fiend 1550/1300 |
| 2 | `532` | Gemini Elf | Spellcaster 1900/900 |
| 1 | `542` | Misairuzame | Fish 1400/1600 |
| 2 | `551` | Dark Elf | Spellcaster 2000/800 |
| 1 | `614` | Hunter Spider | Insect 1600/1400 |
| 2 | `632` | Stone Ogre Grotto | Rock 1600/1500 |
| 1 | `633` | Winged Egg of New Life | Fairy 1400/1700 |
| 1 | `641` | Invader of the Throne | Warrior 1350/1700 |
| 1 | `648` | Machine Attacker | Machine 1600/1300 |
| 1 | `683` | Bear Trap | armadilha |
| 1 | `689` | Reverse Trap | armadilha |
| 2 | `690` | Fake Trap | armadilha |

31 monstros, 4 armadilhas, 3 mágicas e 2 equipamentos, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (51 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `016` | Time Wizard | 48 |
| `020` | Left Arm of the Forbidden One | 6 |
| `034` | Saggi the Dark Clown | 40 |
| `104` | Curtain of the Dark Ones | 48 |
| `109` | Goddess with the Third Eye | 44 |
| `114` | White Magical Hat | 48 |
| `115` | Kamion Wizard | 40 |
| `128` | LaMoon | 10 |
| `129` | Nemuriko | 48 |
| `130` | Weather Control | 48 |
| `134` | Mystical Capture Chain | 48 |
| `142` | Flame Manipulator | 48 |
| `143` | Necrolancer the Timelord | 48 |
| `144` | Djinn the Watcher of the Wind | 48 |
| `145` | The Bewitching Phantom Thief | 48 |
| `174` | Hurricail | 48 |
| `179` | Phantom Dewan | 48 |
| `183` | Lucky Trinket | 48 |
| `184` | Genin | 48 |
| `190` | Akakieisu | 48 |
| `192` | Key Mace | 48 |
| `198` | Happy Lover | 48 |
| `208` | Petit Angel | 48 |
| `216` | Dryad | 10 |
| `220` | Masked Sorcerer | 40 |
| `229` | Hourglass of Life | 48 |
| `253` | Angelwitch | 48 |
| `259` | Ancient Sorcerer | 44 |
| `260` | Lunar Queen Elzaim | 48 |
| `264` | Wing Egg Elf | 48 |
| `268` | Sectarian of Secrets | 48 |
| `276` | Ray & Temperature | 48 |
| `287` | Ogre of the Black Shadow | 10 |
| `311` | Black Pendant | 32 |
| `323` | Book of Secret Arts | 32 |
| `334` | Umi | 64 |
| `350` | Dark-piercing Light | 32 |
| `387` | Mystic Lamp | 48 |
| `395` | Dancing Elf | 48 |
| `433` | Ancient Elf | 10 |
| `486` | Boo Koo | 48 |
| `492` | Hoshiningen | 48 |
| `540` | Skelengel | 48 |
| `578` | Leo Wizard | 10 |
| `584` | Binding Chain | 44 |
| `587` | Mon Larvas | 10 |
| `601` | Tenderness | 44 |
| `608` | Shining Friendship | 44 |
| `612` | Lady of Faith | 48 |
| `630` | Ancient Lizard Warrior | 10 |
| `684` | Invisible Wire | 32 |

### sa-pow (50 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 50 |
| `016` | Time Wizard | 46 |
| `020` | Left Arm of the Forbidden One | 10 |
| `034` | Saggi the Dark Clown | 48 |
| `044` | Rogue Doll | 50 |
| `104` | Curtain of the Dark Ones | 46 |
| `109` | Goddess with the Third Eye | 48 |
| `114` | White Magical Hat | 46 |
| `115` | Kamion Wizard | 46 |
| `128` | LaMoon | 10 |
| `129` | Nemuriko | 46 |
| `130` | Weather Control | 46 |
| `134` | Mystical Capture Chain | 46 |
| `142` | Flame Manipulator | 46 |
| `143` | Necrolancer the Timelord | 46 |
| `144` | Djinn the Watcher of the Wind | 46 |
| `145` | The Bewitching Phantom Thief | 46 |
| `170` | Spirit of the Harp | 50 |
| `174` | Hurricail | 46 |
| `179` | Phantom Dewan | 46 |
| `183` | Lucky Trinket | 46 |
| `184` | Genin | 46 |
| `190` | Akakieisu | 46 |
| `192` | Key Mace | 46 |
| `198` | Happy Lover | 46 |
| `208` | Petit Angel | 46 |
| `216` | Dryad | 10 |
| `220` | Masked Sorcerer | 48 |
| `229` | Hourglass of Life | 46 |
| `253` | Angelwitch | 46 |
| `259` | Ancient Sorcerer | 46 |
| `260` | Lunar Queen Elzaim | 46 |
| `264` | Wing Egg Elf | 46 |
| `268` | Sectarian of Secrets | 46 |
| `276` | Ray & Temperature | 46 |
| `287` | Ogre of the Black Shadow | 10 |
| `334` | Umi | 58 |
| `387` | Mystic Lamp | 46 |
| `395` | Dancing Elf | 46 |
| `433` | Ancient Elf | 10 |
| `486` | Boo Koo | 46 |
| `492` | Hoshiningen | 46 |
| `540` | Skelengel | 46 |
| `578` | Leo Wizard | 10 |
| `584` | Binding Chain | 48 |
| `587` | Mon Larvas | 10 |
| `601` | Tenderness | 48 |
| `608` | Shining Friendship | 48 |
| `612` | Lady of Faith | 46 |
| `630` | Ancient Lizard Warrior | 10 |

### sa-tec (70 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `016` | Time Wizard | 40 |
| `020` | Left Arm of the Forbidden One | 6 |
| `104` | Curtain of the Dark Ones | 40 |
| `114` | White Magical Hat | 40 |
| `128` | LaMoon | 6 |
| `129` | Nemuriko | 40 |
| `130` | Weather Control | 40 |
| `134` | Mystical Capture Chain | 40 |
| `142` | Flame Manipulator | 40 |
| `143` | Necrolancer the Timelord | 40 |
| `144` | Djinn the Watcher of the Wind | 40 |
| `145` | The Bewitching Phantom Thief | 40 |
| `174` | Hurricail | 40 |
| `179` | Phantom Dewan | 40 |
| `183` | Lucky Trinket | 40 |
| `184` | Genin | 40 |
| `190` | Akakieisu | 40 |
| `192` | Key Mace | 40 |
| `198` | Happy Lover | 40 |
| `208` | Petit Angel | 40 |
| `216` | Dryad | 6 |
| `229` | Hourglass of Life | 40 |
| `253` | Angelwitch | 40 |
| `260` | Lunar Queen Elzaim | 40 |
| `264` | Wing Egg Elf | 40 |
| `268` | Sectarian of Secrets | 40 |
| `276` | Ray & Temperature | 40 |
| `287` | Ogre of the Black Shadow | 6 |
| `311` | Black Pendant | 36 |
| `312` | Silver Bow and Arrow | 36 |
| `323` | Book of Secret Arts | 40 |
| `334` | Umi | 64 |
| `350` | Dark-piercing Light | 40 |
| `387` | Mystic Lamp | 40 |
| `395` | Dancing Elf | 40 |
| `433` | Ancient Elf | 6 |
| `486` | Boo Koo | 40 |
| `492` | Hoshiningen | 40 |
| `540` | Skelengel | 40 |
| `578` | Leo Wizard | 6 |
| `587` | Mon Larvas | 6 |
| `612` | Lady of Faith | 40 |
| `630` | Ancient Lizard Warrior | 6 |
| `653` | Warrior Elimination | 32 |
| `661` | Crush Card | 2 |
| `665` | Curse of Millennium Shield | 32 |
| `666` | Yamadron Ritual | 74 |
| `668` | Bright Castle | 32 |
| `671` | Zera Ritual | 8 |
| `672` | Harpie's Feather Duster | 32 |
| `673` | War-lion Ritual | 8 |
| `674` | Beastry Mirror Ritual | 8 |
| `676` | Commencement Dance | 8 |
| `677` | Hamburger Recipe | 8 |
| `678` | Revival of Sennen Genjin | 10 |
| `679` | Novox's Prayer | 32 |
| `680` | Curse of Tri-Horned Dragon | 10 |
| `684` | Invisible Wire | 32 |
| `685` | Acid Trap Hole | 34 |
| `688` | Bad Reaction to Simochi | 34 |
| `690` | Fake Trap | 32 |
| `691` | Revived of Serpent Night Dragon | 10 |
| `692` | Turtle Oath | 10 |
| `693` | Contruct of Mask | 32 |
| `694` | Resurrection of Chakra | 10 |
| `695` | Puppet Ritual | 32 |
| `697` | Garma Sword Oath | 10 |
| `698` | Cosmo Queen's Prayer | 10 |
| `699` | Revival of Skeleton Rider | 32 |
| `700` | Fortress Whale's Oath | 10 |

## Comportamento e perfil de IA

O pool é temático de Spellcaster e Fairy, com Spellbinding Circle (80/2048) como carta mais pesada e Yami como terreno raro (16/2048). O estilo observável é invocar o melhor conjurador e travar ataques adversários com magia. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":false,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. `playsFieldSpells: false` também é o default e é coerente com a amostra canônica, que não contém nenhum terreno (o pool tem terreno, mas a seed não o sorteou).

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original; as armadilhas (Bear Trap, Reverse Trap, Fake Trap) dependem do suporte de armadilhas existente. A dificuldade não modifica essas regras.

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

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 14`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=14 --id=yami-bakura --difficulty=medium
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
