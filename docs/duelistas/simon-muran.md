# Simon Muran

> Fonte de dados: `packages/data/data/duelists/simon-muran.json` · Entrada no roster: `simon-muran`

| Campo | Valor |
|---|---|
| Id no FM | 1 |
| Mão no original | 5 cartas (contexto histórico) |
| Dificuldade | `easy` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/simon-muran.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Simon Muran é o primeiro duelista do `duelistinfo` (id 1): o mentor do príncipe, que abre o tutorial da campanha original, antes de Teana e Jono. É uma variante única e não foi agrupada com Duel Master K (id 39), que no dump compartilha exatamente o mesmo pool de deck. A dificuldade `easy` segue três sinais objetivos: (1) é o primeiro encontro da progressão; (2) `HandSize = 5`, o menor valor do dump, igual a Teana e Jono; (3) o pool é o mais fraco do jogo — o monstro mais forte com peso relevante é Shadow Specter (500 ATK, peso 72), e Exodia the Forbidden aparece com peso 1/2048.

`easy` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 5` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #35 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de turbante e manto azul diante de um halo dourado, num vilarejo de casas de adobe ao entardecer, com um broche em forma de ankh no peito — tema de mentor do palácio egípcio. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Simon Muran original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/simon-muran.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

32 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `009` | Shadow Specter | Zombie 500/200 | 72 |
| `017` | Right Leg of the Forbidden One | Spellcaster 200/300 | 1 |
| `018` | Left Leg of the Forbidden One | Spellcaster 200/300 | 1 |
| `019` | Right Arm of the Forbidden One | Spellcaster 200/300 | 1 |
| `020` | Left Arm of the Forbidden One | Spellcaster 200/300 | 1 |
| `021` | Exodia the Forbidden | Spellcaster 1000/1000 | 1 |
| `024` | Skull Servant | Zombie 300/200 | 72 |
| `058` | Kuriboh | Fiend 300/200 | 72 |
| `123` | Dark Plant | Plant 300/400 | 72 |
| `167` | Ancient Jar | Rock 400/200 | 80 |
| `192` | Key Mace | Fairy 400/300 | 72 |
| `289` | Change Slime | Aqua 400/300 | 72 |
| `338` | Mooyan Curry | magica | 48 |
| `343` | Sparks | magica | 100 |
| `387` | Mystic Lamp | Spellcaster 400/300 | 72 |
| `394` | Steel Scorpion | Machine 250/300 | 80 |
| `395` | Dancing Elf | Fairy 300/200 | 72 |
| `397` | Leghul | Insect 300/350 | 70 |
| `398` | Ooguchi | Aqua 300/250 | 80 |
| `399` | Swordsman from a Foreign Land | Warrior 250/250 | 70 |
| `402` | Monster Eye | Fiend 250/300 | 80 |
| `411` | Bat | Machine 300/350 | 80 |
| `428` | Magician of Faith | Spellcaster 300/400 | 75 |
| `469` | Armed Ninja | Warrior 300/300 | 80 |
| `475` | Sinister Serpent | Reptile 300/250 | 80 |
| `484` | Ameba | Aqua 300/350 | 80 |
| `499` | Kattapillar | Insect 250/300 | 80 |
| `504` | Fungi of the Musk | Fiend 400/300 | 72 |
| `527` | Milus Radiant | Beast 300/250 | 80 |
| `547` | Griggle | Plant 350/300 | 80 |
| `548` | Bone Mouse | Zombie 400/300 | 72 |
| `635` | Queen's Double | Warrior 350/300 | 80 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 19 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Shadow Specter (500) ×3, Ancient Jar (400) ×2, Bone Mouse (400) ×3. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 3 | `009` | Shadow Specter | Zombie 500/200 |
| 2 | `024` | Skull Servant | Zombie 300/200 |
| 2 | `123` | Dark Plant | Plant 300/400 |
| 2 | `167` | Ancient Jar | Rock 400/200 |
| 2 | `289` | Change Slime | Aqua 400/300 |
| 1 | `343` | Sparks | magica |
| 2 | `387` | Mystic Lamp | Spellcaster 400/300 |
| 3 | `394` | Steel Scorpion | Machine 250/300 |
| 3 | `397` | Leghul | Insect 300/350 |
| 2 | `398` | Ooguchi | Aqua 300/250 |
| 2 | `411` | Bat | Machine 300/350 |
| 1 | `428` | Magician of Faith | Spellcaster 300/400 |
| 2 | `475` | Sinister Serpent | Reptile 300/250 |
| 3 | `484` | Ameba | Aqua 300/350 |
| 1 | `499` | Kattapillar | Insect 250/300 |
| 2 | `527` | Milus Radiant | Beast 300/250 |
| 1 | `547` | Griggle | Plant 350/300 |
| 3 | `548` | Bone Mouse | Zombie 400/300 |
| 3 | `635` | Queen's Double | Warrior 350/300 |

39 monstros e 1 mágica, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (43 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `009` | Shadow Specter | 98 |
| `016` | Time Wizard | 57 |
| `019` | Right Arm of the Forbidden One | 6 |
| `024` | Skull Servant | 29 |
| `047` | Torike | 29 |
| `048` | Sangan | 29 |
| `058` | Kuriboh | 30 |
| `102` | Mask of Darkness | 14 |
| `105` | Tomozaurus | 57 |
| `123` | Dark Plant | 57 |
| `130` | Weather Control | 57 |
| `137` | Mystery Hand | 57 |
| `167` | Ancient Jar | 56 |
| `192` | Key Mace | 56 |
| `197` | Mech Mole Zombie | 56 |
| `202` | Air Marmot of Nefariousness | 56 |
| `237` | Haniwa | 56 |
| `238` | Yashinoki | 14 |
| `289` | Change Slime | 56 |
| `301` | Legendary Sword | 20 |
| `333` | Sogen | 40 |
| `387` | Mystic Lamp | 56 |
| `397` | Leghul | 56 |
| `402` | Monster Eye | 56 |
| `410` | Mechanical Spider | 56 |
| `411` | Bat | 56 |
| `422` | Jinzo #7 | 56 |
| `436` | White Dolphin | 56 |
| `444` | Turu-Purun | 56 |
| `469` | Armed Ninja | 56 |
| `484` | Ameba | 56 |
| `485` | Korogashi | 56 |
| `488` | Rainbow Flower | 56 |
| `504` | Fungi of the Musk | 56 |
| `516` | Muka Muka | 56 |
| `547` | Griggle | 56 |
| `548` | Bone Mouse | 56 |
| `558` | Pot the Trick | 56 |
| `563` | Wretched Ghost of the Attic | 56 |
| `635` | Queen's Double | 56 |
| `677` | Hamburger Recipe | 18 |
| `681` | House of Adhesive Tape | 18 |
| `690` | Fake Trap | 18 |

### sa-pow (47 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 27 |
| `009` | Shadow Specter | 90 |
| `010` | Blackland Fire Dragon | 30 |
| `016` | Time Wizard | 60 |
| `019` | Right Arm of the Forbidden One | 6 |
| `024` | Skull Servant | 27 |
| `025` | Horn Imp | 27 |
| `030` | Zombie Warrior | 27 |
| `041` | Celtic Guardian | 27 |
| `046` | Griffore | 27 |
| `047` | Torike | 27 |
| `048` | Sangan | 27 |
| `058` | Kuriboh | 30 |
| `059` | Mammoth Graveyard | 27 |
| `065` | Silver Fang | 27 |
| `105` | Tomozaurus | 52 |
| `123` | Dark Plant | 52 |
| `130` | Weather Control | 52 |
| `137` | Mystery Hand | 52 |
| `167` | Ancient Jar | 52 |
| `192` | Key Mace | 52 |
| `197` | Mech Mole Zombie | 52 |
| `202` | Air Marmot of Nefariousness | 52 |
| `237` | Haniwa | 52 |
| `238` | Yashinoki | 12 |
| `289` | Change Slime | 52 |
| `333` | Sogen | 40 |
| `381` | Toon Alligator | 2 |
| `387` | Mystic Lamp | 52 |
| `397` | Leghul | 52 |
| `402` | Monster Eye | 52 |
| `410` | Mechanical Spider | 52 |
| `411` | Bat | 52 |
| `422` | Jinzo #7 | 52 |
| `436` | White Dolphin | 52 |
| `444` | Turu-Purun | 52 |
| `469` | Armed Ninja | 52 |
| `484` | Ameba | 52 |
| `485` | Korogashi | 52 |
| `488` | Rainbow Flower | 52 |
| `504` | Fungi of the Musk | 52 |
| `516` | Muka Muka | 52 |
| `547` | Griggle | 52 |
| `548` | Bone Mouse | 52 |
| `558` | Pot the Trick | 52 |
| `563` | Wretched Ghost of the Attic | 52 |
| `635` | Queen's Double | 52 |

### sa-tec (49 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `009` | Shadow Specter | 92 |
| `016` | Time Wizard | 54 |
| `019` | Right Arm of the Forbidden One | 6 |
| `024` | Skull Servant | 27 |
| `047` | Torike | 27 |
| `048` | Sangan | 27 |
| `058` | Kuriboh | 27 |
| `102` | Mask of Darkness | 12 |
| `105` | Tomozaurus | 53 |
| `123` | Dark Plant | 53 |
| `130` | Weather Control | 53 |
| `137` | Mystery Hand | 53 |
| `167` | Ancient Jar | 52 |
| `192` | Key Mace | 52 |
| `197` | Mech Mole Zombie | 52 |
| `202` | Air Marmot of Nefariousness | 52 |
| `237` | Haniwa | 52 |
| `238` | Yashinoki | 12 |
| `289` | Change Slime | 52 |
| `301` | Legendary Sword | 20 |
| `313` | Horn of Light | 20 |
| `314` | Horn of the Unicorn | 20 |
| `333` | Sogen | 36 |
| `336` | Dark Hole | 20 |
| `349` | Spellbinding Circle | 36 |
| `387` | Mystic Lamp | 52 |
| `397` | Leghul | 52 |
| `402` | Monster Eye | 52 |
| `410` | Mechanical Spider | 52 |
| `411` | Bat | 52 |
| `422` | Jinzo #7 | 52 |
| `436` | White Dolphin | 52 |
| `444` | Turu-Purun | 52 |
| `469` | Armed Ninja | 52 |
| `484` | Ameba | 52 |
| `485` | Korogashi | 52 |
| `488` | Rainbow Flower | 52 |
| `504` | Fungi of the Musk | 52 |
| `516` | Muka Muka | 52 |
| `547` | Griggle | 52 |
| `548` | Bone Mouse | 52 |
| `558` | Pot the Trick | 52 |
| `563` | Wretched Ghost of the Attic | 52 |
| `635` | Queen's Double | 52 |
| `676` | Commencement Dance | 20 |
| `677` | Hamburger Recipe | 20 |
| `681` | House of Adhesive Tape | 20 |
| `682` | Eatgaboon | 20 |
| `690` | Fake Trap | 20 |

## Comportamento e perfil de IA

O pool é uma mistura ampla de Aqua, Warrior, Fiend e Zombie de 250–500 ATK, com Sparks como magia mais pesada (100/2048) e nenhum terreno. Não há combo ou condição de vitória a explorar além de trocar monstros fracos e queimar pontos com Sparks. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":false,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. `playsFieldSpells: false` também é o default e é coerente com a amostra canônica, que não contém nenhum terreno.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original. A dificuldade não modifica essas regras.

### Partida observada

Teste de integração com motor real e catálogo selado: seed `2`, pausa zero, jogador com os 14 monstros de menor ataque (até três cópias, 40 cartas), passando fases.

| Critério | Resultado |
|---|---|
| Início | `in_progress` |
| Ações recusadas / incidentes | 0 / 0 |
| Ações da CPU | 123 |
| Maior sequência da CPU num turno | 12 |
| Invocações / ataques | 5 / 22 |
| Retorno ao jogador | Sim, antes de 100 ações |
| Desfecho do motor | `decisive`, `P2`, `lp_depleted` |

Nenhuma rendição ou resultado artificial foi usado.

## Fontes e reprodução

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 1`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=1 --id=simon-muran --difficulty=easy
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
