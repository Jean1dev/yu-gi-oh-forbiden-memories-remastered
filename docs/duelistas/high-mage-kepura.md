# High Mage Kepura

> Fonte de dados: `packages/data/data/duelists/high-mage-kepura.json` · Entrada no roster: `high-mage-kepura`

| Campo | Valor |
|---|---|
| Id no FM | 30 |
| Mão no original | 16 cartas (contexto histórico) |
| Dificuldade | `hard` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/high-mage-kepura.png` (arte temática, ver limitação) |

## Identidade e dificuldade

High Mage Kepura (id 30) é o High Mage do santuário dos campos no `duelistinfo`. É uma variante única. A dificuldade `hard` segue o critério dos High Mages: (1) a posição; (2) `HandSize = 16`; (3) o pool — Gate Guardian (3750), B. Skull Dragon (3200), Gaia the Dragon Champion (2600) e Seiyaryu (2500), todos com peso 64, além de Legendary Sword e Sword of Dark Destruction (120) e Sogen (100).

`hard` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 16` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #62 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de coroa dourada sobre capuz verde-campo, broche em estrela e cajado de orbe dourado, diante de colinas de pradaria sob céu limpo — tema do Sogen do seu pool. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao High Mage Kepura original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/high-mage-kepura.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

165 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `003` | Hitotsu-me Giant | Beast-Warrior 1200/1000 | 1 |
| `007` | Winged Dragon #1 | Dragon 1400/1200 | 1 |
| `010` | Blackland Fire Dragon | Dragon 1500/800 | 1 |
| `012` | Swamp Battleguard | Warrior 1800/1500 | 8 |
| `014` | Battle Steer | Beast-Warrior 1800/1300 | 8 |
| `015` | Flame Swordsman | Warrior 1800/1600 | 8 |
| `023` | The Wicked Worm Beast | Beast 1400/700 | 1 |
| `026` | Battle Ox | Beast-Warrior 1700/1000 | 1 |
| `027` | Beaver Warrior | Beast-Warrior 1200/1500 | 1 |
| `031` | Koumori Dragon | Dragon 1500/1200 | 1 |
| `033` | Judge Man | Warrior 2200/1500 | 16 |
| `034` | Saggi the Dark Clown | Spellcaster 600/1500 | 1 |
| `037` | Gaia the Dragon Champion | Dragon 2600/2100 | 64 |
| `038` | Gaia the Fierce Knight | Warrior 2300/2100 | 32 |
| `039` | Curse of Dragon | Dragon 2000/1500 | 8 |
| `041` | Celtic Guardian | Warrior 1400/1200 | 1 |
| `042` | Illusionist Faceless Mage | Spellcaster 1200/2200 | 8 |
| `043` | Karbonala Warrior | Warrior 1500/1200 | 1 |
| `052` | Hercules Beetle | Insect 1500/2000 | 8 |
| `064` | Tiger Axe | Beast-Warrior 1300/1100 | 1 |
| `066` | Kojikocy | Warrior 1500/1200 | 1 |
| `068` | Garoozis | Beast-Warrior 1800/1500 | 8 |
| `069` | Thousand Dragon | Dragon 2400/2000 | 32 |
| `073` | Kairyu-Shin | Sea Serpent 1800/1500 | 8 |
| `074` | Giant Soldier of Stone | Rock 1300/2000 | 8 |
| `077` | Grappler | Reptile 1300/1200 | 1 |
| `078` | Axe Raider | Warrior 1700/1150 | 1 |
| `082` | Red-eyes B. Dragon | Dragon 2400/2000 | 32 |
| `084` | Reaper of the Cards | Fiend 1380/1930 | 8 |
| `085` | King of Yamimakai | Fiend 2000/1530 | 8 |
| `087` | Dark Chimera | Fiend 1610/1460 | 8 |
| `088` | Metal Guardian | Fiend 1150/2150 | 8 |
| `089` | Catapult Turtle | Aqua 1000/2000 | 8 |
| `090` | Gyakutenno Megami | Fairy 1800/2000 | 16 |
| `091` | Mystic Horseman | Beast 1300/1550 | 1 |
| `092` | Rabid Horseman | Beast-Warrior 2000/1700 | 16 |
| `093` | Zanki | Warrior 1500/1700 | 8 |
| `094` | Crawling Dragon | Dragon 1600/1400 | 8 |
| `106` | Spirit of the Winds | Spellcaster 1700/1400 | 8 |
| `110` | Hero of the East | Warrior 1100/1000 | 1 |
| `111` | Doma The Angel of Silence | Fairy 1600/1400 | 8 |
| `118` | Supporter in the Shadows | Warrior 1000/1000 | 1 |
| `120` | Dream Clown | Warrior 1200/900 | 1 |
| `124` | Ancient Tool | Machine 1700/1400 | 8 |
| `126` | Orion the Battle King | Fairy 1800/1500 | 8 |
| `127` | Ansatsu | Warrior 1700/1200 | 1 |
| `131` | Octoberser | Aqua 1600/1400 | 8 |
| `138` | Dragon Statue | Warrior 1100/900 | 1 |
| `150` | Akihiron | Aqua 1700/1400 | 8 |
| `151` | Rhaimundos of the Red Sword | Warrior 1200/1300 | 1 |
| `165` | The Judgement Hand | Warrior 1400/700 | 1 |
| `166` | Mysterious Puppeteer | Warrior 1000/1500 | 1 |
| `168` | Darkfire Dragon | Dragon 1500/1250 | 1 |
| `172` | Armaill | Warrior 700/1300 | 1 |
| `204` | Mabarrel | Fiend 1700/1400 | 8 |
| `213` | Aqua Madoor | Spellcaster 1200/2000 | 8 |
| `217` | B. Skull Dragon | Dragon 3200/2500 | 64 |
| `219` | Solitude | Beast-Warrior 1050/1000 | 1 |
| `225` | Fiend Sword | Warrior 1400/800 | 1 |
| `231` | Wood Clown | Warrior 800/1200 | 1 |
| `234` | Beautiful Headhuntress | Warrior 1600/800 | 1 |
| `235` | Wodan the Resident of the Forest | Warrior 900/1200 | 1 |
| `236` | Guardian of the Labyrinth | Warrior 1000/1200 | 1 |
| `239` | Vishwar Randi | Warrior 900/700 | 1 |
| `246` | One Who Hunts Souls | Beast-Warrior 1100/1000 | 1 |
| `256` | Dimensional Warrior | Warrior 1200/1000 | 1 |
| `262` | The Little Swordsman of Aile | Warrior 800/1300 | 1 |
| `280` | Protector of the Throne | Warrior 800/1500 | 1 |
| `286` | Gatekeeper | Machine 1500/1800 | 8 |
| `287` | Ogre of the Black Shadow | Beast-Warrior 1200/1400 | 1 |
| `290` | Moon Envoy | Warrior 1100/1000 | 1 |
| `293` | Masaki the Legendary Swordsman | Warrior 1100/1100 | 1 |
| `294` | Dragoness the Wicked Knight | Warrior 1200/900 | 1 |
| `296` | One-eyed Shield Dragon | Dragon 700/1300 | 1 |
| `299` | Sonic Maid | Warrior 1200/900 | 1 |
| `301` | Legendary Sword | equipamento | 120 |
| `302` | Sword of Dark Destruction | equipamento | 120 |
| `304` | Axe of Despair | equipamento | 80 |
| `333` | Sogen | magica | 100 |
| `348` | Swords of Revealing Light | magica | 48 |
| `352` | Kanan the Swordmistress | Warrior 1400/1400 | 1 |
| `354` | Stuffed Animal | Warrior 1200/900 | 1 |
| `355` | Megasonic Eye | Machine 1500/1800 | 8 |
| `358` | Seiyaryu | Dragon 2500/2300 | 64 |
| `362` | Millennium Shield | Warrior 0/3000 | 8 |
| `366` | Labyrinth Wall | Rock 0/3000 | 8 |
| `369` | Wall Shadow | Warrior 1600/3000 | 64 |
| `374` | Gate Guardian | Warrior 3750/3400 | 64 |
| `375` | Dungeon Worm | Insect 1800/1500 | 8 |
| `376` | Monster Tamer | Warrior 1800/1600 | 8 |
| `377` | Ryu-kishin Powered | Fiend 1600/1200 | 1 |
| `378` | Swordstalker | Warrior 2000/1600 | 16 |
| `379` | La Jinn the Mystical Genie | Fiend 1800/1000 | 1 |
| `382` | Rude Kaiser | Beast-Warrior 1800/1600 | 8 |
| `383` | Parrot Dragon | Dragon 2000/1300 | 8 |
| `386` | Harpie's Pet Dragon | Dragon 2000/2500 | 32 |
| `389` | Giltia the D. Knight | Warrior 1850/1500 | 8 |
| `396` | Ocubeam | Fairy 1550/1650 | 8 |
| `400` | Emperor of the Land and Sea | Reptile 1800/1500 | 8 |
| `403` | Leogun | Beast 1750/1550 | 8 |
| `409` | Metal Dragon | Machine 1850/1700 | 8 |
| `413` | Cyber Soldier | Machine 1500/1700 | 8 |
| `419` | Giganto | Machine 1700/1800 | 8 |
| `423` | Dice Armadillo | Machine 1650/1800 | 8 |
| `424` | Sky Dragon | Dragon 1900/1800 | 16 |
| `425` | Thunder Dragon | Thunder 1600/1500 | 8 |
| `427` | Kaiser Dragon | Dragon 2300/2000 | 32 |
| `434` | Beautiful Beast Trainer | Warrior 1750/1500 | 8 |
| `437` | Deepsea Shark | Fish 1900/1600 | 8 |
| `438` | Metal Fish | Machine 1600/1900 | 8 |
| `439` | Bottom Dweller | Fish 1650/1700 | 8 |
| `441` | Mech Bass | Machine 1800/1500 | 8 |
| `449` | 30,000-Year White Turtle | Aqua 1250/2100 | 8 |
| `458` | Kaminari Attack | Thunder 1900/1400 | 8 |
| `464` | Wing Eagle | Winged Beast 1800/1500 | 8 |
| `468` | Queen Bird | Winged Beast 1200/2000 | 8 |
| `473` | Vermillion Sparrow | Pyro 1900/1500 | 8 |
| `482` | Pragtical | Dinosaur 1900/1500 | 8 |
| `487` | Flower Wolf | Beast 1800/1400 | 8 |
| `491` | Peacock | Winged Beast 1700/1500 | 8 |
| `494` | Rainbow Marine Mermaid | Fish 1550/1700 | 8 |
| `495` | Musician King | Spellcaster 1750/1500 | 8 |
| `502` | D. Human | Warrior 1300/1100 | 1 |
| `508` | Cyber Saurus | Machine 1800/1400 | 8 |
| `513` | Guardian of the Throne Room | Machine 1650/1600 | 8 |
| `519` | Fire Kraken | Aqua 1600/1500 | 8 |
| `520` | Turtle Bird | Aqua 1900/1700 | 16 |
| `521` | Skullbird | Winged Beast 1900/1700 | 16 |
| `525` | Spirit of the Mountain | Spellcaster 1300/1800 | 8 |
| `528` | Togex | Beast 1600/1800 | 8 |
| `533` | Kwagar Hercules | Insect 1900/1700 | 16 |
| `542` | Misairuzame | Fish 1400/1600 | 8 |
| `545` | Skelgon | Zombie 1700/1900 | 16 |
| `553` | Mushroom Man #2 | Warrior 1250/800 | 1 |
| `554` | Lava Battleguard | Warrior 1550/1800 | 8 |
| `555` | Tyhone #2 | Dragon 1700/1900 | 16 |
| `557` | Steel Ogre Grotto #1 | Machine 1400/1800 | 8 |
| `561` | Lesser Dragon | Dragon 1200/1000 | 1 |
| `565` | Man-eating Black Shark | Fish 2100/1300 | 8 |
| `571` | B. Dragon Jungle King | Dragon 2100/1800 | 16 |
| `572` | Empress Judge | Warrior 2100/1700 | 16 |
| `577` | Crow Goblin | Winged Beast 1850/1600 | 8 |
| `582` | Dark Witch | Fairy 1800/1700 | 8 |
| `593` | Giant Turtle Who Feeds on Flames | Aqua 1400/1800 | 8 |
| `603` | Fairy Dragon | Dragon 1100/1200 | 1 |
| `614` | Hunter Spider | Insect 1600/1400 | 8 |
| `617` | Marine Beast | Fish 1700/1600 | 8 |
| `618` | Warrior of Tradition | Warrior 1900/1700 | 16 |
| `619` | Rock Spirit | Spellcaster 1650/1900 | 8 |
| `621` | Succubus Knight | Warrior 1650/1300 | 1 |
| `622` | Ill Witch | Spellcaster 1600/1500 | 8 |
| `627` | Nekogal #2 | Beast-Warrior 1900/2000 | 16 |
| `632` | Stone Ogre Grotto | Rock 1600/1500 | 8 |
| `633` | Winged Egg of New Life | Fairy 1400/1700 | 8 |
| `637` | Trent | Plant 1500/1800 | 8 |
| `638` | Queen of Autumn Leaves | Plant 1800/1500 | 8 |
| `639` | Amphibious Bugroth | Aqua 1850/1300 | 8 |
| `641` | Invader of the Throne | Warrior 1350/1700 | 8 |
| `649` | Hibikime | Warrior 1450/1000 | 1 |
| `650` | Whiptail Crow | Fiend 1650/1600 | 8 |
| `672` | Harpie's Feather Duster | magica | 48 |
| `684` | Invisible Wire | armadilha | 48 |
| `690` | Fake Trap | armadilha | 48 |
| `697` | Garma Sword Oath | ritual | 32 |
| `701` | Performance of Sword | Warrior 1950/1850 | 16 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 30 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Gaia the Dragon Champion (2600) ×1, Seiyaryu (2500) ×2, Gaia the Fierce Knight (2300) ×1, e Sogen (`333`) ×3 entra como terreno. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `012` | Swamp Battleguard | Warrior 1800/1500 |
| 1 | `015` | Flame Swordsman | Warrior 1800/1600 |
| 1 | `027` | Beaver Warrior | Beast-Warrior 1200/1500 |
| 1 | `037` | Gaia the Dragon Champion | Dragon 2600/2100 |
| 1 | `038` | Gaia the Fierce Knight | Warrior 2300/2100 |
| 1 | `085` | King of Yamimakai | Fiend 2000/1530 |
| 1 | `088` | Metal Guardian | Fiend 1150/2150 |
| 1 | `092` | Rabid Horseman | Beast-Warrior 2000/1700 |
| 1 | `106` | Spirit of the Winds | Spellcaster 1700/1400 |
| 1 | `262` | The Little Swordsman of Aile | Warrior 800/1300 |
| 1 | `290` | Moon Envoy | Warrior 1100/1000 |
| 1 | `301` | Legendary Sword | equipamento |
| 3 | `302` | Sword of Dark Destruction | equipamento |
| 2 | `304` | Axe of Despair | equipamento |
| 3 | `333` | Sogen | magica |
| 2 | `358` | Seiyaryu | Dragon 2500/2300 |
| 2 | `386` | Harpie's Pet Dragon | Dragon 2000/2500 |
| 1 | `409` | Metal Dragon | Machine 1850/1700 |
| 2 | `482` | Pragtical | Dinosaur 1900/1500 |
| 1 | `494` | Rainbow Marine Mermaid | Fish 1550/1700 |
| 1 | `513` | Guardian of the Throne Room | Machine 1650/1600 |
| 1 | `519` | Fire Kraken | Aqua 1600/1500 |
| 1 | `545` | Skelgon | Zombie 1700/1900 |
| 2 | `632` | Stone Ogre Grotto | Rock 1600/1500 |
| 1 | `650` | Whiptail Crow | Fiend 1650/1600 |
| 1 | `672` | Harpie's Feather Duster | magica |
| 1 | `684` | Invisible Wire | armadilha |
| 1 | `690` | Fake Trap | armadilha |
| 2 | `697` | Garma Sword Oath | ritual |
| 1 | `701` | Performance of Sword | Warrior 1950/1850 |

26 monstros, 6 equipamentos, 4 mágicas, 2 armadilhas e 2 rituais, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (45 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 80 |
| `004` | Baby Dragon | 40 |
| `005` | Ryu-kishin | 80 |
| `010` | Blackland Fire Dragon | 40 |
| `012` | Swamp Battleguard | 40 |
| `015` | Flame Swordsman | 40 |
| `019` | Right Arm of the Forbidden One | 6 |
| `023` | The Wicked Worm Beast | 80 |
| `026` | Battle Ox | 80 |
| `031` | Koumori Dragon | 40 |
| `034` | Saggi the Dark Clown | 80 |
| `042` | Illusionist Faceless Mage | 40 |
| `068` | Garoozis | 40 |
| `073` | Kairyu-Shin | 39 |
| `074` | Giant Soldier of Stone | 39 |
| `077` | Grappler | 78 |
| `084` | Reaper of the Cards | 39 |
| `088` | Metal Guardian | 39 |
| `091` | Mystic Horseman | 78 |
| `093` | Zanki | 40 |
| `122` | Yamatano Dragon Scroll | 40 |
| `126` | Orion the Battle King | 39 |
| `168` | Darkfire Dragon | 40 |
| `200` | Petit Dragon | 40 |
| `213` | Aqua Madoor | 39 |
| `286` | Gatekeeper | 39 |
| `296` | One-eyed Shield Dragon | 40 |
| `298` | Wicked Dragon with the Ersatz Head | 40 |
| `333` | Sogen | 30 |
| `376` | Monster Tamer | 39 |
| `379` | La Jinn the Mystical Genie | 78 |
| `400` | Emperor of the Land and Sea | 39 |
| `403` | Leogun | 39 |
| `413` | Cyber Soldier | 39 |
| `423` | Dice Armadillo | 39 |
| `441` | Mech Bass | 39 |
| `464` | Wing Eagle | 39 |
| `468` | Queen Bird | 39 |
| `491` | Peacock | 39 |
| `508` | Cyber Saurus | 39 |
| `513` | Guardian of the Throne Room | 39 |
| `528` | Togex | 39 |
| `577` | Crow Goblin | 39 |
| `638` | Queen of Autumn Leaves | 39 |
| `650` | Whiptail Crow | 39 |

### sa-pow (53 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 60 |
| `004` | Baby Dragon | 30 |
| `005` | Ryu-kishin | 60 |
| `010` | Blackland Fire Dragon | 30 |
| `012` | Swamp Battleguard | 36 |
| `015` | Flame Swordsman | 36 |
| `019` | Right Arm of the Forbidden One | 5 |
| `023` | The Wicked Worm Beast | 64 |
| `026` | Battle Ox | 64 |
| `031` | Koumori Dragon | 32 |
| `033` | Judge Man | 72 |
| `034` | Saggi the Dark Clown | 64 |
| `039` | Curse of Dragon | 72 |
| `042` | Illusionist Faceless Mage | 36 |
| `068` | Garoozis | 36 |
| `073` | Kairyu-Shin | 32 |
| `074` | Giant Soldier of Stone | 32 |
| `077` | Grappler | 63 |
| `084` | Reaper of the Cards | 32 |
| `085` | King of Yamimakai | 40 |
| `088` | Metal Guardian | 32 |
| `090` | Gyakutenno Megami | 72 |
| `091` | Mystic Horseman | 60 |
| `093` | Zanki | 32 |
| `122` | Yamatano Dragon Scroll | 30 |
| `126` | Orion the Battle King | 32 |
| `168` | Darkfire Dragon | 30 |
| `200` | Petit Dragon | 30 |
| `213` | Aqua Madoor | 32 |
| `286` | Gatekeeper | 32 |
| `296` | One-eyed Shield Dragon | 30 |
| `298` | Wicked Dragon with the Ersatz Head | 30 |
| `333` | Sogen | 30 |
| `376` | Monster Tamer | 32 |
| `379` | La Jinn the Mystical Genie | 60 |
| `400` | Emperor of the Land and Sea | 32 |
| `403` | Leogun | 32 |
| `413` | Cyber Soldier | 32 |
| `419` | Giganto | 36 |
| `423` | Dice Armadillo | 32 |
| `438` | Metal Fish | 36 |
| `441` | Mech Bass | 32 |
| `464` | Wing Eagle | 32 |
| `468` | Queen Bird | 32 |
| `491` | Peacock | 32 |
| `508` | Cyber Saurus | 32 |
| `513` | Guardian of the Throne Room | 32 |
| `528` | Togex | 32 |
| `571` | B. Dragon Jungle King | 36 |
| `577` | Crow Goblin | 32 |
| `582` | Dark Witch | 32 |
| `638` | Queen of Autumn Leaves | 32 |
| `650` | Whiptail Crow | 32 |

### sa-tec (32 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 100 |
| `004` | Baby Dragon | 56 |
| `005` | Ryu-kishin | 100 |
| `010` | Blackland Fire Dragon | 56 |
| `019` | Right Arm of the Forbidden One | 4 |
| `023` | The Wicked Worm Beast | 100 |
| `026` | Battle Ox | 100 |
| `031` | Koumori Dragon | 56 |
| `034` | Saggi the Dark Clown | 100 |
| `077` | Grappler | 100 |
| `091` | Mystic Horseman | 100 |
| `122` | Yamatano Dragon Scroll | 48 |
| `168` | Darkfire Dragon | 48 |
| `200` | Petit Dragon | 48 |
| `296` | One-eyed Shield Dragon | 46 |
| `298` | Wicked Dragon with the Ersatz Head | 46 |
| `302` | Sword of Dark Destruction | 40 |
| `303` | Dark Energy | 40 |
| `329` | Dragon Capture Jar | 40 |
| `333` | Sogen | 80 |
| `379` | La Jinn the Mystical Genie | 100 |
| `653` | Warrior Elimination | 80 |
| `661` | Crush Card | 40 |
| `665` | Curse of Millennium Shield | 40 |
| `666` | Yamadron Ritual | 40 |
| `668` | Bright Castle | 40 |
| `672` | Harpie's Feather Duster | 40 |
| `684` | Invisible Wire | 40 |
| `685` | Acid Trap Hole | 80 |
| `686` | Widespread Ruin | 80 |
| `687` | Goblin Fan | 80 |
| `688` | Bad Reaction to Simochi | 80 |

## Comportamento e perfil de IA

O pool é temático de Dragon e Warrior com muitos equipamentos e Sogen como terreno. O estilo observável é jogar Sogen, equipar guerreiros e atacar com os monstros mais fortes. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":true,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. A única alteração é `playsFieldSpells: true`: a amostra canônica contém Sogen (`333`) ×3, um terreno do próprio pool; a IA pode jogá-lo quando as regras e a prioridade de ações existentes permitirem.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original; Garma Sword Oath (ritual) fica inerte no motor atual; as armadilhas (Fake Trap, Invisible Wire) dependem do suporte de armadilhas existente. A dificuldade não modifica essas regras.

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

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 30`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=30 --id=high-mage-kepura --difficulty=hard
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
