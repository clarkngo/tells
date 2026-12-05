// Player psychology vocabulary: game terms and research terms the drill prompts use.
import type { Term } from '../../../lib/types';

export const glossary: Term[] = [
  // Research side
  { term: 'telemetry', def: 'Data a game records automatically about what players do, such as where they quit or die.' },
  { term: 'playtest', aliases: ['playtests', 'playtesting'], def: 'A session where real players try the game while the team watches and takes notes.' },
  { term: 'survey', aliases: ['surveys'], def: 'A set of questions players answer about themselves. Useful, but it captures what people say, not what they do.' },
  { term: 'retention', def: 'How many players come back after a day, a week or a month.' },
  { term: 'session', aliases: ['sessions'], def: 'One continuous stretch of play, from starting the game to stopping.' },
  { term: 'overjustification', aliases: ['overjustification effect'], def: 'Adding an outside reward to something people already enjoy can make them enjoy it less once the reward stops.' },
  { term: 'endowment', aliases: ['endowment effect'], def: 'People value something more just because it is theirs.' },
  { term: 'ICD-11', aliases: ['ICD'], def: 'The World Health Organization\'s list of diagnoses. It includes gaming disorder, which only a licensed clinician can diagnose.' },

  // Game side
  { term: 'HUD', def: 'Heads-up display: the health bars, maps and counters drawn over the game screen.' },
  { term: 'tutorial', def: 'The part of a game that teaches the controls and rules.' },
  { term: 'ranked', def: 'A competitive mode where wins and losses move your rating up or down.' },
  { term: 'queue', aliases: ['queues', 'queueing', 'requeueing'], def: 'Joining matchmaking to wait for the next online match.' },
  { term: 'streak', aliases: ['streaks'], def: 'A count of days or wins in a row that resets if you miss one.' },
  { term: 'daily login', aliases: ['daily logins'], def: 'A reward for opening the game each day.' },
  { term: 'season', def: 'A fixed stretch of weeks with its own rewards and rankings, after which progress resets.' },
  { term: 'gacha', def: 'A system where players spend currency on random draws for characters or items.' },
  { term: 'pity', aliases: ['pity counter', 'pity timer'], def: 'A rule that guarantees a rare reward after a set number of failed draws.' },
  { term: 'loot box', aliases: ['loot boxes'], def: 'A paid or earned container with random rewards inside.' },
  { term: 'gems', def: 'A typical premium currency, bought with real money and spent inside the game.' },
  { term: 'grind', aliases: ['grinding'], def: 'Repeating the same task many times to earn progress.' },
  { term: 'guild', def: 'A lasting group of players who play and chat together.' },
  { term: 'raiding', aliases: ['raid', 'raids'], def: 'Large group fights against hard bosses in an online game.' },
  { term: 'crafting', def: 'Combining gathered materials to make items.' },
  { term: 'companion', def: 'A computer-controlled character who travels with the player.' },
  { term: 'permadeath', def: 'When a character dies, it is gone for good and the run starts over.' },
  { term: 'roguelike', def: 'A genre with randomly generated runs and permanent death, so each run is different.' },
  { term: 'voice chat', def: 'Talking to other players live through a microphone.' },
  { term: 'patch', def: 'An update that changes or fixes a game after release.' },
];
