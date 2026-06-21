/* =================================================================
   TEAM21 ACADEMY — LESSONS: C PROGRAMMING (Deep Edition)
   ================================================================= */

T21.lessons = T21.lessons || {};

T21.lessons.clang = {
  title: 'C Programming', banner: 'clang',
  subtitle: 'The language that runs operating systems, games, and devices.',
  steps: [
    {
      h: '⚙️ Why Learn C?',
      p: `C is the grandfather of all modern programming. Python, Java, JavaScript — they were all inspired by C. It powers <strong>Linux, Windows, iOS, Android</strong>, and billions of embedded devices. Learning C means understanding how computers REALLY work — closer to the hardware than almost any other widely-used language.`,
      code: '<span class="cm">/* My first C program */</span>\n#<span class="kw">include</span> <span class="str">&lt;stdio.h&gt;</span>    <span class="cm">// include I/O library</span>\n\n<span class="kw">int</span> <span class="fn">main</span>() {           <span class="cm">// every C program starts here</span>\n    <span class="fn">printf</span>(<span class="str">"Hello, World!\\n"</span>);\n    <span class="fn">printf</span>(<span class="str">"C powers the planet! ⚡\\n"</span>);\n    <span class="kw">return</span> <span class="num">0</span>;           <span class="cm">// 0 = success</span>\n}',
      fact: 'The Linux kernel — which runs over 90% of the world\'s servers, all Android phones, and the ISS — is written almost entirely in C. You\'re learning the language that literally runs the world.',
      history: 'c_unix',
      quiz: { q: 'Which function prints text in C?', opts: ['print()','echo()','printf()','display()'], ans: 2 },
      challenge: { t: 'First C Program!', d: 'Use an online C compiler (repl.it or onlinegdb.com). Write a C program that prints your name, age, and favourite subject on separate lines using printf().' },
    },
    {
      h: '🗃️ Data Types & Variables',
      p: `Unlike Python, C requires you to declare the <strong>TYPE</strong> of every variable before using it. This makes C programs faster and more efficient — the computer knows exactly how much memory to reserve. Common types: <strong>int</strong> (whole), <strong>float</strong> (decimal), <strong>char</strong> (single letter), <strong>double</strong> (higher-precision decimal).`,
      code: '#<span class="kw">include</span> <span class="str">&lt;stdio.h&gt;</span>\n\n<span class="kw">int</span> <span class="fn">main</span>() {\n    <span class="kw">int</span>   age    = <span class="num">13</span>;      <span class="cm">// whole number</span>\n    <span class="kw">float</span> height = <span class="num">1.65f</span>;  <span class="cm">// decimal</span>\n    <span class="kw">char</span>  grade  = <span class="str">\'A\'</span>;    <span class="cm">// single character</span>\n\n    <span class="fn">printf</span>(<span class="str">"Age:    %d\\n"</span>,     age);\n    <span class="fn">printf</span>(<span class="str">"Height: %.2f\\n"</span>,  height);\n    <span class="fn">printf</span>(<span class="str">"Grade:  %c\\n"</span>,    grade);\n    <span class="kw">return</span> <span class="num">0</span>;\n}',
      fact: 'C was created in 1972 — 52 years ago. The fact that it\'s still one of the top 5 most-used languages today is a testament to how perfectly it was designed.',
      history: 'c_kr_book',
      quiz: { q: 'Which C type stores decimal (floating-point) numbers?', opts: ['int','char','string','float'], ans: 3 },
      challenge: { t: 'Student Card!', d: 'Create a C program with variables for a student: name (char name[50]), age (int), average score (float). Print a formatted report card with all three values.' },
    },
    {
      h: '🔁 Loops & Full Control',
      p: `C's <strong>for loop</strong> gives you complete, precise control: you define where it starts, when it stops, and how it changes each step. This precision is why C is used in real-time systems where every millisecond counts. The <strong>while</strong> and <strong>do-while</strong> loops give alternative ways to repeat code based on a condition.`,
      code: '#<span class="kw">include</span> <span class="str">&lt;stdio.h&gt;</span>\n\n<span class="kw">int</span> <span class="fn">main</span>() {\n    <span class="cm">// Count up from 1 to 5</span>\n    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">1</span>; i <= <span class="num">5</span>; i++) {\n        <span class="fn">printf</span>(<span class="str">"Round %d: Go! 🚀\\n"</span>, i);\n    }\n\n    <span class="cm">// Countdown</span>\n    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">10</span>; i >= <span class="num">1</span>; i--) {\n        <span class="fn">printf</span>(<span class="str">"%d... "</span>, i);\n    }\n    <span class="fn">printf</span>(<span class="str">"BLAST OFF!\\n"</span>);\n    <span class="kw">return</span> <span class="num">0</span>;\n}',
      fact: 'Doom (1993), the game that changed the entire gaming industry, was written in C. John Carmack used C loops to render every pixel of that 3D world in real time on 1990s hardware!',
      history: 'cpp_games',
      quiz: { q: 'In "for(int i=0; i<5; i++)", what does i++ mean?', opts: ['Set i to 0','Check if i < 5','Add 1 to i','Print i'], ans: 2 },
      challenge: { t: 'Multiplication Table!', d: 'Write a C program with nested for loops to print a 5×5 multiplication table. The outer loop is rows (1–5), inner loop is columns (1–5). Format numbers neatly!' },
    },
    {
      h: '📦 Arrays — Lists of Fixed Size',
      p: `An <strong>array</strong> in C stores multiple values of the SAME type under one variable name, with a fixed size you decide upfront. Unlike Python lists, C arrays can't grow or shrink after creation — this rigidity is exactly what makes them fast and predictable for the computer to manage.`,
      code: '#<span class="kw">include</span> <span class="str">&lt;stdio.h&gt;</span>\n\n<span class="kw">int</span> <span class="fn">main</span>() {\n    <span class="kw">int</span> scores[<span class="num">5</span>] = {<span class="num">92</span>, <span class="num">87</span>, <span class="num">95</span>, <span class="num">78</span>, <span class="num">100</span>};\n    <span class="kw">int</span> total = <span class="num">0</span>;\n\n    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i < <span class="num">5</span>; i++) {\n        <span class="fn">printf</span>(<span class="str">"Score %d: %d\\n"</span>, i+<span class="num">1</span>, scores[i]);\n        total += scores[i];\n    }\n    <span class="fn">printf</span>(<span class="str">"Average: %.1f\\n"</span>, total / <span class="num">5.0</span>);\n    <span class="kw">return</span> <span class="num">0</span>;\n}',
      fact: 'In C, array indices start at 0, just like Python lists — this convention actually originated in C and assembly languages and spread to nearly every language that came after, including Python, Java, and JavaScript!',
      history: null,
      quiz: { q: 'What is a key difference between a C array and a Python list?', opts: ['Arrays can hold any type, lists cannot','C arrays have a fixed size set at creation; Python lists can grow/shrink freely','Arrays don\'t support loops','There is no difference'], ans: 1 },
      challenge: { t: 'Find the Max!', d: 'Write a C program with an array of 6 temperatures. Use a for loop to find and print the highest and lowest values without using any built-in max/min function.' },
    },
    {
      h: '🧩 Functions in C',
      p: `Just like in Python, C functions let you organise code into reusable, named blocks. The key difference: in C, you must declare the <strong>return type</strong> (what kind of value comes back) and the <strong>type of every parameter</strong>. Use <code>void</code> when a function doesn't return anything.`,
      code: '#<span class="kw">include</span> <span class="str">&lt;stdio.h&gt;</span>\n\n<span class="kw">int</span> <span class="fn">square</span>(<span class="kw">int</span> n) {\n    <span class="kw">return</span> n * n;\n}\n\n<span class="kw">void</span> <span class="fn">greet</span>(<span class="kw">char</span> name[]) {\n    <span class="fn">printf</span>(<span class="str">"Hello, %s!\\n"</span>, name);\n}\n\n<span class="kw">int</span> <span class="fn">main</span>() {\n    <span class="fn">greet</span>(<span class="str">"Coder"</span>);\n    <span class="fn">printf</span>(<span class="str">"5 squared is %d\\n"</span>, <span class="fn">square</span>(<span class="num">5</span>));\n    <span class="kw">return</span> <span class="num">0</span>;\n}',
      fact: 'Every C program — no matter how large — must have exactly ONE function called main(). It\'s the entry point: the operating system calls main() first, and everything else happens because main() calls it, directly or indirectly.',
      history: null,
      quiz: { q: 'What must you specify for every function parameter in C, unlike in Python?', opts: ['Its colour','Its data type','Its memory address only','Nothing extra is needed'], ans: 1 },
      challenge: { t: 'Temperature Converter!', d: 'Write a function float celsius_to_fahrenheit(float c) that converts using the formula (c * 9/5) + 32. Call it for 4 different temperatures and print the results.' },
    },
    {
      h: '🎯 Capstone: Build a Simple Inventory System',
      p: `Let's combine arrays, loops, and functions into a small but complete inventory tracker — the kind of structured program used as a foundation in countless real systems, from shop tills to game item management.`,
      code: '#<span class="kw">include</span> <span class="str">&lt;stdio.h&gt;</span>\n\n<span class="kw">void</span> <span class="fn">printInventory</span>(<span class="kw">int</span> items[], <span class="kw">int</span> count) {\n    <span class="kw">int</span> total = <span class="num">0</span>;\n    <span class="kw">for</span> (<span class="kw">int</span> i = <span class="num">0</span>; i < count; i++) {\n        <span class="fn">printf</span>(<span class="str">"Item %d: %d units\\n"</span>, i+<span class="num">1</span>, items[i]);\n        total += items[i];\n    }\n    <span class="fn">printf</span>(<span class="str">"Total units: %d\\n"</span>, total);\n}\n\n<span class="kw">int</span> <span class="fn">main</span>() {\n    <span class="kw">int</span> stock[] = {<span class="num">12</span>, <span class="num">5</span>, <span class="num">30</span>, <span class="num">8</span>};\n    <span class="fn">printInventory</span>(stock, <span class="num">4</span>);\n    <span class="kw">return</span> <span class="num">0</span>;\n}',
      fact: 'Point-of-sale systems in millions of shops worldwide still run core inventory logic written in C or C-derived languages, prized for running reliably on cheap, low-power hardware for years without failure.',
      history: null,
      quiz: { q: 'In the capstone code, what is passed into printInventory besides the array itself?', opts: ['The item names','The count (number of items), since C arrays don\'t track their own length','The shop address','Nothing else is needed'], ans: 1 },
      challenge: { t: 'Add Restocking!', d: 'Add a function restock(int items[], int index, int amount) that adds to a specific item\'s quantity. Call it, then reprint the inventory to confirm the update worked.' },
    },
  ],
};
