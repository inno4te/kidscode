/* =================================================================
   TEAM21 ACADEMY — LESSONS: PYTHON FOR KIDS (Deep Edition)
   ================================================================= */

T21.lessons = T21.lessons || {};

T21.lessons.python1 = {
  title: 'Python for Kids',
  banner: 'python',
  subtitle: 'Your first real text-based programming language, from zero to confident.',
  steps: [
    {
      h: '🐍 Hello, Python!',
      p: `Python is a real programming language used by NASA scientists, Netflix engineers, game developers and AI researchers. It reads almost like English — making it the <strong>perfect first text-based language</strong>. Let's write your very first Python program!
      <br><br>
      Every Python program is really just a list of instructions executed one line at a time, from top to bottom. The <code>print()</code> function is your way of making the computer "speak" — it displays text on the screen so you can see what your program is doing.`,
      code: '<span class="fn">print</span>(<span class="str">"Hello, World! 🌍"</span>)\n<span class="fn">print</span>(<span class="str">"My name is Python!"</span>)\n<span class="fn">print</span>(<span class="str">"And I\'m about to make computers do cool things! 🚀"</span>)',
      fact: 'Python was named after Monty Python\'s Flying Circus — a British comedy show from the 1970s, not the snake! The creator wanted the language to be fun.',
      history: 'python_xmas',
      quiz: { q: 'What does print() do in Python?', opts: ['Prints to a physical printer','Displays text on screen','Saves a file','Makes a sound'], ans: 1 },
      challenge: { t: 'Your First Program!', d: 'Write 3 print() statements about yourself: your name, your age, and your favourite thing to do. Run it and see your code come to life!' },
    },
    {
      h: '📦 Variables — Labelled Boxes',
      p: `A variable is like a <strong>labelled box</strong> where you store information. You name the box, then put something inside. You can look inside or change the contents any time! Python automatically figures out what type of data you're storing.
      <br><br>
      There are 4 basic data types you'll use constantly: <strong>str</strong> (text, in quotes), <strong>int</strong> (whole numbers), <strong>float</strong> (decimal numbers), and <strong>bool</strong> (True or False). Knowing which type you're working with matters — you can do maths with int and float, but not directly with str.`,
      code: '<span class="kw">name</span>   = <span class="str">"Amara"</span>    <span class="cm"># word = string</span>\n<span class="kw">age</span>    = <span class="num">12</span>         <span class="cm"># whole number = int</span>\n<span class="kw">score</span>  = <span class="num">98.5</span>      <span class="cm"># decimal = float</span>\n<span class="kw">winner</span> = <span class="kw">True</span>      <span class="cm"># yes/no = bool</span>\n\n<span class="fn">print</span>(<span class="str">"Hi, I\'m"</span>, name, <span class="str">"age"</span>, age)',
      fact: 'The word "variable" comes from Latin meaning "changeable." In coding, variables can change as your program runs — just like your score in a game!',
      history: 'ada_lovelace',
      quiz: { q: 'What is a variable in Python?', opts: ['A type of function','A named box that stores data','A special loop','A Python version number'], ans: 1 },
      challenge: { t: 'About Me!', d: 'Create variables for your name, age, favourite subject, and favourite colour. Print one sentence that uses ALL four variables.' },
    },
    {
      h: '🤔 Making Decisions with if/elif/else',
      p: `Programs become truly useful when they can make decisions. Python's <strong>if statement</strong> lets your code choose different paths depending on conditions. <strong>elif</strong> ("else if") checks another condition if the first was false, and <strong>else</strong> catches everything else.
      <br><br>
      Notice the colon <code>:</code> after each condition, and that the code inside is <strong>indented</strong> (pushed in with spaces). Python uses indentation — not curly braces like many other languages — to know which lines belong inside the if block. Get the indentation wrong, and your program will either error or behave unexpectedly!`,
      code: 'age = <span class="num">12</span>\n\n<span class="kw">if</span> age < <span class="num">13</span>:\n    <span class="fn">print</span>(<span class="str">"You\'re a kid — enjoy it!"</span>)\n<span class="kw">elif</span> age < <span class="num">18</span>:\n    <span class="fn">print</span>(<span class="str">"You\'re a teenager!"</span>)\n<span class="kw">else</span>:\n    <span class="fn">print</span>(<span class="str">"You\'re an adult!"</span>)',
      fact: 'Python is one of very few major languages that uses indentation as actual syntax rather than just a style choice. This was a deliberate design decision by Guido van Rossum to force clean, readable code.',
      history: null,
      quiz: { q: 'What does Python use to determine which lines belong inside an if block?', opts: ['Curly braces { }','Semicolons','Indentation (spaces)','Capital letters'], ans: 2 },
      challenge: { t: 'Grade Checker!', d: 'Write an if/elif/else chain that takes a score variable and prints "A", "B", "C", or "Needs improvement" based on score ranges you choose.' },
    },
    {
      h: '🔁 Loops — The Superpower',
      p: `A loop lets you repeat code without copy-pasting! The <strong>for</strong> loop runs a set number of times (or once per item in a list). The <strong>while</strong> loop runs as long as a condition is true. Loops are what make programs truly powerful.
      <br><br>
      Be careful with while loops: if the condition never becomes false, you've created an <strong>infinite loop</strong> that never stops! Always make sure something inside the loop eventually changes the condition.`,
      code: '<span class="cm"># for loop — runs exactly 5 times</span>\n<span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(<span class="num">5</span>):\n    <span class="fn">print</span>(<span class="str">f"🚀 Countdown: {<span class="num">5</span> - i}"</span>)\n<span class="fn">print</span>(<span class="str">"🔥 Blast off!"</span>)\n\n<span class="cm"># while loop — runs while condition is true</span>\nlives = <span class="num">3</span>\n<span class="kw">while</span> lives > <span class="num">0</span>:\n    <span class="fn">print</span>(<span class="str">f"❤️ Lives: {lives}"</span>)\n    lives -= <span class="num">1</span>',
      fact: 'When you stream a video, a loop runs in the background checking your internet speed hundreds of times per second and adjusting the video quality. Loops are everywhere!',
      history: 'logo_turtle',
      quiz: { q: 'What does range(5) generate?', opts: ['The letter 5','Numbers 1 through 5','Numbers 0 through 4','An infinite series'], ans: 2 },
      challenge: { t: 'Times Tables!', d: 'Use a for loop with range(1, 11) to print the 7 times table: "7 × 1 = 7", "7 × 2 = 14"... all the way to 70.' },
    },
    {
      h: '📋 Lists — Storing Many Things at Once',
      p: `A <strong>list</strong> lets you store a whole collection of values in one variable — perfect for things like a class roster, a high-score table, or an inventory. Lists are written with square brackets <code>[ ]</code> and items are accessed by their <strong>index</strong> (position), starting from 0, not 1!
      <br><br>
      Lists come with powerful built-in operations: <code>append()</code> adds an item, <code>len()</code> counts items, and you can loop directly over a list's contents with a for loop — no need for range() or index numbers at all.`,
      code: 'fruits = [<span class="str">"apple"</span>, <span class="str">"banana"</span>, <span class="str">"mango"</span>]\n\n<span class="fn">print</span>(fruits[<span class="num">0</span>])      <span class="cm"># "apple" — index starts at 0!</span>\nfruits.<span class="fn">append</span>(<span class="str">"kiwi"</span>)  <span class="cm"># adds to the end</span>\n<span class="fn">print</span>(<span class="fn">len</span>(fruits))  <span class="cm"># 4</span>\n\n<span class="kw">for</span> fruit <span class="kw">in</span> fruits:\n    <span class="fn">print</span>(<span class="str">f"I like {fruit}!"</span>)',
      fact: 'Almost every programming language starts counting from 0, not 1 — this is called "zero-indexing." It traces back to how early computers calculated memory addresses, and it stuck around even though it confuses beginners at first!',
      history: 'grace_hopper',
      quiz: { q: 'What is the index of the FIRST item in a Python list?', opts: ['1','0','-1','It depends on the list'], ans: 1 },
      challenge: { t: 'Class Roster!', d: 'Create a list of 5 classmates\' names. Use a for loop to print "Good morning, [name]!" for each one. Then append your own name and print the new list length.' },
    },
    {
      h: '🔧 Functions — Write Once, Use Everywhere',
      p: `Functions are named, reusable blocks of code. They take <strong>inputs</strong> (parameters) and return <strong>outputs</strong> (return values). The DRY principle — <em>Don't Repeat Yourself</em> — means writing a function once and calling it everywhere instead of copy-pasting code.
      <br><br>
      Defining a function doesn't run it — it just teaches Python the recipe. The function only actually executes when you <strong>call</strong> it by name with parentheses, like <code>grade_report("Amara", 95)</code>.`,
      code: '<span class="kw">def</span> <span class="fn">grade_report</span>(name, score):\n    <span class="kw">if</span>   score >= <span class="num">90</span>: grade = <span class="str">"A ⭐ Outstanding!"</span>\n    <span class="kw">elif</span> score >= <span class="num">80</span>: grade = <span class="str">"B 👍 Great job!"</span>\n    <span class="kw">elif</span> score >= <span class="num">70</span>: grade = <span class="str">"C 😊 Good work!"</span>\n    <span class="kw">elif</span> score >= <span class="num">60</span>: grade = <span class="str">"D 📚 Keep studying!"</span>\n    <span class="kw">else</span>:             grade = <span class="str">"F 💪 Don\'t give up!"</span>\n    <span class="fn">print</span>(<span class="str">f"{name}: {score}% → {grade}"</span>)\n\n<span class="fn">grade_report</span>(<span class="str">"Amara"</span>, <span class="num">95</span>)\n<span class="fn">grade_report</span>(<span class="str">"Kofi"</span>, <span class="num">72</span>)',
      fact: '"Clean Code" by Robert C. Martin is one of the most read programming books ever. Its #1 rule: functions should do ONE thing, and do it well.',
      history: null,
      quiz: { q: 'Which keyword creates a function in Python?', opts: ['function','create','define','def'], ans: 3 },
      challenge: { t: 'Function Library!', d: 'Write a function called bmi_check(weight, height) that calculates and prints a simple message. Call it for 3 different people with different weights and heights.' },
    },
    {
      h: '🎮 Capstone: Build a Complete Quiz Game',
      p: `Time to combine everything you've learned — variables, conditions, loops, lists, and functions — into one complete program! Quiz games are a fantastic capstone because they use nearly every concept from this course.
      <br><br>
      Study this structure carefully: a list of questions (each itself stored as related data), a loop that goes through them one at a time, input handling, a running score variable, and a function to display the final result. This is exactly the kind of structure professional programmers use for much larger, more complex programs too — the patterns scale up!`,
      code: '<span class="kw">def</span> <span class="fn">run_quiz</span>():\n    questions = [\n        (<span class="str">"What does CPU stand for?"</span>, <span class="str">"central processing unit"</span>),\n        (<span class="str">"What year was Python created?"</span>, <span class="str">"1991"</span>),\n    ]\n    score = <span class="num">0</span>\n\n    <span class="kw">for</span> question, answer <span class="kw">in</span> questions:\n        guess = <span class="fn">input</span>(question + <span class="str">" "</span>)\n        <span class="kw">if</span> guess.<span class="fn">lower</span>().<span class="fn">strip</span>() == answer:\n            <span class="fn">print</span>(<span class="str">"✅ Correct!"</span>)\n            score += <span class="num">1</span>\n        <span class="kw">else</span>:\n            <span class="fn">print</span>(<span class="str">f"❌ The answer was: {answer}"</span>)\n\n    <span class="fn">print</span>(<span class="str">f"\\nFinal score: {score}/{<span class="fn">len</span>(questions)}"</span>)\n\n<span class="fn">run_quiz</span>()',
      fact: 'Combining several "small" concepts (loops, conditions, functions) into one working program is exactly what professional software engineering looks like — big apps are just thousands of small, well-organised pieces like this one!',
      history: null,
      quiz: { q: 'In the capstone code, what does the tuple (question, answer) inside the list let you do?', opts: ['Store two related pieces of data together for each question','Make the code run faster','Avoid using loops','Print colours on screen'], ans: 0 },
      challenge: { t: 'Build Your Own Quiz!', d: 'Add 3 more questions of your own to the quiz game. Then add a function that gives a custom message based on the final score (e.g. "Perfect!" vs "Keep practising!").' },
    },
  ],
};
