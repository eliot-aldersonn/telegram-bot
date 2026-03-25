#!/usr/bin/env python3
"""
Telegram bot — sends a random useless C1-level English word on /word command.
Run:  pip install python-telegram-bot --upgrade
      python telegram_word_bot.py
"""

import random
from telegram import Update
from telegram.ext import ApplicationBuilder, CommandHandler, ContextTypes

TOKEN = "8120883327:AAE7i4CZ8777bNVelddaFYxJ-DiM9wRLVfc"

# ─── Word bank ────────────────────────────────────────────────────────────────
WORDS = [
    {
        "word": "Sesquipedalian",
        "type": "adjective",
        "meaning": "Relating to long words, or the habit of using them — basically describing someone who loves unnecessarily big vocabulary.",
        "example": "His sesquipedalian emails were technically correct but completely unreadable.",
        "useless_because": "You'll never use this in real life, and ironically it's a long word for 'someone who uses long words'. 🤌",
    },
    {
        "word": "Loquacious",
        "type": "adjective",
        "meaning": "Tending to talk a great deal; excessively chatty.",
        "example": "My loquacious neighbour kept me at the door for forty minutes.",
        "useless_because": "Just say 'chatty'. But hey, now you know.",
    },
    {
        "word": "Ephemeral",
        "type": "adjective",
        "meaning": "Lasting for a very short time; fleeting.",
        "example": "The ephemeral beauty of cherry blossoms makes them even more precious.",
        "useless_because": "Deep in theory, but you could just say 'brief'. Still sounds poetic at parties.",
    },
    {
        "word": "Perspicacious",
        "type": "adjective",
        "meaning": "Having a ready insight into things; shrewd and perceptive.",
        "example": "She was perspicacious enough to see through his excuses immediately.",
        "useless_because": "You could just say 'sharp' or 'clever', but where's the fun in that?",
    },
    {
        "word": "Recondite",
        "type": "adjective",
        "meaning": "Not known by many people; obscure or dealing with little-known subject matter.",
        "example": "He had a recondite knowledge of 14th-century Byzantine tax law.",
        "useless_because": "Perfectly describes itself — a recondite word about recondite things.",
    },
    {
        "word": "Vapid",
        "type": "adjective",
        "meaning": "Offering nothing that is stimulating or challenging; bland and dull.",
        "example": "The influencer's content was vapid but somehow had millions of followers.",
        "useless_because": "Useful for judging reality TV. That's about it.",
    },
    {
        "word": "Garrulous",
        "type": "adjective",
        "meaning": "Excessively talkative, especially on trivial matters.",
        "example": "The garrulous taxi driver narrated his entire life story in 10 minutes.",
        "useless_because": "Like loquacious but slightly ruder. Pick your poison.",
    },
    {
        "word": "Lugubrious",
        "type": "adjective",
        "meaning": "Looking or sounding sad and dis