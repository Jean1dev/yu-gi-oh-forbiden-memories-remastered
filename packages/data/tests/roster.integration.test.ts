import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { loadCatalogFromDisk } from "../scripts/load-catalog-from-disk.ts";
import { runRosterValidation } from "../scripts/validate-roster.ts";
import { toDuelist } from "../scripts/build-roster.ts";
import { DuelistSourceSchema } from "../src/roster/duelist-source.ts";
import { loadRoster } from "../src/roster/index.ts";

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const GENERATED_DIR = resolve(PACKAGE_ROOT, "generated");
const ROSTER_FILE = resolve(PACKAGE_ROOT, "data", "roster.json");
const VALID_FIXTURE = resolve(PACKAGE_ROOT, "tests", "fixtures", "roster", "valid.json");

async function loadWithRealCatalog(file: string) {
  const catalog = await loadCatalogFromDisk({ generatedDir: GENERATED_DIR });
  if (!catalog.ok) throw catalog.error;
  return loadRoster(await readFile(file, "utf8"), (number) => catalog.value.getByNumero(number));
}

type PortedPool = Readonly<{ count: number; hash: string }>;

/**
 * Duelists ported from the original game, with their pools as independently
 * queried from sg4e/YGOFM-gamedata: count and SHA-256 of the JSON-serialized
 * {cardNumber, weight} entries ordered by CardId.
 */
const PORTED_DUELISTS: ReadonlyArray<
  Readonly<{
    id: string;
    name: string;
    fmDuelistId: number;
    handSize: number;
    difficulty: "easy" | "medium" | "hard";
    deckSeed: number;
    pools: Readonly<Record<"deck" | "common" | "sa-pow" | "sa-tec", PortedPool>>;
  }>
> = [
  {
    id: "simon-muran",
    name: "Simon Muran",
    fmDuelistId: 1,
    handSize: 5,
    difficulty: "easy",
    deckSeed: 20260805,
    pools: {
      deck: { count: 32, hash: "4598a909a5cab6521d624fe4a23cc919936e6010a9c989a37f1b38fa4eec7659" },
      common: {
        count: 43,
        hash: "e5136e7ea11b4f0ccc85037f9f3394cd4d4af0a0a7983e6588ba5978fc1479bd",
      },
      "sa-pow": {
        count: 47,
        hash: "ade7994ad44238e886a7268ab971e5e372ad50fe557bdc274c37c72fa52a08f9",
      },
      "sa-tec": {
        count: 49,
        hash: "5698512370cf309c4b13580037bb0f0d4eab51bad778f8eadcb742aa55709c91",
      },
    },
  },
  {
    id: "villager1",
    name: "Villager1",
    fmDuelistId: 4,
    handSize: 5,
    difficulty: "easy",
    deckSeed: 20260805,
    pools: {
      deck: { count: 27, hash: "f59a6e9d78877bb63b558271067cbb85422bdacd7f1a135cb6bc0a97954270c8" },
      common: {
        count: 35,
        hash: "b879d35946426e432cd58c04dfe0b7ed6f5e51995f1d4179014148a52aaec8e6",
      },
      "sa-pow": {
        count: 43,
        hash: "087583d145dd824f93d1967d99fd8fd7d5bf67f0a4d158a10cab879e182d84b2",
      },
      "sa-tec": {
        count: 61,
        hash: "d3ebdfc6f1eb053d014e9400332e3f579474a08523858d2dcbb592aad160d45d",
      },
    },
  },
  {
    id: "villager2",
    name: "Villager2",
    fmDuelistId: 5,
    handSize: 5,
    difficulty: "easy",
    deckSeed: 20260805,
    pools: {
      deck: {
        count: 165,
        hash: "b79fd3f3db65a684207ead0fafa07caf3be23145c80ae60a071072ccc21a2664",
      },
      common: {
        count: 82,
        hash: "9013e9c801d7e7d3058e3d3171b79352f1a3c7fab4bb887ca67e4e560cbd2ec0",
      },
      "sa-pow": {
        count: 133,
        hash: "8ac8c58a1b95f28407b909992721d1acfee8162cf553564193d115cd909932ca",
      },
      "sa-tec": {
        count: 83,
        hash: "1fcbbd5da263cfa8e6d52a16f59fe3b8105db1f5a6b82b6075227454bb77ca0f",
      },
    },
  },
  {
    id: "villager3",
    name: "Villager3",
    fmDuelistId: 6,
    handSize: 5,
    difficulty: "easy",
    deckSeed: 20260805,
    pools: {
      deck: {
        count: 169,
        hash: "4a39d6d32bb7cdd088811a5cd5e1e44896180173c14c34b40464ea1d398a606a",
      },
      common: {
        count: 102,
        hash: "c96727c02b0068d89675ddaea713dee5601ba709fd90043245d7871ef09f54be",
      },
      "sa-pow": {
        count: 136,
        hash: "fab77fc7ea801d9bfbba0262acf1d508c434972cd6a73f2765fa6a8240bf272e",
      },
      "sa-tec": {
        count: 101,
        hash: "1e23ac721bdca11b762a85fccb050631a2ec700d769c048de4a7e07cf61c9463",
      },
    },
  },
  {
    id: "seto",
    name: "Seto",
    fmDuelistId: 7,
    handSize: 10,
    difficulty: "medium",
    deckSeed: 20260805,
    pools: {
      deck: { count: 81, hash: "c69a4a0ddbb3dc51801c8e79aca63719a93380f1b3a4a6b7657ad698e90f6643" },
      common: {
        count: 84,
        hash: "4c90cc146cdeaefff7f54a0290de1b3386899d5d1a1f59196eab4d19757ef149",
      },
      "sa-pow": {
        count: 84,
        hash: "af8e31297673dd3f054a9e2bebc111e071a6c219e734bc7a270c5af866ca1037",
      },
      "sa-tec": {
        count: 95,
        hash: "6eb1726379d6f060754aa4a70e8db27308f72f685f04413eb5f846d9936fa630",
      },
    },
  },
  {
    id: "heishin",
    name: "Heishin",
    fmDuelistId: 8,
    handSize: 20,
    difficulty: "hard",
    deckSeed: 20260805,
    pools: {
      deck: { count: 64, hash: "9896dde9f8677f84b50f73752ee3b2a60265af9f0710736a5d7eba4692347a39" },
      common: {
        count: 70,
        hash: "420fcd889b130ab7b05a6086c3afd6b0a0abf703ab2540556cb96a97353bdd93",
      },
      "sa-pow": {
        count: 98,
        hash: "e793303497c43e42eee0d3049b20920f72551004209db4f1d2b16ae8147863ff",
      },
      "sa-tec": {
        count: 86,
        hash: "eaa9d1e4893106025df4c63f243f99313e641d8c9071eb32461b0c2a41bed8a2",
      },
    },
  },
  {
    id: "rex-raptor",
    name: "Rex Raptor",
    fmDuelistId: 9,
    handSize: 8,
    difficulty: "medium",
    deckSeed: 20260805,
    pools: {
      deck: { count: 83, hash: "c2b5ac192a14884720acf15ecacdfdb42b056cdc0f50730bcb7551af2722533c" },
      common: {
        count: 100,
        hash: "3f8dc66416d29749ea8bb0c0ab71dc7c48ff69a555df212d8a3c2189fac89be4",
      },
      "sa-pow": {
        count: 102,
        hash: "199f87cb2503be188e177ddb2d92b72424eb8e205a32592ba4e72ce1840f6bbe",
      },
      "sa-tec": {
        count: 106,
        hash: "435528482e7b84a1adee23ee68b7a0f00d7131d6ba659b7bb511ff5c81c9a5c8",
      },
    },
  },
  {
    id: "weevil-underwood",
    name: "Weevil Underwood",
    fmDuelistId: 10,
    handSize: 8,
    difficulty: "medium",
    deckSeed: 20260805,
    pools: {
      deck: {
        count: 157,
        hash: "30a381f660bf3b9fbb5bacfa16610b0e70bfe05901b3ffc639da0116cc874275",
      },
      common: {
        count: 71,
        hash: "867277a4e6a6de348488b22a3da465d6ab7ec67906cc3f8855cc5e0d08cbb88b",
      },
      "sa-pow": {
        count: 81,
        hash: "7ba15470f81a20d8a6e0acdd32a0666cb0ea6d259366e838ba3f1c0ad7917143",
      },
      "sa-tec": {
        count: 48,
        hash: "a4568ad4e83b40da70d5d7fb6176cdf7139fb66ece58272a858517f363e859f6",
      },
    },
  },
  {
    id: "mai-valentine",
    name: "Mai Valentine",
    fmDuelistId: 11,
    handSize: 10,
    difficulty: "medium",
    deckSeed: 20260805,
    pools: {
      deck: {
        count: 120,
        hash: "ccd7f1dbdb79942f92a32f87dddce997d8eb5edd97988bbf434999b0ab7a0417",
      },
      common: {
        count: 40,
        hash: "6fccbfb47d9ac34a1be87546a33697dd651505a3f9c66b631c879d3c04de46d9",
      },
      "sa-pow": {
        count: 53,
        hash: "ae22ad38847461b3210d2bcf25e5b4162f919e690f4a3078b80ca8de47ef7f47",
      },
      "sa-tec": {
        count: 39,
        hash: "1cbc766315f4c06a785af7a49f90f2544da12c2bbce59ac5dad7b547c9ca2bfb",
      },
    },
  },
  {
    id: "bandit-keith",
    name: "Bandit Keith",
    fmDuelistId: 12,
    handSize: 12,
    difficulty: "medium",
    deckSeed: 20260805,
    pools: {
      deck: {
        count: 124,
        hash: "2155667a00cd10ece02c5423d5a54526032e84d2d5d39e86db01470f60799fc8",
      },
      common: {
        count: 48,
        hash: "0d0cf8c96d9375f87ad7387f18a8c945a98064a895b2ca3d3c746e0d3ac576e9",
      },
      "sa-pow": {
        count: 61,
        hash: "5481b08c33a9fdcc900f6e67c3b7bb9862c03369aec4f5e33d95273d446a3858",
      },
      "sa-tec": {
        count: 53,
        hash: "50949828f8fbabd3621950af2759f81eb3dd7990539b8390627262c24aad9216",
      },
    },
  },
  {
    id: "shadi",
    name: "Shadi",
    fmDuelistId: 13,
    handSize: 12,
    difficulty: "medium",
    deckSeed: 20260805,
    pools: {
      deck: {
        count: 118,
        hash: "4019893c55bc5f1f41d498fe36dc3e1456ae72c14802d2c416c627b6fe86e1e9",
      },
      common: {
        count: 114,
        hash: "869d8a0fae541dae54618310ea718701ba555a37646629a2cb11586b17c33331",
      },
      "sa-pow": {
        count: 120,
        hash: "bc9b4dd660ad557f73301d45c4429ba28b552b3003a7c7a824ffa4d2b3a6fb07",
      },
      "sa-tec": {
        count: 122,
        hash: "3665597e47595c9b144f4ca317b109e74f5ae701dabb1b4946fa613b1a267710",
      },
    },
  },
  {
    id: "yami-bakura",
    name: "Yami Bakura",
    fmDuelistId: 14,
    handSize: 14,
    difficulty: "medium",
    deckSeed: 20260805,
    pools: {
      deck: {
        count: 128,
        hash: "c24914248b7b139402f813017b76f1ac56c74d64a4401bcc52be7d4b0e803c8d",
      },
      common: {
        count: 51,
        hash: "4dbd2b5340200e598b7d0c5679404a7121671a34a5d97d59b562471c0fc0cdf4",
      },
      "sa-pow": {
        count: 50,
        hash: "584cf4ce3c6a3f7da0643a00929eb48c06d925ea5f8c9ba4b59af34b5099b894",
      },
      "sa-tec": {
        count: 70,
        hash: "86cf6429915f9abc48097b157267235fd540dd4567c1093bd6ce89e3e2f2be6b",
      },
    },
  },
  {
    id: "pegasus",
    name: "Pegasus",
    fmDuelistId: 15,
    handSize: 16,
    difficulty: "hard",
    deckSeed: 20260805,
    pools: {
      deck: {
        count: 100,
        hash: "66327b715ceaafa0d166311dc590c2755bf618415d3377de4ca559eefe00349f",
      },
      common: {
        count: 52,
        hash: "8e0c7fcda461d92a1050c0bf99503822af707c961660f26c974dd8259cc9692e",
      },
      "sa-pow": {
        count: 60,
        hash: "abe6bb0c9c249500837f06b094f4b66f703663e8bef6371bf93937ce06e2cca8",
      },
      "sa-tec": {
        count: 57,
        hash: "f8a9baa7fdfdecc384ddd843e63538510072e4e6bd974d4773366329b2980703",
      },
    },
  },
  {
    id: "isis",
    name: "Isis",
    fmDuelistId: 16,
    handSize: 16,
    difficulty: "hard",
    deckSeed: 20260805,
    pools: {
      deck: {
        count: 101,
        hash: "f7d94aefc0197d3c37c854375ec242b27287a4530c860b5c5a60952a19be6d7f",
      },
      common: {
        count: 42,
        hash: "86bcd6027dd67b54575fc4a91ff62eeb6bed971b1b7f7a47bffeae9258fc6d70",
      },
      "sa-pow": {
        count: 48,
        hash: "2ce1a83c3dba52f07157100df3a9225f118b7a491d8b545f313253d152b74765",
      },
      "sa-tec": {
        count: 50,
        hash: "56c8d6fe4eef99de0c164eb24afbef94ad936fe647ace2d8aca9e6a3ccc0131a",
      },
    },
  },
  {
    id: "kaiba",
    name: "Kaiba",
    fmDuelistId: 17,
    handSize: 16,
    difficulty: "hard",
    deckSeed: 20260805,
    pools: {
      deck: { count: 99, hash: "12b96009462d4d1d9d014907524593e8e9ec124afa10fbeafb152a4f23c33c05" },
      common: {
        count: 41,
        hash: "e36fdd8aa912a8bc6fee6e5d96946b3023572ab21d0a09109a08abd27379fecf",
      },
      "sa-pow": {
        count: 42,
        hash: "3525ef92ebb01cb4845aa861f03de717e13b1a0dafaa0678e2ed11c4d749a83b",
      },
      "sa-tec": {
        count: 52,
        hash: "d39ef901c0396215c9a1c4ddf03e910040b48072633d18d04ac0991b8f9dda8a",
      },
    },
  },
  {
    id: "mage-soldier",
    name: "Mage Soldier",
    fmDuelistId: 18,
    handSize: 12,
    difficulty: "medium",
    deckSeed: 20260805,
    pools: {
      deck: {
        count: 150,
        hash: "ab0ae51ff194adad1a823bb10bd1643768e0e6e88b7ebbf1af22be3f68601d35",
      },
      common: {
        count: 76,
        hash: "46d0c941ab509ed7103dab8d7fa65d4225b9454c2f1d488f9db4b3aea360580c",
      },
      "sa-pow": {
        count: 83,
        hash: "bd4b1c37cc474d458ced43d3be8bd9aeb3a3dbc8e2a6da10ec86ab763b2e3194",
      },
      "sa-tec": {
        count: 51,
        hash: "dad2add54f48d53c9e5ef0adfc1dc452bfe811f3485ca78b46a5eaeed7e011aa",
      },
    },
  },
  {
    id: "jono-2nd",
    name: "Jono 2nd",
    fmDuelistId: 19,
    handSize: 10,
    difficulty: "medium",
    deckSeed: 20260805,
    pools: {
      deck: { count: 51, hash: "cb8734175b9226fd5e713ffdbbf2a73cd8440d5ef7358e1a8cc8460997058b34" },
      common: {
        count: 51,
        hash: "cf3af5b797b4e45b3044de20afbd1e748c19e2a5f0ab1c9fd3b39d8c7b2c77b6",
      },
      "sa-pow": {
        count: 56,
        hash: "ef9c6119ac56917917c644c82d8804cfdbbcd0b433fbb42894f0ff778ea538ff",
      },
      "sa-tec": {
        count: 60,
        hash: "e68a38df3c3f54748a6268c0bd55b32af5598699c9f4c4f0f46c3e289d2e4c8e",
      },
    },
  },
  {
    id: "teana-2nd",
    name: "Teana 2nd",
    fmDuelistId: 20,
    handSize: 10,
    difficulty: "medium",
    deckSeed: 20260805,
    pools: {
      deck: { count: 40, hash: "1b4c629e8480720cbb1003f03cd3e18efb20d92e323c9ebc43c4dc277d18bcc3" },
      common: {
        count: 13,
        hash: "534515faa0c1cad3ab2d2a8f47cc6b1a3e503400a44d8031574543a285e680bf",
      },
      "sa-pow": {
        count: 13,
        hash: "534515faa0c1cad3ab2d2a8f47cc6b1a3e503400a44d8031574543a285e680bf",
      },
      "sa-tec": {
        count: 20,
        hash: "f40694f0ef3a1d681f4f8a3b6876df0284521c34b6bc785c62a62fbfc656d251",
      },
    },
  },
  {
    id: "ocean-mage",
    name: "Ocean Mage",
    fmDuelistId: 21,
    handSize: 14,
    difficulty: "medium",
    deckSeed: 20260805,
    pools: {
      deck: { count: 87, hash: "3a807b2a53c2bafda6ee74d5d9ce70b1e817c79d692e29c528d68a48dc14088c" },
      common: {
        count: 112,
        hash: "024adec2f7a017706d7ff72b416f808ceba99f849c5668dbf3edab812049593e",
      },
      "sa-pow": {
        count: 120,
        hash: "2c8ca9e67b9efcd7f4b2b1166dbddd3b24a8248fc4a34e57043803a9bcd1a9f9",
      },
      "sa-tec": {
        count: 122,
        hash: "5b17393145e6c7a5935ed0cae2996d50b08dd52b9a304a8abed4d45300978092",
      },
    },
  },
  {
    id: "high-mage-secmeton",
    name: "High Mage Secmeton",
    fmDuelistId: 22,
    handSize: 16,
    difficulty: "hard",
    deckSeed: 20260805,
    pools: {
      deck: {
        count: 145,
        hash: "b1bfa624d954c42ab46944a46e4f7eb6d98b144b6ad847a9f457b44f898570cc",
      },
      common: {
        count: 58,
        hash: "9d7eb58427f0b8f4dbc38738747140031924412f5387b875e5db5fdc73795375",
      },
      "sa-pow": {
        count: 78,
        hash: "a9aed2157342ed8b162be7c41c79c406c6b0a81b8a4d81f2d069c0027a161156",
      },
      "sa-tec": {
        count: 51,
        hash: "8f27dba2192a95bfca4aa324afe510f976fb4c1d77121133f36ade623d974a10",
      },
    },
  },
  {
    id: "high-mage-anubisius",
    name: "High Mage Anubisius",
    fmDuelistId: 24,
    handSize: 16,
    difficulty: "hard",
    deckSeed: 20260805,
    pools: {
      deck: {
        count: 167,
        hash: "da5d7f882868e5419363791cf03dae0f80707f3d6c55dced9a03a15151487f1b",
      },
      common: {
        count: 77,
        hash: "88a0cb7d1daf78e638cb289ca6a734f4d1e2c983996df766cc6dcf7759fef138",
      },
      "sa-pow": {
        count: 78,
        hash: "c822e739a062a58367cf031ba233081625f618c4efed2630f9657779f5c6c414",
      },
      "sa-tec": {
        count: 82,
        hash: "cdbff78316fde738c833418589220b3e9ffc7bb5fc5c40f69714416434ecc329",
      },
    },
  },
  {
    id: "mountain-mage",
    name: "Mountain Mage",
    fmDuelistId: 25,
    handSize: 14,
    difficulty: "medium",
    deckSeed: 20260805,
    pools: {
      deck: { count: 53, hash: "e3dec4b75ba648589cb610f6272f88530b30b81e777c3f4e2fcf5e65eba56336" },
      common: {
        count: 58,
        hash: "7cb0f25c80ef06f1586c80167d03146fa19f2e0ef55913a01b19acc9f82da00d",
      },
      "sa-pow": {
        count: 60,
        hash: "49c0792f504e42829efdca44e5517ac39d3e0825640e3315e0a8fe724040fa52",
      },
      "sa-tec": {
        count: 77,
        hash: "9deccb0b2a61b7ed950edaa0766246481637b35309462572e33cd1e8b3f15cac",
      },
    },
  },
  {
    id: "desert-mage",
    name: "Desert Mage",
    fmDuelistId: 27,
    handSize: 14,
    difficulty: "medium",
    deckSeed: 20260805,
    pools: {
      deck: { count: 58, hash: "66e552503def273fd3d047f70c23adb67097fa2b6532e55a0fa9c5e71c04a2cd" },
      common: {
        count: 100,
        hash: "a531e236eebd56d2d73f904115e225289fd7af1b635f3f49802a2da2b67dfd81",
      },
      "sa-pow": {
        count: 103,
        hash: "fee864a1fabf21d714118bcc150437f058bab0a6de06aa45593debd6eabcecc1",
      },
      "sa-tec": {
        count: 106,
        hash: "5ab371a88811cbeffe3eee8b844215202042c49f95543e771faa98a757946177",
      },
    },
  },
  {
    id: "high-mage-martis",
    name: "High Mage Martis",
    fmDuelistId: 28,
    handSize: 16,
    difficulty: "hard",
    deckSeed: 20260805,
    pools: {
      deck: {
        count: 120,
        hash: "c7c2d06cfe75246568e4c7c423a1b6cc7c9180fcb62814b57a029ceebf2dd072",
      },
      common: {
        count: 142,
        hash: "6a01581fb512ebf9c417c853eeb484aec1be940e6174628ec372058481273b49",
      },
      "sa-pow": {
        count: 149,
        hash: "81bac3808d0e378d0f283607495d8ceabee1325e24df56d35f67146133e5a788",
      },
      "sa-tec": {
        count: 144,
        hash: "aff4e13103509efdae90b16b4ed057d534e6fcb506e4f432b3600b82c3c354b1",
      },
    },
  },
  {
    id: "high-mage-kepura",
    name: "High Mage Kepura",
    fmDuelistId: 30,
    handSize: 16,
    difficulty: "hard",
    deckSeed: 20260805,
    pools: {
      deck: {
        count: 165,
        hash: "d99c0caba9bdcdab1717eae22a255db467ec1cdadee7558987cc3f5e7142a3a6",
      },
      common: {
        count: 45,
        hash: "4f52d717120558f1688637c7161b70bcc1cd82e8aee39f99b5ba02893d9a657e",
      },
      "sa-pow": {
        count: 53,
        hash: "20720407a5cfe337c1c8f732830196ced5cf520f654aa8abdf2dbf25b479ba26",
      },
      "sa-tec": {
        count: 32,
        hash: "6aa71dd03711305afa972f74a1141b03e0472c2fc75bf122641b91cb35888849",
      },
    },
  },
  {
    id: "labyrinth-mage",
    name: "Labyrinth Mage",
    fmDuelistId: 31,
    handSize: 16,
    difficulty: "hard",
    deckSeed: 20260805,
    pools: {
      deck: { count: 93, hash: "6433e0244585a21c955befcc38c966d3c392bb200c9384721bec5acfc755a0dd" },
      common: {
        count: 130,
        hash: "15b792978200231886b3f39da656d5a5a3c68385a3f9a70a154bbc7708c62701",
      },
      "sa-pow": {
        count: 138,
        hash: "3b6df7f24bdbb0bc55bdfd67b8bbb20b6ab2a0f931653f70509e3d206c4d5950",
      },
      "sa-tec": {
        count: 138,
        hash: "5959e4b009b982eed753e14ebaf575d3306d4148e8938ff0acf1fd6d7e2ae047",
      },
    },
  },
  {
    id: "seto-2nd",
    name: "Seto 2nd",
    fmDuelistId: 32,
    handSize: 18,
    difficulty: "hard",
    deckSeed: 20260805,
    pools: {
      deck: { count: 94, hash: "e59e268370fcd8fbdf96837236c2266555079a61dab2c09150e1c0408e8b83a4" },
      common: {
        count: 81,
        hash: "0ce94b26d53c0c98470d268e18f53356fa00ce65dc2bc186ba853684982f342d",
      },
      "sa-pow": {
        count: 95,
        hash: "fcfa64226afebe7d19902a6afdd089fea4c20309afcd011a84e3cb2c89ca4022",
      },
      "sa-tec": {
        count: 97,
        hash: "f19ee4967439db76e785d687ab2ad8cbc0c504dc92c4b6513fea05a8705d80dc",
      },
    },
  },
  {
    id: "guardian-sebek",
    name: "Guardian Sebek",
    fmDuelistId: 33,
    handSize: 20,
    difficulty: "hard",
    deckSeed: 20260805,
    pools: {
      deck: {
        count: 123,
        hash: "88860817ed8110a693551e2002f14089cb4294748277776423c73689d1dbc2b3",
      },
      common: {
        count: 65,
        hash: "965b77896c1871bac5369eac5de289d604c6937e8be4c3e7ba5cdb6d608229db",
      },
      "sa-pow": {
        count: 70,
        hash: "462b38462d3bf0d255fbdbc133300d3b58a7a963424ed143383da8dcb052973e",
      },
      "sa-tec": {
        count: 71,
        hash: "1c5f855979a1d0507e8695111e41178fa8b7e5968735831bf90dadc96efb2de3",
      },
    },
  },
  {
    id: "heishin-2nd",
    name: "Heishin 2nd",
    fmDuelistId: 35,
    handSize: 20,
    difficulty: "hard",
    deckSeed: 20260805,
    pools: {
      deck: { count: 74, hash: "fb50ce6161e41a65326c8a442e52235bdd2b69e2d30992170896faa7b499bce8" },
      common: {
        count: 70,
        hash: "420fcd889b130ab7b05a6086c3afd6b0a0abf703ab2540556cb96a97353bdd93",
      },
      "sa-pow": {
        count: 98,
        hash: "e793303497c43e42eee0d3049b20920f72551004209db4f1d2b16ae8147863ff",
      },
      "sa-tec": {
        count: 86,
        hash: "eaa9d1e4893106025df4c63f243f99313e641d8c9071eb32461b0c2a41bed8a2",
      },
    },
  },
  {
    id: "darknite",
    name: "DarkNite",
    fmDuelistId: 37,
    handSize: 20,
    difficulty: "hard",
    deckSeed: 20260805,
    pools: {
      deck: { count: 91, hash: "8915818019805abce7e8efe2a319c5a850d72c29705a990357576d184ef83d12" },
      common: {
        count: 79,
        hash: "f8b27a429608fcda6a50f5fca7dd677db0b5de002708abfd3565ebd29c8e061a",
      },
      "sa-pow": {
        count: 81,
        hash: "8c8ac95cfc7fa62e7a8b969a2fb7865aeeb852c7bbaf3c6ba9fd93131adb3ac3",
      },
      "sa-tec": {
        count: 80,
        hash: "3f43d2452447d72e7a52f7a88acb7b1bfdb417047787da36f6747daba33a37d9",
      },
    },
  },
  {
    id: "duel-master-k",
    name: "Duel Master K",
    fmDuelistId: 39,
    handSize: 15,
    difficulty: "easy",
    deckSeed: 20260805,
    pools: {
      deck: { count: 32, hash: "4598a909a5cab6521d624fe4a23cc919936e6010a9c989a37f1b38fa4eec7659" },
      common: {
        count: 102,
        hash: "c96727c02b0068d89675ddaea713dee5601ba709fd90043245d7871ef09f54be",
      },
      "sa-pow": {
        count: 136,
        hash: "fab77fc7ea801d9bfbba0262acf1d508c434972cd6a73f2765fa6a8240bf272e",
      },
      "sa-tec": {
        count: 101,
        hash: "1e23ac721bdca11b762a85fccb050631a2ec700d769c048de4a7e07cf61c9463",
      },
    },
  },
  // ported-duelists:end
];

describe("roster integration", () => {
  it("loads every committed duelist against the real catalog", async () => {
    const result = await loadWithRealCatalog(ROSTER_FILE);
    expect(result).toMatchObject({ ok: true, value: { report: { valid: true, hidden: [] } } });
    if (!result.ok) return;

    // Not an exact list: the roster grows by dropping a source file into
    // `data/duelists/`, and a new duelist must not fail this test.
    expect(result.value.duelists.map((duelist) => duelist.id)).toEqual(
      expect.arrayContaining([
        "forest-mage",
        "guardian-neku",
        "high-mage-atenza",
        "meadow-mage",
        "jono",
        "nitemare",
        "seto-3rd",
        "teana",
        "simon-muran",
        "villager1",
        "villager2",
        "villager3",
        "seto",
        "heishin",
        "rex-raptor",
        "weevil-underwood",
        "mai-valentine",
        "bandit-keith",
        "shadi",
        "yami-bakura",
        "pegasus",
        "isis",
        "kaiba",
        "mage-soldier",
        "jono-2nd",
        "teana-2nd",
        "ocean-mage",
        "high-mage-secmeton",
        "high-mage-anubisius",
        "mountain-mage",
        "desert-mage",
        "high-mage-martis",
        "high-mage-kepura",
        "labyrinth-mage",
        "seto-2nd",
        "guardian-sebek",
        "heishin-2nd",
        "darknite",
        "duel-master-k",
        "test-duelist",
      ]),
    );
    for (const duelist of result.value.duelists) {
      expect(duelist.deck).toHaveLength(40);
      expect(duelist.dropPool[0]?.cardNumbers.length).toBeGreaterThan(0);
    }
  });

  it.each([
    "guardian-neku",
    "high-mage-atenza",
    "teana",
    "jono",
    "nitemare",
    "forest-mage",
    "seto-3rd",
    "meadow-mage",
    "simon-muran",
    "villager1",
    "villager2",
    "villager3",
    "seto",
    "heishin",
    "rex-raptor",
    "weevil-underwood",
    "mai-valentine",
    "bandit-keith",
    "shadi",
    "yami-bakura",
    "pegasus",
    "isis",
    "kaiba",
    "mage-soldier",
    "jono-2nd",
    "teana-2nd",
    "ocean-mage",
    "high-mage-secmeton",
    "high-mage-anubisius",
    "mountain-mage",
    "desert-mage",
    "high-mage-martis",
    "high-mage-kepura",
    "labyrinth-mage",
    "seto-2nd",
    "guardian-sebek",
    "heishin-2nd",
    "darknite",
    "duel-master-k",
  ])(
    "derives a legal deck for the duelist ported from the original game (%s)",
    async (duelistId) => {
      const result = await loadWithRealCatalog(ROSTER_FILE);
      expect(result.ok).toBe(true);
      if (!result.ok) return;

      const duelist = result.value.duelists.find((candidate) => candidate.id === duelistId);
      expect(duelist).toBeDefined();
      const copies = new Map<string, number>();
      for (const cardNumber of duelist?.deck ?? []) {
        copies.set(cardNumber, (copies.get(cardNumber) ?? 0) + 1);
      }
      expect(Math.max(...copies.values())).toBeLessThanOrEqual(3);
      // The three FM drop pools, mapped onto our tiers by `build-roster`.
      expect(duelist?.dropPool.map((tier) => tier.tier)).toEqual(["common", "sa-pow", "sa-tec"]);
    },
  );

  it("preserves Seto 3rd's original pools and reproduces its committed deck", async () => {
    const source = DuelistSourceSchema.parse(
      JSON.parse(await readFile(resolve(PACKAGE_ROOT, "data/duelists/seto-3rd.json"), "utf8")),
    );
    expect(source).toMatchObject({
      id: "seto-3rd",
      name: "Seto 3rd",
      fmDuelistId: 36,
      handSize: 20,
      difficulty: "hard",
      deckSeed: 20260805,
    });
    // SHA-256 of JSON-serialized {cardNumber, weight} entries ordered by CardId,
    // independently queried from sg4e/YGOFM-gamedata, Duelist=36.
    const originalPools = [
      {
        entries: source.deckPool ?? [],
        count: 63,
        hash: "247f895aa1f61233e7af9367c41d4419a8214a488fd44376fd0f423fbc0f7b3f",
      },
      {
        entries: source.dropPools.find((pool) => pool.tier === "common")?.entries ?? [],
        count: 70,
        hash: "dc3c5387912b7956fd9c705fd5ad346a53d567d1f4337400945fc5fac9a93d3a",
      },
      {
        entries: source.dropPools.find((pool) => pool.tier === "sa-pow")?.entries ?? [],
        count: 83,
        hash: "63f69f257fc67da4a88085c4f14cd8d379eb764149620a41d06bf691d271ffa8",
      },
      {
        entries: source.dropPools.find((pool) => pool.tier === "sa-tec")?.entries ?? [],
        count: 99,
        hash: "e44599c38aaa7aab25aed217256333a3e79630044f53e622567e206102ccfe94",
      },
    ];
    for (const pool of originalPools) {
      expect(pool.entries).toHaveLength(pool.count);
      expect(pool.entries.reduce((total, entry) => total + entry.weight, 0)).toBe(2048);
      expect(createHash("sha256").update(JSON.stringify(pool.entries)).digest("hex")).toBe(
        pool.hash,
      );
    }
    const roster = await loadWithRealCatalog(ROSTER_FILE);
    expect(roster.ok).toBe(true);
    if (!roster.ok) return;
    const committed = roster.value.duelists.find((duelist) => duelist.id === source.id);
    expect(toDuelist(source)).toEqual({ ok: true, value: committed });
  });

  it("preserves Meadow Mage's original pools and reproduces its committed deck", async () => {
    const source = DuelistSourceSchema.parse(
      JSON.parse(await readFile(resolve(PACKAGE_ROOT, "data/duelists/meadow-mage.json"), "utf8")),
    );
    expect(source).toMatchObject({
      id: "meadow-mage",
      name: "Meadow Mage",
      fmDuelistId: 29,
      handSize: 14,
      difficulty: "medium",
      deckSeed: 20260805,
    });
    // SHA-256 of JSON-serialized {cardNumber, weight} entries ordered by CardId,
    // independently queried from sg4e/YGOFM-gamedata, Duelist=29.
    const originalPools = [
      {
        entries: source.deckPool ?? [],
        count: 70,
        hash: "4b270d7ae239addbe56e18033833f874c4393e1aab0e4c23259101a98d432378",
      },
      {
        entries: source.dropPools.find((pool) => pool.tier === "common")?.entries ?? [],
        count: 47,
        hash: "e352cd41199c3b9f9223820e8fff8f280bb2ee649b53216c66055d74bd5e7657",
      },
      {
        entries: source.dropPools.find((pool) => pool.tier === "sa-pow")?.entries ?? [],
        count: 52,
        hash: "903ba6ea6094f651160c56dcb97dd18cc53e98103ac9d7e0bdaedb1c29b4e1b4",
      },
      {
        entries: source.dropPools.find((pool) => pool.tier === "sa-tec")?.entries ?? [],
        count: 37,
        hash: "8aa4417531b627548d59ec00bae25d7f5b822ff6bc3292b8f0782b0f2870f232",
      },
    ];
    for (const pool of originalPools) {
      expect(pool.entries).toHaveLength(pool.count);
      expect(pool.entries.reduce((total, entry) => total + entry.weight, 0)).toBe(2048);
      expect(createHash("sha256").update(JSON.stringify(pool.entries)).digest("hex")).toBe(
        pool.hash,
      );
    }
    const roster = await loadWithRealCatalog(ROSTER_FILE);
    expect(roster.ok).toBe(true);
    if (!roster.ok) return;
    const committed = roster.value.duelists.find((duelist) => duelist.id === source.id);
    expect(toDuelist(source)).toEqual({ ok: true, value: committed });
  });

  it("preserves High Mage Atenza's original pools and reproduces its committed deck", async () => {
    const source = DuelistSourceSchema.parse(
      JSON.parse(
        await readFile(resolve(PACKAGE_ROOT, "data/duelists/high-mage-atenza.json"), "utf8"),
      ),
    );
    expect(source).toMatchObject({
      id: "high-mage-atenza",
      name: "High Mage Atenza",
      fmDuelistId: 26,
      handSize: 16,
      difficulty: "hard",
      deckSeed: 20260805,
    });
    // SHA-256 of JSON-serialized {cardNumber, weight} entries ordered by CardId,
    // independently queried from sg4e/YGOFM-gamedata, Duelist=26.
    const originalPools = [
      {
        entries: source.deckPool ?? [],
        count: 149,
        hash: "bf0a40ac8c72f43c18b496e986ea5bc6716b80e2988f6cbb4ca4cf68574b7602",
      },
      {
        entries: source.dropPools.find((pool) => pool.tier === "common")?.entries ?? [],
        count: 57,
        hash: "d87316867645cf471a9226c7c5ca7ecd5d95a4e8abb95d22ae8dc49e43692152",
      },
      {
        entries: source.dropPools.find((pool) => pool.tier === "sa-pow")?.entries ?? [],
        count: 62,
        hash: "33645d8346be324a06cb71e0ea533d66b8a1570dbea1aff631bad29a05a45d69",
      },
      {
        entries: source.dropPools.find((pool) => pool.tier === "sa-tec")?.entries ?? [],
        count: 65,
        hash: "6cc184fc3758b5f215dda3e89bd9759ac2b43750246562d6a8a8fc5d01eb8206",
      },
    ];
    for (const pool of originalPools) {
      expect(pool.entries).toHaveLength(pool.count);
      expect(pool.entries.reduce((total, entry) => total + entry.weight, 0)).toBe(2048);
      expect(createHash("sha256").update(JSON.stringify(pool.entries)).digest("hex")).toBe(
        pool.hash,
      );
    }
    const roster = await loadWithRealCatalog(ROSTER_FILE);
    expect(roster.ok).toBe(true);
    if (!roster.ok) return;
    const committed = roster.value.duelists.find((duelist) => duelist.id === source.id);
    expect(toDuelist(source)).toEqual({ ok: true, value: committed });
  });

  it("preserves Guardian Neku's original pools and reproduces its committed deck", async () => {
    const source = DuelistSourceSchema.parse(
      JSON.parse(await readFile(resolve(PACKAGE_ROOT, "data/duelists/guardian-neku.json"), "utf8")),
    );
    expect(source).toMatchObject({
      id: "guardian-neku",
      name: "Guardian Neku",
      fmDuelistId: 34,
      handSize: 20,
      difficulty: "hard",
      deckSeed: 20260805,
    });
    // SHA-256 of JSON-serialized {cardNumber, weight} entries ordered by CardId,
    // independently queried from sg4e/YGOFM-gamedata, Duelist=34.
    const originalPools = [
      {
        entries: source.deckPool ?? [],
        count: 87,
        hash: "6e21487d38165ad0031c747bf59b7d1d6ea26ec40a6c2166577b10eb84ac9fd2",
      },
      {
        entries: source.dropPools.find((pool) => pool.tier === "common")?.entries ?? [],
        count: 72,
        hash: "14ef7cb64830c6695a49a876b1964e9587d80fd6a44a4210388ddb42170bffc8",
      },
      {
        entries: source.dropPools.find((pool) => pool.tier === "sa-pow")?.entries ?? [],
        count: 77,
        hash: "02355109de9717bb45dbe7f83df59eb6e9954dd8ff7e3e324759c23ea66245e4",
      },
      {
        entries: source.dropPools.find((pool) => pool.tier === "sa-tec")?.entries ?? [],
        count: 81,
        hash: "247100110f3b48e0d691f902dd0a8fe24e1371894cb0b11c50c1e57c46f7516c",
      },
    ];
    for (const pool of originalPools) {
      expect(pool.entries).toHaveLength(pool.count);
      expect(pool.entries.reduce((total, entry) => total + entry.weight, 0)).toBe(2048);
      expect(createHash("sha256").update(JSON.stringify(pool.entries)).digest("hex")).toBe(
        pool.hash,
      );
    }
    const roster = await loadWithRealCatalog(ROSTER_FILE);
    expect(roster.ok).toBe(true);
    if (!roster.ok) return;
    const committed = roster.value.duelists.find((duelist) => duelist.id === source.id);
    expect(toDuelist(source)).toEqual({ ok: true, value: committed });
  });

  it.each(PORTED_DUELISTS)(
    "preserves $name's original pools and reproduces its committed deck",
    async (expected) => {
      const source = DuelistSourceSchema.parse(
        JSON.parse(
          await readFile(resolve(PACKAGE_ROOT, `data/duelists/${expected.id}.json`), "utf8"),
        ),
      );
      expect(source).toMatchObject({
        id: expected.id,
        name: expected.name,
        fmDuelistId: expected.fmDuelistId,
        handSize: expected.handSize,
        difficulty: expected.difficulty,
        deckSeed: expected.deckSeed,
      });
      const pools = [
        { entries: source.deckPool ?? [], ...expected.pools.deck },
        ...(["common", "sa-pow", "sa-tec"] as const).map((tier) => ({
          entries: source.dropPools.find((pool) => pool.tier === tier)?.entries ?? [],
          ...expected.pools[tier],
        })),
      ];
      for (const pool of pools) {
        expect(pool.entries).toHaveLength(pool.count);
        expect(pool.entries.reduce((total, entry) => total + entry.weight, 0)).toBe(2048);
        expect(createHash("sha256").update(JSON.stringify(pool.entries)).digest("hex")).toBe(
          pool.hash,
        );
      }
      const roster = await loadWithRealCatalog(ROSTER_FILE);
      expect(roster.ok).toBe(true);
      if (!roster.ok) return;
      const committed = roster.value.duelists.find((duelist) => duelist.id === source.id);
      expect(toDuelist(source)).toEqual({ ok: true, value: committed });
    },
  );

  it("accepts a fixture whose cards exist in the canonical catalog", async () => {
    const result = await loadWithRealCatalog(VALID_FIXTURE);
    expect(result).toMatchObject({
      ok: true,
      value: { duelists: [{ id: "fixture-duelist" }], report: { valid: true } },
    });
  });

  it("returns zero from the build adapter for the repository roster", async () => {
    await expect(
      runRosterValidation({ rosterFile: ROSTER_FILE, generatedDir: GENERATED_DIR }),
    ).resolves.toBe(0);
  });
});
