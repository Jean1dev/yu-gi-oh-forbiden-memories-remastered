# Mage Soldier

> Fonte de dados: `packages/data/data/duelists/mage-soldier.json` · Entrada no roster: `mage-soldier`

| Campo | Valor |
|---|---|
| Id no FM | 18 |
| Mão no original | 12 cartas (contexto histórico) |
| Dificuldade | `medium` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/mage-soldier.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Mage Soldier (id 18) abre o bloco dos magos no `duelistinfo`, antes de Jono 2nd e Teana 2nd. É uma variante única. A dificuldade `medium` segue: (1) a posição no meio da campanha; (2) `HandSize = 12`; (3) o pool — 150 cartas com núcleo Fiend de 950–1500 ATK (Dark Titan of Terror, Horn Imp, Lord of Zemia, Mystic Clown) e picos como Jirai Gumo (2200, peso 20) e 7 Colored Fish/Giant Red Seasnake (1800).

`medium` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 12` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #50 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de capuz e manto cinza-aço com broche em losango e cajado de orbe âmbar, diante de colunas de santuário sob céu cinza-azulado. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Mage Soldier original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/mage-soldier.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

150 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `003` | Hitotsu-me Giant | Beast-Warrior 1200/1000 | 12 |
| `005` | Ryu-kishin | Fiend 1000/500 | 1 |
| `006` | Feral Imp | Fiend 1300/1400 | 6 |
| `007` | Winged Dragon #1 | Dragon 1400/1200 | 12 |
| `010` | Blackland Fire Dragon | Dragon 1500/800 | 20 |
| `013` | Tyhone | Winged Beast 1200/1400 | 12 |
| `025` | Horn Imp | Fiend 1300/1000 | 42 |
| `041` | Celtic Guardian | Warrior 1400/1200 | 12 |
| `044` | Rogue Doll | Spellcaster 1600/1000 | 12 |
| `048` | Sangan | Fiend 1000/600 | 1 |
| `053` | Killer Needle | Insect 1200/1000 | 12 |
| `054` | Gokibore | Insect 1200/1400 | 12 |
| `058` | Kuriboh | Fiend 300/200 | 1 |
| `060` | Great White | Fish 1600/800 | 24 |
| `064` | Tiger Axe | Beast-Warrior 1300/1100 | 24 |
| `070` | Fiend Kraken | Aqua 1200/1400 | 12 |
| `076` | Krokodilus | Reptile 1100/1200 | 20 |
| `077` | Grappler | Reptile 1300/1200 | 20 |
| `080` | Uraby | Dinosaur 1500/800 | 20 |
| `083` | Castle of Dark Illusions | Fiend 920/1930 | 1 |
| `084` | Reaper of the Cards | Fiend 1380/1930 | 1 |
| `086` | Barox | Fiend 1380/1530 | 1 |
| `087` | Dark Chimera | Fiend 1610/1460 | 1 |
| `088` | Metal Guardian | Fiend 1150/2150 | 1 |
| `095` | Crass Clown | Fiend 1350/1400 | 2 |
| `102` | Mask of Darkness | Fiend 900/400 | 1 |
| `103` | Job-Change Mirror | Fiend 800/1300 | 4 |
| `109` | Goddess with the Third Eye | Fairy 1200/1000 | 12 |
| `112` | That Which Feeds on Life | Fiend 1200/1000 | 24 |
| `115` | Kamion Wizard | Spellcaster 1300/1100 | 24 |
| `117` | Spirit of the Books | Winged Beast 1400/1200 | 12 |
| `119` | Trial of Nightmares | Fiend 1300/900 | 24 |
| `121` | Sleeping Lion | Beast 700/1700 | 24 |
| `125` | Faith Bird | Winged Beast 1500/1100 | 12 |
| `136` | Witty Phantom | Fiend 1400/1300 | 4 |
| `137` | Mystery Hand | Fiend 500/500 | 1 |
| `146` | Temple of Skulls | Zombie 900/1300 | 12 |
| `148` | The Shadow Who Controls the Dark | Fiend 800/700 | 1 |
| `149` | Lord of the Lamp | Fiend 1400/1200 | 24 |
| `151` | Rhaimundos of the Red Sword | Warrior 1200/1300 | 20 |
| `162` | Tainted Wisdom | Fiend 1250/800 | 2 |
| `163` | Lisark | Beast 1300/1300 | 12 |
| `164` | Lord of Zemia | Fiend 1300/1000 | 40 |
| `166` | Mysterious Puppeteer | Warrior 1000/1500 | 20 |
| `169` | Dark King of the Abyss | Fiend 1200/800 | 1 |
| `171` | Big Eye | Fiend 1200/1000 | 24 |
| `173` | Dark Prisoner | Fiend 600/1000 | 1 |
| `175` | Ancient Brain | Fiend 1000/700 | 1 |
| `178` | Claw Reacher | Fiend 1000/800 | 1 |
| `181` | Dark Shade | Fiend 1000/1000 | 1 |
| `186` | Fiend Refrection #2 | Winged Beast 1100/1400 | 20 |
| `193` | Turtle Tiger | Aqua 1000/1500 | 20 |
| `194` | Terra the Terrible | Fiend 1200/1300 | 40 |
| `196` | Arma Knight | Aqua 1000/1200 | 12 |
| `201` | Frenzied Panda | Beast 1200/1000 | 12 |
| `204` | Mabarrel | Fiend 1700/1400 | 1 |
| `216` | Dryad | Spellcaster 1200/1400 | 12 |
| `220` | Masked Sorcerer | Spellcaster 900/1400 | 20 |
| `222` | Midnight Fiend | Fiend 800/600 | 1 |
| `225` | Fiend Sword | Warrior 1400/800 | 12 |
| `232` | Madjinn Gunn | Fiend 600/800 | 1 |
| `233` | Dark Titan of Terror | Fiend 1300/1100 | 48 |
| `234` | Beautiful Headhuntress | Warrior 1600/800 | 24 |
| `236` | Guardian of the Labyrinth | Warrior 1000/1200 | 12 |
| `240` | The Drdek | Fiend 700/800 | 1 |
| `241` | Dark Assailant | Zombie 1200/1200 | 24 |
| `242` | Candle of Fate | Fiend 600/600 | 1 |
| `245` | Meda Bat | Fiend 800/400 | 1 |
| `248` | Master & Expert | Beast 1200/1000 | 12 |
| `249` | Water Omotics | Aqua 1400/1200 | 12 |
| `254` | Embryonic Beast | Fiend 500/750 | 1 |
| `255` | Prevent Rat | Beast 500/2000 | 20 |
| `256` | Dimensional Warrior | Warrior 1200/1000 | 12 |
| `259` | Ancient Sorcerer | Spellcaster 1000/1300 | 20 |
| `261` | Wicked Mirror | Fiend 700/600 | 1 |
| `269` | Versago the Destroyer | Fiend 1100/900 | 1 |
| `271` | Megirus Light | Fiend 900/600 | 1 |
| `272` | Mavelus | Winged Beast 1300/900 | 12 |
| `275` | Ground Attacker Bugroth | Machine 1500/1000 | 20 |
| `277` | Gorgon Egg | Fiend 300/1300 | 1 |
| `279` | King Fog | Fiend 1000/900 | 1 |
| `280` | Protector of the Throne | Warrior 800/1500 | 20 |
| `281` | Mystic Clown | Fiend 1500/1000 | 40 |
| `287` | Ogre of the Black Shadow | Beast-Warrior 1200/1400 | 12 |
| `288` | Dark Artist | Fiend 600/1400 | 1 |
| `291` | Fireyarou | Pyro 1300/1000 | 20 |
| `293` | Masaki the Legendary Swordsman | Warrior 1100/1100 | 12 |
| `295` | Bio Plant | Fiend 600/1300 | 1 |
| `297` | Cyber Soldier of Darkworld | Machine 1400/1200 | 12 |
| `335` | Yami | magica | 12 |
| `341` | Soul of the Pure | magica | 24 |
| `346` | Ookazi | magica | 12 |
| `361` | Flying Penguin | Aqua 1200/1000 | 12 |
| `363` | Fairy's Gift | Spellcaster 1400/1000 | 24 |
| `367` | Jirai Gumo | Insect 2200/100 | 20 |
| `377` | Ryu-kishin Powered | Fiend 1600/1200 | 1 |
| `379` | La Jinn the Mystical Genie | Fiend 1800/1000 | 1 |
| `381` | Toon Alligator | Reptile 800/1600 | 24 |
| `384` | Dark Rabbit | Beast 1100/1500 | 12 |
| `402` | Monster Eye | Fiend 250/300 | 1 |
| `406` | Yaiba Robo | Machine 1000/1300 | 20 |
| `412` | Giga-tech Wolf | Machine 1200/1400 | 12 |
| `418` | Golgoil | Machine 900/1600 | 20 |
| `430` | Water Magician | Spellcaster 1400/1000 | 24 |
| `435` | Water Girl | Aqua 1250/1000 | 16 |
| `440` | 7 Colored Fish | Fish 1800/800 | 12 |
| `445` | Guardian of the Sea | Aqua 1300/1000 | 20 |
| `447` | Giant Red Seasnake | Aqua 1800/800 | 12 |
| `454` | Destroyer Golem | Rock 1500/1000 | 20 |
| `455` | Barrel Rock | Rock 1000/1300 | 20 |
| `456` | Minomushi Warrior | Warrior 1300/1200 | 20 |
| `457` | Stone Ghost | Rock 1200/1000 | 12 |
| `459` | Tripwire Beast | Thunder 1200/1300 | 20 |
| `474` | Sea Kamen | Aqua 1100/1300 | 24 |
| `480` | Kuwagata α | Insect 1250/1000 | 16 |
| `490` | Needle Ball | Fiend 750/700 | 1 |
| `496` | Wilmee | Beast 1000/1200 | 12 |
| `497` | Yado Karu | Aqua 900/1700 | 12 |
| `498` | Morinphen | Fiend 1550/1300 | 1 |
| `502` | D. Human | Warrior 1300/1100 | 24 |
| `504` | Fungi of the Musk | Fiend 400/300 | 1 |
| `514` | Brave Scizzar | Machine 1300/1000 | 20 |
| `515` | The Statue of Easter Island | Rock 1100/1400 | 20 |
| `523` | The Bistro Butcher | Fiend 1800/1000 | 1 |
| `535` | Kamakiriman | Insect 1150/1400 | 16 |
| `550` | Behegon | Aqua 1350/1000 | 20 |
| `552` | Winged Dragon #2 | Winged Beast 1200/1000 | 12 |
| `560` | Invader from Another Dimension | Fiend 950/1400 | 44 |
| `561` | Lesser Dragon | Dragon 1200/1000 | 12 |
| `563` | Wretched Ghost of the Attic | Fiend 550/400 | 1 |
| `574` | Witch of the Black Forest | Spellcaster 1100/1200 | 20 |
| `578` | Leo Wizard | Spellcaster 1350/1200 | 16 |
| `581` | Takuhee | Winged Beast 1450/1000 | 20 |
| `583` | Weather Report | Aqua 950/1500 | 20 |
| `599` | Violent Rain | Aqua 1550/800 | 20 |
| `600` | Key Mace #2 | Fiend 1050/1200 | 32 |
| `603` | Fairy Dragon | Dragon 1100/1200 | 20 |
| `607` | Great Bill | Beast 1250/1300 | 16 |
| `608` | Shining Friendship | Fairy 1300/1100 | 24 |
| `611` | Hiro's Shadow Scout | Fiend 650/500 | 1 |
| `615` | Armored Starfish | Aqua 850/1400 | 16 |
| `616` | Hourglass of Courage | Fairy 1100/1200 | 20 |
| `620` | Snakeyashi | Plant 1000/1200 | 12 |
| `623` | The Thing That Hides In the Mud | Rock 1200/1300 | 20 |
| `630` | Ancient Lizard Warrior | Reptile 1400/1100 | 20 |
| `634` | Night Lizard | Aqua 1150/1300 | 20 |
| `643` | Disk Magician | Machine 1350/1000 | 20 |
| `647` | Hyosube | Aqua 1500/900 | 24 |
| `649` | Hibikime | Warrior 1450/1000 | 20 |
| `650` | Whiptail Crow | Fiend 1650/1600 | 1 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 33 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são 7 Colored Fish (1800) ×1, Mystic Clown (1500) ×2, Hyosube (1500) ×1. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `003` | Hitotsu-me Giant | Beast-Warrior 1200/1000 |
| 2 | `007` | Winged Dragon #1 | Dragon 1400/1200 |
| 1 | `025` | Horn Imp | Fiend 1300/1000 |
| 1 | `041` | Celtic Guardian | Warrior 1400/1200 |
| 1 | `086` | Barox | Fiend 1380/1530 |
| 1 | `103` | Job-Change Mirror | Fiend 800/1300 |
| 1 | `115` | Kamion Wizard | Spellcaster 1300/1100 |
| 1 | `117` | Spirit of the Books | Winged Beast 1400/1200 |
| 2 | `164` | Lord of Zemia | Fiend 1300/1000 |
| 1 | `193` | Turtle Tiger | Aqua 1000/1500 |
| 1 | `196` | Arma Knight | Aqua 1000/1200 |
| 1 | `220` | Masked Sorcerer | Spellcaster 900/1400 |
| 3 | `233` | Dark Titan of Terror | Fiend 1300/1100 |
| 1 | `255` | Prevent Rat | Beast 500/2000 |
| 1 | `259` | Ancient Sorcerer | Spellcaster 1000/1300 |
| 1 | `272` | Mavelus | Winged Beast 1300/900 |
| 2 | `281` | Mystic Clown | Fiend 1500/1000 |
| 2 | `418` | Golgoil | Machine 900/1600 |
| 1 | `440` | 7 Colored Fish | Fish 1800/800 |
| 1 | `480` | Kuwagata α | Insect 1250/1000 |
| 1 | `490` | Needle Ball | Fiend 750/700 |
| 1 | `497` | Yado Karu | Aqua 900/1700 |
| 1 | `502` | D. Human | Warrior 1300/1100 |
| 1 | `504` | Fungi of the Musk | Fiend 400/300 |
| 1 | `552` | Winged Dragon #2 | Winged Beast 1200/1000 |
| 2 | `600` | Key Mace #2 | Fiend 1050/1200 |
| 1 | `608` | Shining Friendship | Fairy 1300/1100 |
| 1 | `616` | Hourglass of Courage | Fairy 1100/1200 |
| 1 | `623` | The Thing That Hides In the Mud | Rock 1200/1300 |
| 1 | `634` | Night Lizard | Aqua 1150/1300 |
| 1 | `643` | Disk Magician | Machine 1350/1000 |
| 1 | `647` | Hyosube | Aqua 1500/900 |
| 1 | `649` | Hibikime | Warrior 1450/1000 |

40 monstros, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (76 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `005` | Ryu-kishin | 26 |
| `006` | Feral Imp | 52 |
| `013` | Tyhone | 28 |
| `020` | Left Arm of the Forbidden One | 8 |
| `025` | Horn Imp | 26 |
| `026` | Battle Ox | 26 |
| `027` | Beaver Warrior | 26 |
| `031` | Koumori Dragon | 26 |
| `036` | The Snake Hair | 26 |
| `041` | Celtic Guardian | 26 |
| `043` | Karbonala Warrior | 26 |
| `044` | Rogue Doll | 26 |
| `046` | Griffore | 26 |
| `048` | Sangan | 26 |
| `049` | Big Insect | 26 |
| `054` | Gokibore | 26 |
| `055` | Giant Flea | 26 |
| `058` | Kuriboh | 26 |
| `070` | Fiend Kraken | 26 |
| `071` | Jellyfish | 26 |
| `077` | Grappler | 26 |
| `095` | Crass Clown | 52 |
| `103` | Job-Change Mirror | 26 |
| `115` | Kamion Wizard | 26 |
| `119` | Trial of Nightmares | 26 |
| `121` | Sleeping Lion | 26 |
| `125` | Faith Bird | 26 |
| `136` | Witty Phantom | 48 |
| `137` | Mystery Hand | 24 |
| `148` | The Shadow Who Controls the Dark | 24 |
| `149` | Lord of the Lamp | 48 |
| `162` | Tainted Wisdom | 24 |
| `164` | Lord of Zemia | 24 |
| `166` | Mysterious Puppeteer | 24 |
| `168` | Darkfire Dragon | 24 |
| `169` | Dark King of the Abyss | 24 |
| `171` | Big Eye | 24 |
| `173` | Dark Prisoner | 24 |
| `175` | Ancient Brain | 24 |
| `178` | Claw Reacher | 24 |
| `181` | Dark Shade | 24 |
| `186` | Fiend Refrection #2 | 24 |
| `193` | Turtle Tiger | 24 |
| `194` | Terra the Terrible | 48 |
| `222` | Midnight Fiend | 24 |
| `230` | Rare Fish | 24 |
| `232` | Madjinn Gunn | 24 |
| `233` | Dark Titan of Terror | 48 |
| `240` | The Drdek | 24 |
| `242` | Candle of Fate | 24 |
| `245` | Meda Bat | 24 |
| `254` | Embryonic Beast | 24 |
| `255` | Prevent Rat | 24 |
| `261` | Wicked Mirror | 24 |
| `269` | Versago the Destroyer | 24 |
| `271` | Megirus Light | 24 |
| `277` | Gorgon Egg | 24 |
| `279` | King Fog | 24 |
| `281` | Mystic Clown | 8 |
| `295` | Bio Plant | 24 |
| `303` | Dark Energy | 50 |
| `335` | Yami | 50 |
| `402` | Monster Eye | 24 |
| `412` | Giga-tech Wolf | 24 |
| `415` | Mechanicalchacer | 24 |
| `416` | Blocker | 24 |
| `459` | Tripwire Beast | 24 |
| `466` | Skull Red Bird | 24 |
| `490` | Needle Ball | 24 |
| `504` | Fungi of the Musk | 24 |
| `511` | Bean Soldier | 24 |
| `512` | Cannon Soldier | 24 |
| `563` | Wretched Ghost of the Attic | 24 |
| `597` | Pale Beast | 24 |
| `608` | Shining Friendship | 26 |
| `611` | Hiro's Shadow Scout | 24 |

### sa-pow (83 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `005` | Ryu-kishin | 20 |
| `006` | Feral Imp | 45 |
| `013` | Tyhone | 22 |
| `020` | Left Arm of the Forbidden One | 6 |
| `025` | Horn Imp | 20 |
| `026` | Battle Ox | 22 |
| `027` | Beaver Warrior | 22 |
| `031` | Koumori Dragon | 22 |
| `032` | Two-headed King Rex | 24 |
| `036` | The Snake Hair | 22 |
| `041` | Celtic Guardian | 22 |
| `043` | Karbonala Warrior | 22 |
| `044` | Rogue Doll | 22 |
| `046` | Griffore | 22 |
| `048` | Sangan | 20 |
| `049` | Big Insect | 22 |
| `054` | Gokibore | 22 |
| `055` | Giant Flea | 22 |
| `058` | Kuriboh | 20 |
| `070` | Fiend Kraken | 22 |
| `071` | Jellyfish | 22 |
| `077` | Grappler | 22 |
| `081` | Crawling Dragon #2 | 24 |
| `083` | Castle of Dark Illusions | 72 |
| `086` | Barox | 72 |
| `095` | Crass Clown | 45 |
| `103` | Job-Change Mirror | 20 |
| `115` | Kamion Wizard | 20 |
| `119` | Trial of Nightmares | 20 |
| `121` | Sleeping Lion | 20 |
| `125` | Faith Bird | 22 |
| `136` | Witty Phantom | 44 |
| `137` | Mystery Hand | 20 |
| `148` | The Shadow Who Controls the Dark | 20 |
| `149` | Lord of the Lamp | 44 |
| `162` | Tainted Wisdom | 22 |
| `164` | Lord of Zemia | 22 |
| `166` | Mysterious Puppeteer | 22 |
| `168` | Darkfire Dragon | 22 |
| `169` | Dark King of the Abyss | 22 |
| `170` | Spirit of the Harp | 24 |
| `171` | Big Eye | 22 |
| `173` | Dark Prisoner | 22 |
| `175` | Ancient Brain | 22 |
| `178` | Claw Reacher | 22 |
| `181` | Dark Shade | 22 |
| `186` | Fiend Refrection #2 | 22 |
| `193` | Turtle Tiger | 22 |
| `194` | Terra the Terrible | 44 |
| `222` | Midnight Fiend | 22 |
| `230` | Rare Fish | 22 |
| `232` | Madjinn Gunn | 22 |
| `233` | Dark Titan of Terror | 44 |
| `240` | The Drdek | 22 |
| `242` | Candle of Fate | 22 |
| `245` | Meda Bat | 22 |
| `254` | Embryonic Beast | 22 |
| `255` | Prevent Rat | 22 |
| `261` | Wicked Mirror | 22 |
| `269` | Versago the Destroyer | 22 |
| `271` | Megirus Light | 22 |
| `277` | Gorgon Egg | 22 |
| `279` | King Fog | 22 |
| `281` | Mystic Clown | 6 |
| `295` | Bio Plant | 22 |
| `335` | Yami | 30 |
| `379` | La Jinn the Mystical Genie | 44 |
| `402` | Monster Eye | 22 |
| `412` | Giga-tech Wolf | 22 |
| `415` | Mechanicalchacer | 22 |
| `416` | Blocker | 22 |
| `459` | Tripwire Beast | 22 |
| `462` | The Immortal of Thunder | 24 |
| `466` | Skull Red Bird | 22 |
| `490` | Needle Ball | 22 |
| `504` | Fungi of the Musk | 22 |
| `511` | Bean Soldier | 22 |
| `512` | Cannon Soldier | 22 |
| `563` | Wretched Ghost of the Attic | 22 |
| `597` | Pale Beast | 22 |
| `608` | Shining Friendship | 22 |
| `611` | Hiro's Shadow Scout | 22 |
| `636` | Blue-winged Crown | 24 |

### sa-tec (51 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `005` | Ryu-kishin | 40 |
| `020` | Left Arm of the Forbidden One | 12 |
| `025` | Horn Imp | 40 |
| `048` | Sangan | 40 |
| `058` | Kuriboh | 40 |
| `103` | Job-Change Mirror | 40 |
| `115` | Kamion Wizard | 40 |
| `119` | Trial of Nightmares | 40 |
| `121` | Sleeping Lion | 40 |
| `137` | Mystery Hand | 38 |
| `148` | The Shadow Who Controls the Dark | 38 |
| `162` | Tainted Wisdom | 38 |
| `164` | Lord of Zemia | 38 |
| `169` | Dark King of the Abyss | 38 |
| `171` | Big Eye | 38 |
| `173` | Dark Prisoner | 38 |
| `175` | Ancient Brain | 38 |
| `178` | Claw Reacher | 38 |
| `181` | Dark Shade | 38 |
| `222` | Midnight Fiend | 38 |
| `232` | Madjinn Gunn | 38 |
| `233` | Dark Titan of Terror | 32 |
| `240` | The Drdek | 38 |
| `242` | Candle of Fate | 38 |
| `245` | Meda Bat | 38 |
| `254` | Embryonic Beast | 38 |
| `255` | Prevent Rat | 38 |
| `261` | Wicked Mirror | 38 |
| `269` | Versago the Destroyer | 38 |
| `271` | Megirus Light | 38 |
| `277` | Gorgon Egg | 38 |
| `279` | King Fog | 38 |
| `281` | Mystic Clown | 12 |
| `295` | Bio Plant | 38 |
| `303` | Dark Energy | 72 |
| `304` | Axe of Despair | 76 |
| `321` | Malevolent Nuzzler | 40 |
| `325` | Machine Conversion Factory | 40 |
| `335` | Yami | 72 |
| `402` | Monster Eye | 38 |
| `490` | Needle Ball | 38 |
| `504` | Fungi of the Musk | 38 |
| `563` | Wretched Ghost of the Attic | 38 |
| `611` | Hiro's Shadow Scout | 38 |
| `655` | Cursebreaker | 36 |
| `683` | Bear Trap | 40 |
| `684` | Invisible Wire | 40 |
| `685` | Acid Trap Hole | 40 |
| `686` | Widespread Ruin | 40 |
| `688` | Bad Reaction to Simochi | 72 |
| `690` | Fake Trap | 40 |

## Comportamento e perfil de IA

O pool é disperso, puxado para Fiend e Aqua, com pouca magia e Yami como terreno raro (12/2048). O estilo observável é de deck de monstros: invocar o maior e trocar golpes. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":false,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. `playsFieldSpells: false` também é o default e é coerente com a amostra canônica, que não contém nenhum terreno (o pool tem terreno, mas a seed não o sorteou).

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

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 18`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=18 --id=mage-soldier --difficulty=medium
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
