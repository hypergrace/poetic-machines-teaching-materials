---
layout: tutorial.njk
templateEngineOverride: njk,md
weekNum: 0
title: AI Ethics Module
---

# AI Ethics

The course policy for AI use is on the [syllabus](/uic/art151/syllabus/). In short, you can't use AI to generate your code. It constitutes plagiarism and academic dishonesty and you could fail the class and/or face academic probation or other disciplinary action from the University level.

Rather than just tell you that, I want to share with you why using AI to write your code doesn't meet the learning objectives of the course and to discuss AI ethics in the context of creative coding and software beyond the course.

## Code as Material

You can now ask an AI tool for a sketch and have one in seconds. So why learn to code by hand?

In this course, we treat code as an artistic material. A painter works with paint, and may even make their own pigments in order to better control and understanding of their craft. You learn material by handling it. When a `for loop` does something you didn't expect, that surprise is often a jumping off point for the creative work.

Creative coding is an experimental practice. Many artists working in creative code do not begin with a clear conception of a visual they wish to produce. Instead, they are surprise junkies -- they start with simple structures and gradually introduce randomness, tweaks, and variations until they encounter a compositional component they wish to experiment further with. The process of composing with code is literally part of the craft itself. If you let a tool skip ahead, you get an image, but you will have gained no understanding about the code as material.

Beyond the learning requirements of this course, there are ethical questions about the use of AI. Although developing arguments for and against the use of AI tools in creative coding is beyond the scope of this course, it is important to know that it is a contentious subject being hotly debated.

AI coding tools learned from code that people wrote and shared, and most of those people were never asked. [In 2022](https://en.wikipedia.org/wiki/Doe_v._GitHub,_Microsoft,_and_OpenAI), programmers sued GitHub, Microsoft and OpenAI over this. In September 2026 an appeals court ruled against them on one claim, about removed copyright information. It left open whether removing that information to prepare training data breaks the law. Running these tools also uses energy.

The people who make p5.js, the main software we will use this semester, have thought about this. P5.js is an [_open-source project_](https://en.wikipedia.org/wiki/Open-source_software) which means anyone can submit changes to the software. They let contributors use AI to explain code or suggest ways to debug it. The maintainers of that software don't accept large blocks of AI-written code, or code the contributor doesn't understand.

## Read

- [p5.js AI usage policy](https://github.com/processing/p5.js/blob/main/AI_USAGE_POLICY.md), about 5 minutes
- Winnie Soon and Geoff Cox, ["Machine unlearning"](https://aesthetic-programming.net/pages/10-machine-unlearning.html), chapter 10 of _Aesthetic Programming_, the opening section
- The course's AI policy on the [syllabus](/uic/art151/syllabus/).

## Exercise: explain this sketch

An AI tool wrote the sketch below for a request like "circles that drift and bounce off the edges". You don't need an AI account for this exercise.

<!-- prettier-ignore-start -->
{% p5codeonly %}
let circles = [];

function setup() {
  createCanvas(400, 400);
  for (let i = 0; i < 100; i++) {
    circles.push({
      x: random(width), y: random(height), r: random(5, 20),
      dx: random(-1, 1), dy: random(-1, 1)
    });
  }
}

function draw() {
  background(20, 30, 60);
  noStroke();
  fill(180, 210, 255, 120);
  for (let c of circles) {
    c.x += c.dx;
    c.y += c.dy;
    if (c.x < 0 || c.x > width) c.dx *= -1;
    if (c.y < 0 || c.y > height) c.dx *= -1;
    circle(c.x, c.y, c.r);
  }
}
{% endp5codeonly %}
<!-- prettier-ignore-end -->

Copy it into the [p5.js web editor](https://editor.p5js.org/) and let it run for a full minute. Then write three or four sentences in Canvas:

1. What happens over time? Does it match the request?
2. Which line can you explain? Which line can't you explain yet?
3. If you handed this in, what could you honestly say you made?
4. How would you describe the understanding you have gained through this process?

For the first part of this class, we will learn to build systems like the one above (although potentially much more visually interesting!). We will see how the process of coding itself is one in which expressive potentials are revealed to us. We will grow our artistic sensibilities and visual discernment by working with these potentials in an experimental fashion.

## Conclusion: Ethics as a how, when, and why?

In our [Computational Dialogues](/uic/art151/computational-dialogues/) assignment after Project 1, we will compare and contrast the back and forth experimentation of p5.js with a prompting software. We can ask open questions about what these technologies are good at doing, and when may be appropriate to use them.

AI tools are becoming increasingly widespread. Many creative coding artists use AI tools critically to investigate how they work and what they say about our world. Others use them to speed up their process and work at scales they were unable to before. Some have rigorous ethical understandings of their use of this tool; others do not. The question of ethics can be understood as a question of how, when, and why. If you continue your journey with creative code, you will certainly have an opportunity to find where you stand on AI tools in your own practice.
