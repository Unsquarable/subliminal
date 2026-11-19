/**
 * Reusable Discovery Game Decks (Conversational Edition)
 *
 * Each deck adapts an established psychological or literary discovery framework
 * into understated, conversational remarks rather than clinical quiz questions.
 * The local AI weaves these observations into a natural dialogue while silently
 * building the structured Belief Recap underneath.
 */

export const GAME_DECKS = [
    {
        id: 'tarot-reading',
        type: 'cards',
        spreadSize: 3,
        name: 'Symbolic Tarot',
        subtitle: 'Visual 3-Card Spread · Gaze Choice',
        description: 'Three illustrated symbolic cards appear before you. Let your gaze rest on the one that pulls you in, and the eye will guess what it means to you.',
        accent: '#f59e0b',
        spreadPrompts: [
            'I laid out three cards for you. Don’t click—just let your eyes rest on the one that quietly pulls you in.',
            'Here is a second spread. Let your gaze settle on whichever scene feels closest to your mood today.'
        ],
        cards: [
            {
                id: 'tarot-lantern',
                title: 'The Lantern',
                subtitle: 'Quiet Clarity',
                category: 'Solitude',
                sceneSummary: 'A warm brass lantern floating alone on a still midnight lake.',
                claim: 'Finds clarity and peace in quiet, unhurried solitude',
                alternativeClaim: 'Prefers sharing the dark with good company rather than going it alone',
                probe: 'You were drawn to The Lantern—a single warm light on still water. It feels like you recharge best when you have quiet space to hear your own thoughts, doesn’t it?'
            },
            {
                id: 'tarot-crossroads',
                title: 'The Crossroads',
                subtitle: 'Curiosity & Change',
                category: 'Possibility',
                sceneSummary: 'A glowing stone path splitting toward an emerald forest and violet peaks.',
                claim: 'Feels energized by open paths and exploring what comes next',
                alternativeClaim: 'Values a clear, steady destination over wandering unknown forks',
                probe: 'The Crossroads caught your eye—two glowing paths waiting ahead. I get the sense you’re standing near a choice or craving a fresh direction right now.'
            },
            {
                id: 'tarot-hearth',
                title: 'The Hearth',
                subtitle: 'Warmth & Comfort',
                category: 'Comfort',
                sceneSummary: 'A glowing stone fireplace inside a cozy timber room at twilight.',
                claim: 'Treasures cozy warmth, familiarity, and grounded comfort',
                alternativeClaim: 'Gets restless in cozy routines and prefers crisp adventure',
                probe: 'You lingered on The Hearth—warm embers and quiet shelter. Right now, cozy familiarity probably feels far more inviting to you than chasing anything loud.'
            },
            {
                id: 'tarot-compass',
                title: 'The Compass',
                subtitle: 'Direction & Discovery',
                category: 'Curiosity',
                sceneSummary: 'An antique brass celestial compass resting over starry charts.',
                claim: 'Loves mapping out new ideas and figuring out how things work',
                alternativeClaim: 'Prefers drifting intuitively without needing a map or plan',
                probe: 'The Compass pulled you in—stars and brass precision. You strike me as someone who loves finding patterns and understanding how the world fits together.'
            },
            {
                id: 'tarot-window',
                title: 'The Window',
                subtitle: 'Wonder & Space',
                category: 'Imagination',
                sceneSummary: 'An open arched window looking onto a crescent moon and drifting clouds.',
                claim: 'Carries an active imagination and loves daydreaming at the edge of the quiet',
                alternativeClaim: 'Stays anchored in the concrete present rather than daydreaming',
                probe: 'You chose The Window—open air and a crescent moon. I suspect your mind loves drifting beyond the room you’re sitting in to imagine other worlds.'
            },
            {
                id: 'tarot-horizon',
                title: 'The Horizon',
                subtitle: 'Fresh Starts',
                category: 'Hope',
                sceneSummary: 'A golden dawn breaking over a calm sea with a small paper boat.',
                claim: 'Looks forward optimistically toward fresh chapters and clean slates',
                alternativeClaim: 'Holds onto cherished memories more than chasing brand-new horizons',
                probe: 'The Horizon drew your gaze—a small paper boat meeting sunrise. It feels like you’re quietly ready for a clean slate or a new chapter.'
            }
        ],
        seeds: []
    },
    {
        id: 'story-cards',
        type: 'cards',
        spreadSize: 2,
        name: 'Storytelling Scenes',
        subtitle: 'Visual 2-Card Story · Dixit Style',
        description: 'Step into atmospheric illustrated scenes together. Look at the place you’d rather enter, and watch the AI weave a tiny story around your reactions.',
        accent: '#34d399',
        spreadPrompts: [
            'If you could step into one of these scenes for an hour right now, just look at the one you’d choose.',
            'Let’s continue our little story—which of these two places feels right for the next chapter?',
            'One last scene to close our story—let your eyes rest on where you’d like to end the evening.'
        ],
        cards: [
            {
                id: 'story-train',
                title: 'The Rainy Train',
                subtitle: 'Twilight Journey',
                category: 'Atmosphere',
                sceneSummary: 'A warm vintage train compartment gliding past misty pines in the rain.',
                claim: 'Loves the gentle rhythm of travel and watching rain from somewhere warm',
                alternativeClaim: 'Prefers arriving at the destination over lingering in transit',
                probe: 'You stepped onto The Rainy Train—warm lamp inside, pine forests blurring through raindrops. I imagine you’d happily watch the window in silence without checking your phone.'
            },
            {
                id: 'story-library',
                title: 'The Floating Library',
                subtitle: 'Among the Clouds',
                category: 'Wonder',
                sceneSummary: 'A sunlit wooden library drifting through golden clouds with fluttering pages.',
                claim: 'Loves getting lost in stories, ideas, and boundless curiosity',
                alternativeClaim: 'Prefers living hands-on experiences over getting lost in books',
                probe: 'You chose The Floating Library—golden clouds and endless shelves. You seem like someone who could easily lose a whole afternoon discovering a forgotten story.'
            },
            {
                id: 'story-campfire',
                title: 'The Midnight Campfire',
                subtitle: 'Under the Pines',
                category: 'Connection',
                sceneSummary: 'A glowing forest campfire with fireflies and two wooden stools under the stars.',
                claim: 'Cherishes warm, unhurried late-night conversations under open skies',
                alternativeClaim: 'Prefers quiet indoor comfort over camping under the stars',
                probe: 'The Midnight Campfire pulled you in—two stools, glowing embers, and fireflies. I picture you sharing one honest, unhurried conversation there with someone you trust.'
            },
            {
                id: 'story-greenhouse',
                title: 'The Secret Greenhouse',
                subtitle: 'Morning Mist',
                category: 'Sanctuary',
                sceneSummary: 'A glass sanctuary overflowing with ferns, sunlight beams, and a hanging lantern.',
                claim: 'Finds deep calm in living nature and quiet hidden sanctuaries',
                alternativeClaim: 'Draws more energy from lively urban spaces than quiet gardens',
                probe: 'You chose The Secret Greenhouse—sunlight through glass and lush green leaves. It feels like a hidden, peaceful corner of the world is your favorite kind of luxury.'
            },
            {
                id: 'story-rooftop',
                title: 'The Rooftop Garden',
                subtitle: 'City Dusk',
                category: 'Energy',
                sceneSummary: 'A quiet city rooftop strung with warm lights overlooking a glowing violet skyline.',
                claim: 'Loves being near the hum of city life while keeping a calm vantage point',
                alternativeClaim: 'Prefers escaping far away from city lights altogether',
                probe: 'You lingered on The Rooftop Garden—warm string lights above a distant skyline. You like being close to the hum of the world, just with a little breathing room above it.'
            },
            {
                id: 'story-lighthouse',
                title: 'The Cliffside Lighthouse',
                subtitle: 'Golden Beam',
                category: 'Perspective',
                sceneSummary: 'A stone lighthouse on a mossy cliff sweeping golden light across misty waves.',
                claim: 'Values steady perspective and being a calm anchor when things get stormy',
                alternativeClaim: 'Prefers diving into the waves rather than watching from the cliff',
                probe: 'The Cliffside Lighthouse caught your gaze—a steady golden beam over misty waves. You feel like someone people naturally turn to when they want calm perspective.'
            }
        ],
        seeds: []
    },
    {
        id: 'human-curiosity',
        type: 'text',
        name: 'Learning Humans',
        subtitle: 'Curious AI · Kind Ice Breakers',
        description: 'A friendly AI eye openly trying to understand everyday human feelings—starting with light, relatable topics like mornings, music, and small joys.',
        accent: '#38bdf8',
        seeds: [
            {
                id: 'hc_mornings',
                category: 'Everyday Rhythm',
                claim: 'Finds mornings cozy rather than a daily battle',
                alternativeClaim: 'Needs a gentle warm-up before mornings feel tolerable',
                probe: 'I’ve always wondered about mornings—do humans actually enjoy waking up early, or is that mostly a rumor?'
            },
            {
                id: 'hc_music',
                category: 'Senses',
                claim: 'Gets genuine emotional chills from a great song',
                alternativeClaim: 'Enjoys music mostly as pleasant background company',
                probe: 'Humans talk about music giving them "goosebumps." Does a favorite song actually do that to you?'
            },
            {
                id: 'hc_weather',
                category: 'Atmosphere',
                claim: 'Secretly loves the cozy calm of a rainy day indoors',
                alternativeClaim: 'Feels noticeably brighter when the sun is out',
                probe: 'I don’t have skin to feel weather—would you say a quiet rainy afternoon indoors sounds nicer than a bright sunny one?'
            },
            {
                id: 'hc_free_afternoon',
                category: 'Unwinding',
                claim: 'Loves an unplanned afternoon with zero obligations',
                alternativeClaim: 'Gets a little restless without a fun plan on a free day',
                probe: 'If you suddenly got a completely empty afternoon with nothing to do, would that feel peaceful to you?'
            },
            {
                id: 'hc_small_joy',
                category: 'Small Joys',
                claim: 'Appreciates tiny daily rituals like a warm drink or a quiet walk',
                alternativeClaim: 'Gets more excited by bigger adventures than tiny daily rituals',
                probe: 'It seems like humans love tiny rituals—a first sip of tea or coffee, or a quiet walk. Are small moments like that big for you?'
            },
            {
                id: 'hc_laugh',
                category: 'Humor',
                claim: 'Can laugh easily at their own little everyday mistakes',
                alternativeClaim: 'Takes a moment to get past small embarrassing slip-ups',
                probe: 'When you do something slightly silly—like walking into a room and forgetting why—can you usually laugh it off?'
            },
            {
                id: 'hc_company',
                category: 'Connection',
                claim: 'Prefers sharing time with one close friend over a big group',
                alternativeClaim: 'Loves the lively buzz of a big group gathering',
                probe: 'When you want to spend time with people, do you usually prefer one good friend over a whole lively crowd?'
            },
            {
                id: 'hc_curiosity',
                category: 'Wonder',
                claim: 'Still gets genuinely excited learning how strange new things work',
                alternativeClaim: 'Prefers mastering familiar things deeply over chasing novelties',
                probe: 'One last thing I’m curious about—do you still get that spark of excitement when you stumble onto something totally new?'
            }
        ]
    },
    {
        id: 'big-five',
        name: 'Big Five Conversation',
        subtitle: 'IPIP-Mini (OCEAN)',
        description: 'Weaves personality insights—Openness, Conscientiousness, Extraversion, Agreeableness, and Sensitivity—subtly into an unhurried conversation.',
        accent: '#a855f7',
        seeds: [
            {
                id: 'bf_extraversion_1',
                category: 'Extraversion',
                claim: 'Recharges best in quiet solitude rather than loud crowds',
                alternativeClaim: 'Draws energy from lively rooms and spontaneous social buzz',
                probe: 'It feels like the kind of week where a quiet evening entirely to yourself would beat a crowded room by miles.'
            },
            {
                id: 'bf_openness_1',
                category: 'Openness',
                claim: 'Drawn to unconventional ideas and late-night rabbit holes',
                alternativeClaim: 'Prefers grounded, practical ideas over abstract tangents',
                probe: 'You have the look of someone who occasionally loses an hour at midnight reading about something completely unexpected.'
            },
            {
                id: 'bf_conscientiousness_1',
                category: 'Conscientiousness',
                claim: 'Secretly thrives on structured plans and finished checklists',
                alternativeClaim: 'Improvises best under pressure rather than rigid checklists',
                probe: 'I get the feeling that when things get messy, having a clear plan is what actually lets you breathe.'
            },
            {
                id: 'bf_agreeableness_1',
                category: 'Agreeableness',
                claim: 'Prioritizes harmony and reads the room before speaking',
                alternativeClaim: 'Values blunt honesty even if it ruffles feathers',
                probe: 'When a room turns slightly tense, I imagine you are usually the one quietly trying to put everyone back at ease.'
            },
            {
                id: 'bf_sensitivity_1',
                category: 'Sensitivity',
                claim: 'Replays small conversations in their head long after they end',
                alternativeClaim: 'Shakes off awkward moments quickly and moves on',
                probe: 'Funny how small moments linger—I suspect a passing comment from days ago can still echo in the back of your mind.'
            },
            {
                id: 'bf_openness_2',
                category: 'Openness',
                claim: 'Values aesthetic atmosphere and subtle details others miss',
                alternativeClaim: 'Focuses on function over atmosphere and fine aesthetics',
                probe: 'Something tells me you notice the light in a room, or a tiny detail on a table, long before anyone else does.'
            },
            {
                id: 'bf_conscientiousness_2',
                category: 'Conscientiousness',
                claim: 'Juggles more unfinished creative tabs than they care to admit',
                alternativeClaim: 'Keeps a disciplined, single-threaded focus until things are done',
                probe: 'If I had to guess, you probably have a few half-started ideas sitting open somewhere, waiting for a quieter afternoon.'
            },
            {
                id: 'bf_extraversion_2',
                category: 'Extraversion',
                claim: 'Prefers one deep conversation over ten quick small-talk chats',
                alternativeClaim: 'Enjoys light, fast-moving banter with lots of different people',
                probe: 'Polite small talk never quite holds your interest the way one real, unhurried conversation does.'
            }
        ]
    },
    {
        id: 'proust',
        name: 'The Proust Mirror',
        subtitle: 'Proust Questionnaire',
        description: 'Reimagines Marcel Proust’s classic literary reflections as gentle, conversational guesses about what moves and motivates you.',
        accent: '#E70084',
        seeds: [
            {
                id: 'pr_happiness',
                category: 'Happiness',
                claim: 'Finds peak happiness in unhurried mornings with zero obligations',
                alternativeClaim: 'Finds peak happiness in momentum, challenge, and shared excitement',
                probe: 'I picture your favorite kind of morning as slow and unhurried, with nowhere you urgently need to be.'
            },
            {
                id: 'pr_virtue',
                category: 'Values',
                claim: 'Admires quiet competence more than loud charisma',
                alternativeClaim: 'Drawn to bold charisma and infectious enthusiasm',
                probe: 'In other people, quiet competence probably wins your respect far faster than loud charm ever could.'
            },
            {
                id: 'pr_honesty',
                category: 'Truth',
                claim: 'Would rather hear an uncomfortable truth than a comforting lie',
                alternativeClaim: 'Believes gentle tact sometimes matters more than brutal candor',
                probe: 'Even when it stings for a second, I think you would rather have an honest answer than a polite detour.'
            },
            {
                id: 'pr_fear',
                category: 'Fears',
                claim: 'Fears stagnation and routine more than uncertainty',
                alternativeClaim: 'Fears losing stability more than falling into routine',
                probe: 'A completely predictable life probably sounds a little more unsettling to you than an uncertain one.'
            },
            {
                id: 'pr_regret',
                category: 'Reflection',
                claim: 'Regrets chances not taken more than mistakes made',
                alternativeClaim: 'Carries sharper memories of missteps than missed chances',
                probe: 'Looking back, it seems like the doors you didn’t open stay with you longer than the ones that went wrong.'
            },
            {
                id: 'pr_talent',
                category: 'Aspiration',
                claim: 'Wishes they could master an expressive art like music or languages',
                alternativeClaim: 'Values analytical mastery over artistic improvisation',
                probe: 'I could easily see you wishing for an effortless creative gift—something fluid like music or another language.'
            },
            {
                id: 'pr_solitude',
                category: 'Inner World',
                claim: 'Keeps a private inner world few people fully see',
                alternativeClaim: 'Wears their heart openly and is easy for close friends to read',
                probe: 'Even with people you trust, there is probably a quiet corner of your thoughts you keep mostly to yourself.'
            }
        ]
    },
    {
        id: 'cold-read',
        name: 'Cold-Read Dialogue',
        subtitle: 'Forer / Barnum Deconstructor',
        description: 'An observant, playful conversation that tests subtle assumptions, notices micro-reactions, and corrects itself when it misreads you.',
        accent: '#09FF88',
        seeds: [
            {
                id: 'cr_night_owl',
                category: 'Rhythm',
                claim: 'Does their sharpest thinking late in the evening',
                alternativeClaim: 'Hits peak clarity early in the morning',
                probe: 'You strike me as someone whose best thoughts arrive much later in the day than the morning crowd.'
            },
            {
                id: 'cr_skeptic',
                category: 'Mindset',
                claim: 'Entered this conversation slightly skeptical it could read them',
                alternativeClaim: 'Approached this experiment with playful curiosity from the start',
                probe: 'I have a hunch a small part of you sat down here thinking an eye on a screen couldn’t really read much at all.'
            },
            {
                id: 'cr_poker_face',
                category: 'Control',
                claim: 'Is actively trying to hold a composed expression right now',
                alternativeClaim: 'Lets reactions show naturally without trying to hide them',
                probe: 'You’re keeping a remarkably calm expression—almost as if you’re testing how little you can give away.'
            },
            {
                id: 'cr_unfinished',
                category: 'Focus',
                claim: 'Has one nagging task waiting right after this session',
                alternativeClaim: 'Is taking a genuinely carefree break right now',
                probe: 'There seems to be one small thing waiting for you in the back of your mind once you step away from here.'
            },
            {
                id: 'cr_coffee',
                category: 'Habits',
                claim: 'Relies on a daily ritual drink (coffee or tea) to anchor the day',
                alternativeClaim: 'Doesn’t rely on caffeine or drink rituals to get moving',
                probe: 'I get the sense your day doesn’t truly begin until that first familiar cup of coffee or tea.'
            },
            {
                id: 'cr_contrarian',
                category: 'Instinct',
                claim: 'Instinctively questions hype when everyone agrees too quickly',
                alternativeClaim: 'Enjoys riding shared momentum when a group gets excited',
                probe: 'Whenever everyone around you agrees on something a little too fast, I bet you quietly start wondering what they missed.'
            },
            {
                id: 'cr_observer',
                category: 'Social Style',
                claim: 'Notices micro-expressions and tone shifts in other people fast',
                alternativeClaim: 'Takes people mostly at face value rather than reading subtext',
                probe: 'Ironically, you’re probably pretty good at reading people yourself—you catch a shift in tone before anyone explains it.'
            }
        ]
    }
];

export function getDeckById(deckId) {
    return GAME_DECKS.find((d) => d.id === deckId) || GAME_DECKS[0];
}
