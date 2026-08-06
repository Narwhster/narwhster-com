---
type: "post"
title: "Ultimate Minecraft Telepathy"
description: "A Minecraft telepathy game with team-based and competitive modes, hidden blocks, lock-ins, anti-repeat protection, and score tracking."
pubDate: "2025-12-11"
heroImage: "../../../assets/post-images/ultimate-minecraft-telepathy/cover.png"
tilt: -6
---

To download this game—and read exactly the same information on a different website—head over to my [Patreon](https://www.patreon.com/posts/ultimate-144936499).

Welcome to **Ultimate Minecraft Telepathy**! This is a game inspired by the improvised telepathy game, with extra features and modes for both team-based and competitive play.

To learn about the different modes, right-click the different signs inside the map.

## Installation

To get started, you will need:

- Minecraft 1.21.10
- A Spigot server ([PaperMC is recommended](https://papermc.io/downloads/paper))
- The plugin file: `UltimateMCTelepathy-1.0-SNAPSHOT.jar`
- The world zip file: `UltimateMCTelepathy.zip`
- The [ProtocolLib plugin](https://www.spigotmc.org/resources/protocollib.1997), version 5.4.0 or higher

To set everything up:

1. Extract the world zip file into the same directory as the PaperMC server jar.
2. Place both the ProtocolLib plugin and the UltimateMCTelepathy plugin in your server's `plugins` directory.
3. Enjoy!

> The default world used by the game is `UltimateMCTelepathy`, so it will not override or interact with any other worlds on your server. It is still recommended to use the plugin on a separate server to avoid world corruption or creative-mode exploitation. In other words, it might not be SMP-friendly.

## Features

### Block Hider

No more accidentally showing your block to the other players! The game automatically hides all held blocks and placed blocks.

### Lock In

Changed your mind? No worries! You can change the block you chose any time before the timer runs out, or until you lock your block in using the lock-in key item.

### Anti-Repeat Protection

The game automatically prevents players from using blocks that have been used in previous rounds.

### Timers and Scoreboard

The game automatically tracks the time so everyone's answers stay in sync, as well as the score so you can see how well you did.

## Commands

### `/timer <set|add|pause|default> [time]`

Use this command to control the timer:

- `set` and `add` change the current time left on the timer using the time specified in seconds.
- `pause` pauses or unpauses the timer.
- `default` changes the default round duration if you want to make it shorter or longer.

### `/maxrounds [count]`

Use this command to set the maximum number of rounds for Minecraft Telepathy. This can be useful for more difficult modes, and it can be used mid-game as well.

Once the maximum number of rounds has been reached, the game ends even if all the players have not placed the same block. The default value is 50.

## Using Your Own Map

No problem! Set `custom_map_enabled` to `false` in the plugin's config, located in the `plugins/UltimateMCTelepathy` folder.

If you want to use a screen, use `/setscreen` and specify the screen number—there are two screens used in the game—as well as a `16x16x1` area to use for the screen.

When you're ready to play, make sure all players are standing on their starting platform. Then run `/telepathy`, specifying the mode you want to play and the participating players.
