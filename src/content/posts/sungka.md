---
title: "I made Gemini 4 Neon and Claude Opus 5.5 recreate sungka"
description: "I had two AI models rebuild sungka, the Filipino game I grew up playing, and compared how they did."
pubDate: 2026-12-14
image: /images/sungka/preview.png
imageAlt: "The final version of the sungka game"
---

For a little over a year, I have been traveling around Latin America.

It’s been a fun adventure, and coming from the Philippines, it’s been fascinating to come across vaguely familiar things that remind me of home.

When I’m out, I see faces that give me the feeling I’m just walking the streets of Manila. My Spanish isn’t great yet, but I recognize a lot of the words from my local languages. When I start to miss familiar food, I can get rice meals or Chinese food.

Unfortunately, not everything has an easy substitute. For example, I’ve recently missed playing sungka.

## Sungka

Sungka is a traditional Filipino game, a cousin of mancala. You play with a long, wooden board filled with cowrie shells.

<figure>
  <img src="/images/sungka/01.png" alt="A sungka board" />
  <figcaption>A sungka board</figcaption>
</figure>

My cousin and I used to play it a lot as kids. Her family had an old board, and in place of shells, we’d use pebbles we gathered from the yard. Racing to pick up 49 pieces for your side of the board was actually part of the fun. Afterwards, we set up and played the game from her living room floor.

I wanted to play it again, but the problem is that I don’t have a board. I haven’t seen one in the places I visited. So I had the idea to make AI build the game for me.

## The setup

I used [Agent Duel](https://github.com/bottomless/agent-duel), where you give two AI models the same prompt and they build side by side. Both sides stay anonymous, so I didn’t know the model identity until I voted.

Among 11 AI agents, the app shows Opus 5.5 has been my top pick so far. And with Gemini 4 Neon’s recent release, I wanted to see how the two models compared.

## Round 1: Gemini 4 Neon built a more fun v1

I kept the first prompt simple:

<figure>
  <img src="/images/sungka/02.png" alt="Round 1’s prompt: build the game" />
  <figcaption>Round 1’s prompt: build the game</figcaption>
</figure>

I honestly didn’t expect much. In my mind, sungka is this obscure little-known game because I rarely saw the board anywhere other than my cousin’s house. I thought the models might get the basic idea, but that I’d need to address multiple follow-up questions to clarify how it works.

Both models surprised me by building a board that looked similar to the one I used to play with. They also got most of the rules right.

I got so absorbed that I played with both of their versions for a while, until I reluctantly pulled myself away to finish “testing” and continue building.

Even so, I already had a clear favorite early on. Neon’s board felt cleaner, its animations and sound effects were more satisfying, and the transitions felt more fluid. It also had accessible Undo and Skip buttons, and could toggle move hints that tell you how each decision is going to land.

<figure>
  <img src="/images/sungka/03.png" alt="Neon’s board" />
  <figcaption>Neon’s board</figcaption>
</figure>

Meanwhile, Opus’s board felt clunkier. I didn’t like the board design as much, and it generally had a more cartoonish feel.

It also made up a rule where the last shell you drop to an empty house always gets saved to your ulo, even when the house on the opposite side was empty. This doesn’t match how we played the game.

That said, it did add a coin toss to determine which player made the first move. It was a nice touch that Neon’s version didn’t have, though I didn’t like that the coin toss happened offscreen.

<figure>
  <img src="/images/sungka/04.png" alt="Opus’s main menu" />
  <figcaption>Opus’s main menu</figcaption>
</figure>

<figure>
  <img src="/images/sungka/05.png" alt="Opus’s board" />
  <figcaption>Opus’s board</figcaption>
</figure>

## Round 2: Claude Opus 5.5 built better rules

Different households followed varying rules. For my game, I wanted the experience to be close to how we played it when we were kids:

- **The first move should be fair:** The real game starts with the two players moving at the same time. So a big part of the game is trying to gain early advantage by moving faster than the other player. Unfortunately, it doesn’t really make sense to add this race when going against a computer. Neon’s first round version made me always take the first move. To add an element of fairness, I took inspiration from Opus’s coin toss.
- **One player’s vacant houses should end the round:** When it’s a player’s turn and all of their houses are empty, the round ends and the other player gets to keep all the shells left in their houses.
- **The previous round’s winner should get the first turn in the next round:** Along with losing houses, this stacks the odds against the first round’s loser. This way, the game will more likely end faster. It also makes it a sweeter victory if you manage to win the game despite losing the first round.

<figure>
  <img src="/images/sungka/06.png" alt="Second prompt: fix the rules" />
  <figcaption>Second prompt: fix the rules</figcaption>
</figure>

Because I chose Neon during the first battle, its output was saved to my project. Starting a second battle built on top of its earlier work, and made the two agents anonymous again so I had to vote without knowing which model built each side.

This time around, I was happier with Opus’s results.

- **Coin toss**
  - After Neon’s coin toss, you see a message stating the winner, along with a “Start Game” button. The problem is that this message disappears out of view and the game starts before you can even click the button.
  - Opus’s coin toss looked the same, but waited for you to click the button before starting the game.
- **Ending the round**
  - When it’s a player’s turn and all their houses are empty, the round should end. Opus implemented this correctly.
  - In Neon’s version, the winning player still had to click one of their houses as if to make a move, only for the round to abruptly close immediately after the click. This made it feel like the game glitched.

<figure>
  <img src="/images/sungka/07.png" alt="Opus’s coin toss" />
  <figcaption>Opus’s coin toss</figcaption>
</figure>

<figure>
  <img src="/images/sungka/08.png" alt="Neon’s coin toss" />
  <figcaption>Neon’s coin toss</figcaption>
</figure>

## Round 3: Claude Opus 5.5 fixed an issue I didn’t flag

While testing the new version, I noticed that the board would expand the first time a shell landed on an ulo. I also noticed a grammar error (the screen would say “Now You’s turn” after computer finished its turn).

<figure>
  <img src="/images/sungka/09.png" alt="Grammar error: “Now You’s turn”" />
  <figcaption>Grammar error: “Now You’s turn”</figcaption>
</figure>

The two agents addressed my issue correctly and implemented similar fixes. Opus went further by fixing a similar grammar error I didn’t specifically flag.

To be fair, Neon followed my instructions exactly. But I appreciated that Opus found and fixed another place which had the same problem so I wouldn’t run into it later.

<figure>
  <img src="/images/sungka/10.png" alt="Opus also updated “Computer (Medium)’s turn” to the cleaner “It’s Computer’s turn”" />
  <figcaption>Opus also updated “Computer (Medium)’s turn” to the cleaner “It’s Computer’s turn”</figcaption>
</figure>

## Round 4: Claude Opus 5.5 built a better mobile version

I decided to step away from the game and take a break. But while eating out and waiting for my pulpo a la diabla, I pulled my phone out to play it again.

That’s when I noticed that the mobile version needed ***a lot*** of work. The headers took up so much space, the board kept its horizontal orientation so the cramped houses made it harder to tap the correct slot, and the move hints could no longer work because you can’t hover on a phone. These things bothered me so much I didn’t want to keep playing.

<figure>
  <img src="/images/sungka/11.png" alt="Round 3 version on my phone" />
  <figcaption>Round 3 version on my phone</figcaption>
</figure>

Once I got back to my computer, I started a 4th round with the following requests:

- Fix the phone screen layout without changing the desktop version.
  - Collapse the header to make more room for the board
  - Rotate the board so it’s more interactive on horizontal screens
  - Make it clearer which side of the board is mine
  - Make the move hints work

Opus made the more playable version from these prompts.

- Opus made the entire board fit on screen for all screen sizes, while Neon’s board got cut off so you had to swipe to see the bottom of the board. I gave Neon a chance to fix this by following up to say I wanted the entire board to always fit on all screen sizes. Even then, its version wasn’t quite as clean as Opus’s.
- Opus cleaned up and collapsed the header more presentably, while Neon’s version felt messier and less cohesive.
- Neon’s version had a visual bug where the top house’s move hints would get hidden under the ulo.

<figure class="pair">
  <div>
    <img src="/images/sungka/12.png" alt="Neon’s (left) and Opus’s (right) boards" />
    <img src="/images/sungka/13.png" alt="Neon’s (left) and Opus’s (right) boards" />
  </div>
  <figcaption>Neon’s (left) and Opus’s (right) boards</figcaption>
</figure>

At this point, it was already clear that I preferred Opus’s board more and it was better at fixing issues. I was also getting annoyed that Neon was always taking more time, so I turned to Opus directly and asked it for a few final polishes: make the board’s lettering upright and fix some labels that were getting covered up.

## Conclusion

In the end, I got a game that the two models built together.

Neon created a well-designed version of a game I thought was obscure, all from a basic prompt. Then Opus expanded on its work with its subsequent enhancements and making it playable on my phone.

Now when I get a wave of homesickness, I can easily reach for a game that would let me relive my childhood memories. If you also grew up playing sungka and miss it, or just want to try it out, you can [play the final version here](https://jennetadeo.com/sungka/).
