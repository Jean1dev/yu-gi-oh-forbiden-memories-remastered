# Heishin

> Fonte de dados: `packages/data/data/duelists/heishin.json` · Entrada no roster: `heishin`

| Campo | Valor |
|---|---|
| Id no FM | 8 |
| Mão no original | 20 cartas (contexto histórico) |
| Dificuldade | `hard` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/heishin.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Heishin (id 8) é o primeiro encontro com o vilão no `duelistinfo`, logo depois de Seto. É a variante inicial — o duelo de abertura da invasão do palácio — e não foi agrupada com Heishin 2nd (35). A dificuldade `hard` segue: (1) o papel narrativo de duelo praticamente invencível no início do jogo; (2) `HandSize = 20`, o máximo do dump; (3) o pool — Perfectly Ultimate Great Moth e Meteor B. Dragon (3500), B. Skull Dragon (3200), Gaia the Dragon Champion e Dark Magician, todos com peso 32, além das cinco peças de Exodia.

`hard` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 20` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #40 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de capuz roxo-escuro com chifres dourados, broche em olho e cajado com orbe vermelho, diante de colunas de um santuário sob um céu sangue. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Heishin original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/heishin.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

64 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `017` | Right Leg of the Forbidden One | Spellcaster 200/300 | 32 |
| `018` | Left Leg of the Forbidden One | Spellcaster 200/300 | 32 |
| `019` | Right Arm of the Forbidden One | Spellcaster 200/300 | 32 |
| `020` | Left Arm of the Forbidden One | Spellcaster 200/300 | 32 |
| `021` | Exodia the Forbidden | Spellcaster 1000/1000 | 32 |
| `035` | Dark Magician | Spellcaster 2500/2100 | 32 |
| `037` | Gaia the Dragon Champion | Dragon 2600/2100 | 32 |
| `038` | Gaia the Fierce Knight | Warrior 2300/2100 | 32 |
| `057` | Great Moth | Insect 2600/2500 | 32 |
| `067` | Perfectly Ultimate Great Moth | Insect 3500/3000 | 32 |
| `069` | Thousand Dragon | Dragon 2400/2000 | 32 |
| `217` | B. Skull Dragon | Dragon 3200/2500 | 32 |
| `320` | Stop Defense | magica | 32 |
| `337` | Raigeki | magica | 32 |
| `342` | Dian Keto the Cure Master | magica | 32 |
| `347` | Tremendous Fire | magica | 32 |
| `356` | Super War-lion | Beast 2300/2100 | 32 |
| `358` | Seiyaryu | Dragon 2500/2300 | 32 |
| `360` | Zera The Mant | Fiend 2800/2300 | 32 |
| `369` | Wall Shadow | Warrior 1600/3000 | 32 |
| `370` | Labyrinth Tank | Machine 2400/2400 | 32 |
| `371` | Sanga of the Thunder | Thunder 2600/2200 | 32 |
| `372` | Kazejin | Spellcaster 2400/2200 | 32 |
| `373` | Suijin | Aqua 2500/2400 | 32 |
| `385` | Bickuribox | Fiend 2300/2000 | 32 |
| `386` | Harpie's Pet Dragon | Dragon 2000/2500 | 32 |
| `390` | Launcher Spider | Machine 2200/2500 | 32 |
| `391` | Zoa | Fiend 2600/1900 | 32 |
| `401` | Ushi Oni | Fiend 2150/1950 | 32 |
| `407` | Machine King | Machine 2200/2000 | 32 |
| `426` | Stone D. | Rock 2000/2300 | 32 |
| `427` | Kaiser Dragon | Dragon 2300/2000 | 32 |
| `442` | Aqua Dragon | Sea Serpent 2250/1900 | 32 |
| `453` | Millennium Golem | Rock 2000/2200 | 32 |
| `467` | Crimson Sunbird | Winged Beast 2300/1800 | 32 |
| `471` | Soul Hunter | Fiend 2200/1800 | 32 |
| `500` | Dragon Seeker | Fiend 2100/2000 | 32 |
| `509` | Bracchio-raidus | Dinosaur 2200/2000 | 32 |
| `564` | Great Mammoth of Goldfine | Zombie 2200/1800 | 32 |
| `613` | Twin-headed Thunder Dragon | Thunder 2800/2100 | 32 |
| `645` | Royal Guard | Machine 1900/2200 | 32 |
| `657` | Megamorph | equipamento | 32 |
| `661` | Crush Card | magica | 32 |
| `669` | Shadow Spell | magica | 32 |
| `672` | Harpie's Feather Duster | magica | 32 |
| `686` | Widespread Ruin | armadilha | 32 |
| `687` | Goblin Fan | armadilha | 32 |
| `688` | Bad Reaction to Simochi | armadilha | 32 |
| `689` | Reverse Trap | armadilha | 32 |
| `703` | Sengenjin | Beast-Warrior 2750/2500 | 32 |
| `704` | Skull Guardian | Warrior 2050/2500 | 32 |
| `705` | Tri-horned Dragon | Dragon 2850/2350 | 32 |
| `706` | Serpent Night Dragon | Dragon 2350/2400 | 32 |
| `707` | Skull Knight | Spellcaster 2650/2250 | 32 |
| `708` | Cosmo Queen | Spellcaster 2900/2450 | 32 |
| `709` | Chakra | Fiend 2450/2000 | 32 |
| `710` | Crab Turtle | Aqua 2550/2500 | 32 |
| `711` | Mikazukinoyaiba | Dragon 2200/2350 | 32 |
| `713` | Meteor B. Dragon | Dragon 3500/2000 | 32 |
| `714` | Firewing Pegasus | Beast 2250/1800 | 32 |
| `715` | Psycho-Puppet | Fiend 2000/2350 | 32 |
| `716` | Garma Sword | Warrior 2550/2150 | 32 |
| `717` | Javelin Beetle | Insect 2450/2550 | 32 |
| `718` | Fortress Whale | Fish 2350/2150 | 32 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 28 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são B. Skull Dragon (3200) ×1, Twin-headed Thunder Dragon (2800) ×2, Zoa (2600) ×1. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 3 | `017` | Right Leg of the Forbidden One | Spellcaster 200/300 |
| 1 | `019` | Right Arm of the Forbidden One | Spellcaster 200/300 |
| 1 | `020` | Left Arm of the Forbidden One | Spellcaster 200/300 |
| 2 | `057` | Great Moth | Insect 2600/2500 |
| 1 | `069` | Thousand Dragon | Dragon 2400/2000 |
| 1 | `217` | B. Skull Dragon | Dragon 3200/2500 |
| 2 | `347` | Tremendous Fire | magica |
| 1 | `369` | Wall Shadow | Warrior 1600/3000 |
| 1 | `371` | Sanga of the Thunder | Thunder 2600/2200 |
| 1 | `372` | Kazejin | Spellcaster 2400/2200 |
| 1 | `373` | Suijin | Aqua 2500/2400 |
| 2 | `385` | Bickuribox | Fiend 2300/2000 |
| 1 | `391` | Zoa | Fiend 2600/1900 |
| 2 | `401` | Ushi Oni | Fiend 2150/1950 |
| 2 | `427` | Kaiser Dragon | Dragon 2300/2000 |
| 2 | `613` | Twin-headed Thunder Dragon | Thunder 2800/2100 |
| 1 | `657` | Megamorph | equipamento |
| 2 | `687` | Goblin Fan | armadilha |
| 1 | `688` | Bad Reaction to Simochi | armadilha |
| 2 | `689` | Reverse Trap | armadilha |
| 1 | `704` | Skull Guardian | Warrior 2050/2500 |
| 2 | `710` | Crab Turtle | Aqua 2550/2500 |
| 1 | `711` | Mikazukinoyaiba | Dragon 2200/2350 |
| 1 | `714` | Firewing Pegasus | Beast 2250/1800 |
| 1 | `715` | Psycho-Puppet | Fiend 2000/2350 |
| 1 | `716` | Garma Sword | Warrior 2550/2150 |
| 1 | `717` | Javelin Beetle | Insect 2450/2550 |
| 2 | `718` | Fortress Whale | Fish 2350/2150 |

32 monstros, 5 armadilhas, 2 mágicas e 1 equipamento, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (70 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 26 |
| `019` | Right Arm of the Forbidden One | 6 |
| `030` | Zombie Warrior | 26 |
| `034` | Saggi the Dark Clown | 26 |
| `036` | The Snake Hair | 26 |
| `042` | Illusionist Faceless Mage | 26 |
| `044` | Rogue Doll | 28 |
| `074` | Giant Soldier of Stone | 28 |
| `079` | Megazowler | 24 |
| `090` | Gyakutenno Megami | 24 |
| `096` | Armored Zombie | 28 |
| `097` | Dragon Zombie | 28 |
| `098` | Clown Zombie | 28 |
| `099` | Pumpking the King of Ghosts | 48 |
| `104` | Curtain of the Dark Ones | 28 |
| `106` | Spirit of the Winds | 28 |
| `108` | Graveyard and the Hand of Invitation | 28 |
| `114` | White Magical Hat | 28 |
| `115` | Kamion Wizard | 28 |
| `129` | Nemuriko | 28 |
| `132` | The 13th Grave | 28 |
| `135` | Fiend's Hand | 28 |
| `139` | Blue-eyed Silver Zombie | 28 |
| `142` | Flame Manipulator | 28 |
| `143` | Necrolancer the Timelord | 28 |
| `144` | Djinn the Watcher of the Wind | 28 |
| `145` | The Bewitching Phantom Thief | 28 |
| `154` | Fire Reaper | 28 |
| `174` | Hurricail | 28 |
| `179` | Phantom Dewan | 28 |
| `183` | Lucky Trinket | 28 |
| `184` | Genin | 28 |
| `190` | Akakieisu | 28 |
| `203` | Phantom Ghost | 28 |
| `213` | Aqua Madoor | 28 |
| `215` | Flame Ghost | 28 |
| `220` | Masked Sorcerer | 28 |
| `223` | Roaring Ocean Snake | 20 |
| `228` | Wood Remains | 28 |
| `237` | Haniwa | 28 |
| `244` | Dissolverock | 28 |
| `253` | Angelwitch | 28 |
| `257` | Stone Armadiller | 28 |
| `259` | Ancient Sorcerer | 28 |
| `263` | Rock Ogre Grotto #2 | 28 |
| `268` | Sectarian of Secrets | 28 |
| `366` | Labyrinth Wall | 28 |
| `368` | Shadow Ghoul | 28 |
| `455` | Barrel Rock | 64 |
| `457` | Stone Ghost | 64 |
| `465` | Punished Eagle | 24 |
| `470` | Magical Ghost | 32 |
| `505` | Prisman | 64 |
| `518` | Boulder Tortoise | 10 |
| `522` | Monstrous Bird | 24 |
| `525` | Spirit of the Mountain | 16 |
| `529` | Flame Cerebrus | 10 |
| `531` | Mystical Sand | 44 |
| `532` | Gemini Elf | 32 |
| `571` | B. Dragon Jungle King | 24 |
| `572` | Empress Judge | 24 |
| `593` | Giant Turtle Who Feeds on Flames | 16 |
| `594` | Rose Spectre of Dunn | 24 |
| `599` | Violent Rain | 64 |
| `623` | The Thing That Hides In the Mud | 28 |
| `627` | Nekogal #2 | 24 |
| `631` | Maiden of the Moonlight | 32 |
| `632` | Stone Ogre Grotto | 16 |
| `634` | Night Lizard | 32 |
| `646` | Gruesome Goo | 64 |

### sa-pow (98 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 22 |
| `019` | Right Arm of the Forbidden One | 6 |
| `020` | Left Arm of the Forbidden One | 4 |
| `021` | Exodia the Forbidden | 4 |
| `030` | Zombie Warrior | 22 |
| `034` | Saggi the Dark Clown | 22 |
| `035` | Dark Magician | 4 |
| `036` | The Snake Hair | 22 |
| `038` | Gaia the Fierce Knight | 28 |
| `042` | Illusionist Faceless Mage | 22 |
| `044` | Rogue Doll | 22 |
| `074` | Giant Soldier of Stone | 22 |
| `079` | Megazowler | 24 |
| `090` | Gyakutenno Megami | 24 |
| `096` | Armored Zombie | 22 |
| `097` | Dragon Zombie | 22 |
| `098` | Clown Zombie | 22 |
| `099` | Pumpking the King of Ghosts | 48 |
| `104` | Curtain of the Dark Ones | 22 |
| `106` | Spirit of the Winds | 22 |
| `108` | Graveyard and the Hand of Invitation | 22 |
| `114` | White Magical Hat | 22 |
| `115` | Kamion Wizard | 22 |
| `129` | Nemuriko | 22 |
| `132` | The 13th Grave | 22 |
| `135` | Fiend's Hand | 22 |
| `139` | Blue-eyed Silver Zombie | 22 |
| `142` | Flame Manipulator | 22 |
| `143` | Necrolancer the Timelord | 22 |
| `144` | Djinn the Watcher of the Wind | 22 |
| `145` | The Bewitching Phantom Thief | 22 |
| `154` | Fire Reaper | 22 |
| `174` | Hurricail | 20 |
| `179` | Phantom Dewan | 20 |
| `183` | Lucky Trinket | 20 |
| `184` | Genin | 20 |
| `190` | Akakieisu | 20 |
| `203` | Phantom Ghost | 20 |
| `213` | Aqua Madoor | 20 |
| `215` | Flame Ghost | 20 |
| `220` | Masked Sorcerer | 20 |
| `223` | Roaring Ocean Snake | 24 |
| `228` | Wood Remains | 22 |
| `237` | Haniwa | 22 |
| `244` | Dissolverock | 22 |
| `253` | Angelwitch | 22 |
| `257` | Stone Armadiller | 22 |
| `259` | Ancient Sorcerer | 22 |
| `263` | Rock Ogre Grotto #2 | 22 |
| `268` | Sectarian of Secrets | 22 |
| `366` | Labyrinth Wall | 22 |
| `368` | Shadow Ghoul | 22 |
| `370` | Labyrinth Tank | 4 |
| `371` | Sanga of the Thunder | 4 |
| `372` | Kazejin | 4 |
| `373` | Suijin | 4 |
| `385` | Bickuribox | 4 |
| `386` | Harpie's Pet Dragon | 4 |
| `390` | Launcher Spider | 4 |
| `391` | Zoa | 20 |
| `401` | Ushi Oni | 20 |
| `407` | Machine King | 20 |
| `426` | Stone D. | 48 |
| `427` | Kaiser Dragon | 4 |
| `442` | Aqua Dragon | 4 |
| `453` | Millennium Golem | 46 |
| `455` | Barrel Rock | 48 |
| `457` | Stone Ghost | 48 |
| `465` | Punished Eagle | 26 |
| `467` | Crimson Sunbird | 20 |
| `470` | Magical Ghost | 24 |
| `471` | Soul Hunter | 20 |
| `500` | Dragon Seeker | 20 |
| `505` | Prisman | 46 |
| `509` | Bracchio-raidus | 4 |
| `518` | Boulder Tortoise | 12 |
| `522` | Monstrous Bird | 26 |
| `525` | Spirit of the Mountain | 12 |
| `529` | Flame Cerebrus | 12 |
| `531` | Mystical Sand | 46 |
| `532` | Gemini Elf | 24 |
| `564` | Great Mammoth of Goldfine | 48 |
| `571` | B. Dragon Jungle King | 26 |
| `572` | Empress Judge | 26 |
| `593` | Giant Turtle Who Feeds on Flames | 12 |
| `594` | Rose Spectre of Dunn | 26 |
| `599` | Violent Rain | 46 |
| `613` | Twin-headed Thunder Dragon | 20 |
| `623` | The Thing That Hides In the Mud | 24 |
| `627` | Nekogal #2 | 26 |
| `631` | Maiden of the Moonlight | 24 |
| `632` | Stone Ogre Grotto | 12 |
| `634` | Night Lizard | 24 |
| `645` | Royal Guard | 4 |
| `646` | Gruesome Goo | 46 |
| `707` | Skull Knight | 4 |
| `713` | Meteor B. Dragon | 4 |
| `714` | Firewing Pegasus | 4 |

### sa-tec (86 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 26 |
| `019` | Right Arm of the Forbidden One | 4 |
| `030` | Zombie Warrior | 26 |
| `034` | Saggi the Dark Clown | 26 |
| `036` | The Snake Hair | 26 |
| `042` | Illusionist Faceless Mage | 26 |
| `044` | Rogue Doll | 26 |
| `074` | Giant Soldier of Stone | 26 |
| `096` | Armored Zombie | 26 |
| `097` | Dragon Zombie | 26 |
| `098` | Clown Zombie | 26 |
| `104` | Curtain of the Dark Ones | 26 |
| `106` | Spirit of the Winds | 26 |
| `108` | Graveyard and the Hand of Invitation | 26 |
| `114` | White Magical Hat | 26 |
| `115` | Kamion Wizard | 26 |
| `129` | Nemuriko | 26 |
| `132` | The 13th Grave | 26 |
| `135` | Fiend's Hand | 26 |
| `139` | Blue-eyed Silver Zombie | 26 |
| `142` | Flame Manipulator | 26 |
| `143` | Necrolancer the Timelord | 26 |
| `144` | Djinn the Watcher of the Wind | 26 |
| `145` | The Bewitching Phantom Thief | 26 |
| `154` | Fire Reaper | 26 |
| `174` | Hurricail | 24 |
| `179` | Phantom Dewan | 24 |
| `183` | Lucky Trinket | 24 |
| `184` | Genin | 24 |
| `190` | Akakieisu | 24 |
| `203` | Phantom Ghost | 24 |
| `213` | Aqua Madoor | 24 |
| `215` | Flame Ghost | 24 |
| `220` | Masked Sorcerer | 24 |
| `228` | Wood Remains | 24 |
| `237` | Haniwa | 24 |
| `244` | Dissolverock | 22 |
| `253` | Angelwitch | 22 |
| `257` | Stone Armadiller | 22 |
| `259` | Ancient Sorcerer | 22 |
| `263` | Rock Ogre Grotto #2 | 22 |
| `268` | Sectarian of Secrets | 22 |
| `303` | Dark Energy | 24 |
| `313` | Horn of Light | 24 |
| `315` | Dragon Treasure | 24 |
| `320` | Stop Defense | 1 |
| `321` | Malevolent Nuzzler | 24 |
| `322` | Violet Crystal | 24 |
| `323` | Book of Secret Arts | 24 |
| `331` | Wasteland | 48 |
| `336` | Dark Hole | 48 |
| `337` | Raigeki | 20 |
| `342` | Dian Keto the Cure Master | 1 |
| `343` | Sparks | 24 |
| `344` | Hinotama | 24 |
| `345` | Final Flame | 24 |
| `347` | Tremendous Fire | 1 |
| `366` | Labyrinth Wall | 22 |
| `368` | Shadow Ghoul | 22 |
| `455` | Barrel Rock | 46 |
| `457` | Stone Ghost | 46 |
| `470` | Magical Ghost | 24 |
| `505` | Prisman | 46 |
| `525` | Spirit of the Mountain | 10 |
| `532` | Gemini Elf | 24 |
| `593` | Giant Turtle Who Feeds on Flames | 10 |
| `599` | Violent Rain | 46 |
| `623` | The Thing That Hides In the Mud | 24 |
| `631` | Maiden of the Moonlight | 24 |
| `632` | Stone Ogre Grotto | 10 |
| `634` | Night Lizard | 24 |
| `646` | Gruesome Goo | 46 |
| `657` | Megamorph | 2 |
| `661` | Crush Card | 2 |
| `665` | Curse of Millennium Shield | 24 |
| `672` | Harpie's Feather Duster | 1 |
| `676` | Commencement Dance | 24 |
| `682` | Eatgaboon | 24 |
| `683` | Bear Trap | 24 |
| `684` | Invisible Wire | 24 |
| `686` | Widespread Ruin | 20 |
| `687` | Goblin Fan | 24 |
| `688` | Bad Reaction to Simochi | 24 |
| `690` | Fake Trap | 24 |
| `693` | Contruct of Mask | 24 |
| `695` | Puppet Ritual | 24 |

## Comportamento e perfil de IA

O pool é uma vitrine de monstros de elite (Dragon, Spellcaster, Fiend) com as cinco peças de Exodia em peso alto. O estilo observável é invocar o maior monstro disponível e atacar; a vitória por Exodia não existe no motor atual, então as peças são apenas monstros fracos. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":false,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. `playsFieldSpells: false` também é o default e é coerente com a amostra canônica, que não contém nenhum terreno.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original; as armadilhas (Reverse Trap, Goblin Fan, Bad Reaction to Simochi) dependem do suporte de armadilhas existente. A dificuldade não modifica essas regras.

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

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 8`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.
- Exodia: a vitória por reunir as cinco peças não é implementada pelo motor (ver CLAUDE.md, "Not implemented"); as peças contam apenas como monstros.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=8 --id=heishin --difficulty=hard
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
