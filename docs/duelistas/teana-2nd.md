# Teana 2nd

> Fonte de dados: `packages/data/data/duelists/teana-2nd.json` · Entrada no roster: `teana-2nd`

| Campo | Valor |
|---|---|
| Id no FM | 20 |
| Mão no original | 10 cartas (contexto histórico) |
| Dificuldade | `medium` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/teana-2nd.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Teana 2nd (id 20) é o segundo encontro com Teana no `duelistinfo`. É uma variante própria e não foi agrupada com Teana (id 2). A dificuldade `medium` segue: (1) a posição no meio da campanha; (2) `HandSize = 10`; (3) o pool — 40 cartas, quase só Fairy, com Gyakutenno Megami (1800), Doma (1600) e Ocubeam (1550) em peso 80 e Orion the Battle King/Dark Witch (1800) em peso 48.

`medium` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 10` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #52 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de cabelo longo na sombra, manto branco-perolado com broche em coração, diante de um campo florido sob céu claro de manhã, com halo dourado. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Teana 2nd original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/teana-2nd.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

40 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `024` | Skull Servant | Zombie 300/200 | 32 |
| `058` | Kuriboh | Fiend 300/200 | 32 |
| `090` | Gyakutenno Megami | Fairy 1800/2000 | 80 |
| `109` | Goddess with the Third Eye | Fairy 1200/1000 | 48 |
| `111` | Doma The Angel of Silence | Fairy 1600/1400 | 80 |
| `126` | Orion the Battle King | Fairy 1800/1500 | 48 |
| `130` | Weather Control | Fairy 600/400 | 48 |
| `134` | Mystical Capture Chain | Fairy 700/700 | 48 |
| `170` | Spirit of the Harp | Fairy 800/2000 | 48 |
| `192` | Key Mace | Fairy 400/300 | 32 |
| `198` | Happy Lover | Fairy 800/500 | 48 |
| `208` | Petit Angel | Fairy 600/900 | 48 |
| `229` | Hourglass of Life | Fairy 700/600 | 48 |
| `260` | Lunar Queen Elzaim | Fairy 750/1100 | 48 |
| `264` | Wing Egg Elf | Fairy 500/1300 | 48 |
| `276` | Ray & Temperature | Fairy 1000/1000 | 48 |
| `312` | Silver Bow and Arrow | equipamento | 80 |
| `320` | Stop Defense | magica | 48 |
| `321` | Malevolent Nuzzler | equipamento | 80 |
| `330` | Forest | magica | 48 |
| `331` | Wasteland | magica | 48 |
| `332` | Mountain | magica | 48 |
| `333` | Sogen | magica | 48 |
| `334` | Umi | magica | 48 |
| `335` | Yami | magica | 48 |
| `393` | Zone Eater | Aqua 250/200 | 32 |
| `395` | Dancing Elf | Fairy 300/200 | 32 |
| `396` | Ocubeam | Fairy 1550/1650 | 80 |
| `399` | Swordsman from a Foreign Land | Warrior 250/250 | 32 |
| `429` | Goddess of Whim | Fairy 950/700 | 48 |
| `492` | Hoshiningen | Fairy 500/700 | 48 |
| `540` | Skelengel | Fairy 900/400 | 48 |
| `582` | Dark Witch | Fairy 1800/1700 | 48 |
| `584` | Binding Chain | Fairy 1000/1100 | 48 |
| `592` | Muse-A | Fairy 850/900 | 48 |
| `601` | Tenderness | Fairy 700/1400 | 48 |
| `608` | Shining Friendship | Fairy 1300/1100 | 48 |
| `616` | Hourglass of Courage | Fairy 1100/1200 | 48 |
| `633` | Winged Egg of New Life | Fairy 1400/1700 | 80 |
| `659` | Winged Trumpeter | equipamento | 80 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 21 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Gyakutenno Megami (1800) ×2, Dark Witch (1800) ×1, Orion the Battle King (1800) ×2, e Forest (`330`) ×2 e Yami (`335`) ×2 entram como terrenos. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 3 | `024` | Skull Servant | Zombie 300/200 |
| 2 | `090` | Gyakutenno Megami | Fairy 1800/2000 |
| 2 | `126` | Orion the Battle King | Fairy 1800/1500 |
| 2 | `130` | Weather Control | Fairy 600/400 |
| 2 | `198` | Happy Lover | Fairy 800/500 |
| 1 | `229` | Hourglass of Life | Fairy 700/600 |
| 1 | `260` | Lunar Queen Elzaim | Fairy 750/1100 |
| 1 | `264` | Wing Egg Elf | Fairy 500/1300 |
| 3 | `276` | Ray & Temperature | Fairy 1000/1000 |
| 2 | `320` | Stop Defense | magica |
| 1 | `321` | Malevolent Nuzzler | equipamento |
| 2 | `330` | Forest | magica |
| 2 | `335` | Yami | magica |
| 1 | `395` | Dancing Elf | Fairy 300/200 |
| 2 | `429` | Goddess of Whim | Fairy 950/700 |
| 3 | `492` | Hoshiningen | Fairy 500/700 |
| 1 | `582` | Dark Witch | Fairy 1800/1700 |
| 2 | `608` | Shining Friendship | Fairy 1300/1100 |
| 1 | `616` | Hourglass of Courage | Fairy 1100/1200 |
| 3 | `633` | Winged Egg of New Life | Fairy 1400/1700 |
| 3 | `659` | Winged Trumpeter | equipamento |

30 monstros, 6 mágicas e 4 equipamentos, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (13 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `019` | Right Arm of the Forbidden One | 8 |
| `024` | Skull Servant | 182 |
| `058` | Kuriboh | 182 |
| `167` | Ancient Jar | 182 |
| `330` | Forest | 38 |
| `393` | Zone Eater | 182 |
| `395` | Dancing Elf | 182 |
| `398` | Ooguchi | 182 |
| `399` | Swordsman from a Foreign Land | 182 |
| `402` | Monster Eye | 182 |
| `469` | Armed Ninja | 182 |
| `475` | Sinister Serpent | 182 |
| `527` | Milus Radiant | 182 |

### sa-pow (13 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `019` | Right Arm of the Forbidden One | 8 |
| `024` | Skull Servant | 182 |
| `058` | Kuriboh | 182 |
| `167` | Ancient Jar | 182 |
| `330` | Forest | 38 |
| `393` | Zone Eater | 182 |
| `395` | Dancing Elf | 182 |
| `398` | Ooguchi | 182 |
| `399` | Swordsman from a Foreign Land | 182 |
| `402` | Monster Eye | 182 |
| `469` | Armed Ninja | 182 |
| `475` | Sinister Serpent | 182 |
| `527` | Milus Radiant | 182 |

### sa-tec (20 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `019` | Right Arm of the Forbidden One | 6 |
| `024` | Skull Servant | 172 |
| `058` | Kuriboh | 172 |
| `167` | Ancient Jar | 172 |
| `302` | Sword of Dark Destruction | 18 |
| `312` | Silver Bow and Arrow | 18 |
| `330` | Forest | 30 |
| `336` | Dark Hole | 16 |
| `345` | Final Flame | 18 |
| `350` | Dark-piercing Light | 32 |
| `393` | Zone Eater | 172 |
| `395` | Dancing Elf | 172 |
| `398` | Ooguchi | 172 |
| `399` | Swordsman from a Foreign Land | 172 |
| `402` | Monster Eye | 172 |
| `469` | Armed Ninja | 172 |
| `475` | Sinister Serpent | 172 |
| `527` | Milus Radiant | 172 |
| `681` | House of Adhesive Tape | 16 |
| `699` | Revival of Skeleton Rider | 2 |

## Comportamento e perfil de IA

O pool é o mais temático do jogo: Fairies com equipamentos (Silver Bow and Arrow, Malevolent Nuzzler) e os seis terrenos com peso 48/2048 cada. O estilo observável é invocar fadas e equipá-las. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":true,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. A única alteração é `playsFieldSpells: true`: a amostra canônica contém Forest (`330`) ×2 e Yami (`335`) ×2, terrenos do próprio pool; a IA pode jogá-los quando as regras e a prioridade de ações existentes permitirem.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original. A dificuldade não modifica essas regras.

### Partida observada

Teste de integração com motor real e catálogo selado: seed `2`, pausa zero, jogador com os 14 monstros de menor ataque (até três cópias, 40 cartas), passando fases.

| Critério | Resultado |
|---|---|
| Início | `in_progress` |
| Ações recusadas / incidentes | 0 / 0 |
| Ações da CPU | 69 |
| Maior sequência da CPU num turno | 13 |
| Invocações / ataques | 5 / 11 |
| Retorno ao jogador | Sim, antes de 100 ações |
| Desfecho do motor | `decisive`, `P2`, `lp_depleted` |

Nenhuma rendição ou resultado artificial foi usado.

## Fontes e reprodução

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 20`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=20 --id=teana-2nd --difficulty=medium
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
