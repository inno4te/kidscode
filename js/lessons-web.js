/* =================================================================
   TEAM21 ACADEMY — LESSONS: WEB DEVELOPMENT (Deep Edition)
   ================================================================= */

T21.lessons = T21.lessons || {};

T21.lessons.web = {
  title: 'Web Development', banner: 'web',
  subtitle: 'HTML, CSS, and JavaScript — design and build real websites.',
  steps: [
    {
      h: '🌐 HTML — The Skeleton of Every Website',
      p: `Every single website you've ever visited was built with HTML. It defines the <strong>structure</strong> — what content exists: headings, paragraphs, images, links, buttons, lists, forms and more. Browsers read HTML and turn it into what you see on screen.
      <br><br>
      HTML is made of <strong>elements</strong>, written as tags. Most tags come in pairs — an opening tag <code>&lt;p&gt;</code> and a closing tag <code>&lt;/p&gt;</code> — with content in between. A small number of tags (like <code>&lt;img&gt;</code>) are "self-closing" since they don't wrap content.`,
      code: '<span class="tag">&lt;html&gt;</span>\n  <span class="tag">&lt;head&gt;</span>\n    <span class="tag">&lt;title&gt;</span><span class="str">My First Website</span><span class="tag">&lt;/title&gt;</span>\n  <span class="tag">&lt;/head&gt;</span>\n  <span class="tag">&lt;body&gt;</span>\n    <span class="tag">&lt;h1&gt;</span><span class="str">Hello, World! 🌍</span><span class="tag">&lt;/h1&gt;</span>\n    <span class="tag">&lt;p&gt;</span><span class="str">I built this page with HTML!</span><span class="tag">&lt;/p&gt;</span>\n    <span class="tag">&lt;a</span> <span class="atr">href=</span><span class="str">"https://team21.academy"</span><span class="tag">&gt;</span>Visit Team21!<span class="tag">&lt;/a&gt;</span>\n  <span class="tag">&lt;/body&gt;</span>\n<span class="tag">&lt;/html&gt;</span>',
      fact: 'Tim Berners-Lee invented HTML in 1991 and gave it to the world for FREE. That gift created the modern internet — one of the most valuable things ever built by a human.',
      history: 'html_cern',
      quiz: { q: 'What does HTML stand for?', opts: ['High Text Markup Language','HyperText Markup Language','How To Make Links','Home Tool Markup Language'], ans: 1 },
      challenge: { t: 'Build Your Page!', d: 'Create an HTML file with: an h1 heading with your name, a paragraph about yourself, an unordered list (ul + li) of 3 hobbies, and a link to a website you love.' },
    },
    {
      h: '🧱 Semantic HTML & Page Structure',
      p: `Modern HTML includes <strong>semantic elements</strong> — tags that describe the MEANING of content, not just its appearance: <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;footer&gt;</code>. Using these (instead of generic <code>&lt;div&gt;</code> for everything) helps search engines understand your page AND helps screen readers describe your site to visually impaired visitors. This matters: it's called <strong>accessibility</strong>, and it's a professional standard, not optional polish.`,
      code: '<span class="tag">&lt;header&gt;</span>\n  <span class="tag">&lt;h1&gt;</span>My Coding Blog<span class="tag">&lt;/h1&gt;</span>\n  <span class="tag">&lt;nav&gt;</span><span class="tag">&lt;a</span> <span class="atr">href=</span><span class="str">"#home"</span><span class="tag">&gt;</span>Home<span class="tag">&lt;/a&gt;</span><span class="tag">&lt;/nav&gt;</span>\n<span class="tag">&lt;/header&gt;</span>\n\n<span class="tag">&lt;main&gt;</span>\n  <span class="tag">&lt;article&gt;</span>\n    <span class="tag">&lt;h2&gt;</span>My First Post<span class="tag">&lt;/h2&gt;</span>\n    <span class="tag">&lt;p&gt;</span>Learning to code is amazing!<span class="tag">&lt;/p&gt;</span>\n  <span class="tag">&lt;/article&gt;</span>\n<span class="tag">&lt;/main&gt;</span>\n\n<span class="tag">&lt;footer&gt;</span><span class="tag">&lt;p&gt;</span>© 2024 Me<span class="tag">&lt;/p&gt;</span><span class="tag">&lt;/footer&gt;</span>',
      fact: 'Screen readers — software that reads webpages aloud for blind and visually impaired users — rely heavily on semantic HTML to navigate a page sensibly. Good semantic structure can be the difference between a usable site and an unusable one for millions of people.',
      history: null,
      quiz: { q: 'Why use semantic tags like &lt;header&gt; and &lt;article&gt; instead of generic &lt;div&gt; everywhere?', opts: ['They look different visually by default','They describe meaning, improving accessibility and search engine understanding','They run faster in the browser','They are required for CSS to work at all'], ans: 1 },
      challenge: { t: 'Restructure Semantically!', d: 'Take a page you made with only &lt;div&gt; tags and rewrite it using &lt;header&gt;, &lt;nav&gt;, &lt;main&gt;, and &lt;footer&gt; where appropriate.' },
    },
    {
      h: '🎨 CSS — Make It Beautiful',
      p: `CSS is the <strong>styling language</strong> of the web. It controls colours, fonts, sizes, spacing, layout, animations and more. Without CSS every website would look like a plain text document. With CSS, the same HTML can look completely different!
      <br><br>
      CSS rules follow a pattern: <strong>selector { property: value; }</strong>. The selector decides WHICH elements get styled (by tag, class, or id), and the properties decide HOW they look.`,
      code: '<span class="cm">/* CSS styles */</span>\nbody {\n  <span class="atr">background-color</span>: <span class="str">#0a1628</span>;\n  <span class="atr">color</span>: <span class="str">white</span>;\n  <span class="atr">font-family</span>: <span class="str">\'Arial\', sans-serif</span>;\n}\nh1 {\n  <span class="atr">color</span>: <span class="str">#7eb3ff</span>;\n  <span class="atr">font-size</span>: <span class="str">3rem</span>;\n  <span class="atr">text-align</span>: <span class="str">center</span>;\n}\n.card {\n  <span class="atr">background</span>: <span class="str">rgba(255,255,255,0.1)</span>;\n  <span class="atr">border-radius</span>: <span class="str">12px</span>;\n  <span class="atr">padding</span>: <span class="str">20px</span>;\n}',
      fact: 'There are over 16.7 million possible colours in CSS. The web\'s most popular colour is blue — used by Facebook, Twitter, LinkedIn and countless others because it\'s associated with trust.',
      history: 'css_1996',
      quiz: { q: 'What does CSS control on a web page?', opts: ['Database connections','Visual appearance and styling','Server-side logic','How fast pages load'], ans: 1 },
      challenge: { t: 'Style Your Page!', d: 'Link a CSS file to your HTML. Set a dark background, change your h1 to a bright colour, centre-align text, and add padding to your list. Transform how your page looks!' },
    },
    {
      h: '📐 The Box Model & Flexbox Layout',
      p: `Every HTML element is treated by the browser as a rectangular box, with four layers: <strong>content</strong> (the text/image itself), <strong>padding</strong> (space inside the border), <strong>border</strong> (the edge), and <strong>margin</strong> (space outside, between elements). Understanding this "box model" is essential for controlling spacing precisely.
      <br><br>
      <strong>Flexbox</strong> is a modern CSS layout system that makes arranging elements in rows or columns dramatically easier than older techniques. Setting <code>display: flex</code> on a container instantly lets you align and distribute its children with just a few extra properties.`,
      code: '<span class="cm">/* Box model spacing */</span>\n.card {\n  <span class="atr">padding</span>: <span class="str">16px</span>;   <span class="cm">/* space inside border */</span>\n  <span class="atr">border</span>: <span class="str">2px solid #4f8ef7</span>;\n  <span class="atr">margin</span>: <span class="str">10px</span>;    <span class="cm">/* space outside border */</span>\n}\n\n<span class="cm">/* Flexbox layout — 3 cards side by side */</span>\n.row {\n  <span class="atr">display</span>: <span class="str">flex</span>;\n  <span class="atr">justify-content</span>: <span class="str">space-between</span>;\n  <span class="atr">gap</span>: <span class="str">12px</span>;\n}',
      fact: 'Before Flexbox (standardised around 2012-2015), web developers had to use awkward hacks like floating elements or even invisible HTML tables just to create simple side-by-side layouts. Flexbox was a genuine relief for the entire industry!',
      history: null,
      quiz: { q: 'In the CSS box model, what is "padding"?', opts: ['Space outside the border, between elements','Space inside the border, around the content','The element\'s border thickness','The font size'], ans: 1 },
      challenge: { t: 'Flexbox Row!', d: 'Create 3 div "cards" inside a container. Apply display:flex and justify-content:space-between to the container so the cards spread evenly across the screen.' },
    },
    {
      h: '⚡ JavaScript — Bring It to Life',
      p: `JavaScript makes websites <strong>interactive</strong>! Clicking buttons, animations, real-time updates, games in your browser — all JavaScript. It's the ONLY programming language that runs directly inside browsers, making it the most widely deployed language on Earth.
      <br><br>
      JavaScript interacts with your HTML through something called the <strong>DOM</strong> (Document Object Model) — a live, in-memory representation of your page that JavaScript can read and change. <code>document.getElementById()</code> is how you grab a specific element to work with.`,
      code: '<span class="cm">// Get elements from the page</span>\n<span class="kw">const</span> btn   = document.<span class="fn">getElementById</span>(<span class="str">\'myBtn\'</span>)\n<span class="kw">const</span> score = document.<span class="fn">getElementById</span>(<span class="str">\'score\'</span>)\n<span class="kw">let</span> points = <span class="num">0</span>\n\n<span class="cm">// React to button clicks</span>\nbtn.<span class="fn">addEventListener</span>(<span class="str">\'click\'</span>, () => {\n  points += <span class="num">10</span>\n  score.textContent = <span class="str">`Score: ${points} 🎉`</span>\n  <span class="kw">if</span> (points >= <span class="num">100</span>) <span class="fn">alert</span>(<span class="str">\'You win! 🏆\'</span>)\n})',
      fact: 'JavaScript was created in just 10 days in 1995. Despite its rushed creation, it became the language of the entire web and now runs on servers, phones, robots, and even spacecraft!',
      history: 'js_10days',
      quiz: { q: 'What makes JavaScript unique?', opts: ['It only works on Apple devices','It\'s the only language browsers run natively','It was created by Google','It only handles visual styling'], ans: 1 },
      challenge: { t: 'Click Counter!', d: 'Add a button to your page. When clicked, display a counter that goes up by 1 each time. When it hits 10, show a "You did it!" message using alert().' },
    },
    {
      h: '📋 Forms & Handling User Input',
      p: `Forms let users TYPE information into your site — names, messages, search queries. Each input element has a <strong>value</strong> property that JavaScript can read. Combining forms with JavaScript event listeners is how login pages, search bars, and comment sections all work under the hood.`,
      code: '<span class="tag">&lt;input</span> <span class="atr">id=</span><span class="str">"nameInput"</span> <span class="atr">placeholder=</span><span class="str">"Your name"</span><span class="tag">&gt;</span>\n<span class="tag">&lt;button</span> <span class="atr">id=</span><span class="str">"greetBtn"</span><span class="tag">&gt;</span>Say Hi<span class="tag">&lt;/button&gt;</span>\n<span class="tag">&lt;p</span> <span class="atr">id=</span><span class="str">"output"</span><span class="tag">&gt;&lt;/p&gt;</span>\n\n<span class="tag">&lt;script&gt;</span>\ndocument.getElementById(<span class="str">\'greetBtn\'</span>).addEventListener(<span class="str">\'click\'</span>, () => {\n  <span class="kw">const</span> name = document.getElementById(<span class="str">\'nameInput\'</span>).value;\n  document.getElementById(<span class="str">\'output\'</span>).textContent = <span class="str">`Hello, ${name}! 👋`</span>;\n});\n<span class="tag">&lt;/script&gt;</span>',
      fact: 'Every search box, every login screen, every comment section you\'ve ever used is built on this exact pattern: read a form\'s value, then do something with it. You now understand the core mechanic behind a huge portion of the interactive web!',
      history: null,
      quiz: { q: 'How does JavaScript read what a user typed into an <input>?', opts: ['Using the .value property of the input element','Automatically, with no code needed','By refreshing the whole page','Using CSS'], ans: 0 },
      challenge: { t: 'Build a Mini Form!', d: 'Create an input + button that lets users add items to a simple shopping list displayed on the page. Each click should add the typed item below the previous ones.' },
    },
    {
      h: '🎯 Capstone: Build an Interactive Quiz Website',
      p: `Time to combine HTML structure, CSS styling, and JavaScript interactivity into one complete, professional-feeling webpage! This is the exact pattern used by real educational websites, including parts of this very academy.`,
      code: '<span class="tag">&lt;div</span> <span class="atr">id=</span><span class="str">"quiz"</span><span class="tag">&gt;</span>\n  <span class="tag">&lt;p&gt;</span>What language powers this website?<span class="tag">&lt;/p&gt;</span>\n  <span class="tag">&lt;button</span> <span class="atr">onclick=</span><span class="str">"checkAnswer(\'JavaScript\')"</span><span class="tag">&gt;</span>JavaScript<span class="tag">&lt;/button&gt;</span>\n  <span class="tag">&lt;button</span> <span class="atr">onclick=</span><span class="str">"checkAnswer(\'Python\')"</span><span class="tag">&gt;</span>Python<span class="tag">&lt;/button&gt;</span>\n<span class="tag">&lt;/div&gt;</span>\n\n<span class="tag">&lt;script&gt;</span>\n<span class="kw">function</span> <span class="fn">checkAnswer</span>(choice) {\n  <span class="kw">if</span> (choice === <span class="str">\'JavaScript\'</span>) <span class="fn">alert</span>(<span class="str">\'✅ Correct!\'</span>);\n  <span class="kw">else</span> <span class="fn">alert</span>(<span class="str">\'❌ Try again!\'</span>);\n}\n<span class="tag">&lt;/script&gt;</span>',
      fact: 'The three technologies you just learned — HTML, CSS, and JavaScript — are called "the web trio." Every single website on Earth, from the simplest blog to the most complex banking app, is built using some combination of these three.',
      history: null,
      quiz: { q: 'Which three technologies together make up "the web trio"?', opts: ['Python, Java, C++','HTML, CSS, JavaScript','Scratch, Blockly, Python','SQL, PHP, Ruby'], ans: 1 },
      challenge: { t: 'Build a 3-Question Quiz!', d: 'Extend the quiz above to have 3 questions with multiple buttons each, and a running score displayed on the page using JavaScript.' },
    },
  ],
};
