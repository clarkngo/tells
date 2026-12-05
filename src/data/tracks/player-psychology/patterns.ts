import type { Pattern } from '../../../lib/types';

// Player psychology: read what a player does or what a game does to players,
// and name the psychology behind it. This is the everyday vocabulary of games
// user research, behavioral design and player wellbeing work. It is a primer,
// not clinical training: nothing here diagnoses anyone.
export const patterns: Pattern[] = [
  // Why people play (self-determination theory, plus flow)
  { slug: 'competence', name: 'Competence', hue: 15, live: true,
    blurb: 'The need to feel capable and to see yourself getting better.',
    signals: ['getting better', 'clear feedback on skill', 'mastery', 'I finally beat it'] },
  { slug: 'autonomy', name: 'Autonomy', hue: 35, live: true,
    blurb: 'The need to feel your choices are your own, not forced on you.',
    signals: ['meaningful choice', 'play my way', 'not railroaded', 'feels forced'] },
  { slug: 'relatedness', name: 'Relatedness', hue: 55, live: true,
    blurb: 'The need to feel connected to other people, and to characters who matter.',
    signals: ['friends', 'guild', 'belonging', 'cares about a character'] },
  { slug: 'flow', name: 'Flow', hue: 75, live: true,
    blurb: 'Deep focus when the challenge matches your skill: time vanishes and play feels effortless.',
    signals: ['lost track of time', 'challenge matches skill', 'in the zone', 'too easy or too hard breaks it'] },

  // How rewards shape behavior
  { slug: 'variable-reward', name: 'Variable reward', hue: 100, live: true,
    blurb: 'Rewards that come unpredictably keep people acting longer than fixed ones do.',
    signals: ['random drop', 'loot box', 'one more pull', 'never know when'] },
  { slug: 'loss-aversion', name: 'Loss aversion', hue: 120, live: true,
    blurb: 'Losing something feels about twice as bad as gaining the same thing feels good.',
    signals: ['streak', 'don’t lose it', 'items decay', 'protect what you have'] },
  { slug: 'sunk-cost', name: 'Sunk cost', hue: 140, live: true,
    blurb: 'Carrying on because of what you already spent, not because it is still worth it.',
    signals: ['already put in', 'can’t quit now', 'hundreds of hours', 'wasted otherwise'] },
  { slug: 'goal-gradient', name: 'Goal gradient', hue: 160, live: true,
    blurb: 'People speed up as they get close to a goal, and a head start makes the goal feel closer.',
    signals: ['almost there', 'progress bar', 'just one more level', 'head start'] },

  // How minds take shortcuts
  { slug: 'cognitive-load', name: 'Cognitive load', hue: 200, live: true,
    blurb: 'Working memory is small: too much new information at once and players stop taking it in.',
    signals: ['too much at once', 'wall of text', 'forgot the tutorial', 'overwhelmed'] },
  { slug: 'peak-end', name: 'Peak-end rule', hue: 220, live: true,
    blurb: 'People remember an experience by its most intense moment and its ending, not its average.',
    signals: ['how it ended', 'the best moment', 'remembered as', 'final boss'] },
  { slug: 'gamblers-fallacy', name: 'Gambler’s fallacy', hue: 240, live: true,
    blurb: 'Believing a random result is “due” because it hasn’t happened in a while.',
    signals: ['it’s due', 'bound to drop', 'after so many misses', 'independent rolls'] },

  // How people behave around other people
  { slug: 'disinhibition', name: 'Online disinhibition', hue: 270, live: true,
    blurb: 'Anonymity and distance make people say things online they never would face to face.',
    signals: ['anonymous', 'toxic chat', 'would never say it in person', 'no consequences'] },
  { slug: 'social-proof', name: 'Social proof', hue: 290, live: true,
    blurb: 'When unsure, people copy what others seem to be doing.',
    signals: ['everyone is', 'most players chose', 'trending', 'popular build'] },
  { slug: 'tilt', name: 'Tilt', hue: 310, live: true,
    blurb: 'Frustration from a loss spills into the next games, so decisions get worse and losses pile up.',
    signals: ['after a bad loss', 'angry queue', 'can’t stop now', 'playing worse and worse'] },

  // Wellbeing and ethics
  { slug: 'dark-pattern', name: 'Dark pattern', hue: 330, live: true,
    blurb: 'Design that pushes players against their own interest: fake urgency, hidden costs, guilt.',
    signals: ['limited time', 'confusing currency', 'guilt message', 'hard to cancel'] },
  { slug: 'problematic-play', name: 'Problematic play', hue: 350, live: true,
    blurb: 'Gaming that keeps going despite clear harm: lost control, life pushed aside, for a long time.',
    signals: ['can’t cut down', 'skipping school or work', 'despite the harm', 'for months'] },
  { slug: 'learned-helplessness', name: 'Learned helplessness', hue: 5, live: true,
    blurb: 'After failing again and again with no control over why, people stop trying even when they could win.',
    signals: ['nothing I do matters', 'gave up', 'unfair matchmaking', 'no idea why I lost'] },

  // How you find out (the research side of the job)
  { slug: 'say-do-gap', name: 'Say–do gap', hue: 180, live: true,
    blurb: 'What players say they want and what they actually do often differ, so watch behavior, not just opinions.',
    signals: ['survey says', 'but the data shows', 'nobody actually uses', 'watch, don’t ask'] },
];
