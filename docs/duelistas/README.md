# Duelistas

Um documento por personagem NPC. Cada um explica **de onde vieram os dados**, **qual é o deck**,
**o que ele dropa** e **como ele joga** — o suficiente para revisar o duelista sem abrir o JSON e
para calibrar o perfil de IA sem adivinhar.

Adicionar um duelista é **edição de dados, nunca de código** (PRD `free-duel` F01). O caminho
completo está no skill [`duelist-builder`](../../.agents/skills/duelist-builder/SKILL.md).

## Cadeia de arquivos

```
sg4e/YGOFM-gamedata (fm-sqlite3.db)
        │  data:extract-fm-duelist --id=<id> --name="<Nome no FM>"
        ▼
packages/data/data/duelists/<id>.json     ← fonte por personagem (pools ponderados + escolhas de balanceamento)
        │  data:build-roster
        ▼
packages/data/data/roster.json            ← gerado; nunca editado à mão
        │  roster:validate
        ▼
seleção de oponente do Free Duel
```

## Por que o deck é derivado, e não copiado

O jogo original **não dá um deck fixo ao NPC**. Ele sorteia 40 cartas de um pool ponderado no
início de cada duelo: sorteia `0..2047`, percorre as entradas **em ordem de número de carta**
subtraindo cada peso até o total ficar negativo, e aceita a carta se ainda houver menos de três
cópias dela — repetindo até 40. Nosso contrato de roster (`DuelistSchema.deck`) exige as 40 cartas
concretas, então rodamos **o mesmo algoritmo** uma vez, com uma seed registrada
(`deckSeed`), e gravamos o resultado. Mesma distribuição do original, com a vantagem de o deck ser
revisável num diff.

A seed é uma escolha de balanceamento: qualquer valor produz uma amostra legítima do pool, e cada
documento registra por que aquela foi escolhida.

## Campos de `data/duelists/<id>.json`

| Campo | Origem | O quê |
|---|---|---|
| `id` | autorado | Slug usado nas rotas e no `roster.json` |
| `name` | extraído | Nome exibido |
| `fmDuelistId` | extraído | Id do duelista no jogo original — a chave da extração |
| `handSize` | extraído | Mão no original. **Registrado por fidelidade; o motor distribui mão fixa** |
| `difficulty` | autorado | `easy` / `medium` / `hard`, exibido antes da escolha |
| `portrait` | autorado | `duelists/<id>.png`, gerado em pixel art PS1 e versionado em `apps/web/public/duelists/` |
| `profile` | autorado | `{ strategy, parameters }` — semântica pertence a `packages/ai` |
| `deckSeed` | autorado | Seed da derivação |
| `deckPool` | extraído | Pool ponderado (peso em 2048) |
| `dropPools` | extraído | `common` ← BCD, `sa-pow` ← SAPow, `sa-tec` ← SATec |

`deckPool`/`dropPools` são sobrescritos a cada extração; todo o resto é preservado.

## Retratos

Cada duelista real precisa de retrato próprio. O `duelist-builder` gera duas variantes com
`imagegen`, escolhe a melhor após inspeção visual e grava o PNG em
`apps/web/public/duelists/<id>.png`. A composição é um busto central seguro para corte 4:3, em
pixel art de PS1, sem texto, logo, marca-d'água ou transparência. Arte de carta e placeholder não
contam como entrega; o fallback da UI existe apenas para arquivo ausente ou corrompido em runtime.

O documento do personagem registra a descrição específica usada no prompt e as referências
visuais consultadas. O `test-duelist`, que é uma fixture jogável e não um personagem do FM, é a
única exceção.

## Duelistas documentados

- [Teana](teana.md) — fácil, a primeira oponente do jogo
- [Jono](jono.md) — fácil, contraparte egípcia do Joey
- [Nitemare](nitemare.md) — difícil, chefe final com um pool composto só por monstros
- [Seto 3rd](seto-3rd.md) — difícil, terceiro encontro com Seto, monstros fortes e suporte de remoção
- [Forest Mage](forest-mage.md) — média, Mage Soldier que joga o próprio terreno `Forest`
- [Meadow Mage](meadow-mage.md) — média, id 29, Warrior/Beast-Warrior com suporte de Sogen
- [High Mage Atenza](high-mage-atenza.md) — difícil, id 26, guardião das montanhas com dragões e Mountain
- [Guardian Neku](guardian-neku.md) — difícil, id 34, guardião do trecho final com Fiends, Skull Knight e Yami
- [Simon Muran](simon-muran.md) — fácil, id 1, o primeiro adversário do jogo, Sparks e monstros de 250–500 ATK
- [Villager1](villager1.md) — fácil, id 4, aldeão inicial com monstros fracos de 250–400 ATK
- [Villager2](villager2.md) — fácil, id 5, aldeão com pool largo de Zombies e Aquas e Final Flame
- [Villager3](villager3.md) — fácil, id 6, aldeão com pool largo de Aquas e Red Medicine
- [Seto](seto.md) — média, id 7, primeiro encontro com Seto, Gaia e La Jinn
- [Heishin](heishin.md) — difícil, id 8, o duelo de abertura que o jogador não deve vencer, com Exodia e dragões
- [Rex Raptor](rex-raptor.md) — média, id 9, Wasteland e Raise Body Heat, com monstros de 600–750 ATK
- [Weevil Underwood](weevil-underwood.md) — média, id 10, Insects e Forest, Killer Needle e Jirai Gumo
- [Mai Valentine](mai-valentine.md) — média, id 11, Harpie Lady e Elegant Egotist, Winged Beasts
- [Bandit Keith](bandit-keith.md) — média, id 12, Machines e Zombies, Metalmorph e Zoa
- [Shadi](shadi.md) — média, id 13, Aquas de baixo ATK com Umi
- [Yami Bakura](yami-bakura.md) — média, id 14, Spellcasters e Fairies com Spellbinding Circle
- [Pegasus](pegasus.md) — difícil, id 15, Raigeki, armadilhas e Bickuribox
- [Isis](isis.md) — difícil, id 16, Aquas, Umi e Swords of Revealing Light
- [Kaiba](kaiba.md) — difícil, id 17, Blue-eyes White Dragon e Crush Card
- [Mage Soldier](mage-soldier.md) — média, id 18, Fiends e Aquas com Jirai Gumo
- [Jono 2nd](jono-2nd.md) — média, id 19, Red-eyes B. Dragon e Warriors de 1800 ATK
- [Teana 2nd](teana-2nd.md) — média, id 20, Fairies com Gyakutenno Megami e equipamentos
- [Ocean Mage](ocean-mage.md) — média, id 21, Aquas e Fish com Umi
- [High Mage Secmeton](high-mage-secmeton.md) — difícil, id 22, guardião do oceano com Crab Turtle, Suijin e Umi
- [High Mage Anubisius](high-mage-anubisius.md) — difícil, id 24, guardião da floresta com Great Moth e Forest
- [Mountain Mage](mountain-mage.md) — média, id 25, Dragons e Winged Beasts com Mountain
- [Desert Mage](desert-mage.md) — média, id 27, Zombies, Rocks e Dinosaurs com Wasteland
- [High Mage Martis](high-mage-martis.md) — difícil, id 28, guardião do deserto com Zoa, Summoned Skull e Wasteland
- [High Mage Kepura](high-mage-kepura.md) — difícil, id 30, guardião dos campos com Gate Guardian, B. Skull Dragon e Sogen
- [Labyrinth Mage](labyrinth-mage.md) — difícil, id 31, Stain Storm, armadilhas, Labyrinth Tank e Gate Guardian
- [Seto 2nd](seto-2nd.md) — difícil, id 32, segundo encontro com Seto, magias de remoção e Gate Guardian
- [Guardian Sebek](guardian-sebek.md) — difícil, id 33, guardião do trecho final com Metalzoa e Machine Conversion Factory
- [Heishin 2nd](heishin-2nd.md) — difícil, id 35, segundo encontro com Heishin, Megamorph, Raigeki e Exodia
- [DarkNite](darknite.md) — difícil, id 37, todos os terrenos, armadilhas e dragões de elite
- [Duel Master K](duel-master-k.md) — fácil, id 39, duelista extra com o mesmo pool de Simon Muran
