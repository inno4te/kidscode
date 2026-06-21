/* =================================================================
   TEAM21 ACADEMY — LESSONS: SCRATCH & BLOCKLY (Deep Edition)
   ================================================================= */

T21.lessons = T21.lessons || {};

T21.lessons.scratch = {
  title: 'Scratch Adventures', banner: 'scratch',
  subtitle: 'Your first steps into coding — drag, drop, and create!',
  steps: [
    {
      h: '🐱 Welcome to Scratch!',
      p: `Scratch is like digital LEGO for code! You snap colourful blocks together to make sprites (characters) move, talk, jump, and do amazing things — no typing needed at all. It's used by over <strong>100 million kids</strong> around the world.
      <br><br>
      Every Scratch project has 3 main parts: the <strong>Stage</strong> (where the action happens), <strong>Sprites</strong> (the characters/objects), and the <strong>Block Palette</strong> (where you find all your coding pieces, organised by colour and category).`,
      code: null, visual: '🐱 ← This is a Sprite (your character!)\n\n[🏴 when flag clicked]  ← START trigger\n[move (10) steps]       ← ACTION block\n[say "Hello!" for 2s]   ← SPEECH block\n\nSnap blocks together like puzzle pieces!',
      fact: 'Scratch was created at MIT (Massachusetts Institute of Technology) and is completely free. The most-viewed project ever was made by a 12-year-old!',
      history: 'scratch_mit',
      quiz: { q: 'What are the characters in Scratch called?', opts: ['Pixels','Sprites','Blocks','Icons'], ans: 1 },
      challenge: { t: 'Try It!', d: 'Go to scratch.mit.edu, create a project, and make the cat say "Hello, World!" for 2 seconds when the green flag is clicked.' },
    },
    {
      h: '🔄 Loops — Repeat Without Retyping',
      p: `A loop makes something happen over and over automatically. The <strong>forever</strong> loop keeps going until you press stop. The <strong>repeat 10</strong> loop runs exactly 10 times. Loops are one of the most powerful ideas in ALL of coding!`,
      code: 'when 🏴 clicked\nforever\n  move (10) steps\n  if on edge, bounce\nend',
      fact: 'When you scroll through Instagram or TikTok, a loop is running in the background checking for new posts every few seconds — millions of times a day!',
      history: null,
      quiz: { q: 'Which loop runs until you press stop?', opts: ['Repeat 10','When clicked','Forever loop','Wait block'], ans: 2 },
      challenge: { t: 'Bouncing Ball!', d: 'Make a sprite bounce back and forth across the screen using "forever" + "if on edge, bounce". Add "turn 15 degrees" inside too!' },
    },
    {
      h: '🤔 Sensing & If Blocks — Making Decisions',
      p: `Scratch sprites can <strong>sense</strong> their world: "Are you touching the edge?" "Is the spacebar pressed?" "Are you touching another sprite?" The <strong>if</strong> block lets your sprite react differently depending on the answer — this is how you build games where things actually respond to the player!`,
      code: 'when 🏴 clicked\nforever\n  if <touching [Enemy ▾]?> then\n    say [Ouch!] for (1) seconds\n    change [Lives ▾] by (-1)\n  end\nend',
      fact: 'Every video game ever made — from Pac-Man to Fortnite — is built from thousands of "if this happens, then do that" checks, running many times per second. You\'re learning the exact same core idea professional game developers use!',
      history: null,
      quiz: { q: 'What does the "if touching [Enemy]?" block let a sprite do?', opts: ['Change its costume randomly','Check a condition and react only when it\'s true','Always move forward','Play a sound every second'], ans: 1 },
      challenge: { t: 'Danger Zone!', d: 'Add a second sprite as an "enemy." Use an if-touching block so your main sprite says "Ouch!" and changes colour briefly whenever it touches the enemy.' },
    },
    {
      h: '🔊 Sounds, Costumes & Animation',
      p: `Scratch sprites can have multiple <strong>costumes</strong> (outfits). Switch between them quickly inside a loop to create animation! Add sounds to make everything come alive. Try the "play sound meow" block!`,
      code: 'when 🏴 clicked\nplay sound [meow ▾] until done\nsay [Hello World! 🎉] for (2) seconds\nnext costume\nwait (0.2) seconds',
      fact: 'Animation is just pictures changing quickly. Movies show 24 pictures per second. You can animate in Scratch by switching costumes super fast!',
      history: null,
      quiz: { q: 'How do you animate a sprite in Scratch?', opts: ['Add more sprites','Switch costumes rapidly in a loop','Change the background','Use the pencil tool'], ans: 1 },
      challenge: { t: 'Animate It!', d: 'Find a sprite with multiple costumes (like a dancer). Use "switch costume to next" inside a "forever" loop with "wait 0.1 seconds". Watch it dance!' },
    },
    {
      h: '🎤 Broadcasting — Sprites Talking to Each Other',
      p: `<strong>Broadcast</strong> messages let one sprite send a signal that other sprites (or even the backdrop) can react to — without being directly connected. This is how complex projects with many sprites coordinate: a "Start Game" broadcast can simultaneously reset the score, hide a menu, and start an enemy moving — all triggered from one button click.`,
      code: 'when this sprite clicked:\n  broadcast [Start Game ▾]\n\n--- on a DIFFERENT sprite ---\nwhen I receive [Start Game ▾]\n  show\n  go to x: (0) y: (0)\n  forever\n    move (5) steps',
      fact: 'Broadcasting is conceptually identical to "events" in professional software — when you click "like" on a social media post, an event fires that updates a counter, plays an animation, and saves to a database, all triggered by one single action.',
      history: 'scratch_growth',
      quiz: { q: 'What is the main purpose of "broadcast" in Scratch?', opts: ['To delete a sprite','To let sprites send signals that other sprites can react to','To change the background colour','To save the project'], ans: 1 },
      challenge: { t: 'Coordinate Your Sprites!', d: 'Create a "Start" button sprite. When clicked, broadcast a "GO" message. Have 2 other sprites each react to receiving "GO" by starting to move in different directions.' },
    },
    {
      h: '🎯 Capstone: Build a Complete Mini-Story',
      p: `Time to combine sprites, costumes, sounds, loops, if-blocks, and broadcasts into one complete interactive story! This kind of project — with a beginning, a choice point, and an ending — is exactly the structure used in professional interactive fiction and educational software.`,
      code: 'when 🏴 clicked\nsay [Once upon a time...] for (2) seconds\nsay [A dragon appeared! What do you do?] for (2) seconds\nbroadcast [Show Choices ▾]\n\n--- Choice sprite ---\nwhen I receive [Show Choices ▾]\n  show\n  <player clicks "Fight" or "Run" sprite>\n  broadcast [Ending ▾]',
      fact: 'Branching interactive stories like this — where the player\'s choice changes what happens next — use the exact same broadcast-and-react structure found in professional video game dialogue systems and choose-your-own-adventure apps.',
      history: null,
      quiz: { q: 'What storytelling structure does this capstone project introduce?', opts: ['A single fixed ending for everyone','Branching choices that change what happens next','No story at all, just movement','A multiplication table'], ans: 1 },
      challenge: { t: 'Write Your Story!', d: 'Build a 3-scene story with at least one choice point using broadcasts (e.g. "Fight" vs "Run") that leads to two different endings. Add sound effects for dramatic moments!' },
    },
  ],
};

T21.lessons.scratch2 = {
  title: 'Scratch Game Design', banner: 'scratch',
  subtitle: 'Design full games with scoring, lives, and levels.',
  steps: [
    {
      h: '🎮 Plan Your Game First!',
      p: `Great games start with a design plan <strong>before</strong> you write a single line of code! Ask yourself: What is the goal? Who is the player character? What are the obstacles? How do you score? What makes it fun to play again?`,
      code: null, visual: 'GAME DESIGN DOCUMENT:\n━━━━━━━━━━━━━━━━━━━━\nName:     Space Dodge! 🚀\nGoal:     Survive as long as possible\nPlayer:   Rocket sprite\nEnemies:  Falling asteroids\nScore:    +10 every second\nLives:    3\nGame Over: All lives lost',
      fact: 'Professional game studios like Nintendo and Rockstar spend months designing games on paper before one line of code is written!',
      history: null,
      quiz: { q: 'What should you do BEFORE coding your game?', opts: ['Jump straight into Scratch','Plan the game design first','Find the coolest sounds first','Add lots of sprites first'], ans: 1 },
      challenge: { t: 'Design It!', d: 'On paper, sketch your game: name, goal, player character, enemies, scoring system, and how the game ends. Be creative!' },
    },
    {
      h: '📊 Variables — Track Score & Lives',
      p: `Variables are labelled boxes that store information which can change during the game. Create a <strong>Score</strong> variable that increases when the player does well. Create a <strong>Lives</strong> variable that goes down when they get hit.`,
      code: 'when 🏴 clicked\nset [Score ▾] to (0)\nset [Lives ▾] to (3)\n\n--- score increases ---\nwhen sprite clicked\n  change [Score ▾] by (10)\n  play sound [coin ▾]\n  say [+10! 🎉] for (1) seconds',
      fact: 'The world\'s first video game, Pong (1972), tracked only one variable — the ball\'s position. Modern games like Fortnite track millions of variables!',
      history: null,
      quiz: { q: 'What is a variable in Scratch?', opts: ['A type of sprite','A box that stores changing data','A sound block','A costume'], ans: 1 },
      challenge: { t: 'Score Counter!', d: 'Create a "Score" variable. Make it increase by 1 every second using "change Score by 1" inside "forever" + "wait 1 second". Watch it tick!' },
    },
    {
      h: '🕹️ Player Controls — Keyboard Movement',
      p: `Responsive controls are the heart of a fun game. Use the <strong>"when key pressed"</strong> event, or check <strong>"key pressed?"</strong> inside a forever loop for smoother, continuous movement. The second method feels much better — it responds the instant a key is held, instead of just once per press.`,
      code: 'when 🏴 clicked\nforever\n  if <key [right arrow ▾] pressed?> then\n    change x by (5)\n  end\n  if <key [left arrow ▾] pressed?> then\n    change x by (-5)\n  end\n  if <key [up arrow ▾] pressed?> then\n    change y by (5)\n  end\nend',
      fact: 'Checking "is the key pressed RIGHT NOW" inside a fast-running loop (rather than reacting only to a single key-press event) is exactly how professional games achieve that "instant, responsive" feeling — this is a genuine industry technique, not just a beginner trick!',
      history: null,
      quiz: { q: 'Why is checking "key pressed?" inside a forever loop usually better than "when key pressed"?', opts: ['It uses less memory','It gives smoother, continuous movement while the key is held down','It only works for arrow keys','There is no real difference'], ans: 1 },
      challenge: { t: '4-Direction Control!', d: 'Add the down arrow to the movement code above so your sprite can move freely in all 4 directions smoothly.' },
    },
    {
      h: '💥 Collision Detection & Enemy Spawning',
      p: `<strong>Collision detection</strong> — figuring out when two sprites touch — is at the core of almost every game genre: bumping into enemies, catching collectibles, landing on platforms. Combine this with <strong>cloning</strong> (making copies of a sprite on the fly) to spawn multiple enemies without manually placing each one.`,
      code: 'when 🏴 clicked\nforever\n  create clone of [myself ▾]\n  wait (pick random 1 to 3) seconds\nend\n\nwhen I start as a clone:\n  go to x: (pick random -200 to 200) y: (180)\n  repeat until <y position < -180>\n    change y by (-4)\n  end\n  delete this clone',
      fact: 'Cloning systems like this are how games handle hundreds of bullets, particles, or enemies on screen at once without a programmer manually creating each one — it\'s a real, scalable engineering pattern used in commercial games.',
      history: null,
      quiz: { q: 'What does "create clone of myself" let you do in Scratch?', opts: ['Delete the sprite permanently','Make a copy of the sprite that can run its own independent code','Change the sprite\'s colour','Save the project'], ans: 1 },
      challenge: { t: 'Falling Obstacles!', d: 'Use the cloning code above to make obstacles fall from the top of the screen at random x-positions, deleting themselves once they reach the bottom.' },
    },
    {
      h: '🏆 Levels & Difficulty Curves',
      p: `A <strong>difficulty curve</strong> is the way a game gradually gets harder as the player progresses — enemies appear faster, move quicker, or require more skill. Without this, games feel either boringly easy throughout, or impossibly hard from the start. Use your Score variable to trigger increasing challenge.`,
      code: 'when 🏴 clicked\nforever\n  if <[Score ▾] > (50)> then\n    set [Enemy Speed ▾] to (8)   <span class="cm">// was 4</span>\n  else\n    set [Enemy Speed ▾] to (4)\n  end\nend',
      fact: 'Game designers call this concept "dynamic difficulty adjustment." Some modern games even secretly make the game slightly easier if you\'re struggling, and harder if you\'re doing extremely well — all to keep the experience feeling "just right."',
      history: null,
      quiz: { q: 'What is a "difficulty curve" in game design?', opts: ['A type of joystick','The way a game gradually becomes more challenging as you progress','A graph showing player scores','A bug in the game'], ans: 1 },
      challenge: { t: 'Add a Level Up!', d: 'Using your Score variable, make enemies spawn twice as fast once Score passes 100. Show a "LEVEL UP!" message when this threshold is crossed.' },
    },
    {
      h: '🎯 Capstone: Build a Complete Survival Game',
      p: `Time to combine EVERYTHING: variables for score/lives, smooth keyboard controls, cloning for enemies, collision detection, and a difficulty curve — into one complete, playable survival game with a proper game-over screen.`,
      code: 'when 🏴 clicked\nset [Score ▾] to (0)\nset [Lives ▾] to (3)\nforever\n  change [Score ▾] by (1)\n  if <touching [Obstacle ▾]?> then\n    change [Lives ▾] by (-1)\n    if <[Lives ▾] = (0)> then\n      broadcast [Game Over ▾]\n      stop [this script ▾]\n    end\n  end\nend',
      fact: 'A complete game like this — with progression, risk, and a clear win/lose state — uses every single major concept from this course. You now understand the same building blocks used to create actual published Scratch games with millions of plays!',
      history: null,
      quiz: { q: 'In the capstone code, what happens when Lives reaches 0?', opts: ['The score resets to 0','It broadcasts "Game Over" and stops the script','Nothing happens','The sprite changes colour'], ans: 1 },
      challenge: { t: 'Finish the Game!', d: 'Add a "Game Over" backdrop that displays when the broadcast fires, showing the final score. Add a "Play Again" button that resets all variables and restarts.' },
    },
  ],
};

T21.lessons.blockly = {
  title: 'Blockly Puzzles', banner: 'blockly',
  subtitle: 'Build coding logic through fun visual puzzles.',
  steps: [
    {
      h: '🧩 What is Blockly?',
      p: `Blockly is Google's visual coding tool. You drag colourful blocks that snap together like puzzle pieces. Blockly puzzles teach you real programming logic: <strong>sequences</strong>, <strong>loops</strong>, and <strong>conditions</strong> — the three pillars of all code.`,
      code: null, visual: 'LEVEL 1 — Reach the carrot! 🥕\n━━━━━━━━━━━━━━━━━━━━\n[Move Forward]\n[Move Forward]\n[Turn Right]\n[Move Forward]\n→ Steps done in ORDER = sequence!',
      fact: 'Blockly powers many famous coding apps including Code.org\'s Hour of Code, which over 1 BILLION kids have tried!',
      history: null,
      quiz: { q: 'How do you code in Blockly?', opts: ['Type on keyboard','Draw shapes','Drag and snap blocks','Speak commands'], ans: 2 },
      challenge: { t: 'First Puzzle!', d: 'Visit studio.code.org and try Course 1. Can you guide the Angry Bird to the pig using the fewest blocks possible?' },
    },
    {
      h: '🔁 Sequences & Loops',
      p: `A <strong>sequence</strong> is steps done one at a time, in the right order. Computers follow instructions EXACTLY as written — order matters! A <strong>loop</strong> lets you repeat steps without writing them over and over. It saves enormous time!`,
      code: null, visual: 'WITHOUT LOOP (messy!):\n  move forward\n  move forward\n  move forward\n  move forward  ← lots of blocks!\n\nWITH LOOP (clean!):\n  repeat 4 times\n    move forward  ← just 2 blocks!',
      fact: 'A recipe is a sequence! "Crack egg → add flour → stir → bake." Cooking and coding use the exact same thinking!',
      history: null,
      quiz: { q: 'What is a sequence in coding?', opts: ['A random action','Steps done in a specific order','A loop that repeats','A sound effect'], ans: 1 },
      challenge: { t: 'Loop It!', d: 'Find a puzzle where you need to do the same thing many times. Use a "repeat" block instead of writing the same block over and over. How many fewer blocks do you use?' },
    },
    {
      h: '🤔 If/Then — Making Decisions',
      p: `Sometimes you only want something to happen <strong>IF</strong> a condition is true: "IF path is clear, THEN move forward." This is <strong>conditional logic</strong> — it's how robots, AI assistants, and every app you use makes decisions.`,
      code: null, visual: 'if <path ahead is clear?> then\n  move forward\nelse\n  turn right\nend\n→ Program DECIDES based on its surroundings!',
      fact: 'Every self-driving car makes millions of if/then decisions every second: "IF pedestrian detected → brake", "IF green light → go".',
      history: null,
      quiz: { q: 'What does an "if" block do?', opts: ['Repeats forever','Plays a sound','Decides based on a condition','Moves the character'], ans: 2 },
      challenge: { t: 'Decision Maze!', d: 'Find a maze puzzle with walls. Use "if path ahead" blocks to make your character automatically navigate without you choosing each turn!' },
    },
    {
      h: '🔂 Nested Loops & Combining Concepts',
      p: `A <strong>nested loop</strong> is a loop inside another loop — used when you need to repeat a repeating pattern. For example, drawing a grid of squares needs an outer loop for rows and an inner loop for columns within each row. Combining loops with if-conditions lets you solve genuinely complex puzzles efficiently.`,
      code: null, visual: 'repeat 3 times (rows):\n  repeat 4 times (columns):\n    draw square\n    move right\n  move down, reset to left edge\n→ Draws a 3×4 grid using just 2 nested loops!',
      fact: 'Nested loops are how spreadsheet software like Excel calculates every cell, how image filters process every pixel (rows × columns), and how this very academy renders course grids on your screen — the same simple idea, applied everywhere.',
      history: null,
      quiz: { q: 'What is a "nested loop"?', opts: ['A loop that runs only once','A loop placed inside another loop','A loop with no end condition','A type of if-statement'], ans: 1 },
      challenge: { t: 'Draw a Grid!', d: 'Using a nested-loop puzzle (or pseudocode on paper), plan how you\'d draw a 5×5 grid of dots using exactly 2 loops — one nested inside the other.' },
    },
    {
      h: '🎯 Capstone: Solve the Maze Master Challenge',
      p: `Time to combine sequences, loops, AND conditionals to solve the hardest puzzle type: a maze with multiple paths, requiring your character to make repeated decisions using everything you've learned in this course.`,
      code: null, visual: 'while <not at goal>:\n  if <path ahead clear?> then\n    move forward\n  else if <path right clear?> then\n    turn right\n    move forward\n  else\n    turn left\nend\n→ This is a real navigation ALGORITHM!',
      fact: 'The logic you just used — "try forward, then right, then left" — is a simplified version of a real maze-solving algorithm called the "wall follower" or "right-hand rule," genuinely used in simple robotics and even some classic video game AI!',
      history: null,
      quiz: { q: 'What real-world technique does the maze-solving logic in this capstone resemble?', opts: ['A random number generator','A simplified real maze-solving algorithm ("wall follower")','A type of database query','A sorting algorithm'], ans: 1 },
      challenge: { t: 'Master the Maze!', d: 'On code.org or a similar Blockly platform, find the hardest maze puzzle available to you and solve it using a while-loop with nested if/else-if conditions, just like the pattern shown here.' },
    },
  ],
};
