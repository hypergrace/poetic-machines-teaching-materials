---
layout: tutorial.njk
templateEngineOverride: njk,md
weekNum: 0
title: AI Ethics Module
---

# Who wrote this?

You can now ask an AI tool for a sketch and have one in seconds. So why learn to code by hand?

In this course, code is a material, the way paint or clay is. You learn a material by handling it. When a loop does something you didn't expect, that surprise is often where the work begins. If a tool skips that moment for you, you get an image, but you don't get the understanding that lets you make the next one.

There are other questions too. AI coding tools learned from code that people wrote and shared, and most of those people were never asked. In 2022, programmers sued GitHub, Microsoft and OpenAI over this. In September 2026 an appeals court ruled against them on one claim, about removed copyright information. It left open whether removing that information to prepare training data breaks the law. Running these tools also uses energy.

The people who make p5.js have thought about this. They let contributors use AI to explain code or suggest ways to debug it. They don't accept large blocks of AI-written code, or code the contributor doesn't understand. Our class follows a similar line. The course policy is on the [syllabus](/uic/art151/syllabus/).

## Read

- [p5.js AI usage policy](https://github.com/processing/p5.js/blob/main/AI_USAGE_POLICY.md), about 5 minutes
- Winnie Soon and Geoff Cox, ["Machine unlearning"](https://hackmd.io/@aesthetic-programming/BkXxIncXK), chapter 10 of *Aesthetic Programming*, the opening section

## Exercise: explain this sketch

An AI tool wrote the sketch below for a request like "circles that drift and bounce off the edges". You don't need an AI account for this exercise.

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

Copy it into the [p5.js web editor](https://editor.p5js.org/) and let it run for a full minute. Then write three or four sentences in Canvas:

1. What happens over time? Does it match the request?
2. Which line can you explain? Which line can't you explain yet?
3. If you handed this in, what could you honestly say you made?
