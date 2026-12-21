# Seto

> Fonte de dados: `packages/data/data/duelists/seto.json` · Entrada no roster: `seto`

| Campo | Valor |
|---|---|
| Id no FM | 7 |
| Mão no original | 10 cartas (contexto histórico) |
| Dificuldade | `medium` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/seto.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Seto (id 7) é o primeiro dos três encontros com o sacerdote no `duelistinfo`, logo depois dos aldeões e antes de Heishin. É a variante inicial e não foi agrupada com Seto 2nd (32) nem Seto 3rd (36), que têm pools próprios. A dificuldade `medium` segue: (1) a posição como o primeiro duelo "de chefe" depois dos aldeões; (2) `HandSize = 10`, o dobro dos encontros iniciais; (3) o pool — Beaver Warrior (1200) e magias como Dark Hole são o núcleo, com picos raros como Gaia the Fierce Knight (2300, peso 8), La Jinn (1800) e Battle Ox (1700).

`medium` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 10` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #39 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de cabelo em pontas na sombra, manto branco com detalhes azuis e broche em asa, diante de torres de castelo sob um céu carmesim, com halo azul-claro — tema do sacerdote do palácio. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Seto original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/seto.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

81 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `003` | Hitotsu-me Giant | Beast-Warrior 1200/1000 | 12 |
| `005` | Ryu-kishin | Fiend 1000/500 | 12 |
| `008` | Mushroom Man | Plant 800/600 | 1 |
| `009` | Shadow Specter | Zombie 500/200 | 48 |
| `016` | Time Wizard | Spellcaster 500/400 | 48 |
| `023` | The Wicked Worm Beast | Beast 1400/700 | 12 |
| `026` | Battle Ox | Beast-Warrior 1700/1000 | 12 |
| `027` | Beaver Warrior | Beast-Warrior 1200/1500 | 64 |
| `034` | Saggi the Dark Clown | Spellcaster 600/1500 | 12 |
| `038` | Gaia the Fierce Knight | Warrior 2300/2100 | 8 |
| `040` | Dragon Piper | Pyro 200/1800 | 1 |
| `058` | Kuriboh | Fiend 300/200 | 64 |
| `075` | Man-eating Plant | Plant 800/600 | 1 |
| `076` | Krokodilus | Reptile 1100/1200 | 1 |
| `077` | Grappler | Reptile 1300/1200 | 12 |
| `091` | Mystic Horseman | Beast 1300/1550 | 12 |
| `101` | Wings of Wicked Flame | Pyro 700/600 | 1 |
| `105` | Tomozaurus | Dinosaur 500/400 | 48 |
| `123` | Dark Plant | Plant 300/400 | 64 |
| `130` | Weather Control | Fairy 600/400 | 32 |
| `133` | Charubin the Fire Knight | Pyro 1100/800 | 1 |
| `137` | Mystery Hand | Fiend 500/500 | 32 |
| `157` | Firegrass | Plant 700/600 | 1 |
| `158` | Man Eater | Plant 800/600 | 1 |
| `167` | Ancient Jar | Rock 400/200 | 32 |
| `176` | Fire Eye | Pyro 800/600 | 1 |
| `180` | Arlownay | Plant 800/1000 | 1 |
| `192` | Key Mace | Fairy 400/300 | 48 |
| `197` | Mech Mole Zombie | Zombie 500/400 | 48 |
| `202` | Air Marmot of Nefariousness | Beast 400/600 | 32 |
| `210` | Hinotama Soul | Pyro 600/500 | 12 |
| `237` | Haniwa | Rock 500/500 | 32 |
| `238` | Yashinoki | Plant 800/600 | 1 |
| `273` | Ancient Tree of Enlightenment | Plant 600/1500 | 1 |
| `274` | Green Phantom King | Plant 500/1600 | 1 |
| `289` | Change Slime | Aqua 400/300 | 48 |
| `291` | Fireyarou | Pyro 1300/1000 | 1 |
| `330` | Forest | magica | 12 |
| `331` | Wasteland | magica | 12 |
| `332` | Mountain | magica | 12 |
| `333` | Sogen | magica | 12 |
| `334` | Umi | magica | 12 |
| `335` | Yami | magica | 12 |
| `336` | Dark Hole | magica | 64 |
| `341` | Soul of the Pure | magica | 10 |
| `346` | Ookazi | magica | 10 |
| `348` | Swords of Revealing Light | magica | 32 |
| `349` | Spellbinding Circle | magica | 32 |
| `377` | Ryu-kishin Powered | Fiend 1600/1200 | 12 |
| `379` | La Jinn the Mystical Genie | Fiend 1800/1000 | 12 |
| `387` | Mystic Lamp | Spellcaster 400/300 | 48 |
| `397` | Leghul | Insect 300/350 | 32 |
| `402` | Monster Eye | Fiend 250/300 | 32 |
| `410` | Mechanical Spider | Machine 400/500 | 48 |
| `411` | Bat | Machine 300/350 | 32 |
| `422` | Jinzo #7 | Machine 500/400 | 48 |
| `428` | Magician of Faith | Spellcaster 300/400 | 48 |
| `436` | White Dolphin | Fish 500/400 | 48 |
| `444` | Turu-Purun | Aqua 450/500 | 32 |
| `469` | Armed Ninja | Warrior 300/300 | 32 |
| `484` | Ameba | Aqua 300/350 | 32 |
| `485` | Korogashi | Insect 550/400 | 32 |
| `488` | Rainbow Flower | Plant 400/500 | 64 |
| `489` | Barrel Lily | Plant 1100/600 | 1 |
| `504` | Fungi of the Musk | Fiend 400/300 | 48 |
| `510` | Laughing Flower | Plant 900/500 | 1 |
| `511` | Bean Soldier | Plant 1400/1300 | 1 |
| `516` | Muka Muka | Rock 600/300 | 48 |
| `541` | Hane-Hane | Beast 450/500 | 32 |
| `547` | Griggle | Plant 350/300 | 64 |
| `548` | Bone Mouse | Zombie 400/300 | 48 |
| `558` | Pot the Trick | Rock 400/400 | 64 |
| `563` | Wretched Ghost of the Attic | Fiend 550/400 | 32 |
| `567` | Darkworld Thorns | Plant 1200/900 | 1 |
| `579` | Abyss Flower | Plant 750/400 | 4 |
| `588` | Living Vase | Plant 900/1100 | 1 |
| `589` | Tentacle Plant | Plant 500/600 | 12 |
| `620` | Snakeyashi | Plant 1000/1200 | 1 |
| `635` | Queen's Double | Warrior 350/300 | 32 |
| `644` | Flame Viper | Pyro 400/450 | 64 |
| `670` | Black Luster Ritual | ritual | 64 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 28 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são La Jinn the Mystical Genie (1800) ×1, Hitotsu-me Giant (1200) ×1, Mushroom Man (800) ×1, e Forest (`330`) ×1 e Mountain (`332`) ×1 entram como terrenos. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `003` | Hitotsu-me Giant | Beast-Warrior 1200/1000 |
| 1 | `008` | Mushroom Man | Plant 800/600 |
| 1 | `009` | Shadow Specter | Zombie 500/200 |
| 2 | `016` | Time Wizard | Spellcaster 500/400 |
| 2 | `058` | Kuriboh | Fiend 300/200 |
| 2 | `105` | Tomozaurus | Dinosaur 500/400 |
| 1 | `157` | Firegrass | Plant 700/600 |
| 1 | `167` | Ancient Jar | Rock 400/200 |
| 1 | `197` | Mech Mole Zombie | Zombie 500/400 |
| 1 | `237` | Haniwa | Rock 500/500 |
| 2 | `289` | Change Slime | Aqua 400/300 |
| 1 | `330` | Forest | magica |
| 1 | `332` | Mountain | magica |
| 1 | `336` | Dark Hole | magica |
| 1 | `346` | Ookazi | magica |
| 1 | `348` | Swords of Revealing Light | magica |
| 1 | `379` | La Jinn the Mystical Genie | Fiend 1800/1000 |
| 1 | `387` | Mystic Lamp | Spellcaster 400/300 |
| 2 | `428` | Magician of Faith | Spellcaster 300/400 |
| 1 | `436` | White Dolphin | Fish 500/400 |
| 3 | `488` | Rainbow Flower | Plant 400/500 |
| 2 | `504` | Fungi of the Musk | Fiend 400/300 |
| 1 | `516` | Muka Muka | Rock 600/300 |
| 2 | `558` | Pot the Trick | Rock 400/400 |
| 1 | `563` | Wretched Ghost of the Attic | Fiend 550/400 |
| 1 | `635` | Queen's Double | Warrior 350/300 |
| 2 | `644` | Flame Viper | Pyro 400/450 |
| 3 | `670` | Black Luster Ritual | ritual |

32 monstros, 5 mágicas e 3 rituais, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (84 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `008` | Mushroom Man | 42 |
| `019` | Right Arm of the Forbidden One | 5 |
| `050` | Basic Insect | 21 |
| `075` | Man-eating Plant | 115 |
| `098` | Clown Zombie | 21 |
| `101` | Wings of Wicked Flame | 42 |
| `104` | Curtain of the Dark Ones | 21 |
| `107` | Kageningen | 21 |
| `122` | Yamatano Dragon Scroll | 21 |
| `123` | Dark Plant | 21 |
| `130` | Weather Control | 21 |
| `133` | Charubin the Fire Knight | 21 |
| `134` | Mystical Capture Chain | 21 |
| `135` | Fiend's Hand | 21 |
| `137` | Mystery Hand | 21 |
| `145` | The Bewitching Phantom Thief | 21 |
| `152` | The Melting Red Shadow | 21 |
| `154` | Fire Reaper | 21 |
| `157` | Firegrass | 42 |
| `158` | Man Eater | 42 |
| `159` | Dig Beak | 21 |
| `174` | Hurricail | 21 |
| `176` | Fire Eye | 38 |
| `179` | Phantom Dewan | 21 |
| `180` | Arlownay | 21 |
| `182` | Masked Clown | 21 |
| `183` | Lucky Trinket | 21 |
| `185` | Eyearmor | 21 |
| `191` | LALA Li-oon | 21 |
| `195` | Doron | 21 |
| `198` | Happy Lover | 21 |
| `200` | Petit Dragon | 21 |
| `202` | Air Marmot of Nefariousness | 21 |
| `203` | Phantom Ghost | 21 |
| `207` | Droll Bird | 21 |
| `209` | Winged Cleaver | 21 |
| `210` | Hinotama Soul | 41 |
| `211` | Kaminarikozou | 21 |
| `212` | Meotoko | 21 |
| `214` | Kagemusha of the Blue Flame | 21 |
| `222` | Midnight Fiend | 21 |
| `227` | Hitodenchak | 21 |
| `229` | Hourglass of Life | 21 |
| `232` | Madjinn Gunn | 21 |
| `237` | Haniwa | 21 |
| `242` | Candle of Fate | 21 |
| `245` | Meda Bat | 22 |
| `254` | Embryonic Beast | 22 |
| `261` | Wicked Mirror | 22 |
| `268` | Sectarian of Secrets | 22 |
| `285` | Serpent Marauder | 22 |
| `292` | Psychic Kappa | 22 |
| `302` | Sword of Dark Destruction | 18 |
| `308` | Beast Fangs | 18 |
| `330` | Forest | 35 |
| `343` | Sparks | 18 |
| `344` | Hinotama | 18 |
| `420` | Cyber-Stein | 22 |
| `452` | Zarigun | 22 |
| `476` | Ganigumo | 22 |
| `486` | Boo Koo | 22 |
| `488` | Rainbow Flower | 22 |
| `492` | Hoshiningen | 22 |
| `501` | Man-eater Bug | 22 |
| `506` | Gale Dogra | 22 |
| `510` | Laughing Flower | 44 |
| `524` | Star Boy | 22 |
| `536` | Mechaleon | 22 |
| `540` | Skelengel | 22 |
| `544` | Dharma Cannon | 22 |
| `547` | Griggle | 22 |
| `549` | Frog the Jam | 22 |
| `556` | The Wandering Doomed | 22 |
| `579` | Abyss Flower | 44 |
| `589` | Tentacle Plant | 44 |
| `591` | Morphing Jar | 22 |
| `598` | Little Chimera | 22 |
| `602` | Penguin Soldier | 22 |
| `609` | Bladefly | 22 |
| `611` | Hiro's Shadow Scout | 22 |
| `677` | Hamburger Recipe | 18 |
| `682` | Eatgaboon | 18 |
| `683` | Bear Trap | 18 |
| `687` | Goblin Fan | 18 |

### sa-pow (84 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `008` | Mushroom Man | 44 |
| `019` | Right Arm of the Forbidden One | 5 |
| `040` | Dragon Piper | 21 |
| `050` | Basic Insect | 20 |
| `075` | Man-eating Plant | 116 |
| `076` | Krokodilus | 44 |
| `098` | Clown Zombie | 20 |
| `101` | Wings of Wicked Flame | 44 |
| `104` | Curtain of the Dark Ones | 20 |
| `107` | Kageningen | 20 |
| `122` | Yamatano Dragon Scroll | 20 |
| `123` | Dark Plant | 20 |
| `130` | Weather Control | 20 |
| `133` | Charubin the Fire Knight | 20 |
| `134` | Mystical Capture Chain | 20 |
| `135` | Fiend's Hand | 20 |
| `137` | Mystery Hand | 20 |
| `145` | The Bewitching Phantom Thief | 20 |
| `152` | The Melting Red Shadow | 20 |
| `154` | Fire Reaper | 20 |
| `157` | Firegrass | 44 |
| `158` | Man Eater | 44 |
| `159` | Dig Beak | 20 |
| `174` | Hurricail | 20 |
| `176` | Fire Eye | 44 |
| `179` | Phantom Dewan | 20 |
| `180` | Arlownay | 20 |
| `182` | Masked Clown | 20 |
| `183` | Lucky Trinket | 20 |
| `185` | Eyearmor | 20 |
| `191` | LALA Li-oon | 20 |
| `195` | Doron | 20 |
| `198` | Happy Lover | 20 |
| `200` | Petit Dragon | 20 |
| `202` | Air Marmot of Nefariousness | 20 |
| `203` | Phantom Ghost | 20 |
| `207` | Droll Bird | 21 |
| `209` | Winged Cleaver | 21 |
| `210` | Hinotama Soul | 38 |
| `211` | Kaminarikozou | 21 |
| `212` | Meotoko | 21 |
| `214` | Kagemusha of the Blue Flame | 21 |
| `222` | Midnight Fiend | 21 |
| `227` | Hitodenchak | 21 |
| `229` | Hourglass of Life | 21 |
| `232` | Madjinn Gunn | 21 |
| `237` | Haniwa | 21 |
| `242` | Candle of Fate | 21 |
| `245` | Meda Bat | 21 |
| `254` | Embryonic Beast | 21 |
| `261` | Wicked Mirror | 21 |
| `268` | Sectarian of Secrets | 21 |
| `273` | Ancient Tree of Enlightenment | 21 |
| `274` | Green Phantom King | 21 |
| `285` | Serpent Marauder | 21 |
| `291` | Fireyarou | 21 |
| `292` | Psychic Kappa | 21 |
| `330` | Forest | 34 |
| `343` | Sparks | 16 |
| `420` | Cyber-Stein | 21 |
| `452` | Zarigun | 21 |
| `476` | Ganigumo | 21 |
| `486` | Boo Koo | 21 |
| `488` | Rainbow Flower | 21 |
| `492` | Hoshiningen | 21 |
| `501` | Man-eater Bug | 21 |
| `506` | Gale Dogra | 21 |
| `510` | Laughing Flower | 44 |
| `524` | Star Boy | 21 |
| `536` | Mechaleon | 21 |
| `540` | Skelengel | 21 |
| `544` | Dharma Cannon | 21 |
| `547` | Griggle | 21 |
| `549` | Frog the Jam | 21 |
| `556` | The Wandering Doomed | 21 |
| `567` | Darkworld Thorns | 21 |
| `579` | Abyss Flower | 44 |
| `589` | Tentacle Plant | 44 |
| `591` | Morphing Jar | 21 |
| `598` | Little Chimera | 21 |
| `602` | Penguin Soldier | 21 |
| `609` | Bladefly | 21 |
| `611` | Hiro's Shadow Scout | 21 |
| `620` | Snakeyashi | 21 |

### sa-tec (95 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `008` | Mushroom Man | 40 |
| `019` | Right Arm of the Forbidden One | 5 |
| `050` | Basic Insect | 17 |
| `075` | Man-eating Plant | 100 |
| `098` | Clown Zombie | 19 |
| `101` | Wings of Wicked Flame | 40 |
| `104` | Curtain of the Dark Ones | 19 |
| `107` | Kageningen | 19 |
| `122` | Yamatano Dragon Scroll | 19 |
| `123` | Dark Plant | 19 |
| `130` | Weather Control | 19 |
| `133` | Charubin the Fire Knight | 19 |
| `134` | Mystical Capture Chain | 19 |
| `135` | Fiend's Hand | 19 |
| `137` | Mystery Hand | 19 |
| `145` | The Bewitching Phantom Thief | 20 |
| `152` | The Melting Red Shadow | 19 |
| `154` | Fire Reaper | 19 |
| `157` | Firegrass | 38 |
| `158` | Man Eater | 38 |
| `159` | Dig Beak | 18 |
| `174` | Hurricail | 18 |
| `176` | Fire Eye | 38 |
| `179` | Phantom Dewan | 18 |
| `180` | Arlownay | 18 |
| `182` | Masked Clown | 18 |
| `183` | Lucky Trinket | 18 |
| `185` | Eyearmor | 18 |
| `191` | LALA Li-oon | 18 |
| `195` | Doron | 18 |
| `198` | Happy Lover | 18 |
| `200` | Petit Dragon | 18 |
| `202` | Air Marmot of Nefariousness | 18 |
| `203` | Phantom Ghost | 18 |
| `207` | Droll Bird | 18 |
| `209` | Winged Cleaver | 18 |
| `210` | Hinotama Soul | 38 |
| `211` | Kaminarikozou | 18 |
| `212` | Meotoko | 18 |
| `214` | Kagemusha of the Blue Flame | 18 |
| `222` | Midnight Fiend | 18 |
| `227` | Hitodenchak | 18 |
| `229` | Hourglass of Life | 18 |
| `232` | Madjinn Gunn | 18 |
| `237` | Haniwa | 18 |
| `242` | Candle of Fate | 18 |
| `245` | Meda Bat | 18 |
| `254` | Embryonic Beast | 18 |
| `261` | Wicked Mirror | 18 |
| `268` | Sectarian of Secrets | 18 |
| `285` | Serpent Marauder | 18 |
| `292` | Psychic Kappa | 18 |
| `302` | Sword of Dark Destruction | 20 |
| `308` | Beast Fangs | 20 |
| `310` | Vile Germs | 18 |
| `324` | Invigoration | 18 |
| `328` | Power of Kaishin | 18 |
| `330` | Forest | 42 |
| `336` | Dark Hole | 32 |
| `337` | Raigeki | 18 |
| `343` | Sparks | 20 |
| `344` | Hinotama | 20 |
| `345` | Final Flame | 20 |
| `420` | Cyber-Stein | 18 |
| `452` | Zarigun | 18 |
| `476` | Ganigumo | 18 |
| `486` | Boo Koo | 18 |
| `488` | Rainbow Flower | 18 |
| `492` | Hoshiningen | 18 |
| `501` | Man-eater Bug | 18 |
| `506` | Gale Dogra | 18 |
| `510` | Laughing Flower | 38 |
| `524` | Star Boy | 18 |
| `536` | Mechaleon | 18 |
| `540` | Skelengel | 18 |
| `544` | Dharma Cannon | 18 |
| `547` | Griggle | 18 |
| `549` | Frog the Jam | 18 |
| `556` | The Wandering Doomed | 18 |
| `579` | Abyss Flower | 38 |
| `589` | Tentacle Plant | 38 |
| `591` | Morphing Jar | 18 |
| `598` | Little Chimera | 18 |
| `602` | Penguin Soldier | 18 |
| `609` | Bladefly | 18 |
| `611` | Hiro's Shadow Scout | 18 |
| `656` | Eternal Rest | 32 |
| `666` | Yamadron Ritual | 18 |
| `677` | Hamburger Recipe | 18 |
| `682` | Eatgaboon | 20 |
| `683` | Bear Trap | 20 |
| `684` | Invisible Wire | 20 |
| `687` | Goblin Fan | 20 |
| `688` | Bad Reaction to Simochi | 20 |
| `690` | Fake Trap | 18 |

## Comportamento e perfil de IA

O pool mistura Fiend, Plant e Rock de baixo ATK com magias de remoção (Dark Hole) e alguns monstros fortes raros, além dos seis terrenos com peso baixo (12/2048 cada). O estilo observável é invocar o mais forte que tiver e usar remoção quando possível. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":true,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. A única alteração é `playsFieldSpells: true`: a amostra canônica contém Forest (`330`) ×1 e Mountain (`332`) ×1, terrenos do próprio pool; a IA pode jogá-los quando as regras e a prioridade de ações existentes permitirem.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original; Black Luster Ritual (ritual) fica inerte no motor atual. A dificuldade não modifica essas regras.

### Partida observada

Teste de integração com motor real e catálogo selado: seed `2`, pausa zero, jogador com os 14 monstros de menor ataque (até três cópias, 40 cartas), passando fases.

| Critério | Resultado |
|---|---|
| Início | `in_progress` |
| Ações recusadas / incidentes | 0 / 0 |
| Ações da CPU | 90 |
| Maior sequência da CPU num turno | 13 |
| Invocações / ataques | 5 / 15 |
| Retorno ao jogador | Sim, antes de 100 ações |
| Desfecho do motor | `decisive`, `P2`, `lp_depleted` |

Nenhuma rendição ou resultado artificial foi usado.

## Fontes e reprodução

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 7`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=7 --id=seto --difficulty=medium
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
