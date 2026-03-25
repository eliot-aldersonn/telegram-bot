// ============================================================
// C1 Word of the Day — Telegram Bot
// Run with: node telegram_bot.js
// Requirements: npm install node-telegram-bot-api
// ============================================================

const TelegramBot = require("node-telegram-bot-api");

const TOKEN = "8120883327:AAE7i4CZ8777bNVelddaFYxJ-DiM9wRLVfc";
const bot = new TelegramBot(TOKEN, { polling: true });

// ── C1 words that are actually useful in daily life ──────────
const words = [
  {
    word: "Procrastinate",
    type: "verb",
    definition: "To delay or postpone doing something, especially out of laziness or avoidance.",
    example: "I keep procrastinating on cleaning my room — I always find something else to do."
  },
  {
    word: "Resilient",
    type: "adjective",
    definition: "Able to recover quickly from difficulties; tough and adaptable.",
    example: "After losing his job, he stayed resilient and found a better one within a month."
  },
  {
    word: "Overwhelm",
    type: "verb",
    definition: "To have a strong emotional effect on someone; to give someone too much to deal with.",
    example: "The amount of work this week completely overwhelmed me."
  },
  {
    word: "Compromise",
    type: "verb / noun",
    definition: "To reach an agreement by each side giving up something; a middle-ground solution.",
    example: "We couldn't agree on the restaurant, so we compromised and ordered pizza at home."
  },
  {
    word: "Ambiguous",
    type: "adjective",
    definition: "Having more than one possible meaning; unclear or open to interpretation.",
    example: "His message was so ambiguous — I didn't know if he was joking or serious."
  },
  {
    word: "Persevere",
    type: "verb",
    definition: "To continue doing something despite difficulty or delay in achieving success.",
    example: "She persevered through months of rejections before finally getting the job."
  },
  {
    word: "Indulge",
    type: "verb",
    definition: "To allow yourself to enjoy something pleasurable, sometimes excessively.",
    example: "After the exam, I indulged in a whole pizza and two hours of Netflix."
  },
  {
    word: "Deteriorate",
    type: "verb",
    definition: "To become progressively worse in quality or condition.",
    example: "His health started to deteriorate after months of poor sleep and bad diet."
  },
  {
    word: "Reluctant",
    type: "adjective",
    definition: "Unwilling and hesitant; not enthusiastic about doing something.",
    example: "I was reluctant to ask for help, but I'm glad I did."
  },
  {
    word: "Acknowledge",
    type: "verb",
    definition: "To accept or admit the existence or truth of something; to recognize someone's effort.",
    example: "He never acknowledged that he made a mistake, which made things worse."
  },
  {
    word: "Contemplate",
    type: "verb",
    definition: "To think carefully and for a long time about something; to consider doing something.",
    example: "I'm contemplating whether to quit my job and travel for a year."
  },
  {
    word: "Friction",
    type: "noun",
    definition: "Conflict or tension between people or groups; resistance that slows things down.",
    example: "There's a lot of friction between the two colleagues — they never agree on anything."
  },
  {
    word: "Discrepancy",
    type: "noun",
    definition: "A difference or inconsistency between two things that should match.",
    example: "There's a discrepancy between what he said and what actually happened."
  },
  {
    word: "Meticulous",
    type: "adjective",
    definition: "Very careful and precise, paying great attention to every detail.",
    example: "She's meticulous about her work — she checks everything three times before submitting."
  },
  {
    word: "Facilitate",
    type: "verb",
    definition: "To make a process or action easier or smoother.",
    example: "Good communication facilitates teamwork and reduces misunderstandings."
  },
  {
    word: "Condescending",
    type: "adjective",
    definition: "Acting as if you are better or more important than others; patronizing.",
    example: "His tone was so condescending — he explained things like I was a child."
  },
  {
    word: "Spontaneous",
    type: "adjective",
    definition: "Happening naturally without planning; impulsive and unpredictable in a fun way.",
    example: "We made a spontaneous decision to drive to the beach at midnight."
  },
  {
    word: "Negotiate",
    type: "verb",
    definition: "To discuss something to reach an agreement; to find a deal that works for both sides.",
    example: "I negotiated my salary and got 15% more than the initial offer."
  },
  {
    word: "Cynical",
    type: "adjective",
    definition: "Believing that people are only motivated by self-interest; distrustful of sincerity.",
    example: "After years of broken promises, he became cynical about politics."
  },
  {
    word: "Assertive",
    type: "adjective",
    definition: "Confidently expressing your opinions and needs without being aggressive.",
    example: "You need to be more assertive at work — don't be afraid to share your ideas."
  },
  {
    word: "Vivid",
    type: "adjective",
    definition: "Producing powerful, clear, and detailed mental images; bright and intense.",
    example: "I had such a vivid dream last night — it felt completely real."
  },
  {
    word: "Inevitable",
    type: "adjective",
    definition: "Certain to happen and impossible to avoid.",
    example: "If you don't sleep enough, burnout is inevitable."
  },
  {
    word: "Surplus",
    type: "noun",
    definition: "An amount left over after needs have been met; more than what is needed.",
    example: "I cooked too much — we had a surplus of food and packed leftovers for three days."
  },
  {
    word: "Candid",
    type: "adjective",
    definition: "Truthful and straightforward; not hiding what you think.",
    example: "Can I be candid with you? I don't think this plan is going to work."
  },
  {
    word: "Leverage",
    type: "noun / verb",
    definition: "Power or advantage used to achieve something; to use something to its maximum benefit.",
    example: "He leveraged his network to land a job he didn't even apply for."
  }
];

// ── Track per-user used words ─────────────────────────────────
const usedWords = {}; // { chatId: Set of used indices }

function getRandomWord(chatId) {
  if (!usedWords[chatId]) usedWords[chatId] = new Set();

  // Reset if all words have been seen
  if (usedWords[chatId].size >= words.length) {
    usedWords[chatId].clear();
  }

  let index;
  do {
    index = Math.floor(Math.random() * words.length);
  } while (usedWords[chatId].has(index));

  usedWords[chatId].add(index);
  return words[index];
}

// ── Format the message ────────────────────────────────────────
function formatWord(w) {
  return (
    `📚 *${w.word}* _(${w.type})_\n\n` +
    `📖 *Definition:*\n${w.definition}\n\n` +
    `💬 *Example:*\n_"${w.example}"_\n\n` +
    `➡️ Send /word again for another word!`
  );
}

// ── Bot handlers ──────────────────────────────────────────────
bot.onText(/\/start/, (msg) => {
  const name = msg.from.first_name || "there";
  bot.sendMessage(
    msg.chat.id,
    `👋 Hey ${name}!\n\nSend /word anytime to get a *C1-level English word* that's actually useful in real life 🚀\n\nEach word comes with:\n• 📖 A clear definition\n• 💬 A simple, relatable example`,
    { parse_mode: "Markdown" }
  );
});

bot.onText(/\/word/, (msg) => {
  const chatId = msg.chat.id;
  const w = getRandomWord(chatId);
  bot.sendMessage(chatId, formatWord(w), { parse_mode: "Markdown" });
});

bot.onText(/\/help/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    `🤖 *Commands:*\n/start — Welcome message\n/word — Get a random C1 word\n/help — Show this menu`,
    { parse_mode: "Markdown" }
  );
});

// ── Fallback for unknown messages ─────────────────────────────
bot.on("message", (msg) => {
  if (!msg.text || msg.text.startsWith("/")) return;
  bot.sendMessage(
    msg.chat.id,
    `Send /word to get your next C1 word 📚`,
    { parse_mode: "Markdown" }
  );
});

console.log("✅ Bot is running... Send /word in Telegram!");
