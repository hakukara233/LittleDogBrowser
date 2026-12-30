'use strict';
const festivalThemes={
  "newyear": [
    "#fff7ef",
    "#4e3b40",
    "#8d6863",
    "#bc5760",
    "#e6bd78",
    "#f6d8dd",
    "fan",
    "pine",
    "plum",
    "cloud"
  ],
  "valentine": [
    "#fff3f6",
    "#573d4d",
    "#987184",
    "#bd6588",
    "#e8a3ba",
    "#fbe0e8",
    "heart",
    "gift",
    "bow",
    "spark"
  ],
  "hinamatsuri": [
    "#fff3f4",
    "#584151",
    "#94748b",
    "#ce7793",
    "#8ab59a",
    "#fbe0e8",
    "dolls",
    "plum",
    "fan",
    "petal"
  ],
  "april": [
    "#fffaf0",
    "#564b62",
    "#8b8292",
    "#bd82bd",
    "#e9b96b",
    "#f2e0f6",
    "jester",
    "star",
    "gift",
    "confetti"
  ],
  "childrens": [
    "#ecf7fb",
    "#35566b",
    "#668b9c",
    "#5597b5",
    "#e6ad9d",
    "#d8edf6",
    "koi",
    "helmet",
    "cloud",
    "wave"
  ],
  "tanabata": [
    "#1e304b",
    "#f7eff9",
    "#c1d2ed",
    "#e2b5da",
    "#e7c47c",
    "#405575",
    "bamboo",
    "star",
    "paper",
    "spark"
  ],
  "halloween": [
    "#27243b",
    "#f8eee3",
    "#d4c2c5",
    "#edb16d",
    "#8f7abe",
    "#463652",
    "pumpkin",
    "bat",
    "moon",
    "spark"
  ],
  "christmas": [
    "#f3f8f2",
    "#3b574d",
    "#789487",
    "#bf6669",
    "#79a78b",
    "#deeadf",
    "tree",
    "snow",
    "gift",
    "holly"
  ],
  "newyearseve": [
    "#252c46",
    "#f9f0dd",
    "#c8cce2",
    "#f1ce88",
    "#e7a7c6",
    "#494563",
    "firework",
    "spark",
    "clock",
    "star"
  ],
  "springfestival": [
    "#fff2e9",
    "#603932",
    "#916358",
    "#bf5149",
    "#e5ac5f",
    "#f8d6c7",
    "lantern",
    "envelope",
    "plum",
    "cloud"
  ],
  "lanternfestival": [
    "#fff6e6",
    "#5d4433",
    "#a37c56",
    "#d17d43",
    "#ebbb65",
    "#fbe3bf",
    "lantern",
    "tangyuan",
    "spark",
    "tassel"
  ],
  "qingming": [
    "#f1f7ed",
    "#3b5545",
    "#718c76",
    "#7ba58a",
    "#b4cda0",
    "#e1edd9",
    "willow",
    "petal",
    "cloud",
    "bird"
  ],
  "dragonboat": [
    "#eef7ef",
    "#34574a",
    "#729184",
    "#559977",
    "#d5b27b",
    "#d8eddf",
    "dragon",
    "zongzi",
    "wave",
    "reed"
  ],
  "qixi": [
    "#f8f0fb",
    "#514260",
    "#9378a4",
    "#c08ac2",
    "#e6b274",
    "#efdef3",
    "bird",
    "star",
    "ribbon",
    "spark"
  ],
  "midautumn": [
    "#fff7e8",
    "#584b37",
    "#99835e",
    "#c58a4f",
    "#e7be65",
    "#f4e5be",
    "moon",
    "mooncake",
    "rabbit",
    "cloud"
  ],
  "chongyang": [
    "#fbf5e7",
    "#5e4d36",
    "#93805d",
    "#b98c4a",
    "#e0ad55",
    "#f1e4c5",
    "mum",
    "mountain",
    "leaf",
    "cloud"
  ],
  "nationalday": [
    "#fff0ec",
    "#603d37",
    "#a16f65",
    "#cb5d58",
    "#e7b361",
    "#f9d9d1",
    "flag",
    "firework",
    "star",
    "ribbon"
  ],
  "dongzhi": [
    "#edf5fa",
    "#385568",
    "#718da1",
    "#86a9c0",
    "#d19785",
    "#dceaf3",
    "dumpling",
    "snow",
    "steam",
    "star"
  ],
  "setsubun": [
    "#fff7e9",
    "#5a493c",
    "#a08a75",
    "#c87958",
    "#e0b15f",
    "#f3e0c7",
    "oni",
    "beans",
    "cloud",
    "spark"
  ],
  "hanami": [
    "#fff3f6",
    "#5a4553",
    "#a08193",
    "#cf81a0",
    "#8eb6a2",
    "#f8dde7",
    "sakuraBranch",
    "petal",
    "sakura",
    "cloud"
  ],
  "whiteday": [
    "#f0f6ff",
    "#425469",
    "#7991ad",
    "#88a8d4",
    "#dab9ca",
    "#dce8f7",
    "gift",
    "heart",
    "bow",
    "spark"
  ],
  "obon": [
    "#f8f1fb",
    "#574b68",
    "#9787ad",
    "#b18cbd",
    "#e2bd80",
    "#e9dff4",
    "floatingLantern",
    "fan",
    "wave",
    "spark"
  ],
  "tsukimi": [
    "#25324b",
    "#faf2dc",
    "#d0d5e6",
    "#ebca86",
    "#91a2c8",
    "#424f6a",
    "moon",
    "dango",
    "reed",
    "star"
  ],
  "shichigosan": [
    "#fff6ee",
    "#60484c",
    "#997986",
    "#ce8b9f",
    "#e9bd8c",
    "#f7e0d9",
    "kimono",
    "chitose",
    "plum",
    "fan"
  ],
  "momiji": [
    "#fbf2e7",
    "#644d3c",
    "#a07b62",
    "#c37958",
    "#dfb065",
    "#f2dfc8",
    "mapleBranch",
    "leaf",
    "mountain",
    "petal"
  ],
  "chuxi": [
    "#fff0e5",
    "#5d3732",
    "#91635c",
    "#bc4c46",
    "#e4a355",
    "#f5cdb9",
    "dinner",
    "lantern",
    "firework",
    "cloud"
  ],
  "comingofage": [
    "#fbf2f7",
    "#594357",
    "#967a97",
    "#c18baa",
    "#dcb78c",
    "#eedfee",
    "kimono",
    "fan",
    "sakura",
    "ribbon"
  ]
};
const festivalMotifs={
  "fan": "<path d=\"M50 78 11 31Q50-4 89 31L50 78Z\" fill=\"var(--fest-soft)\"/><path d=\"M50 78 11 31Q50-4 89 31L50 78ZM50 78 24 20m26 58L40 12m10 66 10-66m-10 66 26-58\"/><circle cx=\"50\" cy=\"78\" r=\"3\" fill=\"currentColor\"/>",
  "pine": "<path d=\"M47 83V22m10 61V10m10 73V30\"/><path d=\"M42 51C18 32 10 40 9 59q17 4 33-8M56 35Q35 17 25 28q5 16 31 7M64 58q22-27 30-10 1 15-30 10\" fill=\"var(--fest-soft)\"/><path d=\"M32 82h44l-7 13H39Z\" fill=\"var(--fest-other)\"/>",
  "plum": "<g fill=\"var(--fest-soft)\"><circle cx=\"50\" cy=\"28\" r=\"19\"/><circle cx=\"71\" cy=\"44\" r=\"19\"/><circle cx=\"63\" cy=\"68\" r=\"19\"/><circle cx=\"37\" cy=\"68\" r=\"19\"/><circle cx=\"29\" cy=\"44\" r=\"19\"/></g><circle cx=\"50\" cy=\"50\" r=\"8\" fill=\"var(--fest-other)\"/><path d=\"M50 44v-9m6 12 8-5m-9 13 5 8m-15-8-5 8m4-16-8-5\"/>",
  "cloud": "<path d=\"M16 65c-12-1-14-20 3-22 0-18 27-27 37-7 18-7 30 7 28 18 20 0 15 14 0 14H16Z\" fill=\"var(--fest-soft)\"/><path d=\"M27 78h46\"/>",
  "heart": "<path d=\"M50 82C38 68 6 49 12 30c5-18 28-20 38 0 10-20 33-18 38 0 6 19-26 38-38 52Z\" fill=\"var(--fest-soft)\"/><path d=\"M23 31c2-6 9-10 15-6\"/>",
  "gift": "<rect x=\"17\" y=\"38\" width=\"66\" height=\"48\" rx=\"5\" fill=\"var(--fest-soft)\"/><path d=\"M13 27h74v15H13zm37 0v59M50 28C14 15 38-9 50 28Zm0 0C86 15 62-9 50 28Z\" fill=\"var(--fest-other)\" fill-opacity=\".32\"/>",
  "bow": "<path d=\"M50 48C18 15 6 17 13 45s17 37 37 9c20 28 30 19 37-9S82 15 50 48Z\" fill=\"var(--fest-soft)\"/><rect x=\"44\" y=\"43\" width=\"12\" height=\"15\" rx=\"4\" fill=\"var(--fest-other)\"/><path d=\"m45 58-15 27 16-5m9-22 15 27-16-5\"/>",
  "spark": "<path d=\"M50 7 57 39 82 50 57 60 50 93 43 60 18 50 43 39Z\" fill=\"var(--fest-soft)\"/><path d=\"M16 14v15m-8-7h16M83 73v17m-8-8h16\"/>",
  "dolls": "<circle cx=\"32\" cy=\"27\" r=\"13\" fill=\"var(--fest-soft)\"/><circle cx=\"68\" cy=\"27\" r=\"13\" fill=\"var(--fest-soft)\"/><path d=\"M10 78 23 41h18l12 37Zm40 0 10-37h18l12 37Z\" fill=\"var(--fest-other)\" fill-opacity=\".3\"/><path d=\"M22 19h20m26-1 7-10m-12 0 7 10M13 81h74\"/>",
  "petal": "<path d=\"M23 13Q77 18 75 72Q24 84 23 13Z\" fill=\"var(--fest-soft)\"/><path d=\"M29 23 67 68\"/>",
  "jester": "<path d=\"M17 51Q3 10 34 24L50 43 62 13Q90 8 84 52L67 72H33Z\" fill=\"var(--fest-soft)\"/><circle cx=\"15\" cy=\"26\" r=\"6\" fill=\"var(--fest-other)\"/><circle cx=\"85\" cy=\"18\" r=\"6\" fill=\"var(--fest-other)\"/><path d=\"M24 73h52m-45 9h38\"/>",
  "star": "<path d=\"m50 8 12 29 31 2-24 20 8 31-27-18-27 18 8-31L7 39l31-2Z\" fill=\"var(--fest-other)\" fill-opacity=\".42\"/>",
  "confetti": "<path d=\"m13 12 10 12m21-9 3 18m25-17-10 10m-46 33 13-9m46 9 13-7m-37 15-6 17\" stroke-width=\"6\"/><path d=\"m29 38 5 10m42 27 8 8\" stroke=\"var(--fest-other)\" stroke-width=\"7\"/>",
  "koi": "<path d=\"M10 92V6m4 13q32-12 66 8l12-9-2 16 2 16-12-9Q46 60 14 48Z\" fill=\"var(--fest-soft)\"/><path d=\"M14 58q32-10 57 6l15-6-3 18 3 10-15-8Q46 92 14 80Z\" fill=\"var(--fest-other)\" fill-opacity=\".35\"/><circle cx=\"27\" cy=\"33\" r=\"6\"/><circle cx=\"27\" cy=\"69\" r=\"4\"/>",
  "helmet": "<path d=\"m6 66 44-45 44 45-24-3-20 18-20-18Z\" fill=\"var(--fest-soft)\"/><path d=\"m6 66 44-12 44 12M50 21v33m-15 9 15 18 15-18\"/>",
  "wave": "<path d=\"M4 37q15-22 32 0t32 0 32 0M4 58q15-22 32 0t32 0 32 0M4 79q15-22 32 0t32 0 32 0\"/>",
  "bamboo": "<path d=\"M42 95 56 7m-5 26-27-9m22 29 37-18m-40 34-32-3\"/><path d=\"M22 24Q4 7 4 30q11 7 18-6m59 11q18-18 17 5-8 9-17-5M12 66Q1 49 0 70q8 7 12-4\" fill=\"var(--fest-other)\" fill-opacity=\".45\"/><path d=\"M61 33v7m-7 0h14v30H54Z\" fill=\"var(--fest-soft)\"/>",
  "paper": "<path d=\"M50 6v12\"/><rect x=\"25\" y=\"18\" width=\"50\" height=\"70\" rx=\"3\" fill=\"var(--fest-soft)\"/><path d=\"M35 40h30m-24 12h18m-13 12h8\"/>",
  "pumpkin": "<path d=\"M48 21c-5-14 7-18 14-17\"/><path d=\"M50 84C-2 90-4 30 30 29q12-9 20 0 9-9 21 0c34 1 32 61-21 55Z\" fill=\"var(--fest-other)\" fill-opacity=\".6\"/><path d=\"m22 51 10-10 8 10Zm36 0 10-10 10 10ZM29 65q21 18 42 0\" stroke=\"currentColor\" fill=\"var(--fest-soft)\"/>",
  "bat": "<path d=\"M50 32 40 22l-2 12Q16 7 4 28l9 45 12-14 16 11 9 15 9-15 16-11 12 14 9-45Q84 7 62 34l-2-12Z\" fill=\"var(--fest-soft)\"/>",
  "moon": "<circle cx=\"50\" cy=\"50\" r=\"40\" fill=\"var(--fest-other)\" fill-opacity=\".62\"/><path d=\"M20 43q9-5 19 0m16 22q12 7 23-1\" opacity=\".35\"/>",
  "tree": "<path d=\"m50 7 23 31H61l24 25H67l25 22H8l25-22H15l24-25H27Z\" fill=\"var(--fest-soft)\"/><path d=\"M50 85v11\"/><circle cx=\"35\" cy=\"52\" r=\"4\" fill=\"var(--fest-other)\"/><circle cx=\"65\" cy=\"68\" r=\"4\" fill=\"var(--fest-other)\"/>",
  "snow": "<path d=\"M50 7v86M13 28l74 44M13 72l74-44M42 17l8 10 8-10m-16 66 8-10 8 10M21 28l12 1-5-11m51 54-12-1 5 11M21 72l12-1-5 11m51-54-12 1 5-11\"/>",
  "holly": "<path d=\"M50 51Q2 12 7 46l8 8-3 14 19-4 4 10 15-23Q98 12 93 46l-8 8 3 14-19-4-4 10Z\" fill=\"var(--fest-soft)\"/><circle cx=\"43\" cy=\"53\" r=\"9\" fill=\"currentColor\"/><circle cx=\"57\" cy=\"53\" r=\"9\" fill=\"var(--fest-other)\"/>",
  "firework": "<path d=\"M50 50 50 8m0 42 29-31m-29 31 41 1m-41-1 28 29m-28-29v42m0-42L22 80m28-30H9m41 0L21 19\" stroke-width=\"3\"/><circle cx=\"50\" cy=\"50\" r=\"4\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"10\" r=\"3\" fill=\"var(--fest-other)\"/><circle cx=\"86\" cy=\"13\" r=\"3\" fill=\"var(--fest-other)\"/><circle cx=\"88\" cy=\"89\" r=\"3\" fill=\"var(--fest-other)\"/>",
  "clock": "<circle cx=\"50\" cy=\"50\" r=\"40\" fill=\"var(--fest-soft)\"/><path d=\"M50 19v31l26 1m-26-36v4m35 31h-4M50 85v-4M15 50h4\"/>",
  "lantern": "<path d=\"M50 2v13M29 18h42v9H29z\"/><ellipse cx=\"50\" cy=\"51\" rx=\"35\" ry=\"27\" fill=\"var(--fest-soft)\"/><path d=\"M50 24c-28 14-28 42 0 54m0-54c28 14 28 42 0 54M33 78h34v7H33zm17 7v13m-8-12v9m16-9v9\"/>",
  "envelope": "<rect x=\"18\" y=\"9\" width=\"64\" height=\"82\" rx=\"5\" fill=\"var(--fest-soft)\"/><path d=\"M18 9 50 45 82 9\"/><circle cx=\"50\" cy=\"54\" r=\"13\" fill=\"var(--fest-other)\"/><path d=\"M43 54h14m-7-7v14\"/>",
  "tangyuan": "<path d=\"M12 55h76Q84 84 50 87 16 84 12 55Z\" fill=\"var(--fest-soft)\"/><circle cx=\"28\" cy=\"49\" r=\"13\" fill=\"#fff8ee\"/><circle cx=\"50\" cy=\"43\" r=\"15\" fill=\"#fff8ee\"/><circle cx=\"72\" cy=\"49\" r=\"13\" fill=\"#fff8ee\"/><path d=\"M38 88h24\"/>",
  "tassel": "<path d=\"M50 5v24m-12 0h24v17H38zm12 17v8m-10 0h20l10 38H30Z\" fill=\"var(--fest-soft)\"/><path d=\"M40 62v30m10-30v30m10-30v30\"/>",
  "willow": "<path d=\"M7 8C40 27 66 27 91 13M35 21q-4 30-24 52m40-49q0 34-7 58m24-60q9 35 15 62\"/><path d=\"M17 40q-17 10-5 23 10-8 5-23m25 12q-17 13-6 28 12-13 6-28m21-13q0 30 13 28 7-16-13-28\" fill=\"var(--fest-soft)\"/>",
  "bird": "<path d=\"M7 68q24-22 47-18L33 15q37 11 43 36 13-8 21 0l-12 8Q75 81 46 80L20 92l7-16Z\" fill=\"var(--fest-soft)\"/><circle cx=\"81\" cy=\"53\" r=\"2\" fill=\"currentColor\"/>",
  "dragon": "<path d=\"M10 72q20-14 51-6l19-27-4-13 16 1 5 15-10 9-12 28Q36 97 10 72Z\" fill=\"var(--fest-soft)\"/><path d=\"M18 68 30 80m3-13 12 17m3-17 12 17m24-53 4-9m1 18h4M8 92q15-8 29 0t29 0\"/>",
  "zongzi": "<path d=\"M50 10 91 76 50 91 9 76Z\" fill=\"var(--fest-soft)\"/><path d=\"M50 10v81M9 76l41-25 41 25M22 53l28 13 28-13\" stroke=\"var(--fest-other)\" stroke-width=\"4\"/>",
  "reed": "<path d=\"M24 92 40 21m11 71 8-82m14 82 4-57M40 21q-14 7-7 20 13-7 7-20m19-11Q42 18 49 33 63 27 59 10m18 25q-14 12-3 20 12-11 3-20\" fill=\"var(--fest-soft)\"/>",
  "ribbon": "<path d=\"M14 12q36 38 72 0L75 62 50 91 25 62Z\" fill=\"var(--fest-soft)\"/><path d=\"M30 36q20 15 40 0M35 50q15 10 30 0\"/>",
  "mooncake": "<path d=\"M12 50a38 38 0 0 1 76 0v21c0 27-76 27-76 0Z\" fill=\"var(--fest-other)\" fill-opacity=\".55\"/><ellipse cx=\"50\" cy=\"50\" rx=\"38\" ry=\"21\"/><path d=\"M50 34v32m-16-16h32m-27-11 22 22m0-22L39 61\"/>",
  "rabbit": "<path d=\"M35 40Q13-3 32 5q15 8 18 33Q59-3 72 7q7 12-7 37c24 18 18 46-15 46S4 62 35 40Z\" fill=\"var(--fest-soft)\"/><circle cx=\"39\" cy=\"61\" r=\"2\" fill=\"currentColor\"/><circle cx=\"61\" cy=\"61\" r=\"2\" fill=\"currentColor\"/><path d=\"m46 69 4 3 4-3\"/>",
  "mum": "<g fill=\"var(--fest-soft)\"><ellipse cx=\"50\" cy=\"30\" rx=\"10\" ry=\"26\"/><ellipse cx=\"50\" cy=\"30\" rx=\"10\" ry=\"26\" transform=\"rotate(60 50 50)\"/><ellipse cx=\"50\" cy=\"30\" rx=\"10\" ry=\"26\" transform=\"rotate(120 50 50)\"/><ellipse cx=\"50\" cy=\"30\" rx=\"10\" ry=\"26\" transform=\"rotate(180 50 50)\"/><ellipse cx=\"50\" cy=\"30\" rx=\"10\" ry=\"26\" transform=\"rotate(240 50 50)\"/><ellipse cx=\"50\" cy=\"30\" rx=\"10\" ry=\"26\" transform=\"rotate(300 50 50)\"/></g><circle cx=\"50\" cy=\"50\" r=\"12\" fill=\"var(--fest-other)\"/>",
  "mountain": "<path d=\"m5 81 30-46 19 22L70 18l25 63Z\" fill=\"var(--fest-soft)\"/><path d=\"m60 40 10-22 10 22-10-6Z\" fill=\"var(--fest-other)\" fill-opacity=\".4\"/>",
  "leaf": "<path d=\"M50 8 59 33 81 21 76 45 95 50 73 67 76 83 52 73 28 83 31 67 5 50 25 44 19 21 41 33Z\" fill=\"var(--fest-soft)\"/><path d=\"M50 22v74m0-29 23-23m-23 23L27 44\"/>",
  "flag": "<path d=\"M17 93V8m0 7q32-15 69 0v43q-35-15-69 0Z\" fill=\"var(--fest-soft)\"/><path d=\"m37 19 3 10h11l-9 6 3 10-8-6-8 6 3-10-9-6h11Z\" fill=\"var(--fest-other)\" stroke=\"none\"/>",
  "dumpling": "<path d=\"M10 65q2-24 31-45 7-6 16 1 27 20 33 44-29 28-80 0Z\" fill=\"var(--fest-soft)\"/><path d=\"M19 55 33 60 44 50 55 60 66 50 81 56\"/>",
  "steam": "<path d=\"M25 85q-16-20 0-36t0-32m25 68q-16-20 0-36t0-32m25 68q-16-20 0-36t0-32\"/>",
  "oni": "<path d=\"m22 28-4-23 22 17m20 0L82 5l-4 23\"/><path d=\"M18 35Q50 4 82 35v25q-5 29-32 34-27-5-32-34Z\" fill=\"var(--fest-soft)\"/><path d=\"m29 45 15 7m12 0 15-7M33 73h34l-7 8-9-8-9 8Z\"/>",
  "beans": "<path d=\"M13 34Q29 5 47 20c13 13-4 30-20 29q-15 0-14-15Zm42 37q-6-23 15-32 19-7 22 14 3 24-23 29-13 3-14-11Zm-35 12q-10-10 4-24 16-7 21 8 0 14-14 17Z\" fill=\"var(--fest-other)\" fill-opacity=\".4\"/>",
  "sakuraBranch": "<path d=\"M3 82 38 48 91 11M38 48 23 18m35 15 35 6\" stroke-width=\"5\"/><g fill=\"var(--fest-soft)\"><path d=\"M24 4q15 0 14 12 17-3 13 12-4 14-17 11-7 14-20 2-9-11 3-19-12-10 7-18Z\"/><path d=\"M82 24q13-3 15 9 15 9 2 19-4 13-17 5-12 9-21-4-6-10 6-17-3-12 15-12Z\"/><path d=\"M64 0q14 0 15 11 12 3 10 14-9 12-19 4-10 10-21-1-3-12 9-18Z\"/></g>",
  "sakura": "<path d=\"M50 23Q36-2 24 13q-10 13 5 28-29-5-25 15 4 19 28 9-14 26 6 29 18 2 19-23 17 24 32 9 13-15-11-26 29-4 21-22-8-17-32-2Q72 8 60 6 49 7 50 23Z\" fill=\"var(--fest-soft)\"/><circle cx=\"50\" cy=\"50\" r=\"6\" fill=\"var(--fest-other)\"/>",
  "floatingLantern": "<path d=\"M23 22h54l-6 53H29Z\" fill=\"var(--fest-other)\" fill-opacity=\".45\"/><path d=\"M23 22 50 9l27 13M50 23v51M12 76h76l-11 10H23Z\" fill=\"var(--fest-soft)\"/><path d=\"M4 94h39m15 0h38\"/>",
  "dango": "<path d=\"M12 76h76v8H12zM25 76V62h50v14\"/><circle cx=\"31\" cy=\"54\" r=\"11\" fill=\"var(--fest-soft)\"/><circle cx=\"50\" cy=\"54\" r=\"11\" fill=\"var(--fest-soft)\"/><circle cx=\"69\" cy=\"54\" r=\"11\" fill=\"var(--fest-soft)\"/><circle cx=\"40\" cy=\"36\" r=\"11\" fill=\"var(--fest-soft)\"/><circle cx=\"60\" cy=\"36\" r=\"11\" fill=\"var(--fest-soft)\"/><circle cx=\"50\" cy=\"17\" r=\"11\" fill=\"var(--fest-soft)\"/>",
  "kimono": "<path d=\"m35 12-29 13 8 45 19-8v32h34V62l19 8 8-45-29-13-15 19Z\" fill=\"var(--fest-soft)\"/><path d=\"m35 12 25 35m5-35L40 47m-7 1h34v12H33Z\" fill=\"var(--fest-other)\" fill-opacity=\".4\"/><path d=\"m44 70 8 9 8-9m-8 9-8 9\"/>",
  "chitose": "<path d=\"M35 24V10q15-10 30 0v14M25 24h50v67H25Z\" fill=\"var(--fest-soft)\"/><path d=\"M36 43q14-13 28 0-14 16-28 0Zm1 23h26m-20 9h14\"/>",
  "mapleBranch": "<path d=\"M3 89 40 55 92 10M39 55l-8-36m28 19 35 17\" stroke-width=\"5\"/><g fill=\"var(--fest-soft)\"><path d=\"m32 2 6 12 15-5-8 15 10 6-18 1-5 16-6-16-17-2 12-9-8-12 13 6Z\"/><path d=\"m79 16 6 10 13-5-5 14 7 8-17 0-4 13-5-13-14-3 9-9-7-12 11 6Z\"/><path d=\"m43 47 7 12 13-6-6 14 11 8-17 2-6 16-5-16-18-3 11-10-7-12 12 5Z\"/></g>",
  "dinner": "<ellipse cx=\"50\" cy=\"68\" rx=\"45\" ry=\"18\" fill=\"var(--fest-soft)\"/><ellipse cx=\"30\" cy=\"59\" rx=\"15\" ry=\"8\" fill=\"var(--fest-other)\" fill-opacity=\".5\"/><ellipse cx=\"66\" cy=\"59\" rx=\"15\" ry=\"8\" fill=\"var(--fest-other)\" fill-opacity=\".5\"/><path d=\"M16 80v14m68-14v14m-56-52q-8-12 0-25m33 25q-8-12 0-25\"/>"
};
const themeRoot=document.documentElement;
const themePaper=document.querySelector('.paper');
const themeLayer=document.createElement('div');
themeLayer.className='festival-wallpaper';
themeLayer.setAttribute('aria-hidden','true');
themePaper.append(themeLayer);
let activeTheme='';
const themePositions=[
 [10,12,150,-8,0,'hero'],[88,15,145,9,1,'hero'],[12,82,112,-9,2,'hero'],[89,83,128,9,3,'hero'],
 [24,31,43,13,2,'accent'],[8,49,54,-15,3,'accent'],[23,66,45,11,3,'accent'],[77,35,48,-7,3,'accent'],[92,49,53,15,2,'accent'],[78,66,44,-8,2,'accent'],
 [36,10,33,-13,3,'accent'],[64,11,34,12,2,'accent'],[34,91,36,-8,2,'accent'],[65,92,35,15,3,'accent']
];
function setFestivalTheme(name){
 const k=Object.hasOwn(festivalThemes,name)?name:'';
 if(k===activeTheme)return;activeTheme=k;
 if(!k){delete themeRoot.dataset.festivalTheme;for(const prop of ['bg','ink','muted','line','accent','other','soft'])themeRoot.style.removeProperty('--fest-'+prop);themeLayer.replaceChildren();return}
 const [bg,ink,muted,accent,other,soft,...symbols]=festivalThemes[k];
 themeRoot.dataset.festivalTheme=k;
 for(const [prop,value] of Object.entries({bg,ink,muted,line:accent,accent,other,soft}))themeRoot.style.setProperty('--fest-'+prop,value);
 themeLayer.replaceChildren();
 const fragment=document.createDocumentFragment();
 for(const [i,[x,y,size,rot,type,cls]] of themePositions.entries()){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','-4 -4 108 108');
  svg.setAttribute('class','festival-motif '+cls);
  svg.style.setProperty('--x',x+'%');svg.style.setProperty('--y',y+'%');svg.style.setProperty('--s',size+'px');svg.style.setProperty('--r',rot+'deg');
  svg.style.setProperty('--delay',(i%5)*35+'ms');svg.innerHTML=festivalMotifs[symbols[type]]||festivalMotifs.spark;
  fragment.append(svg);
 }
 themeLayer.append(fragment);
}
