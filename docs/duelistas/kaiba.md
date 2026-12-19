# Kaiba

> Fonte de dados: `packages/data/data/duelists/kaiba.json` · Entrada no roster: `kaiba`

| Campo | Valor |
|---|---|
| Id no FM | 17 |
| Mão no original | 16 cartas (contexto histórico) |
| Dificuldade | `hard` |
| Seed do deck | `20260805` |
| Estratégia | `fm-basic` |
| Retrato | `duelists/kaiba.png` (arte temática, ver limitação) |

## Identidade e dificuldade

Kaiba (id 17) fecha o trio de chefes do meio da campanha no `duelistinfo`. É uma variante única — distinta dos três encontros com o sacerdote Seto. A dificuldade `hard` segue: (1) a posição como chefe; (2) `HandSize = 16`; (3) o pool — Blue-eyes White Dragon (3000, peso 45), Parrot Dragon (2000, peso 64) e Crush Card (64) entre as cartas mais pesadas, com Thousand Dragon e Man-eating Black Shark como picos.

`hard` é apenas o rótulo exibido antes da escolha; não concede bônus ocultos nem aumenta a mão do motor. `handSize = 16` é registrado por fidelidade ao dump.

## Retrato

**Limitação registrada.** Seguindo a instrução da issue #49 ("Não inventar retrato. Usar placeholder ou arte temática"), o retrato é **arte temática** e não uma reprodução do personagem: uma figura de cabelo em pontas curtas na sombra, manto branco de gola alta com broche em asa azul, num salão mecânico de vigas e luzes sob tons azul-aço. O rosto fica inteiramente na sombra (apenas dois pontos de luz no lugar dos olhos); nenhum traço, traje ou adereço é atribuído ao Kaiba original.

O motivo: no ambiente desta entrega o gerador `imagegen` não estava disponível e as fontes de referência visual (Fandom, Yugipedia) não puderam ser consultadas, então não houve como conferir a aparência do personagem no jogo. Em vez de inventar uma aparência, a arte evita identificá-lo. Quando houver referência e gerador disponíveis, basta substituir `apps/web/public/duelists/kaiba.png` pelo fluxo normal do `duelist-builder` (duas variantes, inspeção, mesmo caminho).

Execução: desenhada em 160×120 com paleta limitada e dithering ordenado (Bayer 4×4) no céu, ampliada por vizinho mais próximo (×9) para 1440×1080 — 4:3, pixel art no estilo PS1, fundo opaco, sem texto, logo, marca-d'água, cartas ou personagens extras. Inspeção: busto central inteiro dentro do corte 4:3, cabeça e ombros com margem, silhueta legível em miniatura.

## Pool de deck

99 cartas; soma dos pesos: 2048. Extraído diretamente do SQLite, em ordem de CardId.

| Carta | Nome | Tipo | Peso /2048 |
|---|---|---|---|
| `001` | Blue-eyes White Dragon | Dragon 3000/2500 | 45 |
| `003` | Hitotsu-me Giant | Beast-Warrior 1200/1000 | 1 |
| `004` | Baby Dragon | Dragon 1200/700 | 1 |
| `005` | Ryu-kishin | Fiend 1000/500 | 1 |
| `007` | Winged Dragon #1 | Dragon 1400/1200 | 1 |
| `010` | Blackland Fire Dragon | Dragon 1500/800 | 1 |
| `012` | Swamp Battleguard | Warrior 1800/1500 | 24 |
| `014` | Battle Steer | Beast-Warrior 1800/1300 | 24 |
| `015` | Flame Swordsman | Warrior 1800/1600 | 18 |
| `023` | The Wicked Worm Beast | Beast 1400/700 | 1 |
| `026` | Battle Ox | Beast-Warrior 1700/1000 | 1 |
| `031` | Koumori Dragon | Dragon 1500/1200 | 1 |
| `034` | Saggi the Dark Clown | Spellcaster 600/1500 | 1 |
| `042` | Illusionist Faceless Mage | Spellcaster 1200/2200 | 18 |
| `068` | Garoozis | Beast-Warrior 1800/1500 | 24 |
| `069` | Thousand Dragon | Dragon 2400/2000 | 1 |
| `073` | Kairyu-Shin | Sea Serpent 1800/1500 | 24 |
| `074` | Giant Soldier of Stone | Rock 1300/2000 | 24 |
| `077` | Grappler | Reptile 1300/1200 | 1 |
| `084` | Reaper of the Cards | Fiend 1380/1930 | 24 |
| `087` | Dark Chimera | Fiend 1610/1460 | 24 |
| `088` | Metal Guardian | Fiend 1150/2150 | 24 |
| `089` | Catapult Turtle | Aqua 1000/2000 | 16 |
| `091` | Mystic Horseman | Beast 1300/1550 | 4 |
| `093` | Zanki | Warrior 1500/1700 | 32 |
| `094` | Crawling Dragon | Dragon 1600/1400 | 32 |
| `106` | Spirit of the Winds | Spellcaster 1700/1400 | 24 |
| `111` | Doma The Angel of Silence | Fairy 1600/1400 | 16 |
| `122` | Yamatano Dragon Scroll | Dragon 900/300 | 1 |
| `124` | Ancient Tool | Machine 1700/1400 | 24 |
| `126` | Orion the Battle King | Fairy 1800/1500 | 24 |
| `131` | Octoberser | Aqua 1600/1400 | 16 |
| `150` | Akihiron | Aqua 1700/1400 | 24 |
| `168` | Darkfire Dragon | Dragon 1500/1250 | 2 |
| `200` | Petit Dragon | Dragon 600/700 | 1 |
| `204` | Mabarrel | Fiend 1700/1400 | 24 |
| `213` | Aqua Madoor | Spellcaster 1200/2000 | 32 |
| `286` | Gatekeeper | Machine 1500/1800 | 24 |
| `296` | One-eyed Shield Dragon | Dragon 700/1300 | 1 |
| `298` | Wicked Dragon with the Ersatz Head | Dragon 900/900 | 1 |
| `320` | Stop Defense | magica | 32 |
| `336` | Dark Hole | magica | 32 |
| `348` | Swords of Revealing Light | magica | 32 |
| `355` | Megasonic Eye | Machine 1500/1800 | 24 |
| `357` | Yamadron | Dragon 1600/1800 | 32 |
| `362` | Millennium Shield | Warrior 0/3000 | 16 |
| `366` | Labyrinth Wall | Rock 0/3000 | 16 |
| `375` | Dungeon Worm | Insect 1800/1500 | 24 |
| `376` | Monster Tamer | Warrior 1800/1600 | 16 |
| `377` | Ryu-kishin Powered | Fiend 1600/1200 | 2 |
| `379` | La Jinn the Mystical Genie | Fiend 1800/1000 | 2 |
| `382` | Rude Kaiser | Beast-Warrior 1800/1600 | 16 |
| `383` | Parrot Dragon | Dragon 2000/1300 | 64 |
| `389` | Giltia the D. Knight | Warrior 1850/1500 | 24 |
| `396` | Ocubeam | Fairy 1550/1650 | 32 |
| `400` | Emperor of the Land and Sea | Reptile 1800/1500 | 24 |
| `403` | Leogun | Beast 1750/1550 | 24 |
| `413` | Cyber Soldier | Machine 1500/1700 | 32 |
| `423` | Dice Armadillo | Machine 1650/1800 | 8 |
| `425` | Thunder Dragon | Thunder 1600/1500 | 24 |
| `434` | Beautiful Beast Trainer | Warrior 1750/1500 | 32 |
| `439` | Bottom Dweller | Fish 1650/1700 | 24 |
| `441` | Mech Bass | Machine 1800/1500 | 24 |
| `449` | 30,000-Year White Turtle | Aqua 1250/2100 | 24 |
| `458` | Kaminari Attack | Thunder 1900/1400 | 24 |
| `464` | Wing Eagle | Winged Beast 1800/1500 | 24 |
| `468` | Queen Bird | Winged Beast 1200/2000 | 32 |
| `473` | Vermillion Sparrow | Pyro 1900/1500 | 16 |
| `482` | Pragtical | Dinosaur 1900/1500 | 16 |
| `487` | Flower Wolf | Beast 1800/1400 | 32 |
| `491` | Peacock | Winged Beast 1700/1500 | 32 |
| `494` | Rainbow Marine Mermaid | Fish 1550/1700 | 32 |
| `495` | Musician King | Spellcaster 1750/1500 | 32 |
| `508` | Cyber Saurus | Machine 1800/1400 | 32 |
| `513` | Guardian of the Throne Room | Machine 1650/1600 | 32 |
| `519` | Fire Kraken | Aqua 1600/1500 | 24 |
| `525` | Spirit of the Mountain | Spellcaster 1300/1800 | 24 |
| `528` | Togex | Beast 1600/1800 | 16 |
| `542` | Misairuzame | Fish 1400/1600 | 16 |
| `554` | Lava Battleguard | Warrior 1550/1800 | 23 |
| `557` | Steel Ogre Grotto #1 | Machine 1400/1800 | 32 |
| `561` | Lesser Dragon | Dragon 1200/1000 | 1 |
| `565` | Man-eating Black Shark | Fish 2100/1300 | 16 |
| `577` | Crow Goblin | Winged Beast 1850/1600 | 8 |
| `593` | Giant Turtle Who Feeds on Flames | Aqua 1400/1800 | 32 |
| `603` | Fairy Dragon | Dragon 1100/1200 | 1 |
| `614` | Hunter Spider | Insect 1600/1400 | 16 |
| `617` | Marine Beast | Fish 1700/1600 | 24 |
| `622` | Ill Witch | Spellcaster 1600/1500 | 24 |
| `632` | Stone Ogre Grotto | Rock 1600/1500 | 24 |
| `633` | Winged Egg of New Life | Fairy 1400/1700 | 24 |
| `637` | Trent | Plant 1500/1800 | 24 |
| `638` | Queen of Autumn Leaves | Plant 1800/1500 | 24 |
| `639` | Amphibious Bugroth | Aqua 1850/1300 | 32 |
| `641` | Invader of the Throne | Warrior 1350/1700 | 24 |
| `650` | Whiptail Crow | Fiend 1650/1600 | 32 |
| `661` | Crush Card | magica | 64 |
| `669` | Shadow Spell | magica | 32 |
| `675` | Ultimate Dragon | ritual | 45 |

## Deck canônico (40 cartas)

Seed `20260805`, mantida como recomendada. A amostra tem 30 cartas distintas, respeita o limite de três cópias e é representativa do pool: os monstros mais fortes sorteados são Blue-eyes White Dragon (3000) ×3, Pragtical (1900) ×2, Giltia the D. Knight (1850) ×2. Não houve motivo para trocar a seed. A amostra é derivada pelo Mulberry32 e pelo algoritmo canônico do projeto, não uma lista fixa atribuída ao jogo original.

| Cópias | Carta | Nome | Tipo |
|---|---|---|---|
| 3 | `001` | Blue-eyes White Dragon | Dragon 3000/2500 |
| 1 | `014` | Battle Steer | Beast-Warrior 1800/1300 |
| 1 | `015` | Flame Swordsman | Warrior 1800/1600 |
| 1 | `088` | Metal Guardian | Fiend 1150/2150 |
| 1 | `089` | Catapult Turtle | Aqua 1000/2000 |
| 1 | `093` | Zanki | Warrior 1500/1700 |
| 1 | `094` | Crawling Dragon | Dragon 1600/1400 |
| 1 | `168` | Darkfire Dragon | Dragon 1500/1250 |
| 1 | `204` | Mabarrel | Fiend 1700/1400 |
| 1 | `336` | Dark Hole | magica |
| 1 | `348` | Swords of Revealing Light | magica |
| 1 | `357` | Yamadron | Dragon 1600/1800 |
| 1 | `362` | Millennium Shield | Warrior 0/3000 |
| 2 | `375` | Dungeon Worm | Insect 1800/1500 |
| 2 | `389` | Giltia the D. Knight | Warrior 1850/1500 |
| 1 | `396` | Ocubeam | Fairy 1550/1650 |
| 1 | `403` | Leogun | Beast 1750/1550 |
| 1 | `413` | Cyber Soldier | Machine 1500/1700 |
| 2 | `482` | Pragtical | Dinosaur 1900/1500 |
| 1 | `491` | Peacock | Winged Beast 1700/1500 |
| 2 | `519` | Fire Kraken | Aqua 1600/1500 |
| 1 | `525` | Spirit of the Mountain | Spellcaster 1300/1800 |
| 2 | `542` | Misairuzame | Fish 1400/1600 |
| 1 | `593` | Giant Turtle Who Feeds on Flames | Aqua 1400/1800 |
| 2 | `638` | Queen of Autumn Leaves | Plant 1800/1500 |
| 1 | `641` | Invader of the Throne | Warrior 1350/1700 |
| 1 | `650` | Whiptail Crow | Fiend 1650/1600 |
| 2 | `661` | Crush Card | magica |
| 1 | `669` | Shadow Spell | magica |
| 2 | `675` | Ultimate Dragon | ritual |

33 monstros, 5 mágicas e 2 rituais, conforme os tipos do catálogo remasterizado.

## Pools de drop

Mapeamento: BCD → `common`, SAPow → `sa-pow`, SATec → `sa-tec`. Cada tabela preserva os pesos do dump, totalizando 2048. O rating sorteia do tier que a nota abre.

### common (41 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 174 |
| `004` | Baby Dragon | 86 |
| `005` | Ryu-kishin | 174 |
| `010` | Blackland Fire Dragon | 86 |
| `019` | Right Arm of the Forbidden One | 12 |
| `023` | The Wicked Worm Beast | 174 |
| `034` | Saggi the Dark Clown | 174 |
| `066` | Kojikocy | 12 |
| `077` | Grappler | 174 |
| `117` | Spirit of the Books | 12 |
| `122` | Yamatano Dragon Scroll | 84 |
| `128` | LaMoon | 13 |
| `151` | Rhaimundos of the Red Sword | 13 |
| `163` | Lisark | 13 |
| `200` | Petit Dragon | 84 |
| `216` | Dryad | 13 |
| `249` | Water Omotics | 13 |
| `275` | Ground Attacker Bugroth | 13 |
| `281` | Mystic Clown | 13 |
| `287` | Ogre of the Black Shadow | 13 |
| `296` | One-eyed Shield Dragon | 84 |
| `297` | Cyber Soldier of Darkworld | 13 |
| `298` | Wicked Dragon with the Ersatz Head | 84 |
| `302` | Sword of Dark Destruction | 48 |
| `329` | Dragon Capture Jar | 48 |
| `333` | Sogen | 84 |
| `404` | Tatsunootoshigo | 13 |
| `418` | Golgoil | 13 |
| `448` | Spike Seadra | 13 |
| `454` | Destroyer Golem | 13 |
| `456` | Minomushi Warrior | 13 |
| `498` | Morinphen | 13 |
| `517` | Sand Stone | 13 |
| `578` | Leo Wizard | 13 |
| `587` | Mon Larvas | 13 |
| `595` | Fiend Refrection #1 | 13 |
| `614` | Hunter Spider | 13 |
| `621` | Succubus Knight | 13 |
| `630` | Ancient Lizard Warrior | 13 |
| `685` | Acid Trap Hole | 84 |
| `687` | Goblin Fan | 84 |

### sa-pow (42 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `003` | Hitotsu-me Giant | 140 |
| `004` | Baby Dragon | 70 |
| `005` | Ryu-kishin | 140 |
| `010` | Blackland Fire Dragon | 70 |
| `019` | Right Arm of the Forbidden One | 12 |
| `023` | The Wicked Worm Beast | 140 |
| `026` | Battle Ox | 152 |
| `031` | Koumori Dragon | 80 |
| `034` | Saggi the Dark Clown | 142 |
| `066` | Kojikocy | 12 |
| `077` | Grappler | 130 |
| `091` | Mystic Horseman | 148 |
| `117` | Spirit of the Books | 12 |
| `122` | Yamatano Dragon Scroll | 64 |
| `128` | LaMoon | 12 |
| `151` | Rhaimundos of the Red Sword | 12 |
| `163` | Lisark | 12 |
| `168` | Darkfire Dragon | 80 |
| `200` | Petit Dragon | 64 |
| `216` | Dryad | 12 |
| `249` | Water Omotics | 12 |
| `275` | Ground Attacker Bugroth | 12 |
| `281` | Mystic Clown | 12 |
| `287` | Ogre of the Black Shadow | 12 |
| `296` | One-eyed Shield Dragon | 64 |
| `297` | Cyber Soldier of Darkworld | 12 |
| `298` | Wicked Dragon with the Ersatz Head | 64 |
| `333` | Sogen | 60 |
| `379` | La Jinn the Mystical Genie | 140 |
| `404` | Tatsunootoshigo | 12 |
| `418` | Golgoil | 12 |
| `448` | Spike Seadra | 12 |
| `454` | Destroyer Golem | 12 |
| `456` | Minomushi Warrior | 12 |
| `498` | Morinphen | 12 |
| `517` | Sand Stone | 12 |
| `578` | Leo Wizard | 12 |
| `587` | Mon Larvas | 12 |
| `595` | Fiend Refrection #1 | 12 |
| `614` | Hunter Spider | 12 |
| `621` | Succubus Knight | 12 |
| `630` | Ancient Lizard Warrior | 12 |

### sa-tec (52 cartas)

| Carta | Nome | Peso /2048 |
|---|---|---|
| `004` | Baby Dragon | 86 |
| `005` | Ryu-kishin | 174 |
| `019` | Right Arm of the Forbidden One | 12 |
| `066` | Kojikocy | 12 |
| `117` | Spirit of the Books | 12 |
| `122` | Yamatano Dragon Scroll | 84 |
| `128` | LaMoon | 12 |
| `151` | Rhaimundos of the Red Sword | 12 |
| `163` | Lisark | 12 |
| `200` | Petit Dragon | 84 |
| `216` | Dryad | 12 |
| `249` | Water Omotics | 12 |
| `275` | Ground Attacker Bugroth | 12 |
| `281` | Mystic Clown | 12 |
| `287` | Ogre of the Black Shadow | 12 |
| `296` | One-eyed Shield Dragon | 84 |
| `297` | Cyber Soldier of Darkworld | 12 |
| `298` | Wicked Dragon with the Ersatz Head | 84 |
| `302` | Sword of Dark Destruction | 56 |
| `303` | Dark Energy | 56 |
| `329` | Dragon Capture Jar | 56 |
| `333` | Sogen | 88 |
| `404` | Tatsunootoshigo | 12 |
| `418` | Golgoil | 12 |
| `448` | Spike Seadra | 12 |
| `454` | Destroyer Golem | 12 |
| `456` | Minomushi Warrior | 12 |
| `498` | Morinphen | 12 |
| `517` | Sand Stone | 12 |
| `578` | Leo Wizard | 12 |
| `587` | Mon Larvas | 12 |
| `595` | Fiend Refrection #1 | 12 |
| `614` | Hunter Spider | 12 |
| `621` | Succubus Knight | 12 |
| `630` | Ancient Lizard Warrior | 12 |
| `653` | Warrior Elimination | 80 |
| `661` | Crush Card | 40 |
| `665` | Curse of Millennium Shield | 40 |
| `666` | Yamadron Ritual | 40 |
| `668` | Bright Castle | 40 |
| `672` | Harpie's Feather Duster | 40 |
| `676` | Commencement Dance | 40 |
| `677` | Hamburger Recipe | 40 |
| `679` | Novox's Prayer | 40 |
| `685` | Acid Trap Hole | 84 |
| `686` | Widespread Ruin | 84 |
| `687` | Goblin Fan | 84 |
| `688` | Bad Reaction to Simochi | 84 |
| `690` | Fake Trap | 40 |
| `693` | Contruct of Mask | 40 |
| `695` | Puppet Ritual | 40 |
| `699` | Revival of Skeleton Rider | 40 |

## Comportamento e perfil de IA

O pool é temático de Machine e Dragon com Crush Card e Ultimate Dragon; não há terreno. O estilo observável é invocar o monstro mais forte (Blue-eyes quando aparece) e atacar. Esse é exatamente o perfil que `fm-basic` cobre: invocar o melhor monstro, defender em desvantagem e atacar trocas favoráveis. Não foi necessária política nova.

```json
{"strategy":"fm-basic","parameters":{"aggression":0.5,"playsSpells":true,"playsFieldSpells":false,"defensiveThreshold":0}}
```

`aggression: 0.5`, `playsSpells: true` e `defensiveThreshold: 0` mantêm os defaults públicos. `playsFieldSpells: false` também é o default e é coerente com a amostra canônica, que não contém nenhum terreno.

Limitações: invocar precede jogar magia em `fm-basic`, então magias podem ser adiadas; não há acesso à mão oculta nem reprodução da mão original; Ultimate Dragon (ritual) fica inerte no motor atual. A dificuldade não modifica essas regras.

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

- [sg4e/YGOFM-gamedata](https://github.com/sg4e/YGOFM-gamedata), `sqlite/fm-sqlite3.db`: identidade, mão e quatro pools; `Duelist = 17`.
- Fandom/Yugipedia: não consultados neste ambiente; nenhum dado foi tirado deles.

```sh
pnpm --filter @yugioh/data data:extract-fm-duelist --fm-id=17 --id=kaiba --difficulty=hard
pnpm --filter @yugioh/data data:build-roster
pnpm --filter @yugioh/data roster:validate
```

O teste de roster compara quantidades, totais e SHA-256 das entradas ordenadas com uma consulta independente ao SQLite, além de reproduzir o deck a partir da seed.
