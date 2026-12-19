# Jono 2nd

> Fonte de dados: `packages/data/data/duelists/jono-2nd.json` · Entrada no roster: `jono-2nd`

| Campo | Valor |
|---|---|
| Id no FM | 19 |
| Mão no original | 10 cartas (contexto histórico) |
| Dificuldade | `medium` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/jono-2nd.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Jono 2nd (id 19) é o segundo encontro com Jono no `duelistinfo`. É uma variante própria e não foi agrupada com Jono (id 3), cujo pool é outro. A dificuldade `medium` segue: (1) a posição no meio da campanha; (2) `HandSize = 10`; (3) o pool — 51 cartas com Red-eyes B. Dragon (2400) e Warriors de 1800 (Swamp Battleguard, Battle Steer, Flame Swordsman) com peso 72, além de muita magia e equipamento.

`medium` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 10` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #51 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de cabelo em pontas na sombra, manto verde-escuro com broche em estrela, diante de uma arena de pedra com tochas, com halo alaranjado. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Jono 2nd original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/jono-2nd.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

51 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `004` | Baby Dragon | Dragon 1200/700 | 8 |
| `009` | Shadow Specter | Zombie 500/200 | 8 |
| `012` | Swamp Battleguard | Warrior 1800/1500 | 72 |
| `014` | Battle Steer | Beast-Warrior 1800/1300 | 72 |
| `015` | Flame Swordsman | Warrior 1800/1600 | 72 |
| `016` | Time Wizard | Spellcaster 500/400 | 36 |
| `028` | Rock Ogre Grotto #1 | Rock 800/1200 | 40 |
| `029` | Mountain Warrior | Beast-Warrior 600/1000 | 36 |
| `040` | Dragon Piper | Pyro 200/1800 | 36 |
| `043` | Karbonala Warrior | Warrior 1500/1200 | 72 |
| `051` | Armored Lizard | Reptile 1500/1200 | 72 |
| `061` | Wolf | Beast 1200/800 | 72 |
| `064` | Tiger Axe | Beast-Warrior 1300/1100 | 72 |
| `068` | Garoozis | Beast-Warrior 1800/1500 | 72 |
| `078` | Axe Raider | Warrior 1700/1150 | 72 |
| `082` | Red-eyes B. Dragon | Dragon 2400/2000 | 72 |
| `100` | Battle Warrior | Warrior 700/1000 | 36 |
| `101` | Wings of Wicked Flame | Pyro 700/600 | 36 |
| `123` | Dark Plant | Plant 300/400 | 8 |
| `133` | Charubin the Fire Knight | Pyro 1100/800 | 36 |
| `167` | Ancient Jar | Rock 400/200 | 8 |
| `176` | Fire Eye | Pyro 800/600 | 8 |
| `192` | Key Mace | Fairy 400/300 | 8 |
| `210` | Hinotama Soul | Pyro 600/500 | 8 |
| `289` | Change Slime | Aqua 400/300 | 8 |
| `291` | Fireyarou | Pyro 1300/1000 | 36 |
| `324` | Invigoration | equipamento | 80 |
| `330` | Forest | magica | 70 |
| `331` | Wasteland | magica | 70 |
| `332` | Mountain | magica | 70 |
| `333` | Sogen | magica | 70 |
| `334` | Umi | magica | 70 |
| `335` | Yami | magica | 70 |
| `347` | Tremendous Fire | magica | 100 |
| `387` | Mystic Lamp | Spellcaster 400/300 | 8 |
| `389` | Giltia the D. Knight | Warrior 1850/1500 | 72 |
| `397` | Leghul | Insect 300/350 | 8 |
| `402` | Monster Eye | Fiend 250/300 | 8 |
| `411` | Bat | Machine 300/350 | 8 |
| `428` | Magician of Faith | Spellcaster 300/400 | 8 |
| `469` | Armed Ninja | Warrior 300/300 | 8 |
| `473` | Vermillion Sparrow | Pyro 1900/1500 | 36 |
| `484` | Ameba | Aqua 300/350 | 8 |
| `504` | Fungi of the Musk | Fiend 400/300 | 8 |
| `547` | Griggle | Plant 350/300 | 8 |
| `548` | Bone Mouse | Zombie 400/300 | 8 |
| `558` | Pot the Trick | Rock 400/400 | 8 |
| `635` | Queen's Double | Warrior 350/300 | 8 |
| `644` | Flame Viper | Pyro 400/450 | 8 |
| `651` | Kunai with Chain | equipamento | 80 |
| `654` | Salamandra | equipamento | 80 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 23 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Vermillion Sparrow (1900) ×2, Swamp Battleguard (1800) ×3, Garoozis (1800) ×2, e Wasteland (`331`) ×2, Yami (`335`) ×3, Mountain (`332`) ×1 e Umi (`334`) ×2 entram como terrenos. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 1 | `009` | Shadow Specter | Zombie 500/200 |
| 3 | `012` | Swamp Battleguard | Warrior 1800/1500 |
| 1 | `014` | Battle Steer | Beast-Warrior 1800/1300 |
| 2 | `028` | Rock Ogre Grotto #1 | Rock 800/1200 |
| 1 | `029` | Mountain Warrior | Beast-Warrior 600/1000 |
| 1 | `040` | Dragon Piper | Pyro 200/1800 |
| 2 | `051` | Armored Lizard | Reptile 1500/1200 |
| 1 | `064` | Tiger Axe | Beast-Warrior 1300/1100 |
| 2 | `068` | Garoozis | Beast-Warrior 1800/1500 |
| 3 | `078` | Axe Raider | Warrior 1700/1150 |
| 2 | `100` | Battle Warrior | Warrior 700/1000 |
| 1 | `101` | Wings of Wicked Flame | Pyro 700/600 |
| 1 | `133` | Charubin the Fire Knight | Pyro 1100/800 |
| 1 | `192` | Key Mace | Fairy 400/300 |
| 2 | `331` | Wasteland | magica |
| 1 | `332` | Mountain | magica |
| 2 | `334` | Umi | magica |
| 3 | `335` | Yami | magica |
| 1 | `347` | Tremendous Fire | magica |
| 2 | `473` | Vermillion Sparrow | Pyro 1900/1500 |
| 1 | `547` | Griggle | Plant 350/300 |
| 3 | `651` | Kunai with Chain | equipamento |
| 3 | `654` | Salamandra | equipamento |

25 monstros, 9 mágicas e 6 equipamentos, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (51 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `004` | Baby Dragon | 23 |
| `020` | Left Arm of the Forbidden One | 6 |
| `029` | Mountain Warrior | 23 |
| `043` | Karbonala Warrior | 23 |
| `050` | Basic Insect | 46 |
| `061` | Wolf | 23 |
| `078` | Axe Raider | 23 |
| `100` | Battle Warrior | 23 |
| `104` | Curtain of the Dark Ones | 46 |
| `105` | Tomozaurus | 46 |
| `122` | Yamatano Dragon Scroll | 46 |
| `130` | Weather Control | 46 |
| `135` | Fiend's Hand | 46 |
| `137` | Mystery Hand | 46 |
| `152` | The Melting Red Shadow | 46 |
| `154` | Fire Reaper | 46 |
| `174` | Hurricail | 46 |
| `182` | Masked Clown | 46 |
| `185` | Eyearmor | 46 |
| `191` | LALA Li-oon | 46 |
| `197` | Mech Mole Zombie | 46 |
| `202` | Air Marmot of Nefariousness | 46 |
| `207` | Droll Bird | 46 |
| `210` | Hinotama Soul | 46 |
| `214` | Kagemusha of the Blue Flame | 46 |
| `237` | Haniwa | 46 |
| `242` | Candle of Fate | 44 |
| `245` | Meda Bat | 44 |
| `268` | Sectarian of Secrets | 44 |
| `333` | Sogen | 22 |
| `344` | Hinotama | 20 |
| `410` | Mechanical Spider | 44 |
| `420` | Cyber-Stein | 44 |
| `422` | Jinzo #7 | 44 |
| `436` | White Dolphin | 44 |
| `444` | Turu-Purun | 44 |
| `485` | Korogashi | 44 |
| `486` | Boo Koo | 44 |
| `488` | Rainbow Flower | 44 |
| `492` | Hoshiningen | 44 |
| `501` | Man-eater Bug | 44 |
| `516` | Muka Muka | 44 |
| `524` | Star Boy | 44 |
| `549` | Frog the Jam | 44 |
| `558` | Pot the Trick | 44 |
| `563` | Wretched Ghost of the Attic | 44 |
| `579` | Abyss Flower | 44 |
| `589` | Tentacle Plant | 44 |
| `598` | Little Chimera | 44 |
| `611` | Hiro's Shadow Scout | 44 |
| `651` | Kunai with Chain | 20 |

### sa-pow (56 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `004` | Baby Dragon | 22 |
| `012` | Swamp Battleguard | 24 |
| `014` | Battle Steer | 24 |
| `015` | Flame Swordsman | 24 |
| `020` | Left Arm of the Forbidden One | 8 |
| `029` | Mountain Warrior | 22 |
| `043` | Karbonala Warrior | 22 |
| `050` | Basic Insect | 44 |
| `061` | Wolf | 22 |
| `068` | Garoozis | 24 |
| `078` | Axe Raider | 22 |
| `082` | Red-eyes B. Dragon | 24 |
| `100` | Battle Warrior | 22 |
| `104` | Curtain of the Dark Ones | 44 |
| `105` | Tomozaurus | 44 |
| `122` | Yamatano Dragon Scroll | 44 |
| `130` | Weather Control | 44 |
| `135` | Fiend's Hand | 44 |
| `137` | Mystery Hand | 44 |
| `152` | The Melting Red Shadow | 44 |
| `154` | Fire Reaper | 44 |
| `174` | Hurricail | 44 |
| `182` | Masked Clown | 44 |
| `185` | Eyearmor | 44 |
| `191` | LALA Li-oon | 44 |
| `197` | Mech Mole Zombie | 44 |
| `202` | Air Marmot of Nefariousness | 44 |
| `207` | Droll Bird | 44 |
| `210` | Hinotama Soul | 44 |
| `214` | Kagemusha of the Blue Flame | 44 |
| `237` | Haniwa | 44 |
| `242` | Candle of Fate | 42 |
| `245` | Meda Bat | 42 |
| `268` | Sectarian of Secrets | 42 |
| `333` | Sogen | 16 |
| `389` | Giltia the D. Knight | 4 |
| `410` | Mechanical Spider | 42 |
| `420` | Cyber-Stein | 42 |
| `422` | Jinzo #7 | 42 |
| `436` | White Dolphin | 42 |
| `444` | Turu-Purun | 42 |
| `485` | Korogashi | 42 |
| `486` | Boo Koo | 42 |
| `488` | Rainbow Flower | 42 |
| `492` | Hoshiningen | 42 |
| `501` | Man-eater Bug | 42 |
| `516` | Muka Muka | 42 |
| `524` | Star Boy | 42 |
| `549` | Frog the Jam | 42 |
| `558` | Pot the Trick | 42 |
| `563` | Wretched Ghost of the Attic | 42 |
| `579` | Abyss Flower | 42 |
| `589` | Tentacle Plant | 42 |
| `598` | Little Chimera | 42 |
| `611` | Hiro's Shadow Scout | 42 |
| `713` | Meteor B. Dragon | 8 |

### sa-tec (60 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `004` | Baby Dragon | 18 |
| `020` | Left Arm of the Forbidden One | 4 |
| `029` | Mountain Warrior | 18 |
| `043` | Karbonala Warrior | 18 |
| `050` | Basic Insect | 38 |
| `061` | Wolf | 18 |
| `078` | Axe Raider | 18 |
| `100` | Battle Warrior | 18 |
| `104` | Curtain of the Dark Ones | 38 |
| `105` | Tomozaurus | 38 |
| `122` | Yamatano Dragon Scroll | 38 |
| `130` | Weather Control | 38 |
| `135` | Fiend's Hand | 38 |
| `137` | Mystery Hand | 38 |
| `152` | The Melting Red Shadow | 38 |
| `154` | Fire Reaper | 38 |
| `174` | Hurricail | 38 |
| `182` | Masked Clown | 38 |
| `185` | Eyearmor | 38 |
| `191` | LALA Li-oon | 38 |
| `197` | Mech Mole Zombie | 38 |
| `202` | Air Marmot of Nefariousness | 38 |
| `207` | Droll Bird | 38 |
| `210` | Hinotama Soul | 38 |
| `214` | Kagemusha of the Blue Flame | 38 |
| `237` | Haniwa | 38 |
| `242` | Candle of Fate | 44 |
| `245` | Meda Bat | 44 |
| `268` | Sectarian of Secrets | 44 |
| `301` | Legendary Sword | 20 |
| `302` | Sword of Dark Destruction | 20 |
| `310` | Vile Germs | 21 |
| `311` | Black Pendant | 21 |
| `333` | Sogen | 20 |
| `336` | Dark Hole | 20 |
| `344` | Hinotama | 22 |
| `345` | Final Flame | 22 |
| `410` | Mechanical Spider | 44 |
| `420` | Cyber-Stein | 44 |
| `422` | Jinzo #7 | 44 |
| `436` | White Dolphin | 44 |
| `444` | Turu-Purun | 44 |
| `485` | Korogashi | 44 |
| `486` | Boo Koo | 44 |
| `488` | Rainbow Flower | 44 |
| `492` | Hoshiningen | 44 |
| `501` | Man-eater Bug | 44 |
| `516` | Muka Muka | 44 |
| `524` | Star Boy | 44 |
| `549` | Frog the Jam | 44 |
| `558` | Pot the Trick | 44 |
| `563` | Wretched Ghost of the Attic | 44 |
| `579` | Abyss Flower | 44 |
| `589` | Tentacle Plant | 44 |
| `598` | Little Chimera | 44 |
| `611` | Hiro's Shadow Scout | 44 |
| `651` | Kunai with Chain | 22 |
| `654` | Salamandra | 22 |
| `677` | Hamburger Recipe | 20 |
| `681` | House of Adhesive Tape | 16 |

## Comportamento e perfil de IA

O pool é temático de Warrior com Red-eyes, equipamentos (Salamandra), magia de queima (Tremendous Fire) e os seis terrenos com peso 70/2048 cada. O estilo observável é invocar guerreiros, equipá-los e atacar. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":true,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. A única alteração é `playsFieldSpells: true`: a amostra canônica contém Wasteland (`331`) ×2, Yami (`335`) ×3, Mountain (`332`) ×1 e Umi (`334`) ×2, terrenos do próprio pool; a IA pode jogá-los quando as regras e a prioridade de ações existentes permitirem.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original. A dificuldade não modifica essas regras.

### Partida observada

Teste de integração com motor real e catálogo selado: seed `2`, pausa zero, jogador com os 14 monstros de menor ataque (até três cópias, 40 cartas), passando fases.

| Critério | Resultado |
|---|---|
| Início | `in_progress` |
| Ações recusadas / incidentes | 0 / 0 |
| Ações da CPU | 63 |
| Maior sequência da CPU num turno | 11 |
| Invocações / ataques | 5 / 9 |
| Retorno ao jogador | Sim, antes de 100 ações |
| Desfecho do motor | `decisive`, `P2`, `lp_depleted` |

Nenhuma rendição ou resultado artificial foi usado.

## Fontes e reprodução

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 19`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=19 --id=jono-2nd --difficulty=medium
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
