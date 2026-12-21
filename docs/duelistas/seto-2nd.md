# Seto 2nd

> Fonte de dados: `packages/data/data/duelists/seto-2nd.json` · Entrada no roster: `seto-2nd`

| Campo | Valor |
|---|---|
| Id no FM | 32 |
| Mão no original | 18 cartas (contexto histórico) |
| Dificuldade | `hard` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/seto-2nd.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Seto 2nd (id 32) é o segundo encontro com o sacerdote no `duelistinfo`, depois do Labyrinth Mage. É uma variante própria e não foi agrupada com Seto (7) nem Seto 3rd (36). A dificuldade `hard` segue: (1) a posição no trecho final; (2) `HandSize = 18`; (3) o pool — Dian Keto (160/2048), Raigeki, Crush Card, Shadow Spell, Harpie's Feather Duster, Ultimate Dragon e Acid Trap Hole (80), com Gate Guardian (3750, peso 64) como ameaça principal.

`hard` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 18` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #64 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de cabelo em pontas na sombra, manto branco com detalhes azuis e broche em asa, diante de um salão de palácio com estandartes azuis, com halo azul-claro. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Seto 2nd original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/seto-2nd.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

94 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `001` | Blue-eyes White Dragon | Dragon 3000/2500 | 48 |
| `002` | Mystical Elf | Spellcaster 800/2000 | 2 |
| `006` | Feral Imp | Fiend 1300/1400 | 2 |
| `007` | Winged Dragon #1 | Dragon 1400/1200 | 2 |
| `012` | Swamp Battleguard | Warrior 1800/1500 | 8 |
| `015` | Flame Swordsman | Warrior 1800/1600 | 8 |
| `022` | Summoned Skull | Fiend 2500/1200 | 8 |
| `027` | Beaver Warrior | Beast-Warrior 1200/1500 | 2 |
| `031` | Koumori Dragon | Dragon 1500/1200 | 2 |
| `033` | Judge Man | Warrior 2200/1500 | 8 |
| `035` | Dark Magician | Spellcaster 2500/2100 | 24 |
| `037` | Gaia the Dragon Champion | Dragon 2600/2100 | 24 |
| `038` | Gaia the Fierce Knight | Warrior 2300/2100 | 24 |
| `039` | Curse of Dragon | Dragon 2000/1500 | 8 |
| `041` | Celtic Guardian | Warrior 1400/1200 | 2 |
| `043` | Karbonala Warrior | Warrior 1500/1200 | 2 |
| `046` | Griffore | Beast 1200/1500 | 2 |
| `063` | Harpie Lady Sisters | Winged Beast 1950/2100 | 24 |
| `066` | Kojikocy | Warrior 1500/1200 | 1 |
| `069` | Thousand Dragon | Dragon 2400/2000 | 24 |
| `074` | Giant Soldier of Stone | Rock 1300/2000 | 8 |
| `077` | Grappler | Reptile 1300/1200 | 1 |
| `078` | Axe Raider | Warrior 1700/1150 | 1 |
| `079` | Megazowler | Dinosaur 1800/2000 | 8 |
| `082` | Red-eyes B. Dragon | Dragon 2400/2000 | 24 |
| `089` | Catapult Turtle | Aqua 1000/2000 | 8 |
| `090` | Gyakutenno Megami | Fairy 1800/2000 | 8 |
| `091` | Mystic Horseman | Beast 1300/1550 | 1 |
| `092` | Rabid Horseman | Beast-Warrior 2000/1700 | 8 |
| `093` | Zanki | Warrior 1500/1700 | 8 |
| `099` | Pumpking the King of Ghosts | Zombie 1800/2000 | 8 |
| `127` | Ansatsu | Warrior 1700/1200 | 1 |
| `151` | Rhaimundos of the Red Sword | Warrior 1200/1300 | 1 |
| `166` | Mysterious Puppeteer | Warrior 1000/1500 | 1 |
| `217` | B. Skull Dragon | Dragon 3200/2500 | 1 |
| `223` | Roaring Ocean Snake | Aqua 2100/1800 | 8 |
| `337` | Raigeki | magica | 80 |
| `342` | Dian Keto the Cure Master | magica | 160 |
| `348` | Swords of Revealing Light | magica | 40 |
| `352` | Kanan the Swordmistress | Warrior 1400/1400 | 1 |
| `358` | Seiyaryu | Dragon 2500/2300 | 24 |
| `364` | Black Luster Soldier | Warrior 3000/2500 | 48 |
| `369` | Wall Shadow | Warrior 1600/3000 | 16 |
| `370` | Labyrinth Tank | Machine 2400/2400 | 24 |
| `371` | Sanga of the Thunder | Thunder 2600/2200 | 24 |
| `372` | Kazejin | Spellcaster 2400/2200 | 24 |
| `373` | Suijin | Aqua 2500/2400 | 24 |
| `374` | Gate Guardian | Warrior 3750/3400 | 64 |
| `376` | Monster Tamer | Warrior 1800/1600 | 8 |
| `377` | Ryu-kishin Powered | Fiend 1600/1200 | 1 |
| `378` | Swordstalker | Warrior 2000/1600 | 8 |
| `379` | La Jinn the Mystical Genie | Fiend 1800/1000 | 1 |
| `385` | Bickuribox | Fiend 2300/2000 | 24 |
| `386` | Harpie's Pet Dragon | Dragon 2000/2500 | 24 |
| `389` | Giltia the D. Knight | Warrior 1850/1500 | 8 |
| `390` | Launcher Spider | Machine 2200/2500 | 16 |
| `391` | Zoa | Fiend 2600/1900 | 24 |
| `392` | Metalzoa | Machine 3000/2300 | 48 |
| `401` | Ushi Oni | Fiend 2150/1950 | 24 |
| `407` | Machine King | Machine 2200/2000 | 24 |
| `426` | Stone D. | Rock 2000/2300 | 24 |
| `427` | Kaiser Dragon | Dragon 2300/2000 | 24 |
| `434` | Beautiful Beast Trainer | Warrior 1750/1500 | 8 |
| `442` | Aqua Dragon | Sea Serpent 2250/1900 | 24 |
| `453` | Millennium Golem | Rock 2000/2200 | 24 |
| `465` | Punished Eagle | Winged Beast 2100/1800 | 8 |
| `467` | Crimson Sunbird | Winged Beast 2300/1800 | 24 |
| `471` | Soul Hunter | Fiend 2200/1800 | 24 |
| `500` | Dragon Seeker | Fiend 2100/2000 | 24 |
| `509` | Bracchio-raidus | Dinosaur 2200/2000 | 24 |
| `522` | Monstrous Bird | Winged Beast 2000/1900 | 8 |
| `529` | Flame Cerebrus | Pyro 2100/1800 | 8 |
| `531` | Mystical Sand | Rock 2100/1700 | 8 |
| `554` | Lava Battleguard | Warrior 1550/1800 | 8 |
| `564` | Great Mammoth of Goldfine | Zombie 2200/1800 | 24 |
| `571` | B. Dragon Jungle King | Dragon 2100/1800 | 8 |
| `572` | Empress Judge | Warrior 2100/1700 | 8 |
| `594` | Rose Spectre of Dunn | Plant 2000/1800 | 10 |
| `613` | Twin-headed Thunder Dragon | Thunder 2800/2100 | 24 |
| `618` | Warrior of Tradition | Warrior 1900/1700 | 8 |
| `621` | Succubus Knight | Warrior 1650/1300 | 1 |
| `627` | Nekogal #2 | Beast-Warrior 1900/2000 | 8 |
| `641` | Invader of the Throne | Warrior 1350/1700 | 8 |
| `645` | Royal Guard | Machine 1900/2200 | 24 |
| `649` | Hibikime | Warrior 1450/1000 | 1 |
| `661` | Crush Card | magica | 80 |
| `669` | Shadow Spell | magica | 80 |
| `672` | Harpie's Feather Duster | magica | 80 |
| `675` | Ultimate Dragon | ritual | 80 |
| `685` | Acid Trap Hole | armadilha | 80 |
| `688` | Bad Reaction to Simochi | armadilha | 80 |
| `690` | Fake Trap | armadilha | 64 |
| `712` | Meteor Dragon | Dragon 1800/2000 | 80 |
| `713` | Meteor B. Dragon | Dragon 3500/2000 | 1 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 27 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Blue-eyes White Dragon (3000) ×3, Metalzoa (3000) ×1, Gaia the Dragon Champion (2600) ×1. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 3 | `001` | Blue-eyes White Dragon | Dragon 3000/2500 |
| 1 | `033` | Judge Man | Warrior 2200/1500 |
| 1 | `037` | Gaia the Dragon Champion | Dragon 2600/2100 |
| 1 | `090` | Gyakutenno Megami | Fairy 1800/2000 |
| 1 | `092` | Rabid Horseman | Beast-Warrior 2000/1700 |
| 2 | `337` | Raigeki | magica |
| 2 | `342` | Dian Keto the Cure Master | magica |
| 1 | `358` | Seiyaryu | Dragon 2500/2300 |
| 1 | `369` | Wall Shadow | Warrior 1600/3000 |
| 1 | `370` | Labyrinth Tank | Machine 2400/2400 |
| 1 | `372` | Kazejin | Spellcaster 2400/2200 |
| 2 | `373` | Suijin | Aqua 2500/2400 |
| 1 | `385` | Bickuribox | Fiend 2300/2000 |
| 1 | `386` | Harpie's Pet Dragon | Dragon 2000/2500 |
| 1 | `390` | Launcher Spider | Machine 2200/2500 |
| 1 | `392` | Metalzoa | Machine 3000/2300 |
| 1 | `401` | Ushi Oni | Fiend 2150/1950 |
| 1 | `509` | Bracchio-raidus | Dinosaur 2200/2000 |
| 1 | `522` | Monstrous Bird | Winged Beast 2000/1900 |
| 1 | `564` | Great Mammoth of Goldfine | Zombie 2200/1800 |
| 2 | `661` | Crush Card | magica |
| 3 | `669` | Shadow Spell | magica |
| 1 | `672` | Harpie's Feather Duster | magica |
| 2 | `685` | Acid Trap Hole | armadilha |
| 2 | `688` | Bad Reaction to Simochi | armadilha |
| 2 | `690` | Fake Trap | armadilha |
| 3 | `712` | Meteor Dragon | Dragon 1800/2000 |

24 monstros, 10 mágicas e 6 armadilhas, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (81 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 40 |
| `006` | Feral Imp | 40 |
| `010` | Blackland Fire Dragon | 40 |
| `012` | Swamp Battleguard | 20 |
| `015` | Flame Swordsman | 20 |
| `021` | Exodia the Forbidden | 6 |
| `025` | Horn Imp | 40 |
| `027` | Beaver Warrior | 40 |
| `030` | Zombie Warrior | 40 |
| `031` | Koumori Dragon | 40 |
| `033` | Judge Man | 20 |
| `039` | Curse of Dragon | 40 |
| `041` | Celtic Guardian | 58 |
| `043` | Karbonala Warrior | 20 |
| `046` | Griffore | 40 |
| `047` | Torike | 40 |
| `048` | Sangan | 40 |
| `059` | Mammoth Graveyard | 40 |
| `065` | Silver Fang | 40 |
| `074` | Giant Soldier of Stone | 40 |
| `078` | Axe Raider | 18 |
| `079` | Megazowler | 18 |
| `089` | Catapult Turtle | 38 |
| `090` | Gyakutenno Megami | 18 |
| `093` | Zanki | 18 |
| `099` | Pumpking the King of Ghosts | 18 |
| `100` | Battle Warrior | 18 |
| `107` | Kageningen | 18 |
| `110` | Hero of the East | 18 |
| `118` | Supporter in the Shadows | 18 |
| `120` | Dream Clown | 18 |
| `127` | Ansatsu | 18 |
| `138` | Dragon Statue | 18 |
| `147` | Monster Egg | 18 |
| `156` | Hard Armor | 18 |
| `160` | M-warrior #1 | 18 |
| `161` | M-warrior #2 | 18 |
| `166` | Mysterious Puppeteer | 18 |
| `172` | Armaill | 18 |
| `182` | Masked Clown | 18 |
| `185` | Eyearmor | 18 |
| `195` | Doron | 18 |
| `214` | Kagemusha of the Blue Flame | 18 |
| `223` | Roaring Ocean Snake | 18 |
| `224` | Trap Master | 18 |
| `225` | Fiend Sword | 18 |
| `226` | Skull Stalker | 18 |
| `231` | Wood Clown | 18 |
| `236` | Guardian of the Labyrinth | 18 |
| `239` | Vishwar Randi | 18 |
| `250` | Hyo | 18 |
| `256` | Dimensional Warrior | 18 |
| `262` | The Little Swordsman of Aile | 18 |
| `266` | Princess of Tsurugi | 18 |
| `267` | Unknown Warrior of Fiend | 18 |
| `280` | Protector of the Throne | 18 |
| `290` | Moon Envoy | 18 |
| `293` | Masaki the Legendary Swordsman | 18 |
| `294` | Dragoness the Wicked Knight | 18 |
| `376` | Monster Tamer | 18 |
| `445` | Guardian of the Sea | 54 |
| `447` | Giant Red Seasnake | 32 |
| `465` | Punished Eagle | 18 |
| `474` | Sea Kamen | 54 |
| `493` | Maha Vailo | 32 |
| `495` | Musician King | 10 |
| `507` | Crazy Fish | 32 |
| `515` | The Statue of Easter Island | 32 |
| `522` | Monstrous Bird | 16 |
| `531` | Mystical Sand | 16 |
| `546` | Wow Warrior | 54 |
| `559` | Oscillo Hero | 54 |
| `561` | Lesser Dragon | 54 |
| `565` | Man-eating Black Shark | 12 |
| `571` | B. Dragon Jungle King | 16 |
| `572` | Empress Judge | 32 |
| `583` | Weather Report | 32 |
| `594` | Rose Spectre of Dunn | 16 |
| `622` | Ill Witch | 12 |
| `624` | High Tide Gyojin | 10 |
| `627` | Nekogal #2 | 16 |

### sa-pow (95 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 32 |
| `006` | Feral Imp | 32 |
| `010` | Blackland Fire Dragon | 32 |
| `012` | Swamp Battleguard | 16 |
| `015` | Flame Swordsman | 16 |
| `021` | Exodia the Forbidden | 8 |
| `025` | Horn Imp | 32 |
| `027` | Beaver Warrior | 32 |
| `030` | Zombie Warrior | 32 |
| `031` | Koumori Dragon | 32 |
| `033` | Judge Man | 16 |
| `035` | Dark Magician | 48 |
| `038` | Gaia the Fierce Knight | 60 |
| `039` | Curse of Dragon | 32 |
| `041` | Celtic Guardian | 50 |
| `043` | Karbonala Warrior | 16 |
| `046` | Griffore | 32 |
| `047` | Torike | 32 |
| `048` | Sangan | 32 |
| `059` | Mammoth Graveyard | 32 |
| `065` | Silver Fang | 32 |
| `074` | Giant Soldier of Stone | 32 |
| `078` | Axe Raider | 16 |
| `079` | Megazowler | 16 |
| `089` | Catapult Turtle | 32 |
| `090` | Gyakutenno Megami | 16 |
| `093` | Zanki | 16 |
| `099` | Pumpking the King of Ghosts | 16 |
| `100` | Battle Warrior | 16 |
| `107` | Kageningen | 16 |
| `110` | Hero of the East | 16 |
| `118` | Supporter in the Shadows | 16 |
| `120` | Dream Clown | 16 |
| `127` | Ansatsu | 16 |
| `138` | Dragon Statue | 16 |
| `147` | Monster Egg | 16 |
| `156` | Hard Armor | 16 |
| `160` | M-warrior #1 | 16 |
| `161` | M-warrior #2 | 16 |
| `166` | Mysterious Puppeteer | 16 |
| `172` | Armaill | 16 |
| `182` | Masked Clown | 16 |
| `185` | Eyearmor | 16 |
| `195` | Doron | 16 |
| `214` | Kagemusha of the Blue Flame | 16 |
| `223` | Roaring Ocean Snake | 16 |
| `224` | Trap Master | 16 |
| `225` | Fiend Sword | 16 |
| `226` | Skull Stalker | 16 |
| `231` | Wood Clown | 16 |
| `236` | Guardian of the Labyrinth | 16 |
| `239` | Vishwar Randi | 16 |
| `250` | Hyo | 16 |
| `256` | Dimensional Warrior | 16 |
| `262` | The Little Swordsman of Aile | 16 |
| `266` | Princess of Tsurugi | 16 |
| `267` | Unknown Warrior of Fiend | 16 |
| `280` | Protector of the Throne | 16 |
| `290` | Moon Envoy | 16 |
| `293` | Masaki the Legendary Swordsman | 16 |
| `294` | Dragoness the Wicked Knight | 16 |
| `376` | Monster Tamer | 16 |
| `391` | Zoa | 18 |
| `401` | Ushi Oni | 18 |
| `407` | Machine King | 18 |
| `426` | Stone D. | 18 |
| `427` | Kaiser Dragon | 2 |
| `445` | Guardian of the Sea | 44 |
| `447` | Giant Red Seasnake | 26 |
| `453` | Millennium Golem | 18 |
| `465` | Punished Eagle | 16 |
| `467` | Crimson Sunbird | 18 |
| `471` | Soul Hunter | 18 |
| `474` | Sea Kamen | 44 |
| `493` | Maha Vailo | 26 |
| `495` | Musician King | 12 |
| `500` | Dragon Seeker | 18 |
| `507` | Crazy Fish | 26 |
| `515` | The Statue of Easter Island | 26 |
| `522` | Monstrous Bird | 16 |
| `531` | Mystical Sand | 16 |
| `546` | Wow Warrior | 44 |
| `559` | Oscillo Hero | 44 |
| `561` | Lesser Dragon | 44 |
| `564` | Great Mammoth of Goldfine | 18 |
| `565` | Man-eating Black Shark | 12 |
| `571` | B. Dragon Jungle King | 16 |
| `572` | Empress Judge | 32 |
| `583` | Weather Report | 26 |
| `594` | Rose Spectre of Dunn | 16 |
| `613` | Twin-headed Thunder Dragon | 12 |
| `622` | Ill Witch | 12 |
| `624` | High Tide Gyojin | 12 |
| `627` | Nekogal #2 | 16 |
| `645` | Royal Guard | 12 |

### sa-tec (97 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 32 |
| `006` | Feral Imp | 32 |
| `010` | Blackland Fire Dragon | 32 |
| `012` | Swamp Battleguard | 12 |
| `015` | Flame Swordsman | 12 |
| `021` | Exodia the Forbidden | 4 |
| `025` | Horn Imp | 32 |
| `027` | Beaver Warrior | 32 |
| `030` | Zombie Warrior | 32 |
| `031` | Koumori Dragon | 32 |
| `033` | Judge Man | 12 |
| `041` | Celtic Guardian | 48 |
| `043` | Karbonala Warrior | 12 |
| `046` | Griffore | 32 |
| `047` | Torike | 32 |
| `048` | Sangan | 32 |
| `059` | Mammoth Graveyard | 32 |
| `065` | Silver Fang | 32 |
| `074` | Giant Soldier of Stone | 32 |
| `078` | Axe Raider | 12 |
| `089` | Catapult Turtle | 32 |
| `093` | Zanki | 12 |
| `100` | Battle Warrior | 12 |
| `107` | Kageningen | 12 |
| `110` | Hero of the East | 12 |
| `118` | Supporter in the Shadows | 12 |
| `120` | Dream Clown | 12 |
| `127` | Ansatsu | 12 |
| `138` | Dragon Statue | 12 |
| `147` | Monster Egg | 12 |
| `156` | Hard Armor | 12 |
| `160` | M-warrior #1 | 12 |
| `161` | M-warrior #2 | 12 |
| `166` | Mysterious Puppeteer | 12 |
| `172` | Armaill | 12 |
| `182` | Masked Clown | 12 |
| `185` | Eyearmor | 12 |
| `195` | Doron | 12 |
| `214` | Kagemusha of the Blue Flame | 12 |
| `224` | Trap Master | 12 |
| `225` | Fiend Sword | 12 |
| `226` | Skull Stalker | 12 |
| `231` | Wood Clown | 12 |
| `236` | Guardian of the Labyrinth | 12 |
| `239` | Vishwar Randi | 12 |
| `250` | Hyo | 12 |
| `256` | Dimensional Warrior | 12 |
| `262` | The Little Swordsman of Aile | 12 |
| `266` | Princess of Tsurugi | 12 |
| `267` | Unknown Warrior of Fiend | 12 |
| `280` | Protector of the Throne | 12 |
| `290` | Moon Envoy | 12 |
| `293` | Masaki the Legendary Swordsman | 12 |
| `294` | Dragoness the Wicked Knight | 12 |
| `302` | Sword of Dark Destruction | 24 |
| `308` | Beast Fangs | 24 |
| `310` | Vile Germs | 24 |
| `314` | Horn of the Unicorn | 24 |
| `315` | Dragon Treasure | 24 |
| `324` | Invigoration | 24 |
| `328` | Power of Kaishin | 24 |
| `336` | Dark Hole | 24 |
| `337` | Raigeki | 24 |
| `343` | Sparks | 24 |
| `344` | Hinotama | 24 |
| `345` | Final Flame | 24 |
| `349` | Spellbinding Circle | 48 |
| `376` | Monster Tamer | 12 |
| `445` | Guardian of the Sea | 40 |
| `447` | Giant Red Seasnake | 24 |
| `474` | Sea Kamen | 40 |
| `493` | Maha Vailo | 24 |
| `495` | Musician King | 10 |
| `507` | Crazy Fish | 24 |
| `515` | The Statue of Easter Island | 24 |
| `546` | Wow Warrior | 40 |
| `559` | Oscillo Hero | 40 |
| `561` | Lesser Dragon | 40 |
| `565` | Man-eating Black Shark | 10 |
| `583` | Weather Report | 24 |
| `622` | Ill Witch | 10 |
| `624` | High Tide Gyojin | 10 |
| `653` | Warrior Elimination | 24 |
| `656` | Eternal Rest | 48 |
| `661` | Crush Card | 24 |
| `665` | Curse of Millennium Shield | 24 |
| `666` | Yamadron Ritual | 24 |
| `668` | Bright Castle | 24 |
| `672` | Harpie's Feather Duster | 24 |
| `679` | Novox's Prayer | 24 |
| `682` | Eatgaboon | 24 |
| `683` | Bear Trap | 24 |
| `684` | Invisible Wire | 24 |
| `685` | Acid Trap Hole | 24 |
| `686` | Widespread Ruin | 24 |
| `687` | Goblin Fan | 24 |
| `688` | Bad Reaction to Simochi | 24 |

## Comportamento e perfil de IA

O pool é o mais carregado de magia entre os encontros com Seto: cura, remoção em massa, travas e armadilhas, com Dragon e Warrior de elite; não há terreno. O estilo observável é remover o campo, curar e atacar com os monstros mais fortes. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":false,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. `playsFieldSpells: false` também é o default e é coerente com a amostra canônica, que não contém nenhum terreno.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original; as armadilhas (Acid Trap Hole, Bad Reaction to Simochi, Fake Trap) dependem do suporte de armadilhas existente. A dificuldade não modifica essas regras.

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

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 32`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=32 --id=seto-2nd --difficulty=hard
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
