export type MediaItem = { id: string; title: string; detail?: string; image?: string; alt?: string; tone: string; mark: string };
const items = (names: string[], tones: string[], marks: string[]): MediaItem[] => names.map((title, i) => ({ id: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"), title, tone: tones[i % tones.length], mark: marks[i % marks.length] }));
const localImage = (folder: string, file: string) => `/images/posters/${folder}/${file.split("/").map(encodeURIComponent).join("/")}`;

export const games: MediaItem[] = [
  { id: "counter-strike-2", title: "Counter-Strike 2", detail: "TACTICAL · FPS", tone: "ember", mark: "CS2" },
  { id: "valorant", title: "VALORANT", detail: "TACTICAL · FPS", tone: "rose", mark: "V" },
  { id: "apex-legends", title: "Apex Legends", detail: "BATTLE ROYALE", tone: "sunset", mark: "APEX" },
  { id: "devil-may-cry-5", title: "Devil May Cry 5", detail: "ACTION · STORY", tone: "scarlet", mark: "DMC" },
  { id: "resident-evil-village", title: "Resident Evil Village", detail: "SURVIVAL HORROR", tone: "forest", mark: "VIII" },
  { id: "black-myth-wukong", title: "Black Myth: Wukong", detail: "ACTION RPG", tone: "gold", mark: "悟空" },
  { id: "doom-eternal", title: "DOOM Eternal", detail: "ACTION · FPS", tone: "inferno", mark: "DOOM" },
];
games[0].image = localImage("games", "CS2.webp");
games[1].image = localImage("games", "valorant.jpg");
games[2].image = localImage("games", "apex legends.jpg");
games[3].image = localImage("games", "devil may cry 5.jpg");
games[4].image = localImage("games", "resident evil village.jpg");
games[5].image = localImage("games", "black myth wukong.jpg");
games[6].image = localImage("games", "doom eternal.jpg");

export const anime = items(["One Piece", "Jujutsu Kaisen", "Chainsaw Man", "Tokyo Ghoul", "The Eminence in Shadow", "Fate/stay night franchise", "Hunter × Hunter", "Blue Lock"], ["ocean", "violet", "crimson", "smoke", "shadow", "gold", "emerald", "electric"], ["01", "呪", "CHAIN", "喰", "影", "英雄王", "H×H", "11"]);
anime[0].image = localImage("anime", "one piece.jpg");
anime[1].image = localImage("anime", "jujutsu kaisen.jpg");
anime[2].image = localImage("anime", "chainsaw man.jpg");
anime[3].image = localImage("anime", "tokyo ghoul.jpg");

export const manhwa = items(["The Greatest Estate Developer", "Absolute Regression", "Omniscient Reader’s Viewpoint", "Bad Born Blood", "Childhood Friend of the Zenith", "The Eternally Regressing Knight", "Doom Breaker", "Leveling with the Gods"], ["jade", "cobalt", "cosmic", "crimson", "dusk", "steel", "ember", "violet"], ["工事", "回歸", "読者", "B.B.B", "天頂", "騎士", "終末", "神"]);
manhwa[0].image = localImage("manhwa", "Greatest Estate Developer.jpg");
manhwa[1].image = localImage("manhwa", "Absolute Regression.webp");
manhwa[1].alt = "Absolute Regression cover art";
manhwa[2].image = localImage("manhwa", "Omniscient Reader's viewpoint.jpg");
manhwa[3].image = localImage("manhwa", "bad born blood.jpg");
manhwa[4].image = localImage("manhwa", "Childhood friend of the zenith.jpeg");
manhwa[5].image = localImage("manhwa", "Eternally regressing knight.jpeg");
manhwa[6].image = localImage("manhwa", "doom breaker.jpg");
manhwa[7].image = localImage("manhwa", "Leveling with the gods.jpg");

export const movies: MediaItem[] = [
  { id: "spider-man-brand-new-day", title: "Spider-Man: Brand New Day", detail: "A NEW CHAPTER", tone: "spider", mark: "SPIDER-MAN" },
  { id: "spider-man-3", title: "Spider-Man 3", detail: "THE BLACK SUIT", tone: "symbiote", mark: "SPIDER-MAN 3" },
  { id: "dune", title: "Dune", detail: "FEAR IS THE MIND-KILLER", tone: "desert", mark: "DUNE" },
  { id: "chainsaw-man-reze", title: "Chainsaw Man: The Movie – Reze Arc", detail: "REZE ARC", tone: "reze", mark: "CHAINSAW MAN" },
  { id: "man-of-steel", title: "Man of Steel", detail: "LOOK TO THE SKY", tone: "steel", mark: "S" },
  { id: "amazing-spider-man-2", title: "The Amazing Spider-Man 2", detail: "A NEW YORK STORY", tone: "electric", mark: "SPIDER-MAN" },
  { id: "oppenheimer", title: "Oppenheimer", detail: "THE STORY OF A DISCOVERY", tone: "ember", mark: "OPPENHEIMER" },
  { id: "iron-man-3", title: "Iron Man 3", detail: "A HERO REBUILT", tone: "gold", mark: "IRON MAN" },
];
movies[0].image = localImage("movies", "spiderman brand new day.webp");
movies[1].image = localImage("movies", "spiderman 3.jpg");
movies[2].image = localImage("movies", "dune.webp");
movies[3].image = localImage("movies", "chainsawman reze arc.jpg");
movies[4].image = localImage("movies", "man of steel.jpg");
movies[5].image = localImage("movies", "amazing spider man 2.jpg");
movies[6].image = localImage("movies", "oppenheimer.webp");
movies[7].image = localImage("movies", "iron man 32.jpg");

export const series: MediaItem[] = [
  { id: "better-call-saul", title: "Better Call Saul", tone: "albuquerque", mark: "SAUL" },
  { id: "breaking-bad", title: "Breaking Bad", tone: "chemistry", mark: "BREAKING BAD" },
  { id: "game-of-thrones", title: "Game of Thrones", tone: "winter", mark: "GAME OF THRONES" },
  { id: "house-of-the-dragon", title: "House of the Dragon", tone: "dragon", mark: "HOUSE OF THE DRAGON" },
];
series[0].image = localImage("series", "Better call saul.webp");
series[1].image = localImage("series", "breaking bad.webp");
series[2].image = localImage("series", "game of thrones.jpg");
series[3].image = localImage("series", "house of the dragon.jpg");
