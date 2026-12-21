# Guardian Sebek

> Fonte de dados: `packages/data/data/duelists/guardian-sebek.json` · Entrada no roster: `guardian-sebek`

| Campo | Valor |
|---|---|
| Id no FM | 33 |
| Mão no original | 20 cartas (contexto histórico) |
| Dificuldade | `hard` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/guardian-sebek.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Guardian Sebek (id 33) é o primeiro dos dois guardiões do trecho final no `duelistinfo`, logo depois de Seto 2nd e antes de Guardian Neku (34). É uma variante única e não foi agrupada com Neku. A dificuldade `hard` segue o mesmo critério de Neku: (1) a posição no fim da progressão; (2) `HandSize = 20`, o máximo do dump; (3) o pool — Metalzoa (3000) e Super War-lion (2300) com peso 80, Zoa (2600), Labyrinth Tank (2400) e Launcher Spider (2200) com 64, além de Shadow Spell (160) e Machine Conversion Factory (80).

`hard` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 20` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #65 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura encapuzada de manto cinza-metálico com broche em engrenagem, num salão mecânico de vigas e luzes, com halo verde-ácido. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Guardian Sebek original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/guardian-sebek.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

123 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `002` | Mystical Elf | Spellcaster 800/2000 | 4 |
| `006` | Feral Imp | Fiend 1300/1400 | 4 |
| `007` | Winged Dragon #1 | Dragon 1400/1200 | 4 |
| `013` | Tyhone | Winged Beast 1200/1400 | 4 |
| `026` | Battle Ox | Beast-Warrior 1700/1000 | 4 |
| `027` | Beaver Warrior | Beast-Warrior 1200/1500 | 4 |
| `031` | Koumori Dragon | Dragon 1500/1200 | 4 |
| `032` | Two-headed King Rex | Dinosaur 1600/1200 | 4 |
| `036` | The Snake Hair | Zombie 1500/1200 | 4 |
| `041` | Celtic Guardian | Warrior 1400/1200 | 4 |
| `043` | Karbonala Warrior | Warrior 1500/1200 | 4 |
| `044` | Rogue Doll | Spellcaster 1600/1000 | 4 |
| `046` | Griffore | Beast 1200/1500 | 4 |
| `049` | Big Insect | Insect 1200/1500 | 4 |
| `051` | Armored Lizard | Reptile 1500/1200 | 4 |
| `054` | Gokibore | Insect 1200/1400 | 4 |
| `055` | Giant Flea | Insect 1500/1200 | 4 |
| `062` | Harpie Lady | Winged Beast 1300/1400 | 4 |
| `066` | Kojikocy | Warrior 1500/1200 | 4 |
| `070` | Fiend Kraken | Aqua 1200/1400 | 4 |
| `071` | Jellyfish | Aqua 1200/1500 | 4 |
| `078` | Axe Raider | Warrior 1700/1150 | 4 |
| `081` | Crawling Dragon #2 | Dinosaur 1600/1200 | 4 |
| `083` | Castle of Dark Illusions | Fiend 920/1930 | 4 |
| `086` | Barox | Fiend 1380/1530 | 4 |
| `089` | Catapult Turtle | Aqua 1000/2000 | 28 |
| `091` | Mystic Horseman | Beast 1300/1550 | 4 |
| `093` | Zanki | Warrior 1500/1700 | 28 |
| `094` | Crawling Dragon | Dragon 1600/1400 | 28 |
| `095` | Crass Clown | Fiend 1350/1400 | 4 |
| `099` | Pumpking the King of Ghosts | Zombie 1800/2000 | 28 |
| `111` | Doma The Angel of Silence | Fairy 1600/1400 | 28 |
| `117` | Spirit of the Books | Winged Beast 1400/1200 | 4 |
| `124` | Ancient Tool | Machine 1700/1400 | 28 |
| `125` | Faith Bird | Winged Beast 1500/1100 | 4 |
| `127` | Ansatsu | Warrior 1700/1200 | 4 |
| `128` | LaMoon | Spellcaster 1200/1700 | 4 |
| `131` | Octoberser | Aqua 1600/1400 | 28 |
| `136` | Witty Phantom | Fiend 1400/1300 | 4 |
| `149` | Lord of the Lamp | Fiend 1400/1200 | 4 |
| `163` | Lisark | Beast 1300/1300 | 4 |
| `168` | Darkfire Dragon | Dragon 1500/1250 | 4 |
| `170` | Spirit of the Harp | Fairy 800/2000 | 4 |
| `216` | Dryad | Spellcaster 1200/1400 | 4 |
| `230` | Rare Fish | Fish 1500/1200 | 4 |
| `249` | Water Omotics | Aqua 1400/1200 | 4 |
| `275` | Ground Attacker Bugroth | Machine 1500/1000 | 4 |
| `286` | Gatekeeper | Machine 1500/1800 | 28 |
| `287` | Ogre of the Black Shadow | Beast-Warrior 1200/1400 | 4 |
| `297` | Cyber Soldier of Darkworld | Machine 1400/1200 | 4 |
| `325` | Machine Conversion Factory | equipamento | 80 |
| `351` | Yaranzo | Zombie 1300/1500 | 4 |
| `352` | Kanan the Swordmistress | Warrior 1400/1400 | 4 |
| `353` | Takriminos | Sea Serpent 1500/1200 | 4 |
| `355` | Megasonic Eye | Machine 1500/1800 | 28 |
| `356` | Super War-lion | Beast 2300/2100 | 80 |
| `362` | Millennium Shield | Warrior 0/3000 | 28 |
| `366` | Labyrinth Wall | Rock 0/3000 | 28 |
| `368` | Shadow Ghoul | Zombie 1600/1300 | 4 |
| `370` | Labyrinth Tank | Machine 2400/2400 | 64 |
| `377` | Ryu-kishin Powered | Fiend 1600/1200 | 4 |
| `379` | La Jinn the Mystical Genie | Fiend 1800/1000 | 4 |
| `384` | Dark Rabbit | Beast 1100/1500 | 4 |
| `388` | Pendulum Machine | Machine 1750/2000 | 28 |
| `390` | Launcher Spider | Machine 2200/2500 | 64 |
| `391` | Zoa | Fiend 2600/1900 | 64 |
| `392` | Metalzoa | Machine 3000/2300 | 80 |
| `404` | Tatsunootoshigo | Beast 1350/1600 | 4 |
| `405` | Saber Slasher | Machine 1450/1500 | 4 |
| `407` | Machine King | Machine 2200/2000 | 64 |
| `408` | Giant Mech-soldier | Machine 1750/1900 | 28 |
| `409` | Metal Dragon | Machine 1850/1700 | 28 |
| `412` | Giga-tech Wolf | Machine 1200/1400 | 4 |
| `413` | Cyber Soldier | Machine 1500/1700 | 28 |
| `415` | Mechanicalchacer | Machine 1850/800 | 4 |
| `416` | Blocker | Machine 850/1800 | 4 |
| `418` | Golgoil | Machine 900/1600 | 4 |
| `419` | Giganto | Machine 1700/1800 | 28 |
| `423` | Dice Armadillo | Machine 1650/1800 | 28 |
| `433` | Ancient Elf | Spellcaster 1450/1200 | 4 |
| `438` | Metal Fish | Machine 1600/1900 | 28 |
| `440` | 7 Colored Fish | Fish 1800/800 | 4 |
| `441` | Mech Bass | Machine 1800/1500 | 28 |
| `447` | Giant Red Seasnake | Aqua 1800/800 | 4 |
| `448` | Spike Seadra | Sea Serpent 1600/1300 | 4 |
| `460` | Bolt Escargot | Thunder 1400/1500 | 4 |
| `462` | The Immortal of Thunder | Thunder 1500/1300 | 4 |
| `466` | Skull Red Bird | Winged Beast 1550/1200 | 4 |
| `470` | Magical Ghost | Zombie 1300/1400 | 4 |
| `493` | Maha Vailo | Spellcaster 1550/1400 | 4 |
| `497` | Yado Karu | Aqua 900/1700 | 4 |
| `498` | Morinphen | Fiend 1550/1300 | 4 |
| `507` | Crazy Fish | Fish 1600/1200 | 4 |
| `508` | Cyber Saurus | Machine 1800/1400 | 28 |
| `511` | Bean Soldier | Plant 1400/1300 | 4 |
| `512` | Cannon Soldier | Machine 1400/1300 | 4 |
| `513` | Guardian of the Throne Room | Machine 1650/1600 | 28 |
| `517` | Sand Stone | Rock 1300/1600 | 4 |
| `523` | The Bistro Butcher | Fiend 1800/1000 | 4 |
| `532` | Gemini Elf | Spellcaster 1900/900 | 4 |
| `542` | Misairuzame | Fish 1400/1600 | 28 |
| `545` | Skelgon | Zombie 1700/1900 | 28 |
| `551` | Dark Elf | Spellcaster 2000/800 | 4 |
| `557` | Steel Ogre Grotto #1 | Machine 1400/1800 | 28 |
| `564` | Great Mammoth of Goldfine | Zombie 2200/1800 | 64 |
| `587` | Mon Larvas | Beast 1300/1400 | 4 |
| `595` | Fiend Refrection #1 | Winged Beast 1300/1400 | 4 |
| `596` | Ghoul with an Appetite | Zombie 1600/1200 | 4 |
| `597` | Pale Beast | Beast 1500/1200 | 4 |
| `614` | Hunter Spider | Insect 1600/1400 | 28 |
| `621` | Succubus Knight | Warrior 1650/1300 | 4 |
| `624` | High Tide Gyojin | Aqua 1650/1300 | 4 |
| `625` | Fairy of the Fountain | Aqua 1600/1100 | 4 |
| `626` | Amazon of the Seas | Fish 1300/1400 | 4 |
| `631` | Maiden of the Moonlight | Spellcaster 1500/1300 | 4 |
| `636` | Blue-winged Crown | Winged Beast 1600/1200 | 4 |
| `645` | Royal Guard | Machine 1900/2200 | 64 |
| `648` | Machine Attacker | Machine 1600/1300 | 4 |
| `658` | Metalmorph | equipamento | 64 |
| `669` | Shadow Spell | magica | 160 |
| `685` | Acid Trap Hole | armadilha | 64 |
| `687` | Goblin Fan | armadilha | 64 |
| `690` | Fake Trap | armadilha | 36 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 26 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Metalzoa (3000) ×3, Labyrinth Tank (2400) ×2, Machine King (2200) ×2. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `007` | Winged Dragon #1 | Dragon 1400/1200 |
| 1 | `031` | Koumori Dragon | Dragon 1500/1200 |
| 1 | `032` | Two-headed King Rex | Dinosaur 1600/1200 |
| 1 | `078` | Axe Raider | Warrior 1700/1150 |
| 1 | `089` | Catapult Turtle | Aqua 1000/2000 |
| 1 | `124` | Ancient Tool | Machine 1700/1400 |
| 1 | `127` | Ansatsu | Warrior 1700/1200 |
| 1 | `136` | Witty Phantom | Fiend 1400/1300 |
| 1 | `275` | Ground Attacker Bugroth | Machine 1500/1000 |
| 2 | `355` | Megasonic Eye | Machine 1500/1800 |
| 1 | `362` | Millennium Shield | Warrior 0/3000 |
| 2 | `370` | Labyrinth Tank | Machine 2400/2400 |
| 1 | `388` | Pendulum Machine | Machine 1750/2000 |
| 2 | `390` | Launcher Spider | Machine 2200/2500 |
| 3 | `392` | Metalzoa | Machine 3000/2300 |
| 2 | `407` | Machine King | Machine 2200/2000 |
| 1 | `460` | Bolt Escargot | Thunder 1400/1500 |
| 1 | `462` | The Immortal of Thunder | Thunder 1500/1300 |
| 1 | `508` | Cyber Saurus | Machine 1800/1400 |
| 3 | `564` | Great Mammoth of Goldfine | Zombie 2200/1800 |
| 2 | `597` | Pale Beast | Beast 1500/1200 |
| 1 | `645` | Royal Guard | Machine 1900/2200 |
| 3 | `669` | Shadow Spell | magica |
| 2 | `685` | Acid Trap Hole | armadilha |
| 2 | `687` | Goblin Fan | armadilha |
| 2 | `690` | Fake Trap | armadilha |

31 monstros, 6 armadilhas e 3 mágicas, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (65 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 26 |
| `014` | Battle Steer | 26 |
| `019` | Right Arm of the Forbidden One | 6 |
| `030` | Zombie Warrior | 26 |
| `032` | Two-headed King Rex | 26 |
| `036` | The Snake Hair | 76 |
| `078` | Axe Raider | 26 |
| `081` | Crawling Dragon #2 | 26 |
| `083` | Castle of Dark Illusions | 26 |
| `086` | Barox | 26 |
| `087` | Dark Chimera | 26 |
| `089` | Catapult Turtle | 26 |
| `091` | Mystic Horseman | 26 |
| `093` | Zanki | 76 |
| `095` | Crass Clown | 76 |
| `097` | Dragon Zombie | 76 |
| `099` | Pumpking the King of Ghosts | 76 |
| `106` | Spirit of the Winds | 26 |
| `108` | Graveyard and the Hand of Invitation | 26 |
| `124` | Ancient Tool | 50 |
| `127` | Ansatsu | 26 |
| `131` | Octoberser | 26 |
| `132` | The 13th Grave | 26 |
| `139` | Blue-eyed Silver Zombie | 26 |
| `150` | Akihiron | 26 |
| `170` | Spirit of the Harp | 26 |
| `204` | Mabarrel | 26 |
| `213` | Aqua Madoor | 26 |
| `215` | Flame Ghost | 26 |
| `228` | Wood Remains | 26 |
| `283` | Holograh | 26 |
| `286` | Gatekeeper | 26 |
| `366` | Labyrinth Wall | 26 |
| `368` | Shadow Ghoul | 50 |
| `379` | La Jinn the Mystical Genie | 26 |
| `388` | Pendulum Machine | 70 |
| `405` | Saber Slasher | 50 |
| `406` | Yaiba Robo | 26 |
| `408` | Giant Mech-soldier | 6 |
| `409` | Metal Dragon | 6 |
| `412` | Giga-tech Wolf | 26 |
| `413` | Cyber Soldier | 50 |
| `414` | Shovel Crusher | 26 |
| `415` | Mechanicalchacer | 26 |
| `416` | Blocker | 26 |
| `417` | Blast Juggler | 26 |
| `419` | Giganto | 26 |
| `423` | Dice Armadillo | 26 |
| `425` | Thunder Dragon | 26 |
| `438` | Metal Fish | 26 |
| `441` | Mech Bass | 26 |
| `460` | Bolt Escargot | 26 |
| `462` | The Immortal of Thunder | 26 |
| `468` | Queen Bird | 26 |
| `491` | Peacock | 26 |
| `508` | Cyber Saurus | 50 |
| `512` | Cannon Soldier | 26 |
| `513` | Guardian of the Throne Room | 26 |
| `514` | Brave Scizzar | 26 |
| `557` | Steel Ogre Grotto #1 | 6 |
| `585` | Mechanical Snail | 26 |
| `633` | Winged Egg of New Life | 26 |
| `636` | Blue-winged Crown | 26 |
| `643` | Disk Magician | 26 |
| `648` | Machine Attacker | 50 |

### sa-pow (70 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 26 |
| `014` | Battle Steer | 24 |
| `019` | Right Arm of the Forbidden One | 8 |
| `030` | Zombie Warrior | 24 |
| `032` | Two-headed King Rex | 24 |
| `036` | The Snake Hair | 74 |
| `078` | Axe Raider | 24 |
| `081` | Crawling Dragon #2 | 24 |
| `083` | Castle of Dark Illusions | 24 |
| `086` | Barox | 24 |
| `087` | Dark Chimera | 24 |
| `089` | Catapult Turtle | 24 |
| `091` | Mystic Horseman | 24 |
| `093` | Zanki | 74 |
| `095` | Crass Clown | 50 |
| `097` | Dragon Zombie | 74 |
| `099` | Pumpking the King of Ghosts | 74 |
| `106` | Spirit of the Winds | 24 |
| `108` | Graveyard and the Hand of Invitation | 24 |
| `124` | Ancient Tool | 50 |
| `127` | Ansatsu | 24 |
| `131` | Octoberser | 24 |
| `132` | The 13th Grave | 24 |
| `139` | Blue-eyed Silver Zombie | 24 |
| `150` | Akihiron | 24 |
| `170` | Spirit of the Harp | 24 |
| `204` | Mabarrel | 24 |
| `213` | Aqua Madoor | 24 |
| `215` | Flame Ghost | 24 |
| `228` | Wood Remains | 24 |
| `283` | Holograh | 24 |
| `286` | Gatekeeper | 24 |
| `366` | Labyrinth Wall | 24 |
| `368` | Shadow Ghoul | 50 |
| `379` | La Jinn the Mystical Genie | 24 |
| `388` | Pendulum Machine | 74 |
| `391` | Zoa | 52 |
| `392` | Metalzoa | 4 |
| `405` | Saber Slasher | 50 |
| `406` | Yaiba Robo | 24 |
| `407` | Machine King | 26 |
| `408` | Giant Mech-soldier | 8 |
| `409` | Metal Dragon | 8 |
| `412` | Giga-tech Wolf | 24 |
| `413` | Cyber Soldier | 50 |
| `414` | Shovel Crusher | 24 |
| `415` | Mechanicalchacer | 24 |
| `416` | Blocker | 24 |
| `417` | Blast Juggler | 24 |
| `419` | Giganto | 24 |
| `423` | Dice Armadillo | 24 |
| `425` | Thunder Dragon | 24 |
| `438` | Metal Fish | 24 |
| `441` | Mech Bass | 24 |
| `460` | Bolt Escargot | 24 |
| `462` | The Immortal of Thunder | 24 |
| `468` | Queen Bird | 24 |
| `491` | Peacock | 24 |
| `508` | Cyber Saurus | 50 |
| `509` | Bracchio-raidus | 10 |
| `512` | Cannon Soldier | 24 |
| `513` | Guardian of the Throne Room | 24 |
| `514` | Brave Scizzar | 24 |
| `557` | Steel Ogre Grotto #1 | 8 |
| `564` | Great Mammoth of Goldfine | 26 |
| `585` | Mechanical Snail | 24 |
| `633` | Winged Egg of New Life | 24 |
| `636` | Blue-winged Crown | 24 |
| `643` | Disk Magician | 24 |
| `648` | Machine Attacker | 50 |

### sa-tec (71 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `002` | Mystical Elf | 24 |
| `014` | Battle Steer | 24 |
| `019` | Right Arm of the Forbidden One | 4 |
| `030` | Zombie Warrior | 24 |
| `032` | Two-headed King Rex | 24 |
| `036` | The Snake Hair | 70 |
| `078` | Axe Raider | 24 |
| `081` | Crawling Dragon #2 | 24 |
| `083` | Castle of Dark Illusions | 24 |
| `086` | Barox | 24 |
| `087` | Dark Chimera | 24 |
| `089` | Catapult Turtle | 24 |
| `091` | Mystic Horseman | 24 |
| `093` | Zanki | 70 |
| `095` | Crass Clown | 46 |
| `097` | Dragon Zombie | 70 |
| `106` | Spirit of the Winds | 24 |
| `108` | Graveyard and the Hand of Invitation | 24 |
| `124` | Ancient Tool | 46 |
| `127` | Ansatsu | 24 |
| `131` | Octoberser | 24 |
| `132` | The 13th Grave | 24 |
| `139` | Blue-eyed Silver Zombie | 24 |
| `150` | Akihiron | 24 |
| `170` | Spirit of the Harp | 24 |
| `204` | Mabarrel | 24 |
| `213` | Aqua Madoor | 24 |
| `215` | Flame Ghost | 24 |
| `228` | Wood Remains | 24 |
| `283` | Holograh | 24 |
| `286` | Gatekeeper | 24 |
| `319` | Mystical Moon | 40 |
| `320` | Stop Defense | 40 |
| `322` | Violet Crystal | 20 |
| `325` | Machine Conversion Factory | 20 |
| `331` | Wasteland | 40 |
| `335` | Yami | 40 |
| `347` | Tremendous Fire | 40 |
| `366` | Labyrinth Wall | 24 |
| `368` | Shadow Ghoul | 46 |
| `379` | La Jinn the Mystical Genie | 24 |
| `405` | Saber Slasher | 46 |
| `406` | Yaiba Robo | 24 |
| `412` | Giga-tech Wolf | 24 |
| `413` | Cyber Soldier | 46 |
| `414` | Shovel Crusher | 24 |
| `415` | Mechanicalchacer | 24 |
| `416` | Blocker | 24 |
| `417` | Blast Juggler | 24 |
| `423` | Dice Armadillo | 24 |
| `425` | Thunder Dragon | 24 |
| `441` | Mech Bass | 24 |
| `460` | Bolt Escargot | 24 |
| `462` | The Immortal of Thunder | 24 |
| `468` | Queen Bird | 24 |
| `491` | Peacock | 24 |
| `508` | Cyber Saurus | 46 |
| `512` | Cannon Soldier | 24 |
| `513` | Guardian of the Throne Room | 24 |
| `514` | Brave Scizzar | 24 |
| `557` | Steel Ogre Grotto #1 | 4 |
| `585` | Mechanical Snail | 24 |
| `633` | Winged Egg of New Life | 24 |
| `636` | Blue-winged Crown | 24 |
| `643` | Disk Magician | 24 |
| `648` | Machine Attacker | 46 |
| `658` | Metalmorph | 40 |
| `660` | Stain Storm | 40 |
| `684` | Invisible Wire | 20 |
| `685` | Acid Trap Hole | 20 |
| `688` | Bad Reaction to Simochi | 20 |

## Comportamento e perfil de IA

O pool é dominado por Machine (764/2048) com equipamentos de máquina e armadilhas; não há terreno. O estilo observável é invocar máquinas fortes, equipá-las e atacar. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":false,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. `playsFieldSpells: false` também é o default e é coerente com a amostra canônica, que não contém nenhum terreno.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original; as armadilhas (Acid Trap Hole, Goblin Fan, Fake Trap) dependem do suporte de armadilhas existente. A dificuldade não modifica essas regras.

### Partida observada

Teste de integração com motor real e catálogo selado: seed `2`, pausa zero, jogador com os 14 monstros de menor ataque (até três cópias, 40 cartas), passando fases.

| Critério | Resultado |
|---|---|
| Início | `in_progress` |
| Ações recusadas / incidentes | 0 / 0 |
| Ações da CPU | 32 |
| Maior sequência da CPU num turno | 9 |
| Invocações / ataques | 4 / 4 |
| Retorno ao jogador | Sim, antes de 100 ações |
| Desfecho do motor | `decisive`, `P2`, `lp_depleted` |

Nenhuma rendição ou resultado artificial foi usado.

## Fontes e reprodução

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 33`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=33 --id=guardian-sebek --difficulty=hard
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
