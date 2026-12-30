### Project 1: Generative Drawing Machine, Installed

Using p5\*js, create a drawing machine. We are drawing on the legacy of artists working in the branch of creative coding called generative art, including artists such as Vera Molnar, Casey Reas, Joan Truckenbrod, Rafael Rozendaal, and Zach Lieberman.

Your drawing machine is a _compositional system_ built using the foundational technical elements of this semester.

_For loops_ are a fundamental structure of create code that allow us to repeat a process like drawing a shape, but vary its position or color. We do this by using the structuring variable inside the for loop inside of drawing functions like `rect()` or `fill()`. A standard and reliable way to use a for loop is to nest one for loop inside another to create a grid of shapes. This provides you with a regular structure into which you will introduce variation.

_Global variables_ are declared variables at the top of your sketch which allow you to tune your drawing machine. Think of this like your artist control panel. These variables must be integrated into your code in the draw loop to create significant and meaningful visual changes in how your drawing machine operates. `noiseScale` will control the effect of the `noise()` function. `spacing` may control the distance in pixels between each shape. `numShapes` may control the number of shapes in each row and column of a nested for loop drawing a grid. `sizeMin` and `sizeMax` might work together with the random variable to assign different size values to a shape with a range (e.g. `let w = random(sizeMin,sizeMax); circle(x,y,w);`).

_Randomness_ will use the `random()` and/or `noise()` function to introduce non-linear or unexpected variation into how your shapes are drawn. You may randomize the color palette by declaring a variable `let r = random(100,150)` and using that as the red value in fill (e.g. `fill(r,100,0)`). You may offset the x position of each shape in your grid by declaring a variable `let xOffset = random(-10,10)` and adding that to the x position of each shape your drawing machine draws (e.g. `circle(x+xOffset,y,w)`).

Once you've gotten your drawing machine up and running, tune your drawing machine by experimenting with the global variables you've created. You may be inspired to go back and add other elements to your machine.

Ultimately, you will choose three images your drawing machine has created. Use `randomSeed()` and/or `noiseSeed()` to "lock in" each one. The idea here is to challenge yourself to make more and more discerning artistic decisions. Then install the images in your New Art City room.

#### requirements

- use at least one `for loop`. Some A-level projects may use only one, but it's very likely you will need to use two or more `for loop`s, nested or otherwise.
- use at least 4 global variables that can be changed to influence the outcome of your generative drawing machine
- each image must be static. Use `noLoop()`. In other words, no animation.
- use `random()` and/or `noise()`
- use `randomSeed()` or `noiseSeed()` and select three final images from the same machine
- install the images in your New Art City room: at least one hung as an image and at least one wrapped onto a 3D form
- you are present for critique, explain your code line by line, and participate in others' critique
- no WEBGL or 3D.

#### submission

Post these to the Project 1 discussion in Canvas:

- your p5.js URL
- your three exported images. Use `save()` at the very bottom of your draw loop. *Note, if you use save without `noLoop()`, p5 will try to export images every frame of video!*
- the link to your New Art City room
- your change note
