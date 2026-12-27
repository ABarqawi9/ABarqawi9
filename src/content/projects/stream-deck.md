---
title: Virtual Stream Deck
short: Stream Deck
summary: A desktop panel for Windows with a button for each of my favourite apps.
finding: I wanted the speed of a real Stream Deck without buying one.
kind: Desktop app
tech: [Python, PyQt5, PyInstaller]
order: 4
repo: https://github.com/ABarqawi9/StreamDeck
formation: deck
caption: The app’s five buttons in their real layout, with one pressed.
figure:
  src: ../../assets/stream-deck.png
  alt: The Virtual Stream Deck window with five dark purple buttons for Discord, Spotify, MS Edge, Google Chrome and Steam.
  caption: The real app window.
---

## Why I built it

A Stream Deck is a small keypad that opens apps with one press. I liked the speed but didn't want to buy the device, so I made a version that lives on the screen.

## How it works

The window is built with PyQt5. Five buttons sit in a grid, and each one starts a Windows program: Discord, Spotify, Microsoft Edge, Google Chrome or Steam. Buttons change colour when you hover over or press them, so you can tell a click has registered.

I packaged it with PyInstaller, so it can run as a normal Windows program.

## Where it falls short

- The five apps and their locations are fixed in the code.
- It only works on Windows.
- If an app isn't installed, there's no helpful message.

## What I'd do next

Move the list of apps into a settings file, so anyone can choose their own buttons without editing code.
