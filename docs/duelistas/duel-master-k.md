# Duel Master K

> Fonte de dados: `packages/data/data/duelists/duel-master-k.json` · Entrada no roster: `duel-master-k`

| Campo | Valor |
|---|---|
| Id no FM | 39 |
| Mão no original | 15 cartas (contexto histórico) |
| Dificuldade | `easy` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/duel-master-k.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Duel Master K (id 39) é o último registro do `duelistinfo`, um duelista extra fora da campanha principal. É uma variante única e não foi agrupada com Simon Muran, embora no dump os dois tenham **exatamente o mesmo pool de deck** (32 cartas, mesmos pesos). A dificuldade `easy` segue o pool, não a mão: o monstro mais forte com peso relevante é Shadow Specter (500 ATK, peso 72) e Exodia the Forbidden tem peso 1/2048. `HandSize = 15` é bem maior que o de Simon Muran (5), mas o motor remasterizado distribui mão fixa, então esse valor não muda a força em jogo.

`easy` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 15` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #71 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de chapéu de aba larga e manto preto com broche em losango vermelho, diante de uma arena de pedra com tochas sob céu noturno, com halo vermelho. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Duel Master K original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/duel-master-k.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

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

### common (102 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `004` | Baby Dragon | 18 |
| `009` | Shadow Specter | 18 |
| `020` | Left Arm of the Forbidden One | 8 |
| `024` | Skull Servant | 18 |
| `040` | Dragon Piper | 18 |
| `045` | Oscillo Hero #2 | 18 |
| `047` | Torike | 18 |
| `059` | Mammoth Graveyard | 18 |
| `061` | Wolf | 18 |
| `065` | Silver Fang | 18 |
| `096` | Armored Zombie | 18 |
| `097` | Dragon Zombie | 18 |
| `098` | Clown Zombie | 18 |
| `108` | Graveyard and the Hand of Invitation | 18 |
| `118` | Supporter in the Shadows | 18 |
| `133` | Charubin the Fire Knight | 18 |
| `135` | Fiend's Hand | 18 |
| `138` | Dragon Statue | 18 |
| `139` | Blue-eyed Silver Zombie | 18 |
| `140` | Toad Master | 36 |
| `141` | Spiked Snail | 18 |
| `142` | Flame Manipulator | 18 |
| `152` | The Melting Red Shadow | 18 |
| `154` | Fire Reaper | 18 |
| `155` | Larvas | 18 |
| `162` | Tainted Wisdom | 18 |
| `167` | Ancient Jar | 18 |
| `169` | Dark King of the Abyss | 18 |
| `172` | Armaill | 18 |
| `177` | Monsturtle | 24 |
| `178` | Claw Reacher | 18 |
| `180` | Arlownay | 18 |
| `181` | Dark Shade | 18 |
| `190` | Akakieisu | 18 |
| `191` | LALA Li-oon | 18 |
| `197` | Mech Mole Zombie | 18 |
| `199` | Penguin Knight | 18 |
| `203` | Phantom Ghost | 18 |
| `205` | Dorover | 18 |
| `206` | Twin Long Rods #1 | 18 |
| `211` | Kaminarikozou | 18 |
| `215` | Flame Ghost | 36 |
| `219` | Solitude | 18 |
| `227` | Hitodenchak | 18 |
| `228` | Wood Remains | 36 |
| `231` | Wood Clown | 18 |
| `237` | Haniwa | 18 |
| `243` | Water Element | 18 |
| `244` | Dissolverock | 36 |
| `250` | Hyo | 18 |
| `253` | Angelwitch | 18 |
| `257` | Stone Armadiller | 36 |
| `260` | Lunar Queen Elzaim | 18 |
| `262` | The Little Swordsman of Aile | 18 |
| `263` | Rock Ogre Grotto #2 | 36 |
| `264` | Wing Egg Elf | 18 |
| `265` | The Furious Sea King | 18 |
| `269` | Versago the Destroyer | 18 |
| `270` | Wetha | 36 |
| `276` | Ray & Temperature | 18 |
| `279` | King Fog | 18 |
| `282` | Mystical Sheep #2 | 18 |
| `283` | Holograh | 18 |
| `289` | Change Slime | 18 |
| `292` | Psychic Kappa | 18 |
| `295` | Bio Plant | 18 |
| `296` | One-eyed Shield Dragon | 18 |
| `298` | Wicked Dragon with the Ersatz Head | 18 |
| `304` | Axe of Despair | 24 |
| `335` | Yami | 48 |
| `393` | Zone Eater | 16 |
| `394` | Steel Scorpion | 16 |
| `398` | Ooguchi | 18 |
| `432` | Waterdragon Fairy | 36 |
| `444` | Turu-Purun | 18 |
| `446` | Aqua Snake | 36 |
| `451` | Kanikabuto | 18 |
| `452` | Zarigun | 18 |
| `461` | Bolt Penguin | 36 |
| `463` | Electric Snake | 18 |
| `478` | Insect Soldiers of the Sky | 18 |
| `484` | Ameba | 18 |
| `503` | Turtle Raccoon | 18 |
| `516` | Muka Muka | 18 |
| `524` | Star Boy | 18 |
| `548` | Bone Mouse | 18 |
| `549` | Frog the Jam | 18 |
| `556` | The Wandering Doomed | 18 |
| `558` | Pot the Trick | 18 |
| `568` | Anthrosaurus | 18 |
| `573` | Little D | 18 |
| `585` | Mechanical Snail | 18 |
| `588` | Living Vase | 16 |
| `591` | Morphing Jar | 18 |
| `592` | Muse-A | 16 |
| `602` | Penguin Soldier | 18 |
| `605` | Liquid Beast | 18 |
| `606` | Twin Long Rods 2 | 18 |
| `612` | Lady of Faith | 18 |
| `629` | Armored Rat | 18 |
| `642` | Mystical Sheep #1 | 18 |
| `652` | Magical Labyrinth | 26 |

### sa-pow (136 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `004` | Baby Dragon | 14 |
| `009` | Shadow Specter | 14 |
| `020` | Left Arm of the Forbidden One | 6 |
| `023` | The Wicked Worm Beast | 14 |
| `024` | Skull Servant | 14 |
| `030` | Zombie Warrior | 28 |
| `034` | Saggi the Dark Clown | 14 |
| `040` | Dragon Piper | 14 |
| `045` | Oscillo Hero #2 | 14 |
| `047` | Torike | 14 |
| `053` | Killer Needle | 14 |
| `059` | Mammoth Graveyard | 14 |
| `061` | Wolf | 14 |
| `065` | Silver Fang | 14 |
| `096` | Armored Zombie | 14 |
| `097` | Dragon Zombie | 14 |
| `098` | Clown Zombie | 14 |
| `103` | Job-Change Mirror | 14 |
| `108` | Graveyard and the Hand of Invitation | 14 |
| `109` | Goddess with the Third Eye | 14 |
| `110` | Hero of the East | 14 |
| `118` | Supporter in the Shadows | 14 |
| `119` | Trial of Nightmares | 14 |
| `120` | Dream Clown | 14 |
| `132` | The 13th Grave | 28 |
| `133` | Charubin the Fire Knight | 14 |
| `135` | Fiend's Hand | 14 |
| `138` | Dragon Statue | 14 |
| `139` | Blue-eyed Silver Zombie | 14 |
| `140` | Toad Master | 26 |
| `141` | Spiked Snail | 14 |
| `142` | Flame Manipulator | 14 |
| `152` | The Melting Red Shadow | 14 |
| `154` | Fire Reaper | 14 |
| `155` | Larvas | 14 |
| `162` | Tainted Wisdom | 14 |
| `167` | Ancient Jar | 14 |
| `169` | Dark King of the Abyss | 14 |
| `171` | Big Eye | 14 |
| `172` | Armaill | 13 |
| `177` | Monsturtle | 28 |
| `178` | Claw Reacher | 13 |
| `180` | Arlownay | 13 |
| `181` | Dark Shade | 13 |
| `190` | Akakieisu | 13 |
| `191` | LALA Li-oon | 13 |
| `196` | Arma Knight | 28 |
| `197` | Mech Mole Zombie | 13 |
| `199` | Penguin Knight | 13 |
| `201` | Frenzied Panda | 13 |
| `203` | Phantom Ghost | 13 |
| `205` | Dorover | 13 |
| `206` | Twin Long Rods #1 | 13 |
| `211` | Kaminarikozou | 13 |
| `215` | Flame Ghost | 28 |
| `219` | Solitude | 13 |
| `221` | Kumootoko | 13 |
| `225` | Fiend Sword | 13 |
| `227` | Hitodenchak | 13 |
| `228` | Wood Remains | 28 |
| `231` | Wood Clown | 13 |
| `236` | Guardian of the Labyrinth | 13 |
| `237` | Haniwa | 13 |
| `243` | Water Element | 13 |
| `244` | Dissolverock | 28 |
| `246` | One Who Hunts Souls | 13 |
| `248` | Master & Expert | 13 |
| `250` | Hyo | 13 |
| `251` | Enchanting Mermaid | 13 |
| `253` | Angelwitch | 13 |
| `256` | Dimensional Warrior | 13 |
| `257` | Stone Armadiller | 28 |
| `258` | Beastking of the Swamps | 28 |
| `260` | Lunar Queen Elzaim | 13 |
| `262` | The Little Swordsman of Aile | 13 |
| `263` | Rock Ogre Grotto #2 | 28 |
| `264` | Wing Egg Elf | 13 |
| `265` | The Furious Sea King | 13 |
| `269` | Versago the Destroyer | 13 |
| `270` | Wetha | 28 |
| `272` | Mavelus | 13 |
| `273` | Ancient Tree of Enlightenment | 13 |
| `274` | Green Phantom King | 13 |
| `276` | Ray & Temperature | 13 |
| `279` | King Fog | 13 |
| `282` | Mystical Sheep #2 | 13 |
| `283` | Holograh | 13 |
| `289` | Change Slime | 13 |
| `290` | Moon Envoy | 13 |
| `292` | Psychic Kappa | 13 |
| `293` | Masaki the Legendary Swordsman | 13 |
| `294` | Dragoness the Wicked Knight | 13 |
| `295` | Bio Plant | 13 |
| `296` | One-eyed Shield Dragon | 13 |
| `298` | Wicked Dragon with the Ersatz Head | 13 |
| `335` | Yami | 36 |
| `393` | Zone Eater | 13 |
| `394` | Steel Scorpion | 12 |
| `398` | Ooguchi | 13 |
| `414` | Shovel Crusher | 13 |
| `432` | Waterdragon Fairy | 28 |
| `444` | Turu-Purun | 13 |
| `446` | Aqua Snake | 28 |
| `451` | Kanikabuto | 13 |
| `452` | Zarigun | 13 |
| `461` | Bolt Penguin | 26 |
| `463` | Electric Snake | 13 |
| `478` | Insect Soldiers of the Sky | 13 |
| `484` | Ameba | 13 |
| `496` | Wilmee | 13 |
| `503` | Turtle Raccoon | 13 |
| `516` | Muka Muka | 13 |
| `524` | Star Boy | 13 |
| `548` | Bone Mouse | 13 |
| `549` | Frog the Jam | 13 |
| `552` | Winged Dragon #2 | 13 |
| `556` | The Wandering Doomed | 13 |
| `558` | Pot the Trick | 13 |
| `567` | Darkworld Thorns | 14 |
| `568` | Anthrosaurus | 13 |
| `573` | Little D | 13 |
| `576` | Giant Scorpion of the Tundra | 14 |
| `584` | Binding Chain | 14 |
| `585` | Mechanical Snail | 13 |
| `588` | Living Vase | 12 |
| `591` | Morphing Jar | 13 |
| `592` | Muse-A | 12 |
| `601` | Tenderness | 13 |
| `602` | Penguin Soldier | 13 |
| `605` | Liquid Beast | 13 |
| `606` | Twin Long Rods 2 | 13 |
| `612` | Lady of Faith | 13 |
| `620` | Snakeyashi | 14 |
| `629` | Armored Rat | 14 |
| `642` | Mystical Sheep #1 | 14 |
| `652` | Magical Labyrinth | 18 |

### sa-tec (101 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `004` | Baby Dragon | 15 |
| `009` | Shadow Specter | 15 |
| `020` | Left Arm of the Forbidden One | 4 |
| `024` | Skull Servant | 15 |
| `045` | Oscillo Hero #2 | 15 |
| `047` | Torike | 15 |
| `096` | Armored Zombie | 15 |
| `097` | Dragon Zombie | 15 |
| `098` | Clown Zombie | 17 |
| `108` | Graveyard and the Hand of Invitation | 17 |
| `133` | Charubin the Fire Knight | 17 |
| `135` | Fiend's Hand | 17 |
| `139` | Blue-eyed Silver Zombie | 17 |
| `140` | Toad Master | 20 |
| `142` | Flame Manipulator | 17 |
| `152` | The Melting Red Shadow | 17 |
| `154` | Fire Reaper | 17 |
| `155` | Larvas | 17 |
| `167` | Ancient Jar | 17 |
| `177` | Monsturtle | 26 |
| `178` | Claw Reacher | 16 |
| `180` | Arlownay | 16 |
| `190` | Akakieisu | 16 |
| `191` | LALA Li-oon | 16 |
| `197` | Mech Mole Zombie | 16 |
| `199` | Penguin Knight | 16 |
| `203` | Phantom Ghost | 16 |
| `205` | Dorover | 16 |
| `206` | Twin Long Rods #1 | 16 |
| `211` | Kaminarikozou | 16 |
| `215` | Flame Ghost | 26 |
| `227` | Hitodenchak | 16 |
| `228` | Wood Remains | 26 |
| `237` | Haniwa | 16 |
| `243` | Water Element | 16 |
| `244` | Dissolverock | 26 |
| `253` | Angelwitch | 16 |
| `260` | Lunar Queen Elzaim | 16 |
| `264` | Wing Egg Elf | 16 |
| `265` | The Furious Sea King | 16 |
| `270` | Wetha | 26 |
| `279` | King Fog | 16 |
| `282` | Mystical Sheep #2 | 16 |
| `283` | Holograh | 16 |
| `289` | Change Slime | 16 |
| `290` | Moon Envoy | 16 |
| `292` | Psychic Kappa | 16 |
| `295` | Bio Plant | 16 |
| `298` | Wicked Dragon with the Ersatz Head | 16 |
| `304` | Axe of Despair | 32 |
| `306` | Insect Armor with Laser Cannon | 32 |
| `317` | Cyber Shield | 32 |
| `319` | Mystical Moon | 32 |
| `321` | Malevolent Nuzzler | 32 |
| `326` | Raise Body Heat | 32 |
| `331` | Wasteland | 32 |
| `334` | Umi | 32 |
| `335` | Yami | 48 |
| `336` | Dark Hole | 32 |
| `338` | Mooyan Curry | 32 |
| `339` | Red Medicine | 32 |
| `340` | Goblin's Secret Remedy | 32 |
| `345` | Final Flame | 32 |
| `350` | Dark-piercing Light | 32 |
| `393` | Zone Eater | 16 |
| `394` | Steel Scorpion | 12 |
| `398` | Ooguchi | 16 |
| `432` | Waterdragon Fairy | 26 |
| `444` | Turu-Purun | 16 |
| `446` | Aqua Snake | 26 |
| `451` | Kanikabuto | 16 |
| `452` | Zarigun | 16 |
| `461` | Bolt Penguin | 26 |
| `463` | Electric Snake | 16 |
| `478` | Insect Soldiers of the Sky | 16 |
| `484` | Ameba | 16 |
| `503` | Turtle Raccoon | 16 |
| `516` | Muka Muka | 16 |
| `524` | Star Boy | 16 |
| `548` | Bone Mouse | 16 |
| `549` | Frog the Jam | 16 |
| `556` | The Wandering Doomed | 16 |
| `558` | Pot the Trick | 16 |
| `568` | Anthrosaurus | 16 |
| `573` | Little D | 16 |
| `585` | Mechanical Snail | 16 |
| `588` | Living Vase | 12 |
| `591` | Morphing Jar | 16 |
| `592` | Muse-A | 12 |
| `602` | Penguin Soldier | 16 |
| `605` | Liquid Beast | 16 |
| `606` | Twin Long Rods 2 | 16 |
| `612` | Lady of Faith | 16 |
| `652` | Magical Labyrinth | 26 |
| `655` | Cursebreaker | 23 |
| `683` | Bear Trap | 32 |
| `684` | Invisible Wire | 32 |
| `687` | Goblin Fan | 32 |
| `688` | Bad Reaction to Simochi | 32 |
| `690` | Fake Trap | 32 |
| `693` | Contruct of Mask | 32 |

## Comportamento e perfil de IA

O pool é o mesmo de Simon Muran: monstros de 250–500 ATK de várias classes e Sparks como magia mais pesada; não há terreno. O estilo observável é invocar o melhor monstro fraco disponível e trocar golpes. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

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

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 39`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=39 --id=duel-master-k --difficulty=easy
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
