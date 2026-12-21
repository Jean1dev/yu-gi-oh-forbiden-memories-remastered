# Isis

> Fonte de dados: `packages/data/data/duelists/isis.json` · Entrada no roster: `isis`

| Campo | Valor |
|---|---|
| Id no FM | 16 |
| Mão no original | 16 cartas (contexto histórico) |
| Dificuldade | `hard` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/isis.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Isis (id 16) segue Pegasus no `duelistinfo`. É uma variante única. A dificuldade `hard` segue: (1) a posição como chefe do meio da campanha; (2) `HandSize = 16`; (3) o pool — Swords of Revealing Light (160/2048), Umi e Spellbinding Circle (80), com Aqua Dragon (2250) e Roaring Ocean Snake (2100) em peso alto e picos como B. Skull Dragon e Twin-headed Thunder Dragon.

`hard` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 16` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #48 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de toucado egípcio listrado em dourado, manto azul-turquesa com broche em ankh, diante do mar noturno sob lua, com halo azul. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Isis original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/isis.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

101 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `004` | Baby Dragon | Dragon 1200/700 | 10 |
| `007` | Winged Dragon #1 | Dragon 1400/1200 | 10 |
| `010` | Blackland Fire Dragon | Dragon 1500/800 | 10 |
| `031` | Koumori Dragon | Dragon 1500/1200 | 10 |
| `060` | Great White | Fish 1600/800 | 10 |
| `070` | Fiend Kraken | Aqua 1200/1400 | 10 |
| `071` | Jellyfish | Aqua 1200/1500 | 10 |
| `073` | Kairyu-Shin | Sea Serpent 1800/1500 | 10 |
| `089` | Catapult Turtle | Aqua 1000/2000 | 80 |
| `094` | Crawling Dragon | Dragon 1600/1400 | 10 |
| `122` | Yamatano Dragon Scroll | Dragon 900/300 | 10 |
| `131` | Octoberser | Aqua 1600/1400 | 10 |
| `140` | Toad Master | Aqua 1000/1000 | 10 |
| `150` | Akihiron | Aqua 1700/1400 | 10 |
| `152` | The Melting Red Shadow | Aqua 500/700 | 10 |
| `168` | Darkfire Dragon | Dragon 1500/1250 | 10 |
| `177` | Monsturtle | Aqua 800/1000 | 10 |
| `193` | Turtle Tiger | Aqua 1000/1500 | 10 |
| `196` | Arma Knight | Aqua 1000/1200 | 10 |
| `199` | Penguin Knight | Aqua 900/800 | 10 |
| `200` | Petit Dragon | Dragon 600/700 | 10 |
| `205` | Dorover | Aqua 900/800 | 10 |
| `206` | Twin Long Rods #1 | Aqua 900/700 | 10 |
| `217` | B. Skull Dragon | Dragon 3200/2500 | 10 |
| `223` | Roaring Ocean Snake | Aqua 2100/1800 | 80 |
| `227` | Hitodenchak | Aqua 600/700 | 10 |
| `230` | Rare Fish | Fish 1500/1200 | 10 |
| `243` | Water Element | Aqua 900/700 | 10 |
| `247` | Root Water | Fish 900/800 | 10 |
| `249` | Water Omotics | Aqua 1400/1200 | 10 |
| `251` | Enchanting Mermaid | Fish 1200/900 | 10 |
| `258` | Beastking of the Swamps | Aqua 1000/1100 | 10 |
| `265` | The Furious Sea King | Aqua 800/700 | 10 |
| `270` | Wetha | Aqua 1000/900 | 10 |
| `289` | Change Slime | Aqua 400/300 | 10 |
| `292` | Psychic Kappa | Aqua 400/1000 | 10 |
| `296` | One-eyed Shield Dragon | Dragon 700/1300 | 10 |
| `298` | Wicked Dragon with the Ersatz Head | Dragon 900/900 | 10 |
| `334` | Umi | magica | 80 |
| `341` | Soul of the Pure | magica | 80 |
| `348` | Swords of Revealing Light | magica | 160 |
| `349` | Spellbinding Circle | magica | 80 |
| `353` | Takriminos | Sea Serpent 1500/1200 | 10 |
| `357` | Yamadron | Dragon 1600/1800 | 10 |
| `361` | Flying Penguin | Aqua 1200/1000 | 10 |
| `383` | Parrot Dragon | Dragon 2000/1300 | 10 |
| `393` | Zone Eater | Aqua 250/200 | 10 |
| `398` | Ooguchi | Aqua 300/250 | 10 |
| `430` | Water Magician | Spellcaster 1400/1000 | 10 |
| `431` | Ice Water | Aqua 1150/900 | 10 |
| `432` | Waterdragon Fairy | Aqua 1100/700 | 10 |
| `435` | Water Girl | Aqua 1250/1000 | 10 |
| `436` | White Dolphin | Fish 500/400 | 10 |
| `439` | Bottom Dweller | Fish 1650/1700 | 10 |
| `440` | 7 Colored Fish | Fish 1800/800 | 10 |
| `442` | Aqua Dragon | Sea Serpent 2250/1900 | 80 |
| `443` | Sea King Dragon | Sea Serpent 2000/1700 | 80 |
| `444` | Turu-Purun | Aqua 450/500 | 10 |
| `445` | Guardian of the Sea | Aqua 1300/1000 | 10 |
| `446` | Aqua Snake | Aqua 1050/900 | 10 |
| `447` | Giant Red Seasnake | Aqua 1800/800 | 10 |
| `448` | Spike Seadra | Sea Serpent 1600/1300 | 10 |
| `449` | 30,000-Year White Turtle | Aqua 1250/2100 | 80 |
| `450` | Kappa Avenger | Aqua 1200/900 | 10 |
| `451` | Kanikabuto | Aqua 650/900 | 80 |
| `452` | Zarigun | Aqua 600/700 | 10 |
| `474` | Sea Kamen | Aqua 1100/1300 | 10 |
| `484` | Ameba | Aqua 300/350 | 10 |
| `494` | Rainbow Marine Mermaid | Fish 1550/1700 | 10 |
| `497` | Yado Karu | Aqua 900/1700 | 12 |
| `503` | Turtle Raccoon | Aqua 700/900 | 10 |
| `507` | Crazy Fish | Fish 1600/1200 | 12 |
| `519` | Fire Kraken | Aqua 1600/1500 | 12 |
| `524` | Star Boy | Aqua 550/500 | 8 |
| `542` | Misairuzame | Fish 1400/1600 | 12 |
| `543` | Tongyo | Fish 1350/800 | 12 |
| `546` | Wow Warrior | Fish 1250/900 | 12 |
| `549` | Frog the Jam | Aqua 700/500 | 12 |
| `550` | Behegon | Aqua 1350/1000 | 12 |
| `561` | Lesser Dragon | Dragon 1200/1000 | 10 |
| `565` | Man-eating Black Shark | Fish 2100/1300 | 12 |
| `583` | Weather Report | Aqua 950/1500 | 12 |
| `593` | Giant Turtle Who Feeds on Flames | Aqua 1400/1800 | 12 |
| `599` | Violent Rain | Aqua 1550/800 | 12 |
| `602` | Penguin Soldier | Aqua 750/500 | 12 |
| `603` | Fairy Dragon | Dragon 1100/1200 | 10 |
| `605` | Liquid Beast | Aqua 950/800 | 12 |
| `606` | Twin Long Rods 2 | Aqua 850/700 | 12 |
| `613` | Twin-headed Thunder Dragon | Thunder 2800/2100 | 12 |
| `615` | Armored Starfish | Aqua 850/1400 | 12 |
| `617` | Marine Beast | Fish 1700/1600 | 12 |
| `624` | High Tide Gyojin | Aqua 1650/1300 | 12 |
| `625` | Fairy of the Fountain | Aqua 1600/1100 | 12 |
| `626` | Amazon of the Seas | Fish 1300/1400 | 12 |
| `634` | Night Lizard | Aqua 1150/1300 | 12 |
| `639` | Amphibious Bugroth | Aqua 1850/1300 | 12 |
| `646` | Gruesome Goo | Aqua 1300/700 | 12 |
| `647` | Hyosube | Aqua 1500/900 | 12 |
| `664` | Eternal Draught | magica | 80 |
| `672` | Harpie's Feather Duster | magica | 80 |
| `692` | Turtle Oath | ritual | 80 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 23 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Roaring Ocean Snake (2100) ×2, Fire Kraken (1600) ×1, Blackland Fire Dragon (1500) ×2. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `004` | Baby Dragon | Dragon 1200/700 |
| 2 | `010` | Blackland Fire Dragon | Dragon 1500/800 |
| 2 | `089` | Catapult Turtle | Aqua 1000/2000 |
| 1 | `200` | Petit Dragon | Dragon 600/700 |
| 1 | `205` | Dorover | Aqua 900/800 |
| 2 | `223` | Roaring Ocean Snake | Aqua 2100/1800 |
| 1 | `292` | Psychic Kappa | Aqua 400/1000 |
| 1 | `296` | One-eyed Shield Dragon | Dragon 700/1300 |
| 2 | `341` | Soul of the Pure | magica |
| 3 | `348` | Swords of Revealing Light | magica |
| 3 | `349` | Spellbinding Circle | magica |
| 1 | `353` | Takriminos | Sea Serpent 1500/1200 |
| 1 | `431` | Ice Water | Aqua 1150/900 |
| 1 | `435` | Water Girl | Aqua 1250/1000 |
| 3 | `449` | 30,000-Year White Turtle | Aqua 1250/2100 |
| 2 | `503` | Turtle Raccoon | Aqua 700/900 |
| 1 | `519` | Fire Kraken | Aqua 1600/1500 |
| 2 | `543` | Tongyo | Fish 1350/800 |
| 1 | `593` | Giant Turtle Who Feeds on Flames | Aqua 1400/1800 |
| 2 | `647` | Hyosube | Aqua 1500/900 |
| 1 | `664` | Eternal Draught | magica |
| 3 | `672` | Harpie's Feather Duster | magica |
| 3 | `692` | Turtle Oath | ritual |

25 monstros, 12 mágicas e 3 rituais, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (42 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `004` | Baby Dragon | 64 |
| `010` | Blackland Fire Dragon | 64 |
| `020` | Left Arm of the Forbidden One | 10 |
| `122` | Yamatano Dragon Scroll | 64 |
| `140` | Toad Master | 64 |
| `152` | The Melting Red Shadow | 64 |
| `177` | Monsturtle | 64 |
| `193` | Turtle Tiger | 64 |
| `196` | Arma Knight | 64 |
| `199` | Penguin Knight | 64 |
| `200` | Petit Dragon | 64 |
| `205` | Dorover | 58 |
| `206` | Twin Long Rods #1 | 58 |
| `227` | Hitodenchak | 58 |
| `243` | Water Element | 58 |
| `247` | Root Water | 58 |
| `249` | Water Omotics | 10 |
| `251` | Enchanting Mermaid | 58 |
| `258` | Beastking of the Swamps | 58 |
| `265` | The Furious Sea King | 58 |
| `270` | Wetha | 58 |
| `289` | Change Slime | 58 |
| `292` | Psychic Kappa | 58 |
| `296` | One-eyed Shield Dragon | 58 |
| `298` | Wicked Dragon with the Ersatz Head | 58 |
| `307` | Elf's Light | 32 |
| `315` | Dragon Treasure | 32 |
| `331` | Wasteland | 32 |
| `334` | Umi | 32 |
| `393` | Zone Eater | 58 |
| `430` | Water Magician | 88 |
| `431` | Ice Water | 88 |
| `448` | Spike Seadra | 10 |
| `454` | Destroyer Golem | 10 |
| `456` | Minomushi Warrior | 10 |
| `517` | Sand Stone | 10 |
| `530` | Eldeen | 48 |
| `550` | Behegon | 48 |
| `615` | Armored Starfish | 46 |
| `621` | Succubus Knight | 10 |
| `649` | Hibikime | 48 |
| `686` | Widespread Ruin | 32 |

### sa-pow (48 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `004` | Baby Dragon | 44 |
| `010` | Blackland Fire Dragon | 44 |
| `020` | Left Arm of the Forbidden One | 10 |
| `031` | Koumori Dragon | 50 |
| `070` | Fiend Kraken | 50 |
| `071` | Jellyfish | 50 |
| `122` | Yamatano Dragon Scroll | 44 |
| `140` | Toad Master | 44 |
| `152` | The Melting Red Shadow | 44 |
| `168` | Darkfire Dragon | 50 |
| `177` | Monsturtle | 44 |
| `193` | Turtle Tiger | 44 |
| `196` | Arma Knight | 44 |
| `199` | Penguin Knight | 44 |
| `200` | Petit Dragon | 44 |
| `205` | Dorover | 50 |
| `206` | Twin Long Rods #1 | 50 |
| `227` | Hitodenchak | 50 |
| `230` | Rare Fish | 50 |
| `243` | Water Element | 50 |
| `247` | Root Water | 50 |
| `249` | Water Omotics | 10 |
| `251` | Enchanting Mermaid | 50 |
| `258` | Beastking of the Swamps | 50 |
| `265` | The Furious Sea King | 50 |
| `270` | Wetha | 50 |
| `289` | Change Slime | 50 |
| `292` | Psychic Kappa | 50 |
| `296` | One-eyed Shield Dragon | 50 |
| `298` | Wicked Dragon with the Ersatz Head | 50 |
| `331` | Wasteland | 30 |
| `334` | Umi | 30 |
| `393` | Zone Eater | 50 |
| `430` | Water Magician | 72 |
| `431` | Ice Water | 72 |
| `440` | 7 Colored Fish | 50 |
| `448` | Spike Seadra | 10 |
| `454` | Destroyer Golem | 10 |
| `456` | Minomushi Warrior | 10 |
| `517` | Sand Stone | 10 |
| `530` | Eldeen | 44 |
| `550` | Behegon | 46 |
| `596` | Ghoul with an Appetite | 50 |
| `615` | Armored Starfish | 46 |
| `621` | Succubus Knight | 10 |
| `625` | Fairy of the Fountain | 50 |
| `626` | Amazon of the Seas | 50 |
| `649` | Hibikime | 48 |

### sa-tec (50 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `004` | Baby Dragon | 56 |
| `020` | Left Arm of the Forbidden One | 8 |
| `122` | Yamatano Dragon Scroll | 56 |
| `140` | Toad Master | 56 |
| `152` | The Melting Red Shadow | 56 |
| `177` | Monsturtle | 56 |
| `199` | Penguin Knight | 56 |
| `200` | Petit Dragon | 56 |
| `205` | Dorover | 54 |
| `206` | Twin Long Rods #1 | 54 |
| `227` | Hitodenchak | 54 |
| `243` | Water Element | 54 |
| `247` | Root Water | 54 |
| `249` | Water Omotics | 10 |
| `265` | The Furious Sea King | 54 |
| `270` | Wetha | 54 |
| `289` | Change Slime | 54 |
| `292` | Psychic Kappa | 54 |
| `296` | One-eyed Shield Dragon | 54 |
| `298` | Wicked Dragon with the Ersatz Head | 54 |
| `307` | Elf's Light | 36 |
| `311` | Black Pendant | 32 |
| `315` | Dragon Treasure | 36 |
| `316` | Electro-whip | 64 |
| `317` | Cyber Shield | 64 |
| `319` | Mystical Moon | 36 |
| `321` | Malevolent Nuzzler | 36 |
| `322` | Violet Crystal | 36 |
| `328` | Power of Kaishin | 36 |
| `331` | Wasteland | 32 |
| `334` | Umi | 32 |
| `340` | Goblin's Secret Remedy | 36 |
| `393` | Zone Eater | 54 |
| `431` | Ice Water | 84 |
| `448` | Spike Seadra | 10 |
| `454` | Destroyer Golem | 10 |
| `456` | Minomushi Warrior | 10 |
| `517` | Sand Stone | 10 |
| `530` | Eldeen | 42 |
| `621` | Succubus Knight | 10 |
| `656` | Eternal Rest | 32 |
| `661` | Crush Card | 2 |
| `663` | Breath of Light | 64 |
| `664` | Eternal Draught | 32 |
| `665` | Curse of Millennium Shield | 32 |
| `672` | Harpie's Feather Duster | 36 |
| `676` | Commencement Dance | 32 |
| `686` | Widespread Ruin | 36 |
| `687` | Goblin Fan | 36 |
| `690` | Fake Trap | 36 |

## Comportamento e perfil de IA

O pool é temático de Aqua e Sea Serpent, com Umi como terreno e travas de ataque (Swords, Spellbinding Circle). O estilo observável é travar ataques e reforçar monstros aquáticos com o terreno. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":false,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. `playsFieldSpells: false` também é o default e é coerente com a amostra canônica, que não contém nenhum terreno (o pool tem terreno, mas a seed não o sorteou).

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original; Turtle Oath (ritual) fica inerte no motor atual. A dificuldade não modifica essas regras.

### Partida observada

Teste de integração com motor real e catálogo selado: seed `2`, pausa zero, jogador com os 14 monstros de menor ataque (até três cópias, 40 cartas), passando fases.

| Critério | Resultado |
|---|---|
| Início | `in_progress` |
| Ações recusadas / incidentes | 0 / 0 |
| Ações da CPU | 44 |
| Maior sequência da CPU num turno | 11 |
| Invocações / ataques | 5 / 6 |
| Retorno ao jogador | Sim, antes de 100 ações |
| Desfecho do motor | `decisive`, `P2`, `lp_depleted` |

Nenhuma rendição ou resultado artificial foi usado.

## Fontes e reprodução

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 16`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=16 --id=isis --difficulty=hard
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
