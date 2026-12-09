const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");

const root = path.join(__dirname, "..");
require(path.join(root, "src/game/rules.js"));
require(path.join(root, "src/game/aftermath.js"));
require(path.join(root, "src/game/clues.js"));
require(path.join(root, "src/game/save.js"));
require(path.join(root, "src/ui/artwork.js"));
const game = globalThis.TuTien;
const story = globalThis.TuTienAftermath;
const clues = globalThis.TuTienClues;
const saves = globalThis.TuTienSave;
const artwork = globalThis.TuTienArtwork;
const replayOld = (commands, legacyMinh = false) => game.replay(commands, {
	legacyMinh, legacyDawn: true, legacyNewsThrough: commands.length,
});

function play(days) {
	let run = game.newRun();
	for (const [index, day] of days.entries()) {
		assert.equal(run.day, index + 1);
		assert.equal(run.phase, "morning");
		const commands = ["prepare", ...day.actions.map((id) => "action:" + id), "night", "choose:" + day.pick];
		if (index < days.length - 1) commands.push("dawn");
		for (const command of commands) {
			run = game.step(run, command);
			assert.ok(run, "Unavailable command on day " + (index + 1) + ": " + command);
			assert.ok(run.stats.gold >= 0);
		}
	}
	assert.deepEqual(game.replay(run.trace), run);
	return run;
}

const makeDay = (pick, ...actions) => ({ pick, actions });
const neutral = play([0, 2, 1, 1, 1, 1, 0].map((pick) => makeDay(pick)));
const dark = play([2, 1, 2, 2, 2, 2, 1].map((pick) => makeDay(pick)));
const heaven = play([
	makeDay(1, "notice", "ward"),
	makeDay(0, "ward"),
	makeDay(0, "meal"),
	makeDay(0, "records", "rooms"),
	makeDay(4),
	makeDay(0, "records"),
	makeDay(2),
]);

assert.equal(neutral.ending, "keeper");
assert.equal(dark.ending, "ma");
assert.equal(heaven.ending, "heaven");
assert.equal(heaven.levels.ward, 2);
assert.equal(heaven.levels.rooms, 1);
assert.equal(game.allies(heaven).length, 4);
assert.equal(game.step(heaven, "prepare"), null);

const start = game.newRun();
assert.equal(game.step(start, "choose:0"), null);
assert.equal(game.step(start, "action:ward"), null);
const preparation = game.replay(["prepare", "action:ward"]);
assert.equal(preparation.moves, 1);
assert.equal(game.step(preparation, "action:ward"), null);
const full = game.step(preparation, "action:meal");
assert.equal(full.moves, 0);
assert.equal(game.step(full, "action:rooms"), null);
assert.equal(game.replay(["prepare", "night", "choose:1"]), null);
assert.equal(game.replay(["prepare", "action:__proto__"]), null);
assert.equal(game.replay(["prepare", "night", "choose:"]), null);

const startDay2 = ["prepare", "action:ward", "night", "choose:0", "prepare"];
const noon = replayOld(startDay2);
assert.equal(game.daytime(noon), "noon");
assert.equal(game.step(noon, "talk:lien"), null);
assert.equal(game.step(noon, "action:alchemy"), null);
const afternoon = game.step(noon, "afternoon");
assert.equal(game.daytime(afternoon), "afternoon");
assert.equal(afternoon.moves, 1);
assert.equal(game.step(afternoon, "afternoon"), null);

const medicineRoute = replayOld([
	...startDay2, "afternoon", "talk:lien", "night", "choose:0",
	"prepare", "afternoon", "talk:mo", "night", "choose:1",
	"prepare", "action:alchemy", "action:records", "night", "choose:0", "prepare", "afternoon", "talk:minh", "night",
]);
assert.equal(medicineRoute.day, 5);
assert.equal(medicineRoute.levels.medicine, 1);
assert.equal(game.choiceInfo(medicineRoute, 0).locked, "");
assert.equal(game.choiceInfo(medicineRoute, 5).locked, "");
const treated = game.step(medicineRoute, "choose:5");
assert.equal(treated.levels.medicine, 0);
const followUp = game.replay([...treated.trace, "dawn", "prepare", "afternoon"]);
assert.equal(game.step(followUp, "talk:lien"), null);
assert.equal(game.step(followUp, "action:alchemy"), null);
const remembered = game.replay([...followUp.trace, "night", "choose:3"]);
assert.ok(remembered.flags.includes("memory"));
assert.deepEqual(game.replay(remembered.trace), remembered);

const pathToFourth = ["prepare", "night", "choose:0", "prepare", "night", "choose:2", "prepare", "night", "choose:1"];
const ordinaryFourth = replayOld([...pathToFourth, "prepare", "night"]);
assert.equal(game.eventFor(ordinaryFourth).person, undefined);
assert.doesNotMatch(JSON.stringify(game.eventFor(ordinaryFourth)), /Minh Hiếu|Hebi/);
assert.equal(game.eventFor(game.replay(ordinaryFourth.trace, { legacyMinh: true })).person, "minh");
const secretFourth = replayOld([...pathToFourth, "prepare", "action:ward", "action:records", "night"]);
assert.equal(game.eventFor(secretFourth).person, "minh");

const fourthNightRecordAction = heaven.trace.indexOf("action:records");
const oldStyleHeaven = heaven.trace.filter((command, index) => index !== fourthNightRecordAction && command !== "dawn")
	.map((command) => command === "action:notice" ? "action:news" : command);
assert.equal(replayOld(oldStyleHeaven), null);
assert.equal(replayOld(oldStyleHeaven, true).ending, "heaven");

const hiddenGuestRoute = [
	"prepare", "action:ward", "night", "choose:0",
	"prepare", "action:ward", "talk:lien", "night", "choose:2",
	"prepare", "night", "choose:1",
	"prepare", "night", "choose:0",
	"prepare", "night", "choose:1",
	"prepare", "night",
];
const sixthNight = replayOld(hiddenGuestRoute);
assert.equal(game.eventFor(sixthNight).person, "hebi");
assert.equal(game.eventFor(replayOld(hiddenGuestRoute.filter((command) => command !== "talk:lien"))).person, undefined);
assert.equal(replayOld([...hiddenGuestRoute, "choose:4", "prepare", "afternoon", "talk:hebi", "night", "choose:2"]).ending, "heaven");

const firstNight = game.replay(["prepare", "night"]);
const rescued = game.step(firstNight, "choose:0");
const reported = game.step(firstNight, "choose:2");
assert.equal(rescued.phase, "aftermath");
assert.equal(rescued.day, 1);
assert.equal(rescued.stats.gold, 13);
assert.equal(reported.stats.gold, 21);
assert.equal(game.step(reported, "choose:0"), null);
assert.equal(game.step(reported, "prepare"), null);
assert.notEqual(story.storyFor(rescued.followup).title, story.storyFor(reported.followup).title);
assert.deepEqual(game.replay(reported.trace), reported);
const morning = game.step(reported, "dawn");
assert.equal(morning.day, 2);
assert.equal(morning.stats.gold, 23);
assert.equal(morning.followup, null);
assert.equal(game.step(morning, "dawn"), null);
assert.deepEqual(replayOld(reported.trace), morning);
assert.deepEqual(morning.guestFiles.lien, reported.followup);

const allScenes = [...Array.from({ length: 6 }, (_, index) => ({ ...start, day: index + 1 })), secretFourth, sixthNight];
let sceneCount = 0;
for (const run of allScenes) {
	const event = game.eventFor(run);
	for (const index of event.options.keys()) {
		const record = { day: run.day, person: event.person ?? null, index };
		const scene = story.storyFor(record);
		assert.ok(scene.title && scene.paragraphs.length);
		if (record.person) assert.ok(story.biographies[record.person]?.history && scene.discovery);
		sceneCount += 1;
	}
}
assert.equal(sceneCount, 33);

const gallery = (run) => artwork.groups(run).flatMap(({ items }) => items);
const imagesInGallery = (run) => gallery(run).map(({ image }) => image);
for (const run of [start, ordinaryFourth, { ...secretFourth, phase: "prepare" }, neutral]) {
	assert.doesNotMatch(JSON.stringify(gallery(run)), /Minh Hiếu|Hebi|minh-study/);
}
assert.ok(imagesInGallery(secretFourth).includes("minh"));
assert.ok(imagesInGallery(secretFourth).includes("concepts/minh-study"));
assert.ok(!imagesInGallery(secretFourth).includes("hebi"));
assert.ok(!imagesInGallery({ ...sixthNight, phase: "prepare" }).includes("hebi"));
assert.ok(imagesInGallery(sixthNight).includes("hebi"));
assert.ok(imagesInGallery(game.step(secretFourth, "choose:1")).includes("minh"));
assert.ok(imagesInGallery(game.step(sixthNight, "choose:1")).includes("hebi"));
assert.equal(artwork.byFloor["Tầng 4"].image, "upper");
const allArt = new Set([start, heaven, sixthNight].flatMap(imagesInGallery));
const artDir = path.join(root, "assets/art");
const artFiles = fs.readdirSync(artDir, { recursive: true })
	.filter((file) => file.endsWith(".webp"))
	.map((file) => "assets/art/" + file.replaceAll(path.sep, "/"));
assert.equal(allArt.size, 22);
assert.deepEqual(new Set(artFiles), new Set(Array.from(allArt, artwork.source)));
for (const image of allArt) assert.ok(fs.statSync(path.join(root, artwork.source(image))).size > 0);

const newsOnly = game.replay(["prepare", "action:news"]);
assert.equal(newsOnly.stats.reputation, 1);
assert.ok(!newsOnly.flags.includes("notice"));
assert.match(newsOnly.log[0].text, /Đã ghi tin ngày 1/);
assert.match(game.actionInfo(newsOnly, "archive").locked, /ngày 2/);
assert.equal(game.statDelta(start, "demon", -1), 0);
assert.equal(game.statDelta(start, "gold", -2), -2);

const toDay5 = [
	"prepare", "action:notice", "action:ward", "night", "choose:1", "dawn",
	"prepare", "action:archive", "action:tea", "night", "choose:0", "dawn",
	"prepare", "action:records", "action:ward", "night", "choose:2", "dawn",
	"prepare", "action:ward", "night", "choose:0", "dawn", "prepare",
];
const fifthDay = game.replay(toDay5);
assert.equal(fifthDay.levels.ward, 3);
assert.equal(game.step(fifthDay, "action:notice"), null);
assert.equal(game.step(fifthDay, "action:archive"), null);
assert.equal(game.step(game.step(fifthDay, "afternoon"), "action:tea"), null);
const fifthNight = game.step(fifthDay, "night");
for (const [index, title] of [[6, "Dấu thật trước ba phe"], [7, "Hai ngày ghi trên một tờ lệnh"], [8, "Từ bàn trà ra trước cửa"]]) {
	assert.equal(game.choiceInfo(fifthNight, index).locked, "");
	assert.equal(story.storyFor(game.step(fifthNight, "choose:" + index).followup).title, title);
}
const unprepared = game.replay([
	"prepare", "night", "choose:0", "dawn", "prepare", "night", "choose:2", "dawn",
	"prepare", "night", "choose:1", "dawn", "prepare", "night", "choose:1", "dawn", "prepare", "night",
]);
for (const index of [6, 7, 8]) assert.ok(game.choiceInfo(unprepared, index).locked);
assert.match(clues.dailyHint(start), /lệnh truy nã/);
assert.ok(clues.collected(fifthDay).some(([title]) => title === "Lời hẹn ở Trà thất"));

const finalCommands = ["night", "choose:6", "dawn", "prepare", "night", "choose:0", "dawn", "prepare", "night"];
const strongWard = game.replay([...toDay5, ...finalCommands]);
const finalUpgrade = toDay5.lastIndexOf("action:ward");
const secondWardOnly = game.replay([...toDay5.filter((_, index) => index !== finalUpgrade), ...finalCommands]);
assert.equal(secondWardOnly.levels.ward, 2);
assert.equal(game.step(secondWardOnly, "choose:3"), null);
const passage = game.step(strongWard, "choose:3");
assert.equal(passage.ending, "keeper");
assert.match(story.endingSummary(passage, game.endings.keeper), /tự chọn đi qua/);
assert.match(story.endingSummary(game.step(strongWard, "choose:0"), game.endings.keeper), /thu hồi lệnh truy nã/);
assert.match(story.guestFarewells(passage).find(({ person }) => person === "bai").text, /nhặt được chiếc bát/);
assert.match(story.guestFarewells(heaven).find(({ person }) => person === "bai").text, /đặt một bát cháo/);
assert.equal(clues.endingHints("heaven", {}).length, 0);
assert.ok(clues.endingHints("heaven", clues.missedAtEnding(neutral)).length > 0);

const migrated = saves.decode(JSON.stringify({
	version: 2, trace: ["prepare", "action:news", "night", "choose:1"], discoveries: [],
}));
assert.equal(migrated.run.day, 2);
assert.equal(migrated.run.guests.lien, "guard");
assert.equal(migrated.legacyNewsThrough, 5);
const mixed = game.step(game.step(migrated.run, "prepare"), "action:news");
const savedAgain = saves.decode(saves.encode(mixed, migrated));
assert.deepEqual(savedAgain.run, mixed);
assert.match(savedAgain.run.log.at(-1).text, /Đã ghi tin ngày 2/);
for (const version of [1, 3]) {
	const trace = version === 1 ? oldStyleHeaven : heaven.trace.map((command) => command === "action:notice" ? "action:news" : command);
	assert.equal(saves.decode(JSON.stringify({ version, trace })).run.ending, "heaven");
}
const lastHints = clues.missedAtEnding(neutral);
assert.deepEqual(saves.decode(saves.encode(start, { discoveries: ["keeper"], lastHints, legacyNewsThrough: 0 })).lastHints, lastHints);

console.log("PASS: 3 endings, 33 aftermath scenes, hidden routes and artwork, 22 images, room choices, clues, and save versions 1–4.");
