# Pegasus

> Fonte de dados: `packages/data/data/duelists/pegasus.json` · Entrada no roster: `pegasus`

| Campo | Valor |
|---|---|
| Id no FM | 15 |
| Mão no original | 16 cartas (contexto histórico) |
| Dificuldade | `hard` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/pegasus.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Pegasus (id 15) abre o trio de chefes do meio da campanha no `duelistinfo` (Pegasus, Isis, Kaiba). É uma variante única. A dificuldade `hard` segue: (1) a posição como chefe; (2) `HandSize = 16`, igual aos High Mages, como High Mage Atenza (`hard`); (3) o pool — Raigeki (160/2048) e cinco cartas de suporte com peso 120 (Dragon Capture Jar, Bright Castle, Harpie's Feather Duster, Invisible Wire, Fake Trap), com Crow Goblin, Bickuribox (2300) e Man-eating Black Shark como ameaças.

`hard` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 16` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #47 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de cabelo longo e prateado na sombra, manto vermelho com broche em olho dourado, diante de um salão de palácio com estandartes, com halo dourado. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Pegasus original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/pegasus.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

100 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `003` | Hitotsu-me Giant | Beast-Warrior 1200/1000 | 8 |
| `004` | Baby Dragon | Dragon 1200/700 | 8 |
| `007` | Winged Dragon #1 | Dragon 1400/1200 | 8 |
| `010` | Blackland Fire Dragon | Dragon 1500/800 | 8 |
| `013` | Tyhone | Winged Beast 1200/1400 | 8 |
| `014` | Battle Steer | Beast-Warrior 1800/1300 | 8 |
| `015` | Flame Swordsman | Warrior 1800/1600 | 32 |
| `023` | The Wicked Worm Beast | Beast 1400/700 | 8 |
| `026` | Battle Ox | Beast-Warrior 1700/1000 | 8 |
| `027` | Beaver Warrior | Beast-Warrior 1200/1500 | 8 |
| `029` | Mountain Warrior | Beast-Warrior 600/1000 | 8 |
| `031` | Koumori Dragon | Dragon 1500/1200 | 8 |
| `040` | Dragon Piper | Pyro 200/1800 | 8 |
| `042` | Illusionist Faceless Mage | Spellcaster 1200/2200 | 48 |
| `044` | Rogue Doll | Spellcaster 1600/1000 | 8 |
| `045` | Oscillo Hero #2 | Thunder 1000/500 | 8 |
| `046` | Griffore | Beast 1200/1500 | 8 |
| `047` | Torike | Beast 1200/600 | 8 |
| `061` | Wolf | Beast 1200/800 | 8 |
| `062` | Harpie Lady | Winged Beast 1300/1400 | 8 |
| `064` | Tiger Axe | Beast-Warrior 1300/1100 | 8 |
| `065` | Silver Fang | Beast 1200/800 | 8 |
| `068` | Garoozis | Beast-Warrior 1800/1500 | 8 |
| `091` | Mystic Horseman | Beast 1300/1550 | 8 |
| `094` | Crawling Dragon | Dragon 1600/1400 | 8 |
| `113` | Dark Gray | Beast 800/900 | 8 |
| `117` | Spirit of the Books | Winged Beast 1400/1200 | 8 |
| `121` | Sleeping Lion | Beast 700/1700 | 8 |
| `122` | Yamatano Dragon Scroll | Dragon 900/300 | 8 |
| `125` | Faith Bird | Winged Beast 1500/1100 | 8 |
| `155` | Larvas | Beast 800/1000 | 8 |
| `159` | Dig Beak | Beast 500/800 | 8 |
| `163` | Lisark | Beast 1300/1300 | 8 |
| `168` | Darkfire Dragon | Dragon 1500/1250 | 8 |
| `186` | Fiend Refrection #2 | Winged Beast 1100/1400 | 8 |
| `187` | Gate Deeg | Beast 700/800 | 8 |
| `188` | Synchar | Beast 800/900 | 8 |
| `189` | Fusionist | Beast 900/700 | 8 |
| `200` | Petit Dragon | Dragon 600/700 | 8 |
| `201` | Frenzied Panda | Beast 1200/1000 | 8 |
| `202` | Air Marmot of Nefariousness | Beast 400/600 | 8 |
| `207` | Droll Bird | Winged Beast 600/500 | 8 |
| `212` | Meotoko | Beast 700/600 | 8 |
| `219` | Solitude | Beast-Warrior 1050/1000 | 8 |
| `246` | One Who Hunts Souls | Beast-Warrior 1100/1000 | 8 |
| `248` | Master & Expert | Beast 1200/1000 | 8 |
| `252` | Nekogal #1 | Beast 1100/900 | 8 |
| `255` | Prevent Rat | Beast 500/2000 | 8 |
| `272` | Mavelus | Winged Beast 1300/900 | 8 |
| `282` | Mystical Sheep #2 | Beast 800/1000 | 8 |
| `287` | Ogre of the Black Shadow | Beast-Warrior 1200/1400 | 8 |
| `296` | One-eyed Shield Dragon | Dragon 700/1300 | 8 |
| `298` | Wicked Dragon with the Ersatz Head | Dragon 900/900 | 8 |
| `300` | Kurama | Winged Beast 800/800 | 8 |
| `329` | Dragon Capture Jar | magica | 120 |
| `337` | Raigeki | magica | 160 |
| `357` | Yamadron | Dragon 1600/1800 | 48 |
| `376` | Monster Tamer | Warrior 1800/1600 | 32 |
| `381` | Toon Alligator | Reptile 800/1600 | 48 |
| `382` | Rude Kaiser | Beast-Warrior 1800/1600 | 48 |
| `383` | Parrot Dragon | Dragon 2000/1300 | 48 |
| `384` | Dark Rabbit | Beast 1100/1500 | 48 |
| `385` | Bickuribox | Fiend 2300/2000 | 48 |
| `403` | Leogun | Beast 1750/1550 | 8 |
| `404` | Tatsunootoshigo | Beast 1350/1600 | 8 |
| `423` | Dice Armadillo | Machine 1650/1800 | 32 |
| `464` | Wing Eagle | Winged Beast 1800/1500 | 8 |
| `466` | Skull Red Bird | Winged Beast 1550/1200 | 8 |
| `468` | Queen Bird | Winged Beast 1200/2000 | 8 |
| `473` | Vermillion Sparrow | Pyro 1900/1500 | 24 |
| `481` | Burglar | Beast 850/800 | 8 |
| `482` | Pragtical | Dinosaur 1900/1500 | 24 |
| `487` | Flower Wolf | Beast 1800/1400 | 8 |
| `491` | Peacock | Winged Beast 1700/1500 | 8 |
| `496` | Wilmee | Beast 1000/1200 | 8 |
| `527` | Milus Radiant | Beast 300/250 | 8 |
| `528` | Togex | Beast 1600/1800 | 48 |
| `538` | Niwatori | Winged Beast 900/800 | 8 |
| `541` | Hane-Hane | Beast 450/500 | 8 |
| `552` | Winged Dragon #2 | Winged Beast 1200/1000 | 8 |
| `561` | Lesser Dragon | Dragon 1200/1000 | 8 |
| `565` | Man-eating Black Shark | Fish 2100/1300 | 24 |
| `577` | Crow Goblin | Winged Beast 1850/1600 | 64 |
| `581` | Takuhee | Winged Beast 1450/1000 | 8 |
| `587` | Mon Larvas | Beast 1300/1400 | 8 |
| `595` | Fiend Refrection #1 | Winged Beast 1300/1400 | 8 |
| `597` | Pale Beast | Beast 1500/1200 | 8 |
| `598` | Little Chimera | Beast 600/550 | 8 |
| `603` | Fairy Dragon | Dragon 1100/1200 | 8 |
| `604` | Obese Marmot of Nefariousness | Beast 750/800 | 8 |
| `607` | Great Bill | Beast 1250/1300 | 8 |
| `629` | Armored Rat | Beast 950/1100 | 8 |
| `636` | Blue-winged Crown | Winged Beast 1600/1200 | 8 |
| `642` | Mystical Sheep #1 | Beast 1150/900 | 8 |
| `668` | Bright Castle | equipamento | 120 |
| `672` | Harpie's Feather Duster | magica | 120 |
| `684` | Invisible Wire | armadilha | 120 |
| `690` | Fake Trap | armadilha | 120 |
| `712` | Meteor Dragon | Dragon 1800/2000 | 48 |
| `713` | Meteor B. Dragon | Dragon 3500/2000 | 8 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 25 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Meteor B. Dragon (3500) ×1, Parrot Dragon (2000) ×1, Meteor Dragon (1800) ×2. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `004` | Baby Dragon | Dragon 1200/700 |
| 2 | `010` | Blackland Fire Dragon | Dragon 1500/800 |
| 1 | `023` | The Wicked Worm Beast | Beast 1400/700 |
| 1 | `031` | Koumori Dragon | Dragon 1500/1200 |
| 1 | `117` | Spirit of the Books | Winged Beast 1400/1200 |
| 1 | `121` | Sleeping Lion | Beast 700/1700 |
| 1 | `163` | Lisark | Beast 1300/1300 |
| 1 | `188` | Synchar | Beast 800/900 |
| 3 | `329` | Dragon Capture Jar | magica |
| 3 | `337` | Raigeki | magica |
| 1 | `357` | Yamadron | Dragon 1600/1800 |
| 2 | `381` | Toon Alligator | Reptile 800/1600 |
| 2 | `382` | Rude Kaiser | Beast-Warrior 1800/1600 |
| 1 | `383` | Parrot Dragon | Dragon 2000/1300 |
| 1 | `384` | Dark Rabbit | Beast 1100/1500 |
| 2 | `528` | Togex | Beast 1600/1800 |
| 1 | `552` | Winged Dragon #2 | Winged Beast 1200/1000 |
| 1 | `607` | Great Bill | Beast 1250/1300 |
| 1 | `629` | Armored Rat | Beast 950/1100 |
| 1 | `642` | Mystical Sheep #1 | Beast 1150/900 |
| 3 | `668` | Bright Castle | equipamento |
| 3 | `684` | Invisible Wire | armadilha |
| 3 | `690` | Fake Trap | armadilha |
| 2 | `712` | Meteor Dragon | Dragon 1800/2000 |
| 1 | `713` | Meteor B. Dragon | Dragon 3500/2000 |

25 monstros, 6 armadilhas, 6 mágicas e 3 equipamentos, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (52 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 44 |
| `004` | Baby Dragon | 40 |
| `010` | Blackland Fire Dragon | 44 |
| `019` | Right Arm of the Forbidden One | 12 |
| `023` | The Wicked Worm Beast | 44 |
| `029` | Mountain Warrior | 40 |
| `040` | Dragon Piper | 80 |
| `045` | Oscillo Hero #2 | 80 |
| `047` | Torike | 38 |
| `061` | Wolf | 38 |
| `065` | Silver Fang | 38 |
| `113` | Dark Gray | 38 |
| `117` | Spirit of the Books | 12 |
| `121` | Sleeping Lion | 40 |
| `122` | Yamatano Dragon Scroll | 38 |
| `155` | Larvas | 38 |
| `159` | Dig Beak | 38 |
| `186` | Fiend Refrection #2 | 40 |
| `187` | Gate Deeg | 38 |
| `188` | Synchar | 38 |
| `189` | Fusionist | 38 |
| `200` | Petit Dragon | 38 |
| `201` | Frenzied Panda | 40 |
| `202` | Air Marmot of Nefariousness | 38 |
| `207` | Droll Bird | 38 |
| `212` | Meotoko | 38 |
| `219` | Solitude | 38 |
| `246` | One Who Hunts Souls | 40 |
| `248` | Master & Expert | 40 |
| `255` | Prevent Rat | 38 |
| `272` | Mavelus | 38 |
| `282` | Mystical Sheep #2 | 38 |
| `296` | One-eyed Shield Dragon | 38 |
| `298` | Wicked Dragon with the Ersatz Head | 38 |
| `300` | Kurama | 38 |
| `315` | Dragon Treasure | 32 |
| `325` | Machine Conversion Factory | 32 |
| `330` | Forest | 64 |
| `334` | Umi | 64 |
| `404` | Tatsunootoshigo | 12 |
| `481` | Burglar | 38 |
| `496` | Wilmee | 38 |
| `527` | Milus Radiant | 38 |
| `538` | Niwatori | 38 |
| `552` | Winged Dragon #2 | 38 |
| `595` | Fiend Refrection #1 | 12 |
| `598` | Little Chimera | 38 |
| `604` | Obese Marmot of Nefariousness | 38 |
| `629` | Armored Rat | 38 |
| `642` | Mystical Sheep #1 | 38 |
| `652` | Magical Labyrinth | 32 |
| `685` | Acid Trap Hole | 64 |

### sa-pow (60 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 34 |
| `004` | Baby Dragon | 34 |
| `010` | Blackland Fire Dragon | 34 |
| `013` | Tyhone | 34 |
| `019` | Right Arm of the Forbidden One | 8 |
| `023` | The Wicked Worm Beast | 34 |
| `026` | Battle Ox | 34 |
| `027` | Beaver Warrior | 34 |
| `029` | Mountain Warrior | 34 |
| `031` | Koumori Dragon | 34 |
| `040` | Dragon Piper | 66 |
| `044` | Rogue Doll | 36 |
| `045` | Oscillo Hero #2 | 36 |
| `046` | Griffore | 36 |
| `047` | Torike | 36 |
| `061` | Wolf | 36 |
| `065` | Silver Fang | 36 |
| `091` | Mystic Horseman | 36 |
| `113` | Dark Gray | 36 |
| `117` | Spirit of the Books | 8 |
| `121` | Sleeping Lion | 36 |
| `122` | Yamatano Dragon Scroll | 36 |
| `125` | Faith Bird | 36 |
| `155` | Larvas | 36 |
| `159` | Dig Beak | 36 |
| `168` | Darkfire Dragon | 36 |
| `186` | Fiend Refrection #2 | 36 |
| `187` | Gate Deeg | 36 |
| `188` | Synchar | 36 |
| `189` | Fusionist | 36 |
| `200` | Petit Dragon | 36 |
| `201` | Frenzied Panda | 36 |
| `202` | Air Marmot of Nefariousness | 36 |
| `207` | Droll Bird | 36 |
| `212` | Meotoko | 36 |
| `219` | Solitude | 36 |
| `246` | One Who Hunts Souls | 36 |
| `248` | Master & Expert | 36 |
| `255` | Prevent Rat | 36 |
| `272` | Mavelus | 36 |
| `282` | Mystical Sheep #2 | 36 |
| `296` | One-eyed Shield Dragon | 36 |
| `298` | Wicked Dragon with the Ersatz Head | 36 |
| `300` | Kurama | 36 |
| `330` | Forest | 30 |
| `334` | Umi | 30 |
| `404` | Tatsunootoshigo | 8 |
| `466` | Skull Red Bird | 36 |
| `481` | Burglar | 36 |
| `496` | Wilmee | 36 |
| `527` | Milus Radiant | 36 |
| `538` | Niwatori | 36 |
| `552` | Winged Dragon #2 | 36 |
| `595` | Fiend Refrection #1 | 8 |
| `597` | Pale Beast | 36 |
| `598` | Little Chimera | 36 |
| `604` | Obese Marmot of Nefariousness | 36 |
| `629` | Armored Rat | 36 |
| `636` | Blue-winged Crown | 36 |
| `642` | Mystical Sheep #1 | 36 |

### sa-tec (57 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `004` | Baby Dragon | 32 |
| `019` | Right Arm of the Forbidden One | 8 |
| `029` | Mountain Warrior | 32 |
| `040` | Dragon Piper | 64 |
| `045` | Oscillo Hero #2 | 34 |
| `047` | Torike | 34 |
| `061` | Wolf | 34 |
| `065` | Silver Fang | 34 |
| `113` | Dark Gray | 34 |
| `117` | Spirit of the Books | 6 |
| `122` | Yamatano Dragon Scroll | 34 |
| `155` | Larvas | 34 |
| `159` | Dig Beak | 34 |
| `187` | Gate Deeg | 34 |
| `188` | Synchar | 34 |
| `189` | Fusionist | 34 |
| `200` | Petit Dragon | 34 |
| `202` | Air Marmot of Nefariousness | 34 |
| `207` | Droll Bird | 34 |
| `212` | Meotoko | 34 |
| `219` | Solitude | 34 |
| `282` | Mystical Sheep #2 | 36 |
| `296` | One-eyed Shield Dragon | 36 |
| `298` | Wicked Dragon with the Ersatz Head | 36 |
| `300` | Kurama | 36 |
| `315` | Dragon Treasure | 36 |
| `316` | Electro-whip | 36 |
| `325` | Machine Conversion Factory | 36 |
| `329` | Dragon Capture Jar | 64 |
| `330` | Forest | 64 |
| `334` | Umi | 64 |
| `404` | Tatsunootoshigo | 8 |
| `481` | Burglar | 36 |
| `496` | Wilmee | 36 |
| `527` | Milus Radiant | 36 |
| `538` | Niwatori | 36 |
| `595` | Fiend Refrection #1 | 8 |
| `598` | Little Chimera | 36 |
| `604` | Obese Marmot of Nefariousness | 36 |
| `629` | Armored Rat | 36 |
| `642` | Mystical Sheep #1 | 36 |
| `652` | Magical Labyrinth | 36 |
| `657` | Megamorph | 64 |
| `661` | Crush Card | 2 |
| `665` | Curse of Millennium Shield | 32 |
| `666` | Yamadron Ritual | 32 |
| `668` | Bright Castle | 64 |
| `672` | Harpie's Feather Duster | 32 |
| `676` | Commencement Dance | 32 |
| `677` | Hamburger Recipe | 32 |
| `685` | Acid Trap Hole | 64 |
| `686` | Widespread Ruin | 64 |
| `687` | Goblin Fan | 32 |
| `690` | Fake Trap | 32 |
| `693` | Contruct of Mask | 32 |
| `695` | Puppet Ritual | 32 |
| `699` | Revival of Skeleton Rider | 32 |

## Comportamento e perfil de IA

O pool é o mais carregado de magia e armadilha até aqui: remoção em massa (Raigeki), limpeza de suporte e armadilhas. O estilo observável é remover o campo adversário e então atacar com monstros de ATK médio-alto; não há terreno. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":false,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. `playsFieldSpells: false` também é o default e é coerente com a amostra canônica, que não contém nenhum terreno.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original; as armadilhas (Invisible Wire, Fake Trap) dependem do suporte de armadilhas existente. A dificuldade não modifica essas regras.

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

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 15`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=15 --id=pegasus --difficulty=hard
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
