# Bandit Keith

> Fonte de dados: `packages/data/data/duelists/bandit-keith.json` · Entrada no roster: `bandit-keith`

| Campo | Valor |
|---|---|
| Id no FM | 12 |
| Mão no original | 12 cartas (contexto histórico) |
| Dificuldade | `medium` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/bandit-keith.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Bandit Keith (id 12) segue Mai no `duelistinfo`. É uma variante única. A dificuldade `medium` segue: (1) a posição no fim do torneio da campanha moderna; (2) `HandSize = 12`; (3) o pool — 124 cartas com núcleo de 1300–1600 ATK (The Snake Hair, Yaranzo, Ghoul with an Appetite, Shadow Ghoul) e picos como Zoa (2600, peso 12), Dark Elf e Gemini Elf.

`medium` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 12` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #44 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de chapéu de aba larga e manto azul-marinho com broche em estrela, diante de uma arena de pedra com tochas acesas sob céu noturno. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Bandit Keith original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/bandit-keith.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

124 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `002` | Mystical Elf | Spellcaster 800/2000 | 25 |
| `006` | Feral Imp | Fiend 1300/1400 | 20 |
| `007` | Winged Dragon #1 | Dragon 1400/1200 | 12 |
| `009` | Shadow Specter | Zombie 500/200 | 1 |
| `013` | Tyhone | Winged Beast 1200/1400 | 12 |
| `024` | Skull Servant | Zombie 300/200 | 1 |
| `026` | Battle Ox | Beast-Warrior 1700/1000 | 20 |
| `027` | Beaver Warrior | Beast-Warrior 1200/1500 | 20 |
| `030` | Zombie Warrior | Zombie 1200/900 | 1 |
| `031` | Koumori Dragon | Dragon 1500/1200 | 20 |
| `032` | Two-headed King Rex | Dinosaur 1600/1200 | 25 |
| `036` | The Snake Hair | Zombie 1500/1200 | 83 |
| `041` | Celtic Guardian | Warrior 1400/1200 | 12 |
| `043` | Karbonala Warrior | Warrior 1500/1200 | 20 |
| `044` | Rogue Doll | Spellcaster 1600/1000 | 12 |
| `046` | Griffore | Beast 1200/1500 | 20 |
| `049` | Big Insect | Insect 1200/1500 | 20 |
| `051` | Armored Lizard | Reptile 1500/1200 | 20 |
| `054` | Gokibore | Insect 1200/1400 | 12 |
| `055` | Giant Flea | Insect 1500/1200 | 20 |
| `062` | Harpie Lady | Winged Beast 1300/1400 | 20 |
| `066` | Kojikocy | Warrior 1500/1200 | 20 |
| `070` | Fiend Kraken | Aqua 1200/1400 | 12 |
| `071` | Jellyfish | Aqua 1200/1500 | 20 |
| `078` | Axe Raider | Warrior 1700/1150 | 24 |
| `081` | Crawling Dragon #2 | Dinosaur 1600/1200 | 25 |
| `083` | Castle of Dark Illusions | Fiend 920/1930 | 24 |
| `086` | Barox | Fiend 1380/1530 | 18 |
| `091` | Mystic Horseman | Beast 1300/1550 | 20 |
| `095` | Crass Clown | Fiend 1350/1400 | 52 |
| `096` | Armored Zombie | Zombie 1500/0 | 1 |
| `097` | Dragon Zombie | Zombie 1600/0 | 1 |
| `098` | Clown Zombie | Zombie 1350/0 | 1 |
| `108` | Graveyard and the Hand of Invitation | Zombie 700/900 | 1 |
| `117` | Spirit of the Books | Winged Beast 1400/1200 | 10 |
| `125` | Faith Bird | Winged Beast 1500/1100 | 10 |
| `127` | Ansatsu | Warrior 1700/1200 | 20 |
| `128` | LaMoon | Spellcaster 1200/1700 | 20 |
| `132` | The 13th Grave | Zombie 1200/900 | 1 |
| `135` | Fiend's Hand | Zombie 600/600 | 1 |
| `136` | Witty Phantom | Fiend 1400/1300 | 20 |
| `139` | Blue-eyed Silver Zombie | Zombie 900/700 | 1 |
| `146` | Temple of Skulls | Zombie 900/1300 | 1 |
| `149` | Lord of the Lamp | Fiend 1400/1200 | 10 |
| `153` | Dokuroizo the Grim Reaper | Zombie 900/1200 | 1 |
| `154` | Fire Reaper | Zombie 700/500 | 1 |
| `163` | Lisark | Beast 1300/1300 | 10 |
| `168` | Darkfire Dragon | Dragon 1500/1250 | 22 |
| `170` | Spirit of the Harp | Fairy 800/2000 | 24 |
| `197` | Mech Mole Zombie | Zombie 500/400 | 1 |
| `203` | Phantom Ghost | Zombie 600/800 | 1 |
| `215` | Flame Ghost | Zombie 1000/800 | 1 |
| `216` | Dryad | Spellcaster 1200/1400 | 10 |
| `228` | Wood Remains | Zombie 1000/900 | 1 |
| `230` | Rare Fish | Fish 1500/1200 | 20 |
| `241` | Dark Assailant | Zombie 1200/1200 | 1 |
| `249` | Water Omotics | Aqua 1400/1200 | 10 |
| `275` | Ground Attacker Bugroth | Machine 1500/1000 | 4 |
| `283` | Holograh | Machine 1100/700 | 1 |
| `287` | Ogre of the Black Shadow | Beast-Warrior 1200/1400 | 10 |
| `297` | Cyber Soldier of Darkworld | Machine 1400/1200 | 24 |
| `325` | Machine Conversion Factory | equipamento | 80 |
| `351` | Yaranzo | Zombie 1300/1500 | 54 |
| `352` | Kanan the Swordmistress | Warrior 1400/1400 | 24 |
| `353` | Takriminos | Sea Serpent 1500/1200 | 20 |
| `359` | Three-legged Zombies | Zombie 1100/800 | 1 |
| `368` | Shadow Ghoul | Zombie 1600/1300 | 44 |
| `377` | Ryu-kishin Powered | Fiend 1600/1200 | 24 |
| `379` | La Jinn the Mystical Genie | Fiend 1800/1000 | 24 |
| `384` | Dark Rabbit | Beast 1100/1500 | 10 |
| `391` | Zoa | Fiend 2600/1900 | 12 |
| `394` | Steel Scorpion | Machine 250/300 | 1 |
| `404` | Tatsunootoshigo | Beast 1350/1600 | 16 |
| `405` | Saber Slasher | Machine 1450/1500 | 35 |
| `406` | Yaiba Robo | Machine 1000/1300 | 1 |
| `410` | Mechanical Spider | Machine 400/500 | 1 |
| `411` | Bat | Machine 300/350 | 1 |
| `412` | Giga-tech Wolf | Machine 1200/1400 | 24 |
| `414` | Shovel Crusher | Machine 900/1200 | 1 |
| `415` | Mechanicalchacer | Machine 1850/800 | 35 |
| `416` | Blocker | Machine 850/1800 | 35 |
| `417` | Blast Juggler | Machine 800/900 | 1 |
| `418` | Golgoil | Machine 900/1600 | 4 |
| `420` | Cyber-Stein | Machine 700/500 | 1 |
| `421` | Cyber Commander | Machine 750/700 | 1 |
| `422` | Jinzo #7 | Machine 500/400 | 1 |
| `433` | Ancient Elf | Spellcaster 1450/1200 | 16 |
| `440` | 7 Colored Fish | Fish 1800/800 | 10 |
| `447` | Giant Red Seasnake | Aqua 1800/800 | 10 |
| `448` | Spike Seadra | Sea Serpent 1600/1300 | 20 |
| `460` | Bolt Escargot | Thunder 1400/1500 | 20 |
| `462` | The Immortal of Thunder | Thunder 1500/1300 | 24 |
| `466` | Skull Red Bird | Winged Beast 1550/1200 | 23 |
| `470` | Magical Ghost | Zombie 1300/1400 | 44 |
| `493` | Maha Vailo | Spellcaster 1550/1400 | 16 |
| `497` | Yado Karu | Aqua 900/1700 | 10 |
| `498` | Morinphen | Fiend 1550/1300 | 23 |
| `507` | Crazy Fish | Fish 1600/1200 | 24 |
| `511` | Bean Soldier | Plant 1400/1300 | 20 |
| `512` | Cannon Soldier | Machine 1400/1300 | 44 |
| `514` | Brave Scizzar | Machine 1300/1000 | 1 |
| `517` | Sand Stone | Rock 1300/1600 | 20 |
| `523` | The Bistro Butcher | Fiend 1800/1000 | 24 |
| `532` | Gemini Elf | Spellcaster 1900/900 | 24 |
| `539` | Corroding Shark | Zombie 110/700 | 1 |
| `544` | Dharma Cannon | Machine 900/500 | 1 |
| `548` | Bone Mouse | Zombie 400/300 | 1 |
| `551` | Dark Elf | Spellcaster 2000/800 | 24 |
| `556` | The Wandering Doomed | Zombie 800/600 | 1 |
| `580` | Patrol Robo | Machine 1100/1900 | 1 |
| `585` | Mechanical Snail | Machine 800/1000 | 1 |
| `587` | Mon Larvas | Beast 1300/1400 | 20 |
| `595` | Fiend Refrection #1 | Winged Beast 1300/1400 | 20 |
| `596` | Ghoul with an Appetite | Zombie 1600/1200 | 54 |
| `597` | Pale Beast | Beast 1500/1200 | 20 |
| `621` | Succubus Knight | Warrior 1650/1300 | 16 |
| `624` | High Tide Gyojin | Aqua 1650/1300 | 16 |
| `625` | Fairy of the Fountain | Aqua 1600/1100 | 20 |
| `626` | Amazon of the Seas | Fish 1300/1400 | 20 |
| `631` | Maiden of the Moonlight | Spellcaster 1500/1300 | 24 |
| `636` | Blue-winged Crown | Winged Beast 1600/1200 | 24 |
| `643` | Disk Magician | Machine 1350/1000 | 1 |
| `648` | Machine Attacker | Machine 1600/1300 | 44 |
| `658` | Metalmorph | equipamento | 64 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 31 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são 7 Colored Fish (1800) ×1, The Bistro Butcher (1800) ×1, Battle Ox (1700) ×1. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 2 | `002` | Mystical Elf | Spellcaster 800/2000 |
| 1 | `006` | Feral Imp | Fiend 1300/1400 |
| 1 | `026` | Battle Ox | Beast-Warrior 1700/1000 |
| 1 | `031` | Koumori Dragon | Dragon 1500/1200 |
| 1 | `044` | Rogue Doll | Spellcaster 1600/1000 |
| 1 | `046` | Griffore | Beast 1200/1500 |
| 1 | `049` | Big Insect | Insect 1200/1500 |
| 1 | `054` | Gokibore | Insect 1200/1400 |
| 2 | `083` | Castle of Dark Illusions | Fiend 920/1930 |
| 1 | `117` | Spirit of the Books | Winged Beast 1400/1200 |
| 1 | `128` | LaMoon | Spellcaster 1200/1700 |
| 1 | `154` | Fire Reaper | Zombie 700/500 |
| 1 | `170` | Spirit of the Harp | Fairy 800/2000 |
| 1 | `215` | Flame Ghost | Zombie 1000/800 |
| 1 | `230` | Rare Fish | Fish 1500/1200 |
| 3 | `325` | Machine Conversion Factory | equipamento |
| 1 | `352` | Kanan the Swordmistress | Warrior 1400/1400 |
| 1 | `353` | Takriminos | Sea Serpent 1500/1200 |
| 2 | `416` | Blocker | Machine 850/1800 |
| 1 | `440` | 7 Colored Fish | Fish 1800/800 |
| 1 | `493` | Maha Vailo | Spellcaster 1550/1400 |
| 1 | `497` | Yado Karu | Aqua 900/1700 |
| 1 | `498` | Morinphen | Fiend 1550/1300 |
| 2 | `507` | Crazy Fish | Fish 1600/1200 |
| 1 | `523` | The Bistro Butcher | Fiend 1800/1000 |
| 2 | `597` | Pale Beast | Beast 1500/1200 |
| 1 | `625` | Fairy of the Fountain | Aqua 1600/1100 |
| 1 | `631` | Maiden of the Moonlight | Spellcaster 1500/1300 |
| 1 | `636` | Blue-winged Crown | Winged Beast 1600/1200 |
| 1 | `648` | Machine Attacker | Machine 1600/1300 |
| 3 | `658` | Metalmorph | equipamento |

34 monstros e 6 equipamentos, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (48 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `009` | Shadow Specter | 40 |
| `019` | Right Arm of the Forbidden One | 12 |
| `024` | Skull Servant | 40 |
| `030` | Zombie Warrior | 40 |
| `036` | The Snake Hair | 108 |
| `095` | Crass Clown | 40 |
| `096` | Armored Zombie | 108 |
| `097` | Dragon Zombie | 108 |
| `098` | Clown Zombie | 108 |
| `108` | Graveyard and the Hand of Invitation | 40 |
| `132` | The 13th Grave | 40 |
| `135` | Fiend's Hand | 40 |
| `139` | Blue-eyed Silver Zombie | 40 |
| `154` | Fire Reaper | 40 |
| `197` | Mech Mole Zombie | 40 |
| `203` | Phantom Ghost | 40 |
| `215` | Flame Ghost | 40 |
| `228` | Wood Remains | 40 |
| `275` | Ground Attacker Bugroth | 8 |
| `283` | Holograh | 40 |
| `297` | Cyber Soldier of Darkworld | 8 |
| `319` | Mystical Moon | 64 |
| `325` | Machine Conversion Factory | 30 |
| `331` | Wasteland | 64 |
| `335` | Yami | 64 |
| `406` | Yaiba Robo | 40 |
| `410` | Mechanical Spider | 40 |
| `411` | Bat | 40 |
| `412` | Giga-tech Wolf | 40 |
| `414` | Shovel Crusher | 40 |
| `415` | Mechanicalchacer | 40 |
| `416` | Blocker | 40 |
| `417` | Blast Juggler | 40 |
| `418` | Golgoil | 8 |
| `420` | Cyber-Stein | 40 |
| `421` | Cyber Commander | 40 |
| `422` | Jinzo #7 | 40 |
| `498` | Morinphen | 8 |
| `512` | Cannon Soldier | 36 |
| `514` | Brave Scizzar | 36 |
| `544` | Dharma Cannon | 36 |
| `548` | Bone Mouse | 36 |
| `556` | The Wandering Doomed | 36 |
| `585` | Mechanical Snail | 36 |
| `614` | Hunter Spider | 8 |
| `643` | Disk Magician | 36 |
| `658` | Metalmorph | 60 |
| `684` | Invisible Wire | 30 |

### sa-pow (61 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 30 |
| `009` | Shadow Specter | 28 |
| `019` | Right Arm of the Forbidden One | 8 |
| `024` | Skull Servant | 28 |
| `030` | Zombie Warrior | 28 |
| `032` | Two-headed King Rex | 30 |
| `036` | The Snake Hair | 92 |
| `078` | Axe Raider | 30 |
| `081` | Crawling Dragon #2 | 30 |
| `083` | Castle of Dark Illusions | 30 |
| `086` | Barox | 30 |
| `091` | Mystic Horseman | 30 |
| `095` | Crass Clown | 54 |
| `096` | Armored Zombie | 92 |
| `097` | Dragon Zombie | 92 |
| `098` | Clown Zombie | 92 |
| `108` | Graveyard and the Hand of Invitation | 28 |
| `127` | Ansatsu | 30 |
| `132` | The 13th Grave | 28 |
| `135` | Fiend's Hand | 28 |
| `139` | Blue-eyed Silver Zombie | 28 |
| `154` | Fire Reaper | 28 |
| `170` | Spirit of the Harp | 30 |
| `197` | Mech Mole Zombie | 28 |
| `203` | Phantom Ghost | 28 |
| `215` | Flame Ghost | 28 |
| `228` | Wood Remains | 28 |
| `275` | Ground Attacker Bugroth | 8 |
| `283` | Holograh | 28 |
| `297` | Cyber Soldier of Darkworld | 8 |
| `331` | Wasteland | 48 |
| `335` | Yami | 48 |
| `368` | Shadow Ghoul | 54 |
| `379` | La Jinn the Mystical Genie | 30 |
| `405` | Saber Slasher | 54 |
| `406` | Yaiba Robo | 28 |
| `410` | Mechanical Spider | 28 |
| `411` | Bat | 28 |
| `412` | Giga-tech Wolf | 28 |
| `414` | Shovel Crusher | 28 |
| `415` | Mechanicalchacer | 28 |
| `416` | Blocker | 28 |
| `417` | Blast Juggler | 28 |
| `418` | Golgoil | 8 |
| `420` | Cyber-Stein | 28 |
| `421` | Cyber Commander | 28 |
| `422` | Jinzo #7 | 28 |
| `460` | Bolt Escargot | 30 |
| `462` | The Immortal of Thunder | 30 |
| `498` | Morinphen | 8 |
| `512` | Cannon Soldier | 30 |
| `514` | Brave Scizzar | 30 |
| `544` | Dharma Cannon | 30 |
| `548` | Bone Mouse | 30 |
| `556` | The Wandering Doomed | 30 |
| `585` | Mechanical Snail | 30 |
| `614` | Hunter Spider | 8 |
| `636` | Blue-winged Crown | 30 |
| `643` | Disk Magician | 30 |
| `648` | Machine Attacker | 54 |
| `658` | Metalmorph | 48 |

### sa-tec (53 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `009` | Shadow Specter | 36 |
| `019` | Right Arm of the Forbidden One | 10 |
| `024` | Skull Servant | 36 |
| `030` | Zombie Warrior | 36 |
| `096` | Armored Zombie | 108 |
| `097` | Dragon Zombie | 108 |
| `098` | Clown Zombie | 108 |
| `108` | Graveyard and the Hand of Invitation | 36 |
| `132` | The 13th Grave | 36 |
| `135` | Fiend's Hand | 36 |
| `139` | Blue-eyed Silver Zombie | 36 |
| `154` | Fire Reaper | 36 |
| `197` | Mech Mole Zombie | 36 |
| `203` | Phantom Ghost | 36 |
| `215` | Flame Ghost | 36 |
| `228` | Wood Remains | 36 |
| `275` | Ground Attacker Bugroth | 8 |
| `283` | Holograh | 36 |
| `297` | Cyber Soldier of Darkworld | 8 |
| `319` | Mystical Moon | 64 |
| `320` | Stop Defense | 64 |
| `322` | Violet Crystal | 36 |
| `325` | Machine Conversion Factory | 36 |
| `331` | Wasteland | 32 |
| `335` | Yami | 32 |
| `406` | Yaiba Robo | 36 |
| `410` | Mechanical Spider | 36 |
| `411` | Bat | 36 |
| `412` | Giga-tech Wolf | 36 |
| `414` | Shovel Crusher | 36 |
| `415` | Mechanicalchacer | 36 |
| `416` | Blocker | 36 |
| `417` | Blast Juggler | 36 |
| `418` | Golgoil | 8 |
| `420` | Cyber-Stein | 36 |
| `421` | Cyber Commander | 36 |
| `422` | Jinzo #7 | 36 |
| `498` | Morinphen | 8 |
| `514` | Brave Scizzar | 36 |
| `544` | Dharma Cannon | 36 |
| `548` | Bone Mouse | 36 |
| `556` | The Wandering Doomed | 36 |
| `585` | Mechanical Snail | 36 |
| `614` | Hunter Spider | 8 |
| `643` | Disk Magician | 36 |
| `658` | Metalmorph | 64 |
| `660` | Stain Storm | 64 |
| `679` | Novox's Prayer | 30 |
| `684` | Invisible Wire | 32 |
| `685` | Acid Trap Hole | 36 |
| `688` | Bad Reaction to Simochi | 36 |
| `690` | Fake Trap | 36 |
| `695` | Puppet Ritual | 32 |

## Comportamento e perfil de IA

O pool mistura Zombie, Machine e Fiend com Machine Conversion Factory e Metalmorph entre as cartas mais pesadas; não há terreno. O estilo observável é invocar o maior monstro e equipá-lo. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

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
| Ações da CPU | 43 |
| Maior sequência da CPU num turno | 11 |
| Invocações / ataques | 5 / 5 |
| Retorno ao jogador | Sim, antes de 100 ações |
| Desfecho do motor | `decisive`, `P2`, `lp_depleted` |

Nenhuma rendição ou resultado artificial foi usado.

## Fontes e reprodução

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 12`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=12 --id=bandit-keith --difficulty=medium
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
