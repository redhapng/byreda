import type { ImageMetadata } from 'astro';

export const niches = {
  podcasts: 'Podcasts',
  documentaries: 'Documentaries',
  'self-improvement': 'Self-improvement',
  finance: 'Finance',
  technology: 'Technology',
  gaming: 'Gaming',
  entertainment: 'Food, vlogs and challenges',
} as const;
export type Niche = keyof typeof niches;

const files = import.meta.glob<ImageMetadata>('../assets/work/*.webp', { eager: true, import: 'default' });

/** To add a project: save `slug-1.webp` (then -2, -3 for versions) at 1920px wide in assets/work and add a line below. */
const entries: [slug: string, title: string, niche: Niche, tint: string, alt: string, note: string][] = [
  // Newest first: the first two lead the home page under "Latest work".
  ['ai-banega-teacher', 'AI Banega Teacher?', 'podcasts', '#f5dc00', 'A man and a woman face each other with a robot in a graduation cap between them, above the words AI Banega Teacher?', 'A concept for a Vividh Talks episode: will AI become the teacher? Tried with the host and the guest, then with the guest alone.'],
  ['500-days-left', '500 Days Left', 'podcasts', '#e80000', 'Two men stare at each other across a dark background, with the words 500 Days Left between them', 'A concept for The Beyond Tomorrow Podcast. The red number starts a countdown and the two faces make it tense.'],
  ['number-one-badge99', '#1 Badge99', 'gaming', '#f2b705', 'A gamer in headphones looks amazed beside a glowing ice character reaching for a diamond, above a gold bar reading #1 Badge99', 'A concept for a Badge 99 Free Fire video. The gold bar works like a leaderboard, so the win reads before the title does.'],
  ['opioid-money', 'Opioid Money?', 'podcasts', '#e3001b', 'A bearded man in a cap sits on a city street holding a pill bottle stuffed with a rolled banknote, beside the words Opioid Money?', 'A concept for The W-Number Podcast. The cash is inside the pill bottle, so one object asks the whole question.'],
  ['she-couldnt-quit', 'She Couldn’t Quit', 'podcasts', '#fbdf00', 'A woman in a white blazer and a man in black glasses face the camera, with the words She Couldn’t Quit between them', 'A concept for a JAKPA Stories episode. Two faces, a plain dark wall and three words, so the yellow one lands first.'],
  ['eminem-lawsuit', 'Eminem Lawsuit', 'documentaries', '#c8102e', 'Eminem in a dark suit looks at the camera in an empty courtroom, above the words Eminem Lawsuit', 'A concept for a video about the case. The room explains the story, and red marks the one word that matters.'],
  ['teapot', 'The Teapot', 'entertainment', '#724b30', 'A man in white glasses pours glowing tea from an ornate gold teapot into a crystal cup', 'The pour is the hook. Everything else falls into the dark so the gold reads first and the stare reads second.'],
  ['gaslighting', 'Gaslighting', 'self-improvement', '#fcd000', 'A woman in black works two wooden puppets on strings in front of a red curtain, with the word Gaslighting behind her', 'One word and one metaphor. The puppets explain the title before anyone has read it.'],
  ['who-he-really-is', 'Who He Really Is', 'documentaries', '#704c33', 'iShowSpeed smiles in front of an evidence board while holding a blank white mask', 'Six directions for one documentary: evidence board, mask, polaroid, clean white and halo.'],
  ['the-matrix', 'The Matrix Controls You', 'podcasts', '#ad6d55', 'Two men mid-argument against black, with the line The Matrix Controls You between them', 'Two faces, one raised hand, and enough black around them to hold the quote.'],
  ['the-art-of-becoming', 'The Art of Becoming', 'documentaries', '#6a0b04', 'A young and an older Mike Tyson, their faces stretched into each other on deep red', 'A whole life in one smear. The young face is pulled into the old one, so the passing of time is the image.'],
  ['is-anyone-there', 'Is Anyone There?', 'entertainment', '#8f712a', 'A man in a yellow hazmat suit holds a walkie-talkie in an endless yellow office, with Arabic text', 'Yellow on yellow on purpose. The only thing that breaks it is the radio.'],
  ['ghost-of-tsushima', 'Ghost of Tsushima', 'gaming', '#aa744c', 'A bearded man in glasses wears blue samurai armour and grips a katana in a field of pampas grass', 'The creator plays the lead. His own glasses stay on, so his audience still recognises him.'],
  ['ten-million', 'The $10M Secret', 'finance', '#04500d', 'A young man holds a finger to his lips beside a phone showing a ten million dollar Stripe balance', 'The finger says secret, the phone says why. No headline needed.'],
  ['strong-mind', 'Weak Mind, Strong Mind', 'self-improvement', '#d2966c', 'One face split down the middle, cold and tired on the left, warm and calm on the right', 'Two concepts for the same idea: one face split in half, and two rooms side by side.'],
  ['live-reaction', 'Live Reaction', 'gaming', '#0b6d07', 'A streamer in headphones screams as a wide-eyed creature stares through a glowing green porthole', 'Green light ties the creature to the streamer, so they share one room and one scare.'],
  ['kitchen-chaos', 'Chaos in the Kitchen', 'entertainment', '#b16e4f', 'Six cooks lined up behind a kitchen counter with a flaming Arabic show logo in front', 'A show cover as much as a thumbnail: six people, one line-up, and lettering that belongs to the series.'],
  ['abandoned-m5', 'The Abandoned M5', 'entertainment', '#726951', 'A red-bearded man in a cap grimaces in front of a dirty blue BMW left in the woods', 'The mud on the car does the storytelling. The face only has to agree with you.'],
  ['saad-lamjarred', 'Never Said This Before', 'podcasts', '#920b09', 'Two men smile at each other across a studio microphone, with the name Saad Lamjarred between them', 'The guest’s name carries the click, so it gets the only block of colour in the middle.'],
  ['ai-is-taking-over', 'AI Is Taking Over', 'technology', '#6f0c0a', 'A white robot with AI on its visor holds a frightened man from behind', 'It could be a hug or a chokehold. That doubt is the click.'],
  ['ynw-melly', 'YNW Melly', 'documentaries', '#373431', 'A close portrait of YNW Melly over a board of photographs, clippings and banknotes', 'The face stays still while the evidence moves around it.'],
  ['who-killed-him', 'Who Killed Him?', 'documentaries', '#8f534a', 'A presenter stands in front of an evidence board, red string linking four portraits, with Arabic text', 'The red string leads to the question. Set in Darija, large enough to read on a phone.'],
  ['two-burgers', 'Pick a Side', 'entertainment', '#f10731', 'A man sticks his tongue out holding two burgers between a McDonald’s and a KFC', 'A versus without the word versus. The street splits the frame in two.'],
  ['it-was-mouldy', 'It Was Mouldy', 'entertainment', '#926e4e', 'A man dressed as a Roman soldier takes a screaming selfie over a chicken leg, beside a one-star review', 'A one-star review, but the restaurant is two thousand years old.'],
  ['eighteen-governorates', '18 Governorates of Iraq', 'entertainment', '#0174e7', 'Two smiling men in front of a golden dome and minarets with an Iraqi flag and Arabic text', 'Episode one of a road trip series, tried as a landmark, as a map and as a full itinerary.'],
  ['desert-lookout', 'Lost in the Desert', 'entertainment', '#0fa5ea', 'A driver leans out of a car window in the desert, shading his eyes, an Iraqi flag flying behind', 'Episode two. The dust and the flag give a parked car its speed.'],
  ['planting-day', 'Planting Day', 'entertainment', '#8d932c', 'Two grinning men in straw hats and overalls plant seedlings in a field beside an Iraqi flag', 'Episode three keeps the pair, the flag and the number, so the series is easy to follow.'],
  ['who-won-the-car', 'Who Won the Car?', 'entertainment', '#0154cd', 'Two men hold fingers to their lips in front of a car hidden under a red cloth, with Arabic text', 'The answer sits under the cloth in the centre of the frame, with Arabic, English and no text versions.'],
  ['house-keys', 'First House', 'finance', '#f6b28c', 'A stunned man holds up house keys in front of a white Spanish-style villa', 'Keys on the left, house behind, shock in the middle. It reads in that order.'],
  ['minecraft-hardcore', 'Minecraft Hardcore', 'gaming', '#02cff8', 'A man in glasses and a blue sweater holds a diamond pickaxe in a cherry blossom Minecraft world', 'The sweater matches the diamond, which puts the player inside the game’s palette.'],
  ['too-spicy', 'Too Spicy', 'entertainment', '#ad0d0a', 'A sweating, red-faced man stares at the camera beside a towering chilli burger', 'The heat is in the skin: sweat, flushed cheeks and a room lit like an oven.'],
  ['seafood-verdict', 'The Seafood Verdict', 'entertainment', '#f9b00f', 'Two men look disgusted over plates of sushi in a colourful Japanese restaurant, with Arabic text', 'Beautiful food, unhappy faces. The gap between them is the story.'],
  ['ps5-memory', 'Memory Upgrade', 'technology', '#2e51b2', 'A man in a blue hoodie holds up a memory stick next to a PlayStation 5', 'One small part, one big console, and a face asking whether it will work.'],
  ['channel-growth', 'The Growth Line', 'finance', '#2a6d18', 'A man in a backwards cap touches the glowing tip of a rising green graph', 'He touches the peak, so the chart becomes something he did.'],
  ['do-not-eat', 'Do Not Eat', 'entertainment', '#8f0a2f', 'A man with smoking ears holds red chicken above a box labelled Don’t Eat', 'The warning is on the packaging, where it is part of the scene.'],
  ['ark-survival', 'Survival Begins', 'gaming', '#189102', 'A man in torn clothes stands in a dark jungle as a dinosaur roars behind him, with Arabic text', 'Cold jungle, warm skin, and a dinosaur he has not noticed yet.'],
  ['nice-guys', 'Why Nice Guys Lose', 'self-improvement', '#fef000', 'A woman frowns at the camera beside the words This Is Why Nice Guys Always Lose', 'Black, white and one yellow bar. The expression argues back.'],
  ['one-dm', 'One DM', 'finance', '#112347', 'A bearded man beside the words Get a Client With One DM on dark blue', 'A plain promise, so the layout stays plain too.'],
  ['christmas-burger', 'The Christmas Burger', 'entertainment', '#0c4eb1', 'A man in a Santa hat gasps at a towering burger with a green bun', 'The bun became the wreath.'],
  ['store-dashboard', 'Is That Enough?', 'finance', '#b06e4f', 'A worried woman holds up a phone showing a sales dashboard', 'Good numbers, worried face. Tried in a real room and on a plain grid.'],
  ['cooked-at-home', 'We Cooked at Home', 'entertainment', '#cbb30c', 'Four friends around two enormous steel pots of food and rice, with Arabic text', 'The size of the pots is the joke, so nothing gets to cover them.'],
  ['gaming-box', 'The Gaming Box', 'technology', '#017989', 'A man in glasses holds an open box with a glowing keyboard inside, with Arabic text', 'The products glow out of a plain cardboard box.'],
  ['first-time-shooting', 'First Time Shooting', 'entertainment', '#f9a904', 'A man in ear defenders and safety glasses at an indoor shooting range, with Arabic text', 'The nervous look sells “first time” better than the target does.'],
  ['mega-yacht', 'The $55M Yacht', 'finance', '#0c6dd1', 'An excited man in a red polo in front of a huge blue and white yacht, with the price above', 'The yacht runs out of the frame because it does not fit in it.'],
  ['work-in-canada', 'Working in Canada', 'entertainment', '#ee1602', 'A young man in a cap and basketball jersey holds a Canadian flag in front of a city skyline, with Arabic text', 'The flag tells you where. The face tells you it was not easy.'],
  ['gta-v', 'GTA V', 'gaming', '#b36a4e', 'A startled young man holds a rifle in front of the Los Santos skyline at dusk', 'Lit with the game’s own sunset.'],
  ['new-house', 'We Moved', 'entertainment', '#f30c11', 'A couple with a baby celebrate in front of a modern house, holding up the key', 'Red, blue and pink: three people you can tell apart at any size.'],
  ['house-for-a-dollar', 'A House for $1', 'entertainment', '#0149ed', 'A smiling man holds a For Sale sign reading one dollar in front of a large stone house, with Arabic text', 'The price is handwritten, so it feels like he means it.'],
  ['faceless-channel', 'A Channel Without a Face', 'finance', '#0d2351', 'A man in red beside a YouTube Studio panel and the words Build a Faceless Channel With AI', 'The proof and the promise share one panel.'],
  // Earlier pieces kept from the previous site. Only 900px copies exist, so they never lead a page.
  ['no-one-waits', 'No One Waits for You', 'self-improvement', '#50280a', 'A man in a suit sits alone, head down, at a candlelit table', 'One empty table, candles still burning.'],
  ['everyone-left', 'Everyone Left', 'self-improvement', '#152938', 'A man in a suit sits alone on a chair in the middle of an empty stadium', 'One tiny figure, and a stadium of empty seats doing the talking.'],
  ['take-action', 'Take Action', 'self-improvement', '#0a85ce', 'A portrait torn in two: clear sky and a book on one side, a storm and a phone on the other', 'Two choices, one tear down the middle.'],
  ['stopped-being-lazy', 'I Stopped Being Lazy', 'self-improvement', '#f7f7f7', 'A black and white portrait of a tired man under the words I Stopped Being Lazy', 'No colour except one small red asterisk.'],
];

export const works = entries.map(([slug, title, niche, tint, alt, note]) => {
  const versions: ImageMetadata[] = [];
  for (let n = 1; files[`../assets/work/${slug}-${n}.webp`]; n++) versions.push(files[`../assets/work/${slug}-${n}.webp`]);
  if (!versions.length) throw new Error(`No image for project "${slug}"`);
  return { slug, title, niche, tint, alt, note, versions, image: versions[0] };
});
export type Work = (typeof works)[number];

export const latest = works.slice(0, 2);

export const work = (slug: string): Work => {
  const found = works.find((w) => w.slug === slug);
  if (!found) throw new Error(`Unknown project "${slug}"`);
  return found;
};

/** Black or white, whichever is more legible on the given colour (always at least 4.5:1). */
export const inkOn = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? '#000' : '#fff';
};
