# Easy vs hard

An honest account of making **Pith**: what came easily, what fought back, what was thrown away, and
what you should not take on trust.

## The three things to know first

1. **Nobody has held it yet.** It was built and tested on a computer with no graphics card, no
   speakers and no touch screen. Robots have played every fruit to the end many times, and I checked that
   mouse and finger input both work, but no human hand has felt the peel and no ear has heard the band.
   Those are the two things you asked to be best at, so they are the two things to judge yourself.
2. **Peeling is not a brand-new idea in the world.** It is new for *you*, which is what you asked for.
   A late search found small peeling games (Perfect Peel, One Peel, Peel Frenzy) and two that peel
   planets (Peel Everything, Peel the Earth). I only read their descriptions; I have not played them.
   What I have not seen in any of those descriptions: the path you cut becoming a tune, the peel
   coming alive, its true flat shape, and a different law of nature on each fruit. I searched after
   building, not before. I should have done it the other way round.
3. **"An hour of discovering" is an estimate.** A robot that goes straight through all 13 fruit needs
   about seven and a half minutes of cutting. My guess for a person is 20 to 30 minutes to the ending, and 60 to 90 to
   find most of the 42 stickers. No person has been timed.

## What came easily

- **Choosing.** Three sketches were made: peeling a world, bowing a metal plate until sand jumps into
  figures, and yanking a tablecloth. The peel was the one that was still interesting with no goal,
  no score and no sound.
- **The first curl.** A strip lifting and rolling back over itself looked good in the very first sketch.
- **The true shape.** Peel a ball in one spiral and press the peel flat, and you do not get a circle or a
  zigzag: you get a double spiral. That is real geometry, and it has been written up properly
  (Bartholdi and Henriques, *Orange Peels and Fresnel Integrals*, 2012,
  [arXiv 1202.3033](https://arxiv.org/abs/1202.3033)). The game does the sum for whatever wobbly path
  you cut, so every pressed peel in the book is the shape a real one would be.
- **The ideas for fruit.** Once cutting worked, "what if it grows back", "what if there are two", "what
  if you are inside" each took a small amount of code. Good sign for the idea.
- **The names and the jokes.**

## What fought back

- **The whole world was back to front.** For most of the build, every fruit was being drawn as its own
  mirror image, and I did not notice because nothing on a made-up planet has a right way round. It came
  out when I printed the word "Pith" on the first fruit and it read backwards. The fix touched
  every part that draws skin.
- **Being inside the night.** The last fruit is peeled from within. The ribbon crumpled into a ball in
  front of your face, then turned enormous when it left. It needed its own way of carrying the strip and a
  hand-off between two cameras.
- **The final crumbs.** A fruit you have finished except for a speck you cannot see is the most annoying
  thing a game like this can do. It happened on the dark fruit, then on the spinning one, then on
  random fruit that were both spinning and slippery. Now tiny leftovers pop off by themselves, and
  if you have been hunting for the last bit for a few seconds the fruit lets go of it.
- **Carousel.** The skin turns in bands while you cut it. Hairlines appeared between bands because the
  strip remembered where the skin *was*. Each piece of ribbon now remembers its own angle.
- **Waiting.** Every ribbon used to sing its whole song. Charming twice, unbearable by the tenth: in
  one test a clumsy robot spent 40 of its 74 seconds waiting. Now only a properly long ribbon gets the
  full song, small ones chirp, and a press skips it.
- **Making music from a hand.** Up is higher, faster is busier, and every note is nudged on to the
  chord the band is playing, so it should be hard to make it sound wrong. "Should" is the honest word.
- **I broke the best moment near the end and almost shipped it.** While making the songs shorter I gave the
  note limit a name the ribbon was already using for something else. Every ribbon came off scrambled, with spikes.
  All the robots still said "finished, no errors", because the robots do not look. I only saw it when I filmed the
  trailer. If you take one lesson from this page, take that one: passing tests are not the same as looking.
- **The moon.** The surprise after the ending first looked like a slice of a log.

## Ideas thrown out, and why

| Idea | What your hands do | Why not |
|---|---|---|
| **Bow a metal plate** until sand leaps into figures | rub the edge, hunt for a note | Sketched and played. Beautiful when the figure lands, but finding it is a hunt with one answer, and then it is over |
| **Yank the tablecloth** from under absurd things (then the sea from under a fleet) | one flick | Sketched and played. A wonderful single second. The second second is resetting the table |
| Steer a flock of 5,000 starlings as if it were ink | sweep | Too near a finger trailed through the paper-boat river |
| Skip a stone across impossible seas | tap in rhythm | It is a runner, like the marathon and the slopes |
| Unpick a knitted world, stitch by stitch | pull a thread | Lovely, but Unravel, Yoshi and Kirby live here |
| Dip wire shapes in soap and stretch the film | dip and pull | Gorgeous for a minute, no reason for minute two |
| Marbled ink: comb it, lift the print | comb | A toy. Nothing can go wrong, so nothing can go right |
| Zip any two edges of the world together | zip | Superb noise, but nobody would understand it in thirty seconds |
| Kendama with a planet on the string | swing and catch | Takes days to feel good. The first minute is failure |
| Turn junk until its shadow is a picture | rotate | Shadowmatic did it properly |
| Mend broken pots with gold | fit pieces | A jigsaw, and it slides into the mystical game you made |
| You are the Moon; drag the tide | pull | The sea on a phone would look cheap or run hot |
| Fold the page so far things touch | fold | Paper Trail |
| Sing at glass until it breaks | hold a pitch | Needs a microphone and a brave player |
| Cut a giant's hair | snip | One joke |
| Hollow a mountain with sound in the dark | clap, listen | Becomes a maze you walk through |
| Pick locks by ear | nudge, listen | Every version is the same lock |
| Record yourself, then dance with your own echoes | repeat | A logic puzzle in disguise |
| Blow and spin hot glass | turn and puff | Pretty, but the goal is "match this vase" |
| Pull one brick, everything falls | tap | Jenga |
| Stretch and pop a bubble that holds a memory | pinch | A sad story wearing a toy |

Left out of Pith on purpose: a timer, a score, a "game over", lives, and coins. A bad cut costs you nothing but
the long ribbon you might have had, and that turned out to be enough.

## Do not trust this in a real product

- **Saving is only in the browser.** Clear your browsing data, or open the page on another device, and the
  orchard is gone. There is no account and no backup.
- **The stickers can be cheated** by anyone who opens the browser's tools. Fine for a toy, not for prizes.
- **The robots are not people.** They found the fruit nobody could finish. They cannot find
  "I did not understand" or "I got bored".
- **It is not usable without sight.** It can be steered with the arrow keys and the shake can be turned
  off, but it has no spoken description, and the dark fruit depends on seeing a small pool of light.
- **The page needs WebGL 2**, which any phone or laptop browser from recent years has. Older ones get a polite
  note and no game.
- **There is no safety net.** The test robots live in the game, but nothing runs them by itself when somebody
  changes the code, and as above, they would not notice something ugly.

## Numbers I could not check

| Claim | How sure |
|---|---|
| Runs smoothly on a normal laptop or phone | **Not measured.** The game's own sums take under 1 ms of a typical frame here and about 2 to 9 ms on a busy one, against 16 available. The drawing could not be timed without a graphics card. If the machine falls behind, the picture gets softer to keep it moving |
| Battery and heat on a phone | Not measured |
| The music sounds good | **Not heard.** I checked that all 18 pieces play and that none is distorted by being too loud. The notes are steered on to the chords by the rules, but nobody has listened to the result |
| Vibration feels right on Android | Not felt. iPhones do not allow web pages to vibrate at all |
| 20 to 30 minutes to the ending, 60 to 90 for most stickers | A guess, see above |
| Every fruit can be done in one ribbon | Checked: a robot managed it on every fruit on the tree. On the hardest (Cobble) only 9 of 49 different starts worked |
| Random windfalls can always be finished | A clumsy robot played 55 different ones. Two spinning ones never ended, which is now fixed, and both finish. Spinning ones are still the slowest, at up to 77 seconds. With endless fruit, I cannot promise there is no bad one |
| "Longer than a blue whale" and friends in the book | Rounded, commonly quoted lengths that I did not look up. The fruit are assumed to be about the size of an orange |
| First load is about 6 MB | Measured on disk: most of it is recorded instruments |
