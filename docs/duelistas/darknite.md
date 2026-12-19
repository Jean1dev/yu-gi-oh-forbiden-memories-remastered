# DarkNite

> Fonte de dados: `packages/data/data/duelists/darknite.json` · Entrada no roster: `darknite`

| Campo | Valor |
|---|---|
| Id no FM | 37 |
| Mão no original | 20 cartas (contexto histórico) |
| Dificuldade | `hard` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/darknite.png` (arte temática, ver limitação) |

## Identidade e dificuldade

DarkNite (id 37) é o penúltimo duelista da campanha no `duelistinfo`, depois de Seto 3rd e antes de Nitemare (38), sua forma final. É uma variante própria e não foi agrupada com Nitemare. A dificuldade `hard` segue: (1) a posição como chefe final da campanha; (2) `HandSize = 20`; (3) o pool — 1120/2048 de magia (os seis terrenos com 80 cada, Stop Defense) e 320 de armadilha, com Meteor B. Dragon (3500), B. Skull Dragon (3200) e Blue-eyes White Dragon (3000) em peso 32.

`hard` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 20` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #69 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de chifres dourados sobre capuz negro, broche em estrela e cajado de orbe branco, diante de um céu noturno estrelado e colunas de santuário, com halo violeta. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao DarkNite original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/darknite.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

91 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `001` | Blue-eyes White Dragon | Dragon 3000/2500 | 32 |
| `011` | Sword Arm of Dragon | Dinosaur 1750/2030 | 4 |
| `014` | Battle Steer | Beast-Warrior 1800/1300 | 1 |
| `015` | Flame Swordsman | Warrior 1800/1600 | 4 |
| `022` | Summoned Skull | Fiend 2500/1200 | 8 |
| `033` | Judge Man | Warrior 2200/1500 | 8 |
| `037` | Gaia the Dragon Champion | Dragon 2600/2100 | 16 |
| `039` | Curse of Dragon | Dragon 2000/1500 | 8 |
| `042` | Illusionist Faceless Mage | Spellcaster 1200/2200 | 1 |
| `052` | Hercules Beetle | Insect 1500/2000 | 4 |
| `063` | Harpie Lady Sisters | Winged Beast 1950/2100 | 16 |
| `068` | Garoozis | Beast-Warrior 1800/1500 | 1 |
| `069` | Thousand Dragon | Dragon 2400/2000 | 16 |
| `079` | Megazowler | Dinosaur 1800/2000 | 4 |
| `082` | Red-eyes B. Dragon | Dragon 2400/2000 | 16 |
| `085` | King of Yamimakai | Fiend 2000/1530 | 8 |
| `090` | Gyakutenno Megami | Fairy 1800/2000 | 4 |
| `092` | Rabid Horseman | Beast-Warrior 2000/1700 | 8 |
| `094` | Crawling Dragon | Dragon 1600/1400 | 1 |
| `099` | Pumpking the King of Ghosts | Zombie 1800/2000 | 4 |
| `217` | B. Skull Dragon | Dragon 3200/2500 | 32 |
| `320` | Stop Defense | magica | 80 |
| `330` | Forest | magica | 80 |
| `331` | Wasteland | magica | 80 |
| `332` | Mountain | magica | 80 |
| `333` | Sogen | magica | 80 |
| `334` | Umi | magica | 80 |
| `335` | Yami | magica | 80 |
| `337` | Raigeki | magica | 80 |
| `342` | Dian Keto the Cure Master | magica | 80 |
| `347` | Tremendous Fire | magica | 80 |
| `348` | Swords of Revealing Light | magica | 80 |
| `358` | Seiyaryu | Dragon 2500/2300 | 16 |
| `376` | Monster Tamer | Warrior 1800/1600 | 1 |
| `378` | Swordstalker | Warrior 2000/1600 | 8 |
| `382` | Rude Kaiser | Beast-Warrior 1800/1600 | 1 |
| `383` | Parrot Dragon | Dragon 2000/1300 | 1 |
| `385` | Bickuribox | Fiend 2300/2000 | 16 |
| `386` | Harpie's Pet Dragon | Dragon 2000/2500 | 16 |
| `388` | Pendulum Machine | Machine 1750/2000 | 4 |
| `403` | Leogun | Beast 1750/1550 | 1 |
| `408` | Giant Mech-soldier | Machine 1750/1900 | 4 |
| `409` | Metal Dragon | Machine 1850/1700 | 4 |
| `419` | Giganto | Machine 1700/1800 | 4 |
| `423` | Dice Armadillo | Machine 1650/1800 | 1 |
| `424` | Sky Dragon | Dragon 1900/1800 | 4 |
| `427` | Kaiser Dragon | Dragon 2300/2000 | 16 |
| `437` | Deepsea Shark | Fish 1900/1600 | 4 |
| `438` | Metal Fish | Machine 1600/1900 | 4 |
| `443` | Sea King Dragon | Sea Serpent 2000/1700 | 6 |
| `464` | Wing Eagle | Winged Beast 1800/1500 | 1 |
| `465` | Punished Eagle | Winged Beast 2100/1800 | 4 |
| `467` | Crimson Sunbird | Winged Beast 2300/1800 | 16 |
| `468` | Queen Bird | Winged Beast 1200/2000 | 1 |
| `472` | Air Eater | Fiend 2100/1600 | 4 |
| `473` | Vermillion Sparrow | Pyro 1900/1500 | 1 |
| `482` | Pragtical | Dinosaur 1900/1500 | 1 |
| `483` | Garvas | Beast 2000/1700 | 4 |
| `487` | Flower Wolf | Beast 1800/1400 | 1 |
| `491` | Peacock | Winged Beast 1700/1500 | 1 |
| `518` | Boulder Tortoise | Aqua 1450/2200 | 4 |
| `520` | Turtle Bird | Aqua 1900/1700 | 4 |
| `521` | Skullbird | Winged Beast 1900/1700 | 4 |
| `522` | Monstrous Bird | Winged Beast 2000/1900 | 4 |
| `526` | Neck Hunter | Fiend 1750/1900 | 4 |
| `528` | Togex | Beast 1600/1800 | 1 |
| `531` | Mystical Sand | Rock 2100/1700 | 4 |
| `533` | Kwagar Hercules | Insect 1900/1700 | 4 |
| `545` | Skelgon | Zombie 1700/1900 | 4 |
| `555` | Tyhone #2 | Dragon 1700/1900 | 4 |
| `565` | Man-eating Black Shark | Fish 2100/1300 | 1 |
| `571` | B. Dragon Jungle King | Dragon 2100/1800 | 4 |
| `572` | Empress Judge | Warrior 2100/1700 | 4 |
| `575` | Ancient One of the Deep Forest | Beast 1800/1900 | 4 |
| `577` | Crow Goblin | Winged Beast 1850/1600 | 1 |
| `582` | Dark Witch | Fairy 1800/1700 | 4 |
| `594` | Rose Spectre of Dunn | Plant 2000/1800 | 4 |
| `618` | Warrior of Tradition | Warrior 1900/1700 | 4 |
| `619` | Rock Spirit | Spellcaster 1650/1900 | 4 |
| `627` | Nekogal #2 | Beast-Warrior 1900/2000 | 4 |
| `657` | Megamorph | equipamento | 80 |
| `661` | Crush Card | magica | 80 |
| `669` | Shadow Spell | magica | 80 |
| `672` | Harpie's Feather Duster | magica | 80 |
| `686` | Widespread Ruin | armadilha | 80 |
| `687` | Goblin Fan | armadilha | 80 |
| `688` | Bad Reaction to Simochi | armadilha | 80 |
| `689` | Reverse Trap | armadilha | 80 |
| `708` | Cosmo Queen | Spellcaster 2900/2450 | 80 |
| `712` | Meteor Dragon | Dragon 1800/2000 | 4 |
| `713` | Meteor B. Dragon | Dragon 3500/2000 | 32 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 21 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Meteor B. Dragon (3500) ×2, Blue-eyes White Dragon (3000) ×3, Cosmo Queen (2900) ×2, e Forest (`330`) ×3, Mountain (`332`) ×2, Yami (`335`) ×2 e Umi (`334`) ×2 entram como terrenos. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 3 | `001` | Blue-eyes White Dragon | Dragon 3000/2500 |
| 1 | `063` | Harpie Lady Sisters | Winged Beast 1950/2100 |
| 1 | `069` | Thousand Dragon | Dragon 2400/2000 |
| 3 | `330` | Forest | magica |
| 2 | `332` | Mountain | magica |
| 2 | `334` | Umi | magica |
| 2 | `335` | Yami | magica |
| 2 | `337` | Raigeki | magica |
| 3 | `342` | Dian Keto the Cure Master | magica |
| 2 | `347` | Tremendous Fire | magica |
| 1 | `348` | Swords of Revealing Light | magica |
| 1 | `572` | Empress Judge | Warrior 2100/1700 |
| 1 | `575` | Ancient One of the Deep Forest | Beast 1800/1900 |
| 1 | `657` | Megamorph | equipamento |
| 3 | `669` | Shadow Spell | magica |
| 2 | `672` | Harpie's Feather Duster | magica |
| 1 | `686` | Widespread Ruin | armadilha |
| 2 | `688` | Bad Reaction to Simochi | armadilha |
| 3 | `689` | Reverse Trap | armadilha |
| 2 | `708` | Cosmo Queen | Spellcaster 2900/2450 |
| 2 | `713` | Meteor B. Dragon | Dragon 3500/2000 |

22 mágicas, 11 monstros, 6 armadilhas e 1 equipamento, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (79 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 26 |
| `004` | Baby Dragon | 26 |
| `010` | Blackland Fire Dragon | 26 |
| `011` | Sword Arm of Dragon | 24 |
| `013` | Tyhone | 26 |
| `014` | Battle Steer | 26 |
| `015` | Flame Swordsman | 26 |
| `019` | Right Arm of the Forbidden One | 6 |
| `023` | The Wicked Worm Beast | 26 |
| `026` | Battle Ox | 26 |
| `027` | Beaver Warrior | 26 |
| `029` | Mountain Warrior | 26 |
| `031` | Koumori Dragon | 26 |
| `033` | Judge Man | 24 |
| `039` | Curse of Dragon | 56 |
| `040` | Dragon Piper | 58 |
| `042` | Illusionist Faceless Mage | 72 |
| `044` | Rogue Doll | 48 |
| `046` | Griffore | 24 |
| `047` | Torike | 24 |
| `061` | Wolf | 24 |
| `065` | Silver Fang | 24 |
| `068` | Garoozis | 24 |
| `079` | Megazowler | 22 |
| `085` | King of Yamimakai | 22 |
| `090` | Gyakutenno Megami | 22 |
| `091` | Mystic Horseman | 24 |
| `099` | Pumpking the King of Ghosts | 22 |
| `113` | Dark Gray | 24 |
| `121` | Sleeping Lion | 24 |
| `125` | Faith Bird | 24 |
| `155` | Larvas | 24 |
| `168` | Darkfire Dragon | 24 |
| `186` | Fiend Refrection #2 | 24 |
| `188` | Synchar | 24 |
| `189` | Fusionist | 24 |
| `200` | Petit Dragon | 24 |
| `201` | Frenzied Panda | 24 |
| `219` | Solitude | 24 |
| `246` | One Who Hunts Souls | 24 |
| `248` | Master & Expert | 22 |
| `255` | Prevent Rat | 22 |
| `272` | Mavelus | 22 |
| `282` | Mystical Sheep #2 | 22 |
| `296` | One-eyed Shield Dragon | 22 |
| `298` | Wicked Dragon with the Ersatz Head | 22 |
| `376` | Monster Tamer | 22 |
| `388` | Pendulum Machine | 22 |
| `403` | Leogun | 22 |
| `419` | Giganto | 22 |
| `423` | Dice Armadillo | 22 |
| `438` | Metal Fish | 22 |
| `443` | Sea King Dragon | 22 |
| `464` | Wing Eagle | 22 |
| `465` | Punished Eagle | 22 |
| `466` | Skull Red Bird | 22 |
| `468` | Queen Bird | 22 |
| `472` | Air Eater | 22 |
| `481` | Burglar | 22 |
| `483` | Garvas | 46 |
| `491` | Peacock | 22 |
| `496` | Wilmee | 22 |
| `522` | Monstrous Bird | 22 |
| `526` | Neck Hunter | 22 |
| `528` | Togex | 46 |
| `531` | Mystical Sand | 22 |
| `538` | Niwatori | 22 |
| `552` | Winged Dragon #2 | 22 |
| `571` | B. Dragon Jungle King | 22 |
| `572` | Empress Judge | 22 |
| `575` | Ancient One of the Deep Forest | 46 |
| `577` | Crow Goblin | 46 |
| `582` | Dark Witch | 22 |
| `594` | Rose Spectre of Dunn | 22 |
| `597` | Pale Beast | 22 |
| `627` | Nekogal #2 | 22 |
| `629` | Armored Rat | 22 |
| `636` | Blue-winged Crown | 22 |
| `642` | Mystical Sheep #1 | 22 |

### sa-pow (81 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 22 |
| `004` | Baby Dragon | 22 |
| `010` | Blackland Fire Dragon | 22 |
| `011` | Sword Arm of Dragon | 26 |
| `013` | Tyhone | 22 |
| `014` | Battle Steer | 22 |
| `015` | Flame Swordsman | 22 |
| `019` | Right Arm of the Forbidden One | 8 |
| `023` | The Wicked Worm Beast | 22 |
| `026` | Battle Ox | 24 |
| `027` | Beaver Warrior | 24 |
| `029` | Mountain Warrior | 24 |
| `031` | Koumori Dragon | 24 |
| `033` | Judge Man | 26 |
| `039` | Curse of Dragon | 58 |
| `040` | Dragon Piper | 56 |
| `042` | Illusionist Faceless Mage | 70 |
| `044` | Rogue Doll | 46 |
| `046` | Griffore | 22 |
| `047` | Torike | 22 |
| `061` | Wolf | 22 |
| `065` | Silver Fang | 22 |
| `068` | Garoozis | 22 |
| `079` | Megazowler | 24 |
| `085` | King of Yamimakai | 24 |
| `090` | Gyakutenno Megami | 24 |
| `091` | Mystic Horseman | 22 |
| `099` | Pumpking the King of Ghosts | 24 |
| `113` | Dark Gray | 22 |
| `121` | Sleeping Lion | 22 |
| `125` | Faith Bird | 22 |
| `155` | Larvas | 22 |
| `168` | Darkfire Dragon | 22 |
| `186` | Fiend Refrection #2 | 22 |
| `188` | Synchar | 22 |
| `189` | Fusionist | 22 |
| `200` | Petit Dragon | 22 |
| `201` | Frenzied Panda | 22 |
| `219` | Solitude | 22 |
| `246` | One Who Hunts Souls | 22 |
| `248` | Master & Expert | 22 |
| `255` | Prevent Rat | 22 |
| `272` | Mavelus | 22 |
| `282` | Mystical Sheep #2 | 22 |
| `296` | One-eyed Shield Dragon | 22 |
| `298` | Wicked Dragon with the Ersatz Head | 22 |
| `376` | Monster Tamer | 22 |
| `385` | Bickuribox | 4 |
| `388` | Pendulum Machine | 24 |
| `403` | Leogun | 22 |
| `419` | Giganto | 24 |
| `423` | Dice Armadillo | 22 |
| `438` | Metal Fish | 24 |
| `443` | Sea King Dragon | 24 |
| `464` | Wing Eagle | 22 |
| `465` | Punished Eagle | 24 |
| `466` | Skull Red Bird | 22 |
| `467` | Crimson Sunbird | 26 |
| `468` | Queen Bird | 22 |
| `472` | Air Eater | 24 |
| `481` | Burglar | 22 |
| `483` | Garvas | 48 |
| `491` | Peacock | 22 |
| `496` | Wilmee | 22 |
| `522` | Monstrous Bird | 24 |
| `526` | Neck Hunter | 24 |
| `528` | Togex | 46 |
| `531` | Mystical Sand | 24 |
| `538` | Niwatori | 22 |
| `552` | Winged Dragon #2 | 22 |
| `571` | B. Dragon Jungle King | 24 |
| `572` | Empress Judge | 24 |
| `575` | Ancient One of the Deep Forest | 48 |
| `577` | Crow Goblin | 46 |
| `582` | Dark Witch | 24 |
| `594` | Rose Spectre of Dunn | 24 |
| `597` | Pale Beast | 22 |
| `627` | Nekogal #2 | 24 |
| `629` | Armored Rat | 22 |
| `636` | Blue-winged Crown | 22 |
| `642` | Mystical Sheep #1 | 22 |

### sa-tec (80 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 22 |
| `004` | Baby Dragon | 22 |
| `010` | Blackland Fire Dragon | 22 |
| `013` | Tyhone | 22 |
| `014` | Battle Steer | 22 |
| `015` | Flame Swordsman | 22 |
| `019` | Right Arm of the Forbidden One | 4 |
| `023` | The Wicked Worm Beast | 22 |
| `026` | Battle Ox | 22 |
| `027` | Beaver Warrior | 22 |
| `029` | Mountain Warrior | 22 |
| `031` | Koumori Dragon | 22 |
| `040` | Dragon Piper | 52 |
| `042` | Illusionist Faceless Mage | 70 |
| `044` | Rogue Doll | 46 |
| `046` | Griffore | 20 |
| `047` | Torike | 20 |
| `061` | Wolf | 20 |
| `065` | Silver Fang | 20 |
| `068` | Garoozis | 20 |
| `091` | Mystic Horseman | 20 |
| `113` | Dark Gray | 20 |
| `121` | Sleeping Lion | 20 |
| `125` | Faith Bird | 20 |
| `155` | Larvas | 20 |
| `168` | Darkfire Dragon | 20 |
| `186` | Fiend Refrection #2 | 20 |
| `188` | Synchar | 20 |
| `189` | Fusionist | 20 |
| `200` | Petit Dragon | 20 |
| `201` | Frenzied Panda | 20 |
| `219` | Solitude | 20 |
| `246` | One Who Hunts Souls | 20 |
| `248` | Master & Expert | 20 |
| `255` | Prevent Rat | 20 |
| `272` | Mavelus | 20 |
| `282` | Mystical Sheep #2 | 20 |
| `296` | One-eyed Shield Dragon | 22 |
| `298` | Wicked Dragon with the Ersatz Head | 22 |
| `315` | Dragon Treasure | 24 |
| `316` | Electro-whip | 24 |
| `325` | Machine Conversion Factory | 24 |
| `329` | Dragon Capture Jar | 48 |
| `330` | Forest | 48 |
| `334` | Umi | 48 |
| `347` | Tremendous Fire | 24 |
| `376` | Monster Tamer | 22 |
| `403` | Leogun | 22 |
| `423` | Dice Armadillo | 22 |
| `464` | Wing Eagle | 22 |
| `466` | Skull Red Bird | 22 |
| `468` | Queen Bird | 22 |
| `481` | Burglar | 22 |
| `491` | Peacock | 22 |
| `496` | Wilmee | 22 |
| `528` | Togex | 46 |
| `538` | Niwatori | 22 |
| `552` | Winged Dragon #2 | 22 |
| `577` | Crow Goblin | 46 |
| `597` | Pale Beast | 22 |
| `629` | Armored Rat | 22 |
| `636` | Blue-winged Crown | 22 |
| `642` | Mystical Sheep #1 | 22 |
| `652` | Magical Labyrinth | 24 |
| `657` | Megamorph | 48 |
| `659` | Winged Trumpeter | 8 |
| `661` | Crush Card | 24 |
| `665` | Curse of Millennium Shield | 24 |
| `666` | Yamadron Ritual | 24 |
| `668` | Bright Castle | 48 |
| `672` | Harpie's Feather Duster | 24 |
| `676` | Commencement Dance | 24 |
| `677` | Hamburger Recipe | 24 |
| `685` | Acid Trap Hole | 48 |
| `686` | Widespread Ruin | 48 |
| `687` | Goblin Fan | 24 |
| `690` | Fake Trap | 24 |
| `693` | Contruct of Mask | 24 |
| `695` | Puppet Ritual | 24 |
| `699` | Revival of Skeleton Rider | 24 |

## Comportamento e perfil de IA

O pool é mais da metade magia: todos os seis terrenos e armadilhas, com poucos monstros, mas de elite. O estilo observável é jogar terrenos e suporte e atacar com dragões fortes quando aparecem. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":true,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. A única alteração é `playsFieldSpells: true`: a amostra canônica contém Forest (`330`) ×3, Mountain (`332`) ×2, Yami (`335`) ×2 e Umi (`334`) ×2, terrenos do próprio pool; a IA pode jogá-los quando as regras e a prioridade de ações existentes permitirem.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original; as armadilhas (Bad Reaction to Simochi, Reverse Trap, Widespread Ruin) dependem do suporte de armadilhas existente. A dificuldade não modifica essas regras.

### Partida observada

Teste de integração com motor real e catálogo selado: seed `2`, pausa zero, jogador com os 14 monstros de menor ataque (até três cópias, 40 cartas), passando fases.

| Critério | Resultado |
|---|---|
| Início | `in_progress` |
| Ações recusadas / incidentes | 0 / 0 |
| Ações da CPU | 36 |
| Maior sequência da CPU num turno | 8 |
| Invocações / ataques | 2 / 4 |
| Retorno ao jogador | Sim, antes de 100 ações |
| Desfecho do motor | `decisive`, `P2`, `lp_depleted` |

Nenhuma rendição ou resultado artificial foi usado.

## Fontes e reprodução

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 37`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=37 --id=darknite --difficulty=hard
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
