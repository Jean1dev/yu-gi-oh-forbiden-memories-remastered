# Mai Valentine

> Fonte de dados: `packages/data/data/duelists/mai-valentine.json` · Entrada no roster: `mai-valentine`

| Campo | Valor |
|---|---|
| Id no FM | 11 |
| Mão no original | 10 cartas (contexto histórico) |
| Dificuldade | `medium` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/mai-valentine.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Mai Valentine (id 11) segue Weevil no `duelistinfo`. É uma variante única. A dificuldade `medium` segue: (1) a posição no meio do torneio da campanha moderna; (2) `HandSize = 10`; (3) o pool — 120 cartas dominadas por Winged Beast, com Harpie Lady (1300) e Elegant Egotist entre as mais pesadas (80/2048) e picos como Harpie Lady Sisters (1950), Dark Elf e Harpie's Pet Dragon (2000) em peso baixo.

`medium` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 10` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #43 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de cabelo longo na sombra, manto lilás com broche em coração, diante de um céu de pôr do sol em dégradé rosa, com halo dourado-claro. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Mai Valentine original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/mai-valentine.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

120 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `002` | Mystical Elf | Spellcaster 800/2000 | 8 |
| `006` | Feral Imp | Fiend 1300/1400 | 16 |
| `007` | Winged Dragon #1 | Dragon 1400/1200 | 20 |
| `013` | Tyhone | Winged Beast 1200/1400 | 64 |
| `026` | Battle Ox | Beast-Warrior 1700/1000 | 16 |
| `027` | Beaver Warrior | Beast-Warrior 1200/1500 | 16 |
| `031` | Koumori Dragon | Dragon 1500/1200 | 16 |
| `032` | Two-headed King Rex | Dinosaur 1600/1200 | 8 |
| `036` | The Snake Hair | Zombie 1500/1200 | 16 |
| `041` | Celtic Guardian | Warrior 1400/1200 | 20 |
| `043` | Karbonala Warrior | Warrior 1500/1200 | 16 |
| `044` | Rogue Doll | Spellcaster 1600/1000 | 20 |
| `046` | Griffore | Beast 1200/1500 | 16 |
| `049` | Big Insect | Insect 1200/1500 | 16 |
| `051` | Armored Lizard | Reptile 1500/1200 | 16 |
| `054` | Gokibore | Insect 1200/1400 | 20 |
| `055` | Giant Flea | Insect 1500/1200 | 16 |
| `060` | Great White | Fish 1600/800 | 8 |
| `062` | Harpie Lady | Winged Beast 1300/1400 | 80 |
| `063` | Harpie Lady Sisters | Winged Beast 1950/2100 | 2 |
| `064` | Tiger Axe | Beast-Warrior 1300/1100 | 8 |
| `066` | Kojikocy | Warrior 1500/1200 | 16 |
| `070` | Fiend Kraken | Aqua 1200/1400 | 20 |
| `071` | Jellyfish | Aqua 1200/1500 | 16 |
| `077` | Grappler | Reptile 1300/1200 | 16 |
| `081` | Crawling Dragon #2 | Dinosaur 1600/1200 | 8 |
| `095` | Crass Clown | Fiend 1350/1400 | 12 |
| `115` | Kamion Wizard | Spellcaster 1300/1100 | 8 |
| `117` | Spirit of the Books | Winged Beast 1400/1200 | 64 |
| `121` | Sleeping Lion | Beast 700/1700 | 8 |
| `125` | Faith Bird | Winged Beast 1500/1100 | 64 |
| `136` | Witty Phantom | Fiend 1400/1300 | 16 |
| `149` | Lord of the Lamp | Fiend 1400/1200 | 16 |
| `151` | Rhaimundos of the Red Sword | Warrior 1200/1300 | 16 |
| `163` | Lisark | Beast 1300/1300 | 16 |
| `166` | Mysterious Puppeteer | Warrior 1000/1500 | 16 |
| `168` | Darkfire Dragon | Dragon 1500/1250 | 12 |
| `170` | Spirit of the Harp | Fairy 800/2000 | 8 |
| `186` | Fiend Refrection #2 | Winged Beast 1100/1400 | 48 |
| `193` | Turtle Tiger | Aqua 1000/1500 | 16 |
| `194` | Terra the Terrible | Fiend 1200/1300 | 16 |
| `207` | Droll Bird | Winged Beast 600/500 | 1 |
| `216` | Dryad | Spellcaster 1200/1400 | 16 |
| `230` | Rare Fish | Fish 1500/1200 | 16 |
| `233` | Dark Titan of Terror | Fiend 1300/1100 | 8 |
| `234` | Beautiful Headhuntress | Warrior 1600/800 | 8 |
| `241` | Dark Assailant | Zombie 1200/1200 | 8 |
| `249` | Water Omotics | Aqua 1400/1200 | 16 |
| `255` | Prevent Rat | Beast 500/2000 | 16 |
| `272` | Mavelus | Winged Beast 1300/900 | 1 |
| `275` | Ground Attacker Bugroth | Machine 1500/1000 | 16 |
| `281` | Mystic Clown | Fiend 1500/1000 | 16 |
| `287` | Ogre of the Black Shadow | Beast-Warrior 1200/1400 | 16 |
| `297` | Cyber Soldier of Darkworld | Machine 1400/1200 | 16 |
| `300` | Kurama | Winged Beast 800/800 | 1 |
| `316` | Electro-whip | equipamento | 20 |
| `317` | Cyber Shield | equipamento | 20 |
| `318` | Elegant Egotist | equipamento | 80 |
| `321` | Malevolent Nuzzler | equipamento | 20 |
| `332` | Mountain | magica | 20 |
| `336` | Dark Hole | magica | 20 |
| `340` | Goblin's Secret Remedy | magica | 20 |
| `349` | Spellbinding Circle | magica | 20 |
| `351` | Yaranzo | Zombie 1300/1500 | 8 |
| `352` | Kanan the Swordmistress | Warrior 1400/1400 | 8 |
| `353` | Takriminos | Sea Serpent 1500/1200 | 16 |
| `363` | Fairy's Gift | Spellcaster 1400/1000 | 8 |
| `377` | Ryu-kishin Powered | Fiend 1600/1200 | 8 |
| `379` | La Jinn the Mystical Genie | Fiend 1800/1000 | 8 |
| `381` | Toon Alligator | Reptile 800/1600 | 8 |
| `384` | Dark Rabbit | Beast 1100/1500 | 16 |
| `386` | Harpie's Pet Dragon | Dragon 2000/2500 | 1 |
| `412` | Giga-tech Wolf | Machine 1200/1400 | 16 |
| `415` | Mechanicalchacer | Machine 1850/800 | 20 |
| `416` | Blocker | Machine 850/1800 | 20 |
| `418` | Golgoil | Machine 900/1600 | 16 |
| `430` | Water Magician | Spellcaster 1400/1000 | 8 |
| `433` | Ancient Elf | Spellcaster 1450/1200 | 20 |
| `440` | 7 Colored Fish | Fish 1800/800 | 16 |
| `447` | Giant Red Seasnake | Aqua 1800/800 | 16 |
| `454` | Destroyer Golem | Rock 1500/1000 | 16 |
| `456` | Minomushi Warrior | Warrior 1300/1200 | 16 |
| `459` | Tripwire Beast | Thunder 1200/1300 | 16 |
| `462` | The Immortal of Thunder | Thunder 1500/1300 | 8 |
| `466` | Skull Red Bird | Winged Beast 1550/1200 | 40 |
| `470` | Magical Ghost | Zombie 1300/1400 | 16 |
| `474` | Sea Kamen | Aqua 1100/1300 | 8 |
| `497` | Yado Karu | Aqua 900/1700 | 16 |
| `502` | D. Human | Warrior 1300/1100 | 8 |
| `507` | Crazy Fish | Fish 1600/1200 | 8 |
| `511` | Bean Soldier | Plant 1400/1300 | 16 |
| `512` | Cannon Soldier | Machine 1400/1300 | 16 |
| `515` | The Statue of Easter Island | Rock 1100/1400 | 16 |
| `523` | The Bistro Butcher | Fiend 1800/1000 | 8 |
| `532` | Gemini Elf | Spellcaster 1900/900 | 8 |
| `535` | Kamakiriman | Insect 1150/1400 | 20 |
| `538` | Niwatori | Winged Beast 900/800 | 1 |
| `551` | Dark Elf | Spellcaster 2000/800 | 8 |
| `552` | Winged Dragon #2 | Winged Beast 1200/1000 | 1 |
| `578` | Leo Wizard | Spellcaster 1350/1200 | 20 |
| `581` | Takuhee | Winged Beast 1450/1000 | 40 |
| `583` | Weather Report | Aqua 950/1500 | 12 |
| `587` | Mon Larvas | Beast 1300/1400 | 16 |
| `595` | Fiend Refrection #1 | Winged Beast 1300/1400 | 48 |
| `596` | Ghoul with an Appetite | Zombie 1600/1200 | 8 |
| `597` | Pale Beast | Beast 1500/1200 | 16 |
| `607` | Great Bill | Beast 1250/1300 | 20 |
| `608` | Shining Friendship | Fairy 1300/1100 | 8 |
| `623` | The Thing That Hides In the Mud | Rock 1200/1300 | 16 |
| `625` | Fairy of the Fountain | Aqua 1600/1100 | 16 |
| `626` | Amazon of the Seas | Fish 1300/1400 | 16 |
| `630` | Ancient Lizard Warrior | Reptile 1400/1100 | 16 |
| `631` | Maiden of the Moonlight | Spellcaster 1500/1300 | 8 |
| `634` | Night Lizard | Aqua 1150/1300 | 12 |
| `636` | Blue-winged Crown | Winged Beast 1600/1200 | 32 |
| `647` | Hyosube | Aqua 1500/900 | 8 |
| `649` | Hibikime | Warrior 1450/1000 | 12 |
| `672` | Harpie's Feather Duster | magica | 20 |
| `683` | Bear Trap | armadilha | 20 |
| `690` | Fake Trap | armadilha | 20 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 34 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Gemini Elf (1900) ×1, Mechanicalchacer (1850) ×1, Battle Ox (1700) ×1. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `006` | Feral Imp | Fiend 1300/1400 |
| 2 | `007` | Winged Dragon #1 | Dragon 1400/1200 |
| 1 | `013` | Tyhone | Winged Beast 1200/1400 |
| 1 | `026` | Battle Ox | Beast-Warrior 1700/1000 |
| 1 | `051` | Armored Lizard | Reptile 1500/1200 |
| 1 | `054` | Gokibore | Insect 1200/1400 |
| 1 | `060` | Great White | Fish 1600/800 |
| 1 | `062` | Harpie Lady | Winged Beast 1300/1400 |
| 1 | `095` | Crass Clown | Fiend 1350/1400 |
| 1 | `115` | Kamion Wizard | Spellcaster 1300/1100 |
| 1 | `125` | Faith Bird | Winged Beast 1500/1100 |
| 1 | `149` | Lord of the Lamp | Fiend 1400/1200 |
| 1 | `163` | Lisark | Beast 1300/1300 |
| 1 | `170` | Spirit of the Harp | Fairy 800/2000 |
| 2 | `186` | Fiend Refrection #2 | Winged Beast 1100/1400 |
| 1 | `249` | Water Omotics | Aqua 1400/1200 |
| 1 | `255` | Prevent Rat | Beast 500/2000 |
| 1 | `275` | Ground Attacker Bugroth | Machine 1500/1000 |
| 1 | `316` | Electro-whip | equipamento |
| 1 | `317` | Cyber Shield | equipamento |
| 2 | `381` | Toon Alligator | Reptile 800/1600 |
| 1 | `415` | Mechanicalchacer | Machine 1850/800 |
| 3 | `466` | Skull Red Bird | Winged Beast 1550/1200 |
| 2 | `497` | Yado Karu | Aqua 900/1700 |
| 1 | `532` | Gemini Elf | Spellcaster 1900/900 |
| 1 | `595` | Fiend Refrection #1 | Winged Beast 1300/1400 |
| 1 | `596` | Ghoul with an Appetite | Zombie 1600/1200 |
| 1 | `623` | The Thing That Hides In the Mud | Rock 1200/1300 |
| 1 | `626` | Amazon of the Seas | Fish 1300/1400 |
| 1 | `634` | Night Lizard | Aqua 1150/1300 |
| 1 | `636` | Blue-winged Crown | Winged Beast 1600/1200 |
| 1 | `672` | Harpie's Feather Duster | magica |
| 1 | `683` | Bear Trap | armadilha |
| 1 | `690` | Fake Trap | armadilha |

35 monstros, 2 equipamentos, 2 armadilhas e 1 mágica, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (40 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `006` | Feral Imp | 40 |
| `013` | Tyhone | 120 |
| `020` | Left Arm of the Forbidden One | 10 |
| `026` | Battle Ox | 40 |
| `027` | Beaver Warrior | 40 |
| `031` | Koumori Dragon | 40 |
| `036` | The Snake Hair | 40 |
| `041` | Celtic Guardian | 40 |
| `043` | Karbonala Warrior | 40 |
| `044` | Rogue Doll | 40 |
| `046` | Griffore | 40 |
| `049` | Big Insect | 40 |
| `054` | Gokibore | 40 |
| `055` | Giant Flea | 40 |
| `070` | Fiend Kraken | 40 |
| `071` | Jellyfish | 40 |
| `095` | Crass Clown | 40 |
| `125` | Faith Bird | 120 |
| `136` | Witty Phantom | 40 |
| `149` | Lord of the Lamp | 40 |
| `168` | Darkfire Dragon | 40 |
| `186` | Fiend Refrection #2 | 80 |
| `207` | Droll Bird | 80 |
| `230` | Rare Fish | 40 |
| `272` | Mavelus | 80 |
| `300` | Kurama | 80 |
| `307` | Elf's Light | 26 |
| `312` | Silver Bow and Arrow | 26 |
| `316` | Electro-whip | 60 |
| `332` | Mountain | 60 |
| `412` | Giga-tech Wolf | 40 |
| `415` | Mechanicalchacer | 40 |
| `416` | Blocker | 40 |
| `466` | Skull Red Bird | 120 |
| `511` | Bean Soldier | 40 |
| `512` | Cannon Soldier | 40 |
| `538` | Niwatori | 80 |
| `552` | Winged Dragon #2 | 80 |
| `597` | Pale Beast | 40 |
| `684` | Invisible Wire | 26 |

### sa-pow (53 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 32 |
| `006` | Feral Imp | 32 |
| `013` | Tyhone | 94 |
| `020` | Left Arm of the Forbidden One | 8 |
| `026` | Battle Ox | 32 |
| `027` | Beaver Warrior | 32 |
| `031` | Koumori Dragon | 32 |
| `032` | Two-headed King Rex | 32 |
| `036` | The Snake Hair | 32 |
| `041` | Celtic Guardian | 32 |
| `043` | Karbonala Warrior | 32 |
| `044` | Rogue Doll | 32 |
| `046` | Griffore | 32 |
| `049` | Big Insect | 32 |
| `054` | Gokibore | 32 |
| `055` | Giant Flea | 32 |
| `070` | Fiend Kraken | 32 |
| `071` | Jellyfish | 32 |
| `078` | Axe Raider | 32 |
| `081` | Crawling Dragon #2 | 30 |
| `083` | Castle of Dark Illusions | 30 |
| `086` | Barox | 30 |
| `091` | Mystic Horseman | 30 |
| `095` | Crass Clown | 30 |
| `125` | Faith Bird | 94 |
| `127` | Ansatsu | 30 |
| `136` | Witty Phantom | 30 |
| `149` | Lord of the Lamp | 30 |
| `168` | Darkfire Dragon | 30 |
| `170` | Spirit of the Harp | 30 |
| `186` | Fiend Refrection #2 | 62 |
| `207` | Droll Bird | 62 |
| `230` | Rare Fish | 30 |
| `272` | Mavelus | 62 |
| `300` | Kurama | 62 |
| `307` | Elf's Light | 18 |
| `332` | Mountain | 40 |
| `368` | Shadow Ghoul | 30 |
| `379` | La Jinn the Mystical Genie | 30 |
| `405` | Saber Slasher | 30 |
| `412` | Giga-tech Wolf | 30 |
| `415` | Mechanicalchacer | 30 |
| `416` | Blocker | 30 |
| `460` | Bolt Escargot | 30 |
| `462` | The Immortal of Thunder | 30 |
| `466` | Skull Red Bird | 94 |
| `511` | Bean Soldier | 30 |
| `512` | Cannon Soldier | 30 |
| `538` | Niwatori | 62 |
| `552` | Winged Dragon #2 | 62 |
| `597` | Pale Beast | 30 |
| `636` | Blue-winged Crown | 94 |
| `648` | Machine Attacker | 30 |

### sa-tec (39 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `013` | Tyhone | 136 |
| `020` | Left Arm of the Forbidden One | 10 |
| `041` | Celtic Guardian | 46 |
| `044` | Rogue Doll | 46 |
| `054` | Gokibore | 46 |
| `070` | Fiend Kraken | 46 |
| `078` | Axe Raider | 46 |
| `125` | Faith Bird | 132 |
| `149` | Lord of the Lamp | 45 |
| `186` | Fiend Refrection #2 | 90 |
| `207` | Droll Bird | 90 |
| `272` | Mavelus | 90 |
| `300` | Kurama | 90 |
| `307` | Elf's Light | 32 |
| `312` | Silver Bow and Arrow | 32 |
| `313` | Horn of Light | 32 |
| `316` | Electro-whip | 64 |
| `317` | Cyber Shield | 72 |
| `321` | Malevolent Nuzzler | 32 |
| `325` | Machine Conversion Factory | 32 |
| `327` | Follow Wind | 32 |
| `332` | Mountain | 64 |
| `339` | Red Medicine | 32 |
| `340` | Goblin's Secret Remedy | 32 |
| `341` | Soul of the Pure | 32 |
| `344` | Hinotama | 32 |
| `345` | Final Flame | 32 |
| `349` | Spellbinding Circle | 32 |
| `412` | Giga-tech Wolf | 45 |
| `415` | Mechanicalchacer | 45 |
| `416` | Blocker | 45 |
| `538` | Niwatori | 90 |
| `552` | Winged Dragon #2 | 90 |
| `672` | Harpie's Feather Duster | 64 |
| `676` | Commencement Dance | 32 |
| `684` | Invisible Wire | 36 |
| `685` | Acid Trap Hole | 36 |
| `687` | Goblin Fan | 36 |
| `690` | Fake Trap | 32 |

## Comportamento e perfil de IA

O pool é temático de Winged Beast (Harpie Lady, Tyhone, Faith Bird) com equipamentos e Mountain como terreno raro (20/2048). O estilo observável é invocar aves e equipá-las. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":false,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. `playsFieldSpells: false` também é o default e é coerente com a amostra canônica, que não contém nenhum terreno (o pool tem terreno, mas a seed não o sorteou).

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original; as armadilhas (Bear Trap, Fake Trap) dependem do suporte de armadilhas existente. A dificuldade não modifica essas regras.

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

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 11`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=11 --id=mai-valentine --difficulty=medium
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
