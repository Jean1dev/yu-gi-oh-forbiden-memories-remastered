# Villager1

> Fonte de dados: `packages/data/data/duelists/villager1.json` · Entrada no roster: `villager1`

| Campo | Valor |
|---|---|
| Id no FM | 4 |
| Mão no original | 5 cartas (contexto histórico) |
| Dificuldade | `easy` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/villager1.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Villager1 (id 4) é o primeiro dos três aldeões do `duelistinfo`, listados logo depois de Simon Muran, Teana e Jono. É uma variante única e não foi agrupada com Villager2/Villager3, que têm pools próprios e bem maiores. A dificuldade `easy` segue: (1) a posição no início da progressão; (2) `HandSize = 5`, o mínimo do dump; (3) a força do pool — 27 cartas, quase todas de 250–300 ATK com pesos iguais (160/2048), e o monstro mais forte, Muka Muka, tem só 600 ATK e peso 2.

`easy` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 5` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #36 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de capuz simples, manto marrom-terra e broche de folha, diante de casas de vilarejo sob um céu de fim de tarde, com halo âmbar discreto. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Villager1 original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/villager1.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

27 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `024` | Skull Servant | Zombie 300/200 | 160 |
| `058` | Kuriboh | Fiend 300/200 | 160 |
| `167` | Ancient Jar | Rock 400/200 | 120 |
| `339` | Red Medicine | magica | 64 |
| `350` | Dark-piercing Light | magica | 120 |
| `393` | Zone Eater | Aqua 250/200 | 160 |
| `394` | Steel Scorpion | Machine 250/300 | 160 |
| `395` | Dancing Elf | Fairy 300/200 | 160 |
| `398` | Ooguchi | Aqua 300/250 | 160 |
| `399` | Swordsman from a Foreign Land | Warrior 250/250 | 160 |
| `402` | Monster Eye | Fiend 250/300 | 120 |
| `469` | Armed Ninja | Warrior 300/300 | 120 |
| `475` | Sinister Serpent | Reptile 300/250 | 120 |
| `484` | Ameba | Aqua 300/350 | 2 |
| `485` | Korogashi | Insect 550/400 | 2 |
| `488` | Rainbow Flower | Plant 400/500 | 2 |
| `499` | Kattapillar | Insect 250/300 | 120 |
| `504` | Fungi of the Musk | Fiend 400/300 | 2 |
| `516` | Muka Muka | Rock 600/300 | 2 |
| `527` | Milus Radiant | Beast 300/250 | 120 |
| `541` | Hane-Hane | Beast 450/500 | 2 |
| `547` | Griggle | Plant 350/300 | 2 |
| `548` | Bone Mouse | Zombie 400/300 | 2 |
| `558` | Pot the Trick | Rock 400/400 | 2 |
| `563` | Wretched Ghost of the Attic | Fiend 550/400 | 2 |
| `635` | Queen's Double | Warrior 350/300 | 2 |
| `644` | Flame Viper | Pyro 400/450 | 2 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 16 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Ancient Jar (400) ×3, Pot the Trick (400) ×1, Griggle (350) ×1. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 3 | `024` | Skull Servant | Zombie 300/200 |
| 2 | `058` | Kuriboh | Fiend 300/200 |
| 3 | `167` | Ancient Jar | Rock 400/200 |
| 2 | `339` | Red Medicine | magica |
| 3 | `350` | Dark-piercing Light | magica |
| 3 | `393` | Zone Eater | Aqua 250/200 |
| 3 | `394` | Steel Scorpion | Machine 250/300 |
| 3 | `395` | Dancing Elf | Fairy 300/200 |
| 1 | `398` | Ooguchi | Aqua 300/250 |
| 3 | `399` | Swordsman from a Foreign Land | Warrior 250/250 |
| 3 | `402` | Monster Eye | Fiend 250/300 |
| 3 | `469` | Armed Ninja | Warrior 300/300 |
| 3 | `499` | Kattapillar | Insect 250/300 |
| 3 | `527` | Milus Radiant | Beast 300/250 |
| 1 | `547` | Griggle | Plant 350/300 |
| 1 | `558` | Pot the Trick | Rock 400/400 |

35 monstros e 5 mágicas, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (35 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `009` | Shadow Specter | 76 |
| `020` | Left Arm of the Forbidden One | 6 |
| `024` | Skull Servant | 76 |
| `058` | Kuriboh | 76 |
| `123` | Dark Plant | 76 |
| `167` | Ancient Jar | 76 |
| `192` | Key Mace | 76 |
| `289` | Change Slime | 76 |
| `307` | Elf's Light | 18 |
| `323` | Book of Secret Arts | 18 |
| `332` | Mountain | 35 |
| `338` | Mooyan Curry | 35 |
| `339` | Red Medicine | 35 |
| `345` | Final Flame | 18 |
| `350` | Dark-piercing Light | 35 |
| `387` | Mystic Lamp | 76 |
| `393` | Zone Eater | 76 |
| `395` | Dancing Elf | 75 |
| `397` | Leghul | 75 |
| `398` | Ooguchi | 75 |
| `399` | Swordsman from a Foreign Land | 75 |
| `402` | Monster Eye | 75 |
| `411` | Bat | 75 |
| `469` | Armed Ninja | 75 |
| `475` | Sinister Serpent | 75 |
| `484` | Ameba | 75 |
| `504` | Fungi of the Musk | 72 |
| `527` | Milus Radiant | 72 |
| `547` | Griggle | 72 |
| `548` | Bone Mouse | 72 |
| `558` | Pot the Trick | 72 |
| `635` | Queen's Double | 75 |
| `655` | Cursebreaker | 18 |
| `681` | House of Adhesive Tape | 18 |
| `690` | Fake Trap | 18 |

### sa-pow (43 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `009` | Shadow Specter | 74 |
| `020` | Left Arm of the Forbidden One | 6 |
| `024` | Skull Servant | 74 |
| `058` | Kuriboh | 74 |
| `112` | That Which Feeds on Life | 12 |
| `123` | Dark Plant | 74 |
| `146` | Temple of Skulls | 12 |
| `153` | Dokuroizo the Grim Reaper | 12 |
| `165` | The Judgement Hand | 12 |
| `167` | Ancient Jar | 74 |
| `192` | Key Mace | 74 |
| `234` | Beautiful Headhuntress | 12 |
| `241` | Dark Assailant | 12 |
| `289` | Change Slime | 74 |
| `307` | Elf's Light | 16 |
| `332` | Mountain | 32 |
| `338` | Mooyan Curry | 32 |
| `387` | Mystic Lamp | 74 |
| `393` | Zone Eater | 74 |
| `395` | Dancing Elf | 74 |
| `397` | Leghul | 74 |
| `398` | Ooguchi | 74 |
| `399` | Swordsman from a Foreign Land | 74 |
| `402` | Monster Eye | 74 |
| `411` | Bat | 74 |
| `435` | Water Girl | 12 |
| `450` | Kappa Avenger | 12 |
| `469` | Armed Ninja | 74 |
| `475` | Sinister Serpent | 74 |
| `480` | Kuwagata α | 12 |
| `484` | Ameba | 74 |
| `502` | D. Human | 12 |
| `504` | Fungi of the Musk | 74 |
| `527` | Milus Radiant | 74 |
| `547` | Griggle | 74 |
| `548` | Bone Mouse | 74 |
| `558` | Pot the Trick | 74 |
| `570` | Trakadon | 10 |
| `580` | Patrol Robo | 8 |
| `635` | Queen's Double | 74 |
| `655` | Cursebreaker | 16 |
| `681` | House of Adhesive Tape | 16 |
| `690` | Fake Trap | 16 |

### sa-tec (61 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `009` | Shadow Specter | 60 |
| `020` | Left Arm of the Forbidden One | 6 |
| `024` | Skull Servant | 60 |
| `058` | Kuriboh | 60 |
| `123` | Dark Plant | 60 |
| `167` | Ancient Jar | 60 |
| `192` | Key Mace | 60 |
| `289` | Change Slime | 60 |
| `307` | Elf's Light | 16 |
| `308` | Beast Fangs | 16 |
| `309` | Steel Shell | 16 |
| `311` | Black Pendant | 16 |
| `312` | Silver Bow and Arrow | 16 |
| `323` | Book of Secret Arts | 16 |
| `327` | Follow Wind | 16 |
| `332` | Mountain | 32 |
| `336` | Dark Hole | 18 |
| `338` | Mooyan Curry | 32 |
| `339` | Red Medicine | 32 |
| `340` | Goblin's Secret Remedy | 32 |
| `345` | Final Flame | 18 |
| `350` | Dark-piercing Light | 32 |
| `387` | Mystic Lamp | 60 |
| `393` | Zone Eater | 60 |
| `395` | Dancing Elf | 60 |
| `397` | Leghul | 60 |
| `398` | Ooguchi | 60 |
| `399` | Swordsman from a Foreign Land | 60 |
| `402` | Monster Eye | 60 |
| `411` | Bat | 60 |
| `469` | Armed Ninja | 60 |
| `475` | Sinister Serpent | 60 |
| `484` | Ameba | 60 |
| `504` | Fungi of the Musk | 60 |
| `527` | Milus Radiant | 60 |
| `547` | Griggle | 60 |
| `548` | Bone Mouse | 60 |
| `558` | Pot the Trick | 60 |
| `635` | Queen's Double | 60 |
| `655` | Cursebreaker | 20 |
| `665` | Curse of Millennium Shield | 12 |
| `666` | Yamadron Ritual | 12 |
| `671` | Zera Ritual | 12 |
| `673` | War-lion Ritual | 12 |
| `674` | Beastry Mirror Ritual | 12 |
| `676` | Commencement Dance | 12 |
| `677` | Hamburger Recipe | 12 |
| `678` | Revival of Sennen Genjin | 12 |
| `679` | Novox's Prayer | 12 |
| `680` | Curse of Tri-Horned Dragon | 12 |
| `681` | House of Adhesive Tape | 24 |
| `690` | Fake Trap | 22 |
| `691` | Revived of Serpent Night Dragon | 12 |
| `692` | Turtle Oath | 12 |
| `693` | Contruct of Mask | 12 |
| `694` | Resurrection of Chakra | 12 |
| `695` | Puppet Ritual | 12 |
| `697` | Garma Sword Oath | 12 |
| `698` | Cosmo Queen's Prayer | 12 |
| `699` | Revival of Skeleton Rider | 12 |
| `700` | Fortress Whale's Oath | 12 |

## Comportamento e perfil de IA

O pool é plano e fraco: Skull Servant, Kuriboh, Zone Eater, Steel Scorpion e afins com o mesmo peso, mais Red Medicine e Dark-piercing Light como magias. Não há terreno nem fusão especial; o estilo observável é invocar o que houver e trocar golpes. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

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
| Ações da CPU | 150 |
| Maior sequência da CPU num turno | 13 |
| Invocações / ataques | 5 / 28 |
| Retorno ao jogador | Sim, antes de 100 ações |
| Desfecho do motor | `decisive`, `P2`, `lp_depleted` |

Nenhuma rendição ou resultado artificial foi usado.

## Fontes e reprodução

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 4`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=4 --id=villager1 --difficulty=easy
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
