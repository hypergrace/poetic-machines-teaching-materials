### Project 2: Animated Tableau in Space

We are now composing in time, and for a place in your New Art City room. Using p5\*js, use the canvas to create an animated artwork. You may make a gamelike animation, a sketch of a scene of an animated narrative, or a moving composition that continues in the aesthetic of generative art.

#### Narrative "Tableau"

When we hear the word "animation", we might think of a scene with a background and foreground which either plays automatically (more scene or narrative adjacent) or is activated by interactivity (more game like).

You should not aim to create an entire narrative or playable game with win and lose conditions. This is what is meant by "tableau". Aim instead to create something that gestures towards that: in the case of the narrative scene, maybe you are setting the scene just before the story starts. In the case of the interactive element, you may aim to have a convincing and satisfying interactive behavior that moves a character along.

#### Generative Art Moving "Tableau"

You may elect to continue working in a more geometric and visually abstract fashion as we saw in the first project, except this time your work will require motion. This time you should _not_ use noLoop() as we want for your composition to change over time. In this approach, you may use any and all of the techniques described above to create movement, including interactivity, changing variables linearly (+,-, for example), animation loops, LFOs, sine wave or circular movement, translate, rotate, etc. The difference is primarily that you are not trying to render a scene, but working with shapes (or images!) to create a more abstract visual.

In our tutorials, we have seen two different ways of approaching animation and movement in p5. Many of you will find it convenient to choose one or the other, but both approaches can be combined in interesting ways as well.

#### Requirements

- your sketch must be animated: do not use `noLoop()`
- choose a narrative, game-like or generative moving tableau
- use at least three techniques from Module 1 and at least three from Module 2 (reviewed below)
- export a loop with `saveGif()` and install it in your room
- add at least one object you scanned in Polycam, chosen because it belongs in the tableau
- you are present for critique, explain your code line by line, and participate in others' critique

#### Submission

Submit a short proposal first. Then post these to the Project 2 discussion in Canvas:

- your p5.js URL
- the link to your New Art City room
- a 15 to 30 second screen recording that shows any interactivity the loop can't
- your change note

In both cases, you should aim to use coding elements which support your artistic vision, integrating elements from this module with the previous module. You do not need to use all of these, but you will likely use three or four from each module. What I am most interested in is that you have created a compelling animated sketch that evidences two weeks of work. As a review:

#### Module 1: Generative art

- variables (in both local and global scope)
- simple 2D shapes
- complex shapes with `beginShape()`, `endShape()`, and `vertex()`
- for loops
  -- index style (where the for loop variable increments by one)
  -- drawing element style (where the for loop variable increments by some amount that is useful to a drawing operation)
- nested for loops
- `random()`
- `noise()`
- `if/else` conditional statements

#### Module 2: Animation and Movement

- changing variables with `+=`, `++`, etc.
- using `noise()` with `frameCount` to fluidly change the output
- opacity/transparency (either in background or stroke/fill to create different effects)
- images
  -- textured images with `tint()` and `filter()`
  -- sprite animations or characters
- transformations
  -- `translate()`
  -- `rotate()`
  -- `scale()`
- sinusoidal movement
  -- drawing in a circular fashion with `sin()` and `cos()`
  -- drawing in a spiral fashion with `sin()` and `cos()` and a changing radius
  -- moving elements in a sine wave fashion with `sin()` and a changing angle input
- easing
  -- smooth changes in position to create a more naturalistic movement (e.g. `let easing = 0.01; let x = 100; let targetX = 200; let dx= targetX - x; x += dx * easing;`)
- animation loops
  -- if/else loops (e.g. loop from 0 to 255 and back `let x = 0; x++; if (x>255){x=0;}`)
  -- if/else loops with "bounce" (e.g. 0->255->0);
- "LFO" (low frequency oscillator) modulation of animation loops (a slower loop that modifies the speed of the first loop)
- interactivity
  -- from keyboard input (`key()`, `function keyPressed()`)
  -- from mouse input (`mouseX`,`mouseY`, `function mousePressed()`)
