/* =================================================================
   TEAM21 ACADEMY — LESSONS: C++ ENGINEERING (Deep Edition)
   ================================================================= */

T21.lessons = T21.lessons || {};

T21.lessons.cpp = {
  title: 'C++ Engineering', banner: 'cpp',
  subtitle: 'High-performance programming for games, robotics, and systems.',
  steps: [
    {
      h: '🔧 C++ — Speed + Power + Objects',
      p: `C++ extends C with <strong>object-oriented programming</strong>. It's the language of choice for anything needing maximum speed: game engines, trading systems, browsers, physics simulations and embedded systems. Think of C++ as C with a powerful set of extra tools layered on top — you can write plain C-style code, or use classes and objects, often mixing both styles.`,
      code: '#<span class="kw">include</span> <span class="str">&lt;iostream&gt;</span>\n<span class="kw">using namespace</span> std;\n\n<span class="kw">int</span> <span class="fn">main</span>() {\n    cout &lt;&lt; <span class="str">"Hello from C++! ⚡"</span> &lt;&lt; endl;\n    cout &lt;&lt; <span class="str">"Fortnite & Chrome run on me!"</span> &lt;&lt; endl;\n    <span class="kw">return</span> <span class="num">0</span>;\n}',
      fact: 'The Unreal Engine — which powers Fortnite, Final Fantasy XVI, and hundreds of AAA games — is written entirely in C++. Google Chrome, Adobe Photoshop, and Microsoft Office are all C++ too.',
      history: 'cpp_name_joke',
      quiz: { q: 'Which famous game engine is written in C++?', opts: ['Unity','Godot','Unreal Engine','RPG Maker'], ans: 2 },
      challenge: { t: 'First C++ Program!', d: 'Write a C++ program that prints your name, favourite game, and what you want to build someday. Use cout for each one. Compile with g++ and run it!' },
    },
    {
      h: '🏛️ Classes & Encapsulation',
      p: `C++ classes bundle data (<strong>member variables</strong>) and actions (<strong>member functions</strong>) together. Access control: <strong>public</strong> (anyone can use), <strong>private</strong> (only the class can use). Protecting data inside a class is called <em>encapsulation</em> — one of the most important ideas in professional software design.`,
      code: '#<span class="kw">include</span> <span class="str">&lt;iostream&gt;</span>\n<span class="kw">using namespace</span> std;\n\n<span class="kw">class</span> <span class="fn">Robot</span> {\n<span class="kw">private</span>:\n    string name;\n    <span class="kw">int</span> battery = <span class="num">100</span>;\n\n<span class="kw">public</span>:\n    <span class="fn">Robot</span>(string n) : name(n) {}\n\n    <span class="kw">void</span> <span class="fn">move</span>() {\n        <span class="kw">if</span> (battery > <span class="num">0</span>) {\n            cout &lt;&lt; name &lt;&lt; <span class="str">" moves! 🤖 Battery: "</span> &lt;&lt; battery &lt;&lt; endl;\n            battery -= <span class="num">10</span>;\n        } <span class="kw">else</span> cout &lt;&lt; name &lt;&lt; <span class="str">" needs charging! 🔋"</span> &lt;&lt; endl;\n    }\n};',
      fact: 'Bjarne Stroustrup invented C++ in 1979. He called it "C with Classes." The ++ means "one better than C" — it\'s a programmer joke using C\'s increment operator!',
      history: null,
      quiz: { q: 'What does "private" mean in a C++ class?', opts: ['The class is hidden','Only the class itself can access those members','Anyone can access them','Those members are deleted'], ans: 1 },
      challenge: { t: 'Robot Fleet!', d: 'Extend the Robot class: add a charge() method restoring battery to 100. Create 3 Robot objects. Move each 5 times (distributing moves), then charge all and move again. Show battery levels!' },
    },
    {
      h: '🧬 Inheritance & Polymorphism',
      p: `Like Java, C++ supports <strong>inheritance</strong> — one class extending another using a colon syntax: <code>class SportsCar : public Car</code>. C++ also supports <strong>polymorphism</strong> through "virtual functions" — letting different subclasses respond differently to the same method call, which is foundational to how game engines handle many different enemy types through one shared interface.`,
      code: '<span class="kw">class</span> <span class="fn">Enemy</span> {\n<span class="kw">public</span>:\n    <span class="kw">virtual void</span> <span class="fn">attack</span>() {\n        cout &lt;&lt; <span class="str">"Generic enemy attacks!"</span> &lt;&lt; endl;\n    }\n};\n\n<span class="kw">class</span> <span class="fn">Dragon</span> : <span class="kw">public</span> <span class="fn">Enemy</span> {\n<span class="kw">public</span>:\n    <span class="kw">void</span> <span class="fn">attack</span>() <span class="kw">override</span> {\n        cout &lt;&lt; <span class="str">"🐉 Dragon breathes fire!"</span> &lt;&lt; endl;\n    }\n};',
      fact: 'Polymorphism is what lets a single line of game-engine code like "for each enemy, call attack()" correctly trigger completely different behaviours — fire breathing, sword swinging, magic casting — without the engine needing to know which specific enemy type it is in advance.',
      history: 'cpp_games',
      quiz: { q: 'What does polymorphism allow different subclasses to do?', opts: ['Run on different operating systems','Respond differently to the same method call','Use less memory automatically','Compile faster'], ans: 1 },
      challenge: { t: 'Build an Enemy Roster!', d: 'Create 2 more Enemy subclasses (like Goblin, Wizard) each with their own attack() override. Write a small loop calling attack() on objects of all 3 types.' },
    },
    {
      h: '💾 Pointers & Memory Mastery',
      p: `Pointers store <strong>memory addresses</strong> — the location where data lives in your computer's RAM. Mastering pointers unlocks direct memory management, which is essential for game engines, operating systems and real-time systems. This is also where C++ gives you power that "safer" languages like Python and Java deliberately hide from you.`,
      code: '#<span class="kw">include</span> <span class="str">&lt;iostream&gt;</span>\n<span class="kw">using namespace</span> std;\n\n<span class="kw">int</span> <span class="fn">main</span>() {\n    <span class="kw">int</span> score = <span class="num">95</span>;\n    <span class="kw">int</span>* ptr = &score;   <span class="cm">// & gets the address of score</span>\n\n    cout &lt;&lt; <span class="str">"Value:   "</span> &lt;&lt; score &lt;&lt; endl;  <span class="cm">// 95</span>\n    cout &lt;&lt; <span class="str">"Address: "</span> &lt;&lt; ptr   &lt;&lt; endl;  <span class="cm">// e.g. 0x7fff...</span>\n    cout &lt;&lt; <span class="str">"Via ptr: "</span> &lt;&lt; *ptr  &lt;&lt; endl;  <span class="cm">// 95 (dereference)</span>\n\n    *ptr = <span class="num">100</span>;  <span class="cm">// change value through the pointer</span>\n    cout &lt;&lt; <span class="str">"New score: "</span> &lt;&lt; score &lt;&lt; endl; <span class="cm">// 100</span>\n    <span class="kw">return</span> <span class="num">0</span>;\n}',
      fact: 'Google\'s Chromium team reported that ~70% of all their serious security bugs are memory safety issues in C++. Understanding pointers makes you a safer, more professional programmer!',
      history: null,
      quiz: { q: 'What does a pointer store?', opts: ['A copy of data','The actual value','A memory address','A function name'], ans: 2 },
      challenge: { t: 'Swap with Pointers!', d: 'Write a function swap(int* a, int* b) that swaps two integers using pointers. Test: int x=5, y=10; swap(&x,&y); Print x and y before AND after the swap!' },
    },
    {
      h: '📦 The Standard Template Library (STL)',
      p: `The <strong>STL</strong> is C++'s built-in toolbox of ready-made data structures and algorithms: <code>vector</code> (a flexible, growable array — unlike C's fixed arrays), <code>map</code> (key-value pairs, like Python dictionaries), and functions like <code>sort()</code>. Professional C++ developers rely on the STL constantly rather than rebuilding these tools from scratch every time.`,
      code: '#<span class="kw">include</span> <span class="str">&lt;iostream&gt;</span>\n#<span class="kw">include</span> <span class="str">&lt;vector&gt;</span>\n#<span class="kw">include</span> <span class="str">&lt;algorithm&gt;</span>\n<span class="kw">using namespace</span> std;\n\n<span class="kw">int</span> <span class="fn">main</span>() {\n    vector&lt;<span class="kw">int</span>&gt; scores = {<span class="num">92</span>, <span class="num">78</span>, <span class="num">95</span>, <span class="num">88</span>};\n    scores.<span class="fn">push_back</span>(<span class="num">100</span>);     <span class="cm">// grows the vector!</span>\n    <span class="fn">sort</span>(scores.<span class="fn">begin</span>(), scores.<span class="fn">end</span>());\n\n    <span class="kw">for</span> (<span class="kw">int</span> s : scores) cout &lt;&lt; s &lt;&lt; <span class="str">" "</span>;\n    <span class="kw">return</span> <span class="num">0</span>;\n}',
      fact: 'The STL was largely designed by Alexander Stepanov, who deliberately built it around mathematical principles of generic programming — meaning the same sort() function works correctly on vectors of integers, strings, or custom objects, without rewriting it each time.',
      history: null,
      quiz: { q: 'What advantage does a C++ vector have over a plain C-style array?', opts: ['It uses less memory always','It can grow and shrink dynamically, unlike a fixed-size array','It only stores strings','It runs without a CPU'], ans: 1 },
      challenge: { t: 'Vector Practice!', d: 'Create a vector of 6 student names (strings). Use sort() to alphabetise them, then loop through and print each with a number prefix (1. Name, 2. Name...).' },
    },
    {
      h: '🎯 Capstone: Build a Simple Game Entity System',
      p: `Let's combine classes, inheritance, polymorphism, and the STL into a structure resembling how real game engines organise entities — characters, enemies, and items that all share common behaviour but specialise differently.`,
      code: '#<span class="kw">include</span> <span class="str">&lt;iostream&gt;</span>\n#<span class="kw">include</span> <span class="str">&lt;vector&gt;</span>\n<span class="kw">using namespace</span> std;\n\n<span class="kw">class</span> <span class="fn">Entity</span> {\n<span class="kw">public</span>:\n    string name;\n    <span class="kw">int</span> health = <span class="num">100</span>;\n    <span class="fn">Entity</span>(string n) : name(n) {}\n    <span class="kw">virtual void</span> <span class="fn">describe</span>() {\n        cout &lt;&lt; name &lt;&lt; <span class="str">" has "</span> &lt;&lt; health &lt;&lt; <span class="str">" HP"</span> &lt;&lt; endl;\n    }\n};\n\n<span class="kw">int</span> <span class="fn">main</span>() {\n    vector&lt;Entity&gt; party;\n    party.<span class="fn">push_back</span>(<span class="fn">Entity</span>(<span class="str">"Hero"</span>));\n    party.<span class="fn">push_back</span>(<span class="fn">Entity</span>(<span class="str">"Mage"</span>));\n\n    <span class="kw">for</span> (Entity& e : party) e.<span class="fn">describe</span>();\n    <span class="kw">return</span> <span class="num">0</span>;\n}',
      fact: 'This exact pattern — a vector of polymorphic game objects, each describing or updating itself every frame — is genuinely how many real game engines manage hundreds or thousands of on-screen entities, just at a much larger and more optimised scale.',
      history: null,
      quiz: { q: 'In the capstone, what STL container holds the collection of game entities?', opts: ['An array','A map','A vector','A string'], ans: 2 },
      challenge: { t: 'Add Combat!', d: 'Add a takeDamage(int amount) method to Entity that reduces health and prints a message if health drops to 0 or below ("X has been defeated!"). Test it on your party.' },
    },
  ],
};
