// Vocabulary for this track's prompts and patterns page.
import type { Term } from '../../../lib/types';

export const glossary: Term[] = [
  { term: "context window", def: "How much text a model can consider at once: the conversation, files and instructions together." },
  { term: "hallucination", def: "A confident answer that is made up. More likely when the model answers from memory about niche or recent facts." },
  { term: "knowledge cutoff", aliases: ["training cutoff"], def: "The date after which a model has no built-in knowledge. Newer facts need a search." },
  { term: "grounding", def: "Tying an answer to a source you can check, such as search results or your own documents." },
  { term: "reasoning mode", aliases: ["extended thinking"], def: "A setting where the model works through a problem before answering. Slower, better on hard logic." },
  { term: "deep research", def: "A mode that runs many searches, reads many pages and writes a cited report. Takes minutes." },
  { term: "project", def: "A workspace that keeps files and instructions for many chats about the same topic. Names vary by product." },
  { term: "custom instructions", aliases: ["system prompt"], def: "Standing instructions applied to every chat, such as tone or role." },
  { term: "skill", aliases: ["custom GPT", "Gem"], def: "A packaged, reusable set of instructions (and sometimes files or scripts) for one kind of task." },
  { term: "connector", aliases: ["integration", "MCP"], def: "A link that lets an assistant read or act in another app, like email, calendar or a ticket tracker." },
  { term: "artifact", aliases: ["canvas"], def: "A standalone output you can view, edit or share: a document, a chart, an interactive page." },
  { term: "agent", def: "An AI that takes several steps on its own, using tools, toward a goal you set." },
  { term: "prompt injection", def: "Instructions hidden in a web page or file that try to steer an AI agent. A reason to check what agents do." },
];
