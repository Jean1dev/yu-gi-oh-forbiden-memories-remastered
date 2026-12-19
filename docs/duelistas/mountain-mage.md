# Mountain Mage

> Fonte de dados: `packages/data/data/duelists/mountain-mage.json` · Entrada no roster: `mountain-mage`

| Campo | Valor |
|---|---|
| Id no FM | 25 |
| Mão no original | 14 cartas (contexto histórico) |
| Dificuldade | `medium` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/mountain-mage.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Mountain Mage (id 25) é o mago elemental das montanhas no `duelistinfo`. É uma variante única e não foi agrupada com High Mage Atenza. A dificuldade `medium` segue o critério dos magos elementais: (1) a posição; (2) `HandSize = 14`, igual a Forest Mage e Meadow Mage; (3) o pool — Mountain (160/2048) e Dragon Capture Jar (120), com Punished Eagle, B. Dragon Jungle King e Curse of Dragon (2000–2100) em peso 32.

`medium` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 14` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #57 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura encapuzada de manto marrom-pedra com broche em asa, diante de picos nevados sob céu azul frio — tema do Mountain do seu pool. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Mountain Mage original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/mountain-mage.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

53 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `004` | Baby Dragon | Dragon 1200/700 | 24 |
| `007` | Winged Dragon #1 | Dragon 1400/1200 | 32 |
| `010` | Blackland Fire Dragon | Dragon 1500/800 | 32 |
| `013` | Tyhone | Winged Beast 1200/1400 | 32 |
| `031` | Koumori Dragon | Dragon 1500/1200 | 32 |
| `039` | Curse of Dragon | Dragon 2000/1500 | 32 |
| `045` | Oscillo Hero #2 | Thunder 1000/500 | 24 |
| `062` | Harpie Lady | Winged Beast 1300/1400 | 32 |
| `094` | Crawling Dragon | Dragon 1600/1400 | 32 |
| `117` | Spirit of the Books | Winged Beast 1400/1200 | 32 |
| `122` | Yamatano Dragon Scroll | Dragon 900/300 | 32 |
| `125` | Faith Bird | Winged Beast 1500/1100 | 32 |
| `168` | Darkfire Dragon | Dragon 1500/1250 | 64 |
| `186` | Fiend Refrection #2 | Winged Beast 1100/1400 | 32 |
| `272` | Mavelus | Winged Beast 1300/900 | 32 |
| `294` | Dragoness the Wicked Knight | Warrior 1200/900 | 64 |
| `296` | One-eyed Shield Dragon | Dragon 700/1300 | 32 |
| `298` | Wicked Dragon with the Ersatz Head | Dragon 900/900 | 32 |
| `300` | Kurama | Winged Beast 800/800 | 32 |
| `320` | Stop Defense | magica | 64 |
| `329` | Dragon Capture Jar | magica | 120 |
| `332` | Mountain | magica | 160 |
| `348` | Swords of Revealing Light | magica | 40 |
| `357` | Yamadron | Dragon 1600/1800 | 32 |
| `383` | Parrot Dragon | Dragon 2000/1300 | 32 |
| `424` | Sky Dragon | Dragon 1900/1800 | 32 |
| `425` | Thunder Dragon | Thunder 1600/1500 | 32 |
| `458` | Kaminari Attack | Thunder 1900/1400 | 32 |
| `459` | Tripwire Beast | Thunder 1200/1300 | 32 |
| `460` | Bolt Escargot | Thunder 1400/1500 | 32 |
| `461` | Bolt Penguin | Thunder 1100/800 | 32 |
| `462` | The Immortal of Thunder | Thunder 1500/1300 | 32 |
| `463` | Electric Snake | Thunder 800/900 | 32 |
| `464` | Wing Eagle | Winged Beast 1800/1500 | 32 |
| `465` | Punished Eagle | Winged Beast 2100/1800 | 32 |
| `466` | Skull Red Bird | Winged Beast 1550/1200 | 32 |
| `468` | Queen Bird | Winged Beast 1200/2000 | 32 |
| `491` | Peacock | Winged Beast 1700/1500 | 32 |
| `521` | Skullbird | Winged Beast 1900/1700 | 32 |
| `522` | Monstrous Bird | Winged Beast 2000/1900 | 32 |
| `538` | Niwatori | Winged Beast 900/800 | 32 |
| `552` | Winged Dragon #2 | Winged Beast 1200/1000 | 32 |
| `555` | Tyhone #2 | Dragon 1700/1900 | 32 |
| `561` | Lesser Dragon | Dragon 1200/1000 | 32 |
| `571` | B. Dragon Jungle King | Dragon 2100/1800 | 32 |
| `577` | Crow Goblin | Winged Beast 1850/1600 | 32 |
| `581` | Takuhee | Winged Beast 1450/1000 | 32 |
| `595` | Fiend Refrection #1 | Winged Beast 1300/1400 | 32 |
| `603` | Fairy Dragon | Dragon 1100/1200 | 32 |
| `604` | Obese Marmot of Nefariousness | Beast 750/800 | 64 |
| `610` | Electric Lizard | Thunder 850/800 | 32 |
| `636` | Blue-winged Crown | Winged Beast 1600/1200 | 32 |
| `691` | Revived of Serpent Night Dragon | ritual | 48 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 25 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Skullbird (1900) ×2, Peacock (1700) ×2, Blackland Fire Dragon (1500) ×1, e Mountain (`332`) ×3 entra como terreno. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `004` | Baby Dragon | Dragon 1200/700 |
| 2 | `007` | Winged Dragon #1 | Dragon 1400/1200 |
| 1 | `010` | Blackland Fire Dragon | Dragon 1500/800 |
| 1 | `013` | Tyhone | Winged Beast 1200/1400 |
| 2 | `117` | Spirit of the Books | Winged Beast 1400/1200 |
| 1 | `122` | Yamatano Dragon Scroll | Dragon 900/300 |
| 1 | `125` | Faith Bird | Winged Beast 1500/1100 |
| 1 | `272` | Mavelus | Winged Beast 1300/900 |
| 2 | `294` | Dragoness the Wicked Knight | Warrior 1200/900 |
| 1 | `298` | Wicked Dragon with the Ersatz Head | Dragon 900/900 |
| 2 | `320` | Stop Defense | magica |
| 3 | `329` | Dragon Capture Jar | magica |
| 3 | `332` | Mountain | magica |
| 1 | `348` | Swords of Revealing Light | magica |
| 2 | `461` | Bolt Penguin | Thunder 1100/800 |
| 1 | `462` | The Immortal of Thunder | Thunder 1500/1300 |
| 1 | `468` | Queen Bird | Winged Beast 1200/2000 |
| 2 | `491` | Peacock | Winged Beast 1700/1500 |
| 2 | `521` | Skullbird | Winged Beast 1900/1700 |
| 1 | `552` | Winged Dragon #2 | Winged Beast 1200/1000 |
| 2 | `581` | Takuhee | Winged Beast 1450/1000 |
| 1 | `603` | Fairy Dragon | Dragon 1100/1200 |
| 2 | `604` | Obese Marmot of Nefariousness | Beast 750/800 |
| 1 | `610` | Electric Lizard | Thunder 850/800 |
| 3 | `691` | Revived of Serpent Night Dragon | ritual |

28 monstros, 9 mágicas e 3 rituais, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (58 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `009` | Shadow Specter | 72 |
| `020` | Left Arm of the Forbidden One | 6 |
| `024` | Skull Servant | 72 |
| `058` | Kuriboh | 72 |
| `094` | Crawling Dragon | 10 |
| `111` | Doma The Angel of Silence | 10 |
| `112` | That Which Feeds on Life | 10 |
| `123` | Dark Plant | 72 |
| `146` | Temple of Skulls | 10 |
| `153` | Dokuroizo the Grim Reaper | 10 |
| `165` | The Judgement Hand | 12 |
| `167` | Ancient Jar | 74 |
| `192` | Key Mace | 74 |
| `234` | Beautiful Headhuntress | 12 |
| `241` | Dark Assailant | 12 |
| `289` | Change Slime | 74 |
| `332` | Mountain | 32 |
| `384` | Dark Rabbit | 12 |
| `387` | Mystic Lamp | 74 |
| `393` | Zone Eater | 74 |
| `396` | Ocubeam | 10 |
| `397` | Leghul | 74 |
| `398` | Ooguchi | 74 |
| `399` | Swordsman from a Foreign Land | 74 |
| `402` | Monster Eye | 74 |
| `408` | Giant Mech-soldier | 10 |
| `409` | Metal Dragon | 10 |
| `411` | Bat | 74 |
| `435` | Water Girl | 12 |
| `437` | Deepsea Shark | 10 |
| `439` | Bottom Dweller | 10 |
| `450` | Kappa Avenger | 12 |
| `458` | Kaminari Attack | 10 |
| `469` | Armed Ninja | 74 |
| `473` | Vermillion Sparrow | 10 |
| `475` | Sinister Serpent | 74 |
| `480` | Kuwagata α | 12 |
| `482` | Pragtical | 10 |
| `484` | Ameba | 72 |
| `487` | Flower Wolf | 10 |
| `502` | D. Human | 12 |
| `504` | Fungi of the Musk | 72 |
| `521` | Skullbird | 10 |
| `527` | Milus Radiant | 72 |
| `533` | Kwagar Hercules | 10 |
| `542` | Misairuzame | 10 |
| `547` | Griggle | 72 |
| `548` | Bone Mouse | 72 |
| `557` | Steel Ogre Grotto #1 | 10 |
| `558` | Pot the Trick | 72 |
| `570` | Trakadon | 12 |
| `580` | Patrol Robo | 12 |
| `618` | Warrior of Tradition | 10 |
| `635` | Queen's Double | 72 |
| `637` | Trent | 10 |
| `659` | Winged Trumpeter | 2 |
| `712` | Meteor Dragon | 6 |
| `714` | Firewing Pegasus | 2 |

### sa-pow (60 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `009` | Shadow Specter | 72 |
| `020` | Left Arm of the Forbidden One | 8 |
| `024` | Skull Servant | 72 |
| `058` | Kuriboh | 72 |
| `094` | Crawling Dragon | 12 |
| `111` | Doma The Angel of Silence | 12 |
| `112` | That Which Feeds on Life | 11 |
| `123` | Dark Plant | 72 |
| `146` | Temple of Skulls | 11 |
| `153` | Dokuroizo the Grim Reaper | 11 |
| `165` | The Judgement Hand | 11 |
| `167` | Ancient Jar | 72 |
| `192` | Key Mace | 72 |
| `234` | Beautiful Headhuntress | 11 |
| `241` | Dark Assailant | 11 |
| `289` | Change Slime | 72 |
| `332` | Mountain | 20 |
| `384` | Dark Rabbit | 11 |
| `387` | Mystic Lamp | 72 |
| `393` | Zone Eater | 72 |
| `396` | Ocubeam | 12 |
| `397` | Leghul | 72 |
| `398` | Ooguchi | 72 |
| `399` | Swordsman from a Foreign Land | 72 |
| `402` | Monster Eye | 72 |
| `408` | Giant Mech-soldier | 12 |
| `409` | Metal Dragon | 12 |
| `411` | Bat | 72 |
| `435` | Water Girl | 11 |
| `437` | Deepsea Shark | 12 |
| `439` | Bottom Dweller | 12 |
| `450` | Kappa Avenger | 11 |
| `458` | Kaminari Attack | 12 |
| `469` | Armed Ninja | 72 |
| `473` | Vermillion Sparrow | 12 |
| `475` | Sinister Serpent | 72 |
| `480` | Kuwagata α | 11 |
| `482` | Pragtical | 12 |
| `484` | Ameba | 70 |
| `487` | Flower Wolf | 12 |
| `502` | D. Human | 11 |
| `504` | Fungi of the Musk | 70 |
| `509` | Bracchio-raidus | 6 |
| `521` | Skullbird | 12 |
| `527` | Milus Radiant | 70 |
| `533` | Kwagar Hercules | 12 |
| `542` | Misairuzame | 12 |
| `547` | Griggle | 70 |
| `548` | Bone Mouse | 70 |
| `557` | Steel Ogre Grotto #1 | 12 |
| `558` | Pot the Trick | 70 |
| `570` | Trakadon | 11 |
| `580` | Patrol Robo | 11 |
| `618` | Warrior of Tradition | 11 |
| `635` | Queen's Double | 70 |
| `637` | Trent | 12 |
| `707` | Skull Knight | 6 |
| `712` | Meteor Dragon | 12 |
| `713` | Meteor B. Dragon | 2 |
| `714` | Firewing Pegasus | 6 |

### sa-tec (77 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `009` | Shadow Specter | 56 |
| `020` | Left Arm of the Forbidden One | 4 |
| `024` | Skull Servant | 56 |
| `058` | Kuriboh | 56 |
| `112` | That Which Feeds on Life | 8 |
| `123` | Dark Plant | 56 |
| `146` | Temple of Skulls | 8 |
| `153` | Dokuroizo the Grim Reaper | 8 |
| `165` | The Judgement Hand | 8 |
| `167` | Ancient Jar | 56 |
| `192` | Key Mace | 56 |
| `234` | Beautiful Headhuntress | 8 |
| `241` | Dark Assailant | 8 |
| `289` | Change Slime | 56 |
| `307` | Elf's Light | 18 |
| `308` | Beast Fangs | 18 |
| `309` | Steel Shell | 18 |
| `311` | Black Pendant | 18 |
| `312` | Silver Bow and Arrow | 18 |
| `323` | Book of Secret Arts | 20 |
| `327` | Follow Wind | 20 |
| `332` | Mountain | 36 |
| `336` | Dark Hole | 20 |
| `338` | Mooyan Curry | 36 |
| `339` | Red Medicine | 36 |
| `340` | Goblin's Secret Remedy | 36 |
| `341` | Soul of the Pure | 24 |
| `342` | Dian Keto the Cure Master | 10 |
| `345` | Final Flame | 18 |
| `350` | Dark-piercing Light | 36 |
| `384` | Dark Rabbit | 8 |
| `387` | Mystic Lamp | 56 |
| `393` | Zone Eater | 56 |
| `397` | Leghul | 56 |
| `398` | Ooguchi | 56 |
| `399` | Swordsman from a Foreign Land | 60 |
| `402` | Monster Eye | 60 |
| `411` | Bat | 60 |
| `435` | Water Girl | 8 |
| `450` | Kappa Avenger | 8 |
| `469` | Armed Ninja | 60 |
| `475` | Sinister Serpent | 60 |
| `480` | Kuwagata α | 8 |
| `484` | Ameba | 60 |
| `502` | D. Human | 8 |
| `504` | Fungi of the Musk | 60 |
| `527` | Milus Radiant | 60 |
| `547` | Griggle | 60 |
| `548` | Bone Mouse | 60 |
| `558` | Pot the Trick | 60 |
| `570` | Trakadon | 8 |
| `580` | Patrol Robo | 8 |
| `635` | Queen's Double | 60 |
| `655` | Cursebreaker | 18 |
| `659` | Winged Trumpeter | 12 |
| `665` | Curse of Millennium Shield | 8 |
| `666` | Yamadron Ritual | 8 |
| `671` | Zera Ritual | 8 |
| `673` | War-lion Ritual | 8 |
| `674` | Beastry Mirror Ritual | 8 |
| `676` | Commencement Dance | 8 |
| `677` | Hamburger Recipe | 8 |
| `678` | Revival of Sennen Genjin | 8 |
| `679` | Novox's Prayer | 8 |
| `680` | Curse of Tri-Horned Dragon | 8 |
| `681` | House of Adhesive Tape | 12 |
| `683` | Bear Trap | 16 |
| `690` | Fake Trap | 12 |
| `691` | Revived of Serpent Night Dragon | 8 |
| `692` | Turtle Oath | 8 |
| `693` | Contruct of Mask | 8 |
| `694` | Resurrection of Chakra | 8 |
| `695` | Puppet Ritual | 8 |
| `697` | Garma Sword Oath | 8 |
| `698` | Cosmo Queen's Prayer | 8 |
| `699` | Revival of Skeleton Rider | 8 |
| `700` | Fortress Whale's Oath | 8 |

## Comportamento e perfil de IA

O pool é temático de Dragon, Winged Beast e Thunder, com Mountain como terreno dominante. O estilo observável é jogar Mountain e atacar com dragões e aves reforçados. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":true,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. A única alteração é `playsFieldSpells: true`: a amostra canônica contém Mountain (`332`) ×3, um terreno do próprio pool; a IA pode jogá-lo quando as regras e a prioridade de ações existentes permitirem.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original; Revived of Serpent Night Dragon (ritual) fica inerte no motor atual. A dificuldade não modifica essas regras.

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

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 25`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=25 --id=mountain-mage --difficulty=medium
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
