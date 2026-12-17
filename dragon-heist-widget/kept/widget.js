// DM tip of the day for Waterdeep: Dragon Heist. One tip a day, a tap for the next.
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  const date = new Date(when), p = {};
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

const GROUND = "#1B1423", WELL = "#2A2033", INK = "#F6EFE2", GRAY = "#F6EFE2B3", AMBER = "#E0A03A", LINE = "#F6EFE240";
const FULL = { maxWidth: "infinity", maxHeight: "infinity" }, LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const ICONS = { Combat: "sword", Prep: "scroll", Pacing: "hourglass", Roleplay: "mask-happy", Heist: "key", Waterdeep: "castle-turret", "City lore": "buildings" };
const HEX = [["M", 0.5, 0], ["L", 0.93, 0.25], ["L", 0.93, 0.75], ["L", 0.5, 1], ["L", 0.07, 0.75], ["L", 0.07, 0.25], ["Z"]];

// [category, title (24 letters at most), the tip, try it at the table]
const DM = [
  ["Combat", "Use average monster HP", "Skip rolling HP. Use the average so fights stay quick and predictable.", "Keep HP on index cards and call out when foes are hurt."],
  ["Combat", "Go easy on three heroes", "With only three players, field fewer or weaker foes than the book suggests.", "Start with one or two foes per hero and add reinforcements if needed."],
  ["Combat", "Give fights a goal", "Add an objective or a clock: guard the door, stop the ritual, catch the cart.", "Announce 'the cart leaves in 4 rounds' and watch players hustle."],
  ["Combat", "Fight on the rooftops", "Waterdeep has roofs, docks and market stalls. Make terrain matter.", "Add a hazard: slick tiles, a swinging crate, a drop into a hay cart."],
  ["Combat", "Narrate every hit", "Describe hits and misses. Combat fans love feeling like action heroes.", "Swap 'you hit' for 'your blade bites into his shoulder'."],
  ["Combat", "Level 1 is fragile", "First-level heroes drop fast. Avoid big ambushes until the party reaches level 3.", "Let downed heroes make death saves: drama without wiping the party."],
  ["Combat", "Call out bloodied foes", "Tell players when an enemy is at half HP so they can plan without seeing numbers.", "Say 'he's bloodied' at half HP. Weakened foes may flee or surrender."],
  ["Combat", "Let enemies flee", "Not every thug fights to the death. Let them run or surrender when hurt.", "A fleeing thug can become a witness, a clue or a future ally."],
  ["Combat", "Reward clever stunts", "Chandelier swing? Barrel kick? Say yes and pick a fair DC.", "DC 10 easy, 15 medium, 20 hard. Keep the damage modest."],
  ["Prep", "Prep less, play more", "Know the next scene, the key NPCs and one surprise. Players will go off script.", "Before each session list 3 scenes, 3 NPCs and 3 secrets."],
  ["Prep", "Hold a session zero", "Agree on tone, limits and how much combat versus mystery everyone wants.", "Ask each player what they want to do in Waterdeep."],
  ["Prep", "Know your opening", "Read the first chapter twice. A confident start sets the tone for the campaign.", "Rehearse how Volo hooks the party and why they should care."],
  ["Prep", "Pick a villain early", "Dragon Heist has four villains. Choose one before play so clues stay consistent.", "Jot the villain's goal and the three clues pointing to them."],
  ["Prep", "Keep an NPC cheat sheet", "Name, voice, want, secret. One line each keeps Waterdeep's cast straight.", "Use a notebook page per faction with its key faces."],
  ["Prep", "Know the vault prize", "The heist's prize is 500,000 gold dragons hidden by Lord Neverember.", "Every clue should lead the party a step closer to the vault."],
  ["Pacing", "Keep scenes short", "End a scene once its question is answered. Cut to the next beat.", "Ask 'what is the point of this scene?' and stop when it is served."],
  ["Pacing", "Mix the three pillars", "Alternate combat, exploration and roleplay so nobody gets bored.", "After two talky scenes, drop in a skirmish."],
  ["Pacing", "Add a fight each session", "Dragon Heist leans mystery. Add a street skirmish so your fighters stay engaged.", "Use ambushes by cultists, thugs or rival adventurers."],
  ["Pacing", "End on a hook", "Stop mid-tension: a masked stranger, a ticking clock, a knock at the door.", "Finish with 'and then...' and let them stew until next week."],
  ["Pacing", "Time the heist plan", "Planning can stall. Give players five real minutes, then the guards arrive.", "Set a phone timer and let events force a decision."],
  ["Roleplay", "Give NPCs a want", "One desire and one fear make any Waterdeep merchant memorable.", "Give each shopkeeper a want and let the party bargain."],
  ["Roleplay", "Mannerisms over accents", "A tapping finger or a nervous cough sticks in memory more than an accent.", "Pick one gesture per NPC and repeat it."],
  ["Roleplay", "Ask what they do", "Let players describe their approach before rolling. Dice settle uncertain outcomes.", "Answer 'I search' with 'how, and where?'."],
  ["Roleplay", "Say yes, and...", "When a player pitches something fun, accept it and add a twist.", "Yes, you vault the counter, and the guard sees you."],
  ["Heist", "Three-clue rule", "Give three clues for every key conclusion so one missed roll never stalls the story.", "Plant clues in places, people and objects."],
  ["Heist", "Let factions collide", "Every faction wants the vault. Let the party play them against each other.", "Show two factions bumping into each other in the street."],
  ["Heist", "Move the villain along", "Between sessions, advance the villain's plan one step so the city feels alive.", "Jot a one-line 'meanwhile' at the end of every session."],
  ["Waterdeep", "Lean into the city", "Waterdeep is a busy port: crowds, nobles, guilds. Describe sights, smells and sounds.", "Open scenes with one smell and one sound."],
  ["Waterdeep", "Trollskull is home", "The party's tavern is their base. Add visitors, repairs and rival offers.", "Roll up a monthly event: a rumor, a repair bill, a visitor."],
  ["Waterdeep", "Make the Watch matter", "The City Watch makes street brawls costly. Scale consequences to the noise.", "A loud fight draws the Watch in 1d4 rounds."],
];
// Waterdeep tidbits, mixed in after every two DM tips
const LORE = [
  ["City lore", "City of Splendors", "Waterdeep is nicknamed the City of Splendors, a rich port on the Sword Coast.", "Open a scene with gilded shopfronts, banners and bustling quays."],
  ["City lore", "Secret rulers", "The Lords of Waterdeep rule the city. Many keep their identities hidden behind masks.", "Have a masked figure watch the party and never speak."],
  ["City lore", "Mount Waterdeep", "Mount Waterdeep looms over the city, and the dungeon Undermountain lies below it.", "Mention the mountain in skyline descriptions."],
  ["City lore", "Dungeon below", "The mad wizard Halaster Blackcloak built the dungeon Undermountain.", "Hint at a rumble below when the party passes a cellar."],
  ["City lore", "The Yawning Portal", "A famous Waterdeep inn hides a huge well that leads down into Undermountain.", "Let a patron dare the party to descend for coin."],
  ["City lore", "Skullport below", "Skullport is a criminal port hidden beneath the city, reached through Undermountain.", "Have a smuggler mention cargo bound for 'the lower docks'."],
  ["City lore", "Wards of the city", "Waterdeep is split into wards such as Dock, Castle, North, Sea and Trades.", "Name the ward at the start of every scene."],
  ["City lore", "Wealthy Sea Ward", "The Sea Ward is a wealthy district of fine homes and well-off families.", "Contrast it with the rough streets of the Dock Ward."],
  ["City lore", "Rough Dock Ward", "The Dock Ward is the harbor district, busy with sailors and shady dealings.", "Use it for brawls, smugglers and rumor-hungry taverns."],
  ["City lore", "City of the Dead", "A huge walled graveyard sits inside Waterdeep, known as the City of the Dead.", "Stage a quiet midnight scene among the mausoleums."],
  ["City lore", "Volo, famed author", "Volothamp Geddarm writes popular guidebooks and loves gossip.", "Play Volo with big claims and a nervous cough."],
  ["City lore", "Five factions", "Harpers, Gauntlet, Enclave, Lords' Alliance and Zhentarim all operate here.", "Give each player a faction contact to chat with."],
  ["City lore", "The Blackstaff", "Blackstaff Tower is home to the city's archmage, known as the Blackstaff.", "Let players glimpse the tower but not enter."],
  ["City lore", "Gold means dragons", "Locals call gold pieces 'dragons', so the heist is for 500,000 dragons.", "Quote prices in dragons to build the setting."],
  ["City lore", "City Watch and Guard", "The City Watch patrols the streets while the City Guard defends the walls.", "Give a guard captain a name players remember."],
  ["City lore", "The Open Lord", "The Open Lord is the public face of the Lords of Waterdeep.", "Put the Open Lord's decrees on posters around town."],
  ["City lore", "Walls and gates", "Great walls enclose Waterdeep, and guards watch every gate.", "Have a guard question the party at a gate."],
  ["City lore", "A port of trade", "Ships from across the Realms crowd Waterdeep's harbor.", "Describe crates, spices and foreign sailors on the docks."],
];
const TIPS = [];
for (let i = 0; TIPS.length < DM.length + LORE.length; i++) TIPS.push(...[DM[2 * i], DM[2 * i + 1], LORE[i]].filter(Boolean));
const N = TIPS.length;
const at = (ctx, k = 0) => ((dayOf(ctx.now, ctx.timeZone) + (ctx.state.skip || 0) + k) % N + N) % N;

const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const gray = (s, font, o = {}) => t(s, font, "regular", { color: GRAY, ...o });
const hex = (cat, size = 32) => ZStack({ width: size, height: size }, Path({ d: HEX, fill: AMBER, width: size, height: size }), Icon(ICONS[cat], { font: 17, style: "fill", color: GROUND, label: cat }));
const nextBtn = Button({ action: "next" }, HStack({ spacing: 6, height: 32, padding: { horizontal: 12 }, border: { color: LINE, width: 1 }, clip: "capsule" }, t("Next tip", 15, "semibold"), Icon("arrow-right", { font: 17, weight: "semibold", color: INK })));
const header = cat => HStack({ spacing: 8, align: "center", height: 32, maxWidth: "infinity" }, hex(cat), t(cat, 15, "semibold", { color: AMBER, ...LEFT }), nextBtn);
const upcoming = (ctx, n, pitch) => VStack({ align: "leading", spacing: 0, maxWidth: "infinity" },
  t("Coming up", 13, "semibold", { color: AMBER, height: 20, ...LEFT }),
  Array.from({ length: n }, (_, j) => { const [cat, title] = TIPS[at(ctx, j + 1)]; return HStack({ spacing: 12, height: pitch, ...LEFT },
    Icon(ICONS[cat], { font: 20, color: AMBER, width: 36, height: 36, background: WELL, cornerRadius: 12, label: cat }),
    VStack({ align: "leading", spacing: 6, ...LEFT }, t(title, 15, "semibold"), gray(cat, 15))); }));
const tryBox = (text, h) => VStack({ align: "leading", spacing: 6, padding: 12, background: WELL, cornerRadius: "concentric", height: h, ...LEFT },
  t("Try it at the table", 15, "semibold", { color: AMBER }), gray(text, 15, { lineLimit: 3, ...LEFT }));
// the hero of large, extraLarge and extraWide
const full = (ctx, tip) => [header(tip[0]), Spacer({ minLength: 10 }),
  t(tip[1], 28, "bold", { lineLimit: 2, accentable: true, ...LEFT }), Spacer({ minLength: 8 }),
  t(tip[2], 17, "regular", { lineLimit: 4, ...LEFT }), Spacer({ minLength: 10 }), tryBox(tip[3], 100)];

widget = {
  layout: 2,
  initialState: { skip: 0 },
  refreshMinutes: 720,
  actions: { next(ctx) { ctx.state.skip = ((ctx.state.skip || 0) + 1) % N; } },
  timeline: ctx => midnights(ctx.now),
  render(ctx) {
    const f = ctx.family, tip = TIPS[at(ctx)], root = { containerBackground: { linear: [GROUND, GROUND] }, tint: AMBER, color: INK, lineGap: 3, padding: 4, align: "leading", spacing: 0, ...FULL };
    if (f === "small") return VStack(root,
      HStack({ height: 32, align: "center", maxWidth: "infinity" }, hex(tip[0]), Spacer(),
        Button({ action: "next" }, Icon("arrow-right", { label: "Next tip", font: 17, weight: "semibold", color: GROUND, width: 32, height: 32, background: AMBER, clip: "circle" }))),
      Spacer({ minLength: 4 }), t(tip[0], 15, "semibold", { color: AMBER, ...LEFT }),
      t(tip[1], 17, "bold", { lineLimit: 3, accentable: true, padding: { top: 4 }, ...LEFT }));
    if (f === "medium") return VStack(root, header(tip[0]), Spacer({ minLength: 4 }),
      t(tip[1], 20, "bold", { accentable: true, ...LEFT }), gray(tip[2], 15, { lineLimit: 3, padding: { top: 8 }, ...LEFT }));
    if (f === "large") return VStack(root, ...full(ctx, tip));
    if (f === "extraLarge") return VStack(root, ...full(ctx, tip), Spacer({ minLength: 16 }), upcoming(ctx, 3, 56));
    // extraWide: the tip at the left, what comes next at the right
    return HStack({ ...root, align: "top", spacing: 32 },
      VStack({ align: "leading", spacing: 0, width: 335, ...FULL }, ...full(ctx, tip)),
      VStack({ align: "leading", spacing: 0, width: 335, ...FULL }, Spacer({ minLength: 4 }), upcoming(ctx, 5, 56), Spacer()));
  },
  extraWide: ctx => widget.render({ ...ctx, family: "extraWide" }),
  lockScreen: {
    circular: ctx => VStack({ spacing: 2 }, Icon(ICONS[TIPS[at(ctx)][0]], { font: 17, style: "fill" }), Text("Tip " + (at(ctx) + 1), { font: 13, weight: "semibold", lineLimit: 1, minScale: 0.6 })),
    rectangular: ctx => VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      HStack({ spacing: 4 }, Icon(ICONS[TIPS[at(ctx)][0]], { font: 15, style: "fill" }), Text(TIPS[at(ctx)][0] === "City lore" ? "City lore" : "DM tip", { font: 15, weight: "semibold", lineLimit: 1 })),
      Text(TIPS[at(ctx)][1], { font: 15, lineLimit: 2 })),
    inline: ctx => Text(TIPS[at(ctx)][1], { lineLimit: 1 }),
  },
};
