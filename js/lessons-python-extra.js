/* =================================================================
   TEAM21 ACADEMY — LESSONS: PYTHON PROJECTS & PYTHON+ML (Deep)
   ================================================================= */

T21.lessons = T21.lessons || {};

T21.lessons.python2 = {
  title: 'Python Projects', banner: 'python',
  subtitle: 'Real programs: games, file storage, and clean reusable code.',
  steps: [
    {
      h: '🎲 Build a Number Guessing Game',
      p: `Let's build a complete, playable game from scratch! The computer picks a secret random number, the player guesses, and your program gives "higher" or "lower" hints. We'll use <strong>loops</strong>, <strong>conditions</strong>, and <strong>user input</strong> together.
      <br><br>
      The <code>random</code> module is one of Python's "batteries included" tools — pre-built code you can import and use immediately rather than writing randomness logic from scratch yourself.`,
      code: '<span class="kw">import</span> random\n\nsecret  = random.<span class="fn">randint</span>(<span class="num">1</span>, <span class="num">100</span>)\nguesses = <span class="num">0</span>\n<span class="fn">print</span>(<span class="str">"🎲 Guess my number between 1 and 100!"</span>)\n\n<span class="kw">while True</span>:\n    guess   = <span class="fn">int</span>(<span class="fn">input</span>(<span class="str">"Your guess: "</span>))\n    guesses += <span class="num">1</span>\n    <span class="kw">if</span>   guess < secret: <span class="fn">print</span>(<span class="str">"📈 Higher!"</span>)\n    <span class="kw">elif</span> guess > secret: <span class="fn">print</span>(<span class="str">"📉 Lower!"</span>)\n    <span class="kw">else</span>:\n        <span class="fn">print</span>(<span class="str">f"🎉 Got it in {guesses} guesses!"</span>)\n        <span class="kw">break</span>',
      fact: 'Binary search — the algorithm behind efficient guessing — can find any number from 1 billion in just 30 guesses. It\'s used in every search engine and database!',
      history: 'bug_moth',
      quiz: { q: 'What does random.randint(1, 100) return?', opts: ['Prints 1 to 100','A random whole number from 1 to 100','Counts 1 to 100','Sorts 100 numbers'], ans: 1 },
      challenge: { t: 'Upgrade It!', d: 'Add a max of 7 guesses. If the player runs out, reveal the answer. Count and display guesses after winning. Can you add a "play again?" feature?' },
    },
    {
      h: '📁 Working with Files',
      p: `Real programs save and load data! Python makes reading and writing files simple with just a few lines. <strong>"w" mode</strong> writes (creates or overwrites). <strong>"r" mode</strong> reads. <strong>"a" mode</strong> appends (adds to end without deleting).
      <br><br>
      The <code>with</code> keyword is important: it automatically closes the file when you're done, even if an error happens partway through. Without it, you'd have to remember to call <code>.close()</code> manually every time — easy to forget!`,
      code: '<span class="cm"># Write to a file</span>\n<span class="kw">with</span> <span class="fn">open</span>(<span class="str">"scores.txt"</span>, <span class="str">"w"</span>) <span class="kw">as</span> f:\n    f.<span class="fn">write</span>(<span class="str">"Amara | 500\\n"</span>)\n    f.<span class="fn">write</span>(<span class="str">"Kofi  | 420\\n"</span>)\n\n<span class="cm"># Read it back</span>\n<span class="kw">with</span> <span class="fn">open</span>(<span class="str">"scores.txt"</span>, <span class="str">"r"</span>) <span class="kw">as</span> f:\n    <span class="fn">print</span>(<span class="str">"🏆 HIGH SCORES:"</span>)\n    <span class="fn">print</span>(f.<span class="fn">read</span>())',
      fact: 'Every document you\'ve ever saved — Word files, PDFs, spreadsheets — is organised data stored in a file. Now YOU can create and read files with your own code!',
      history: null,
      quiz: { q: 'Which file mode creates or overwrites a file?', opts: ['"r" (read)','"w" (write)','"a" (append)','"x" (create only)'], ans: 1 },
      challenge: { t: 'Save Your Scores!', d: 'Modify the guessing game to save the player\'s name and number of guesses to "scores.txt" when they win. Then load and display the top 5 scores at the start!' },
    },
    {
      h: '🔧 Functions, Parameters & Return Values',
      p: `Functions are named, reusable blocks of code. They take <strong>inputs</strong> (parameters) and return <strong>outputs</strong> (return values). The DRY principle — <em>Don't Repeat Yourself</em> — means writing a function once and calling it everywhere instead of copy-pasting code.
      <br><br>
      A function with a <code>return</code> statement sends a value back to wherever it was called, so you can store it in a variable or use it in further calculations. A function WITHOUT return just performs an action (like printing) but gives nothing back to use later.`,
      code: '<span class="kw">def</span> <span class="fn">grade_report</span>(name, score):\n    <span class="kw">if</span>   score >= <span class="num">90</span>: grade = <span class="str">"A ⭐"</span>\n    <span class="kw">elif</span> score >= <span class="num">80</span>: grade = <span class="str">"B 👍"</span>\n    <span class="kw">elif</span> score >= <span class="num">70</span>: grade = <span class="str">"C 😊"</span>\n    <span class="kw">else</span>:             grade = <span class="str">"D 📚"</span>\n    <span class="kw">return</span> grade   <span class="cm"># sends the value back!</span>\n\nresult = <span class="fn">grade_report</span>(<span class="str">"Amara"</span>, <span class="num">95</span>)\n<span class="fn">print</span>(<span class="str">f"Amara earned: {result}"</span>)',
      fact: '"Clean Code" by Robert C. Martin is one of the most read programming books ever. Its #1 rule: functions should do ONE thing, and do it well.',
      history: null,
      quiz: { q: 'What does the "return" keyword do in a function?', opts: ['Stops the entire program','Sends a value back to where the function was called','Prints to the screen','Deletes the function'], ans: 1 },
      challenge: { t: 'Grade Calculator!', d: 'Write a function average_grade(scores) that takes a LIST of scores and returns the average. Test it with a list of 6 numbers.' },
    },
    {
      h: '📚 Dictionaries — Labelled Data Pairs',
      p: `A <strong>dictionary</strong> stores data as <strong>key → value</strong> pairs, like a real dictionary maps a word to its meaning. Unlike lists (which use numeric positions), dictionaries let you look things up by a meaningful name. They're perfect for representing a single "thing" with multiple properties — like a student record.`,
      code: 'student = {\n    <span class="str">"name"</span>: <span class="str">"Zara"</span>,\n    <span class="str">"age"</span>: <span class="num">14</span>,\n    <span class="str">"scores"</span>: [<span class="num">88</span>, <span class="num">92</span>, <span class="num">79</span>]\n}\n\n<span class="fn">print</span>(student[<span class="str">"name"</span>])         <span class="cm"># "Zara"</span>\nstudent[<span class="str">"age"</span>] = <span class="num">15</span>             <span class="cm"># update a value</span>\n<span class="fn">print</span>(<span class="fn">sum</span>(student[<span class="str">"scores"</span>]))  <span class="cm"># adds the list inside!</span>',
      fact: 'Dictionaries (also called "hash maps" in other languages) are one of the most-used data structures in all of computing — they power databases, caches, and even how your phone\'s contacts app looks up a name instantly among thousands.',
      history: null,
      quiz: { q: 'How do you access a value in a Python dictionary?', opts: ['By its numeric position only','By its key name in square brackets','You cannot access values directly','By alphabetical order'], ans: 1 },
      challenge: { t: 'Build a Contact Card!', d: 'Create a dictionary representing a friend: name, age, favourite hobby, and a list of 2 favourite foods. Print a formatted introduction using all the fields.' },
    },
    {
      h: '🐛 Debugging Like a Professional',
      p: `Every programmer — even the most senior engineers at Google and Anthropic — writes bugs constantly. The skill that matters isn't avoiding all bugs; it's <strong>finding and fixing them efficiently.</strong> Here's the professional process:
      <br><br>
      <strong>1. Read the error message carefully.</strong> Python tells you the exact line number and type of error (e.g. <code>TypeError</code>, <code>NameError</code>). Don't panic — read what it actually says.
      <br><br>
      <strong>2. Use print() as a detective tool.</strong> Add temporary print statements to see what your variables actually contain at different points — often the bug becomes obvious once you SEE the real values.
      <br><br>
      <strong>3. Check one thing at a time.</strong> Comment out sections of code to isolate exactly where the problem starts.`,
      code: '<span class="cm"># Buggy code:</span>\nage = <span class="str">"12"</span>   <span class="cm"># oops — this is a STRING, not a number!</span>\n<span class="fn">print</span>(age + <span class="num">5</span>)  <span class="cm"># 💥 TypeError!</span>\n\n<span class="cm"># Debugging with print():</span>\n<span class="fn">print</span>(<span class="fn">type</span>(age))  <span class="cm"># reveals: <class \'str\'> — found it!</span>\n\n<span class="cm"># Fixed code:</span>\nage = <span class="fn">int</span>(age)  <span class="cm"># convert string to int first</span>\n<span class="fn">print</span>(age + <span class="num">5</span>)  <span class="cm"># ✅ 17</span>',
      fact: 'The word "debugging" became popular after Grace Hopper\'s team found an actual moth stuck in a computer relay in 1947, causing a malfunction. They taped it into their logbook — which still exists in a museum today!',
      history: 'grace_hopper',
      quiz: { q: 'What is often the FIRST step in debugging a Python error?', opts: ['Delete all your code and start over','Read the error message carefully for the line number and error type','Restart your computer','Ignore it and run the code again'], ans: 1 },
      challenge: { t: 'Fix the Bug!', d: 'This code has a bug: name = "Sam"  print("Age next year: " + age + 1). Find the problem (hint: type mismatch) and rewrite it correctly.' },
    },
    {
      h: '🎯 Capstone: Build a To-Do List Manager',
      p: `Time to combine lists, dictionaries, functions, and file saving into a complete program! A to-do list manager is exactly the kind of small, complete tool that mirrors real productivity apps — and it touches almost every concept from this course.`,
      code: '<span class="kw">def</span> <span class="fn">add_task</span>(tasks, name, priority):\n    tasks.<span class="fn">append</span>({<span class="str">"task"</span>: name, <span class="str">"priority"</span>: priority, <span class="str">"done"</span>: <span class="kw">False</span>})\n\n<span class="kw">def</span> <span class="fn">show_tasks</span>(tasks):\n    <span class="kw">for</span> i, t <span class="kw">in</span> <span class="fn">enumerate</span>(tasks):\n        status = <span class="str">"✅"</span> <span class="kw">if</span> t[<span class="str">"done"</span>] <span class="kw">else</span> <span class="str">"⬜"</span>\n        <span class="fn">print</span>(<span class="str">f"{i+1}. {status} [{t[\'priority\']}] {t[\'task\']}"</span>)\n\ntasks = []\n<span class="fn">add_task</span>(tasks, <span class="str">"Finish Python homework"</span>, <span class="str">"High"</span>)\n<span class="fn">add_task</span>(tasks, <span class="str">"Walk the dog"</span>, <span class="str">"Medium"</span>)\ntasks[<span class="num">0</span>][<span class="str">"done"</span>] = <span class="kw">True</span>\n<span class="fn">show_tasks</span>(tasks)',
      fact: 'Combining several "small" concepts into one working program is exactly what professional software engineering looks like — every big app you use is just thousands of small, well-organised pieces like this!',
      history: null,
      quiz: { q: 'In the capstone code, what data structure represents EACH individual task?', opts: ['A single string','A dictionary with multiple fields','An integer','A boolean'], ans: 1 },
      challenge: { t: 'Extend the Manager!', d: 'Add a function remove_task(tasks, index) that deletes a task. Add file saving so tasks persist between runs using the file techniques from earlier in this course.' },
    },
  ],
};

T21.lessons.python3 = {
  title: 'Python & Machine Learning', banner: 'python',
  subtitle: 'From data and statistics to real machine learning fundamentals.',
  steps: [
    {
      h: '🧠 What Machine Learning Really Means',
      p: `Machine Learning (ML) is teaching computers to find patterns in data and make predictions, rather than following fixed rules a programmer wrote by hand. Python is the #1 ML language because of its readable syntax and powerful libraries (NumPy, Pandas, scikit-learn, PyTorch, TensorFlow).
      <br><br>
      There are 3 main types of machine learning you should know: <strong>Supervised learning</strong> (learning from labelled examples — "here are 1000 emails marked spam or not-spam, learn the pattern"), <strong>Unsupervised learning</strong> (finding hidden structure with NO labels — "group these customers into similar clusters"), and <strong>Reinforcement learning</strong> (learning through trial, error, and rewards — how game-playing AIs like AlphaGo learned).`,
      code: '<span class="cm"># A tiny SUPERVISED learning example — rule discovered from data</span>\n<span class="kw">def</span> <span class="fn">is_spam</span>(email):\n    spam_words = [<span class="str">"won"</span>, <span class="str">"free"</span>, <span class="str">"prize"</span>, <span class="str">"click"</span>, <span class="str">"urgent"</span>]\n    email_lower = email.<span class="fn">lower</span>()\n    matches = [w <span class="kw">for</span> w <span class="kw">in</span> spam_words <span class="kw">if</span> w <span class="kw">in</span> email_lower]\n    confidence = <span class="fn">len</span>(matches) / <span class="fn">len</span>(spam_words) * <span class="num">100</span>\n    <span class="kw">return</span> <span class="fn">len</span>(matches) > <span class="num">0</span>, <span class="fn">round</span>(confidence, <span class="num">1</span>)\n\nspam, conf = <span class="fn">is_spam</span>(<span class="str">"You won a FREE prize, click now!"</span>)\n<span class="fn">print</span>(<span class="str">f"Spam: {spam}, Confidence: {conf}%"</span>)',
      fact: 'GPT-4 was trained on roughly 45 terabytes of text — equivalent to over 10 billion books. Your spam classifier today uses the same LOGIC as trillion-dollar AI systems, just at a smaller scale!',
      history: 'ml_imagenet',
      quiz: { q: 'Which type of ML learns from data that has NO labels, finding hidden groups instead?', opts: ['Supervised learning','Unsupervised learning','Reinforcement learning','None of these'], ans: 1 },
      challenge: { t: 'Classify the ML Type!', d: 'For each: (1) Netflix grouping similar viewers without being told categories, (2) A spam filter trained on emails marked spam/not-spam, (3) A robot learning to walk through trial and error. Match each to supervised, unsupervised, or reinforcement learning.' },
    },
    {
      h: '📊 Lists, Statistics & Data Analysis',
      p: `AI needs <strong>massive amounts of data</strong> to learn from. In Python, we store and analyse data using lists and built-in functions. Understanding basic statistics — mean (average), min, max, and distributions — is the foundation of all data science and AI work.`,
      code: 'scores = [<span class="num">92</span>, <span class="num">87</span>, <span class="num">95</span>, <span class="num">78</span>, <span class="num">100</span>, <span class="num">63</span>, <span class="num">88</span>]\n\n<span class="fn">print</span>(<span class="str">f"Highest:  {<span class="fn">max</span>(scores)}"</span>)\n<span class="fn">print</span>(<span class="str">f"Lowest:   {<span class="fn">min</span>(scores)}"</span>)\n<span class="fn">print</span>(<span class="str">f"Average:  {<span class="fn">sum</span>(scores)/<span class="fn">len</span>(scores):.1f}"</span>)\n\n<span class="cm"># List comprehension — Python superpower!</span>\nhigh = [s <span class="kw">for</span> s <span class="kw">in</span> scores <span class="kw">if</span> s > <span class="num">85</span>]\nlow  = [s <span class="kw">for</span> s <span class="kw">in</span> scores <span class="kw">if</span> s < <span class="num">70</span>]\n<span class="fn">print</span>(<span class="str">f"Top students: {high}"</span>)',
      fact: 'Netflix analyses billions of data points every day to decide what to recommend to each of its 300 million users. Every recommendation is just min(), max(), average() on huge datasets!',
      history: null,
      quiz: { q: 'Which Python function finds the largest value in a list?', opts: ['largest()','top()','max()','biggest()'], ans: 2 },
      challenge: { t: 'Data Analyst!', d: 'Create a list of 10 test scores. Write a function returning: average, number of passes (≥60), number of fails (<60), highest, lowest. Print a class summary report!' },
    },
    {
      h: '🤖 Building a Rule-Based Classifier',
      p: `Before jumping to "real" trained ML models, it's important to understand <strong>rule-based classifiers</strong> — programs that make decisions using hand-written conditional logic. These are the conceptual stepping stone to ML: a real ML model essentially learns rules like these AUTOMATICALLY from data, instead of a human writing them by hand.`,
      code: '<span class="kw">def</span> <span class="fn">classify_weather</span>(temp_celsius):\n    <span class="str">"""Rule-based classifier."""</span>\n    <span class="kw">if</span>   temp_celsius > <span class="num">35</span>: <span class="kw">return</span> <span class="str">"🔥 Extreme Heat"</span>\n    <span class="kw">elif</span> temp_celsius > <span class="num">25</span>: <span class="kw">return</span> <span class="str">"☀️  Warm & Sunny"</span>\n    <span class="kw">elif</span> temp_celsius > <span class="num">15</span>: <span class="kw">return</span> <span class="str">"🌤️  Comfortable"</span>\n    <span class="kw">elif</span> temp_celsius > <span class="num">5</span>:  <span class="kw">return</span> <span class="str">"🧥 Cold"</span>\n    <span class="kw">else</span>:                  <span class="kw">return</span> <span class="str">"❄️  Freezing!"</span>\n\n<span class="kw">for</span> temp <span class="kw">in</span> [<span class="num">38</span>, <span class="num">22</span>, <span class="num">17</span>, <span class="num">3</span>, <span class="num">-5</span>]:\n    <span class="fn">print</span>(<span class="str">f"{temp}°C → {<span class="fn">classify_weather</span>(temp)}"</span>)',
      fact: 'AlphaGo, the AI that defeated the world\'s best Go player in 2016, learned by playing millions of games against itself. The core logic was written in Python — functions calling functions calling functions!',
      history: 'ml_alphago',
      quiz: { q: 'What is the key difference between a rule-based classifier and a trained ML model?', opts: ['Rule-based classifiers run faster always','A trained ML model discovers its rules automatically from data instead of a human writing them','They produce completely different types of output','There is no real difference'], ans: 1 },
      challenge: { t: 'Your AI Advisor!', d: 'Create a function that advises a student based on score AND hours studied: high score + high effort = "Star student!". Try all 4 combinations of high/low for both inputs!' },
    },
    {
      h: '📈 Training, Testing & Overfitting',
      p: `Real ML practice involves splitting your data into a <strong>training set</strong> (examples the model learns from) and a <strong>test set</strong> (examples held back to check if the model actually learned general patterns, or just memorised the training data).
      <br><br>
      <strong>Overfitting</strong> is a critical concept: it happens when a model performs great on training data but poorly on new, unseen data — like a student who memorised practice test answers instead of understanding the topic, then fails the real exam because the questions are phrased differently.`,
      code: '<span class="cm"># Simplified illustration of train/test split</span>\nall_data = [<span class="num">1</span>,<span class="num">2</span>,<span class="num">3</span>,<span class="num">4</span>,<span class="num">5</span>,<span class="num">6</span>,<span class="num">7</span>,<span class="num">8</span>,<span class="num">9</span>,<span class="num">10</span>]\n\nsplit_point = <span class="fn">int</span>(<span class="fn">len</span>(all_data) * <span class="num">0.8</span>)  <span class="cm"># 80% train, 20% test</span>\ntraining_set = all_data[:split_point]\ntest_set     = all_data[split_point:]\n\n<span class="fn">print</span>(<span class="str">f"Train on: {training_set}"</span>)\n<span class="fn">print</span>(<span class="str">f"Test on:  {test_set}"</span>)\n<span class="cm"># A model that does GREAT on training but BAD on test</span>\n<span class="cm"># is "overfitting" — it memorised instead of learning!</span>',
      fact: 'Researchers often hold back 10-30% of their data purely for testing — never letting the model see it during training — specifically to catch overfitting before deploying a model into the real world.',
      history: null,
      quiz: { q: 'What is "overfitting" in machine learning?', opts: ['When a model is too large to fit on a computer','When a model performs well on training data but poorly on new, unseen data','When training takes too long','When a model has too few examples'], ans: 1 },
      challenge: { t: 'Spot Overfitting', d: 'A student memorises last year\'s exact exam questions and answers, scoring 100% on a practice test using THOSE questions, but only 40% on the real exam with different questions. Explain why this is exactly like an overfitted ML model.' },
    },
    {
      h: '🔡 A Taste of Real NLP — Sentiment Analysis',
      p: `Let's connect this course to the AI & NLP course you may also explore: <strong>sentiment analysis</strong> is a classic NLP task — automatically detecting whether text expresses positive, negative, or neutral feeling. Real systems (including ones powering customer service tools) use trained models for this, but we can build a simplified rule-based version to understand the core idea.`,
      code: '<span class="kw">def</span> <span class="fn">analyze_sentiment</span>(text):\n    positive_words = [<span class="str">"love"</span>, <span class="str">"great"</span>, <span class="str">"awesome"</span>, <span class="str">"happy"</span>, <span class="str">"good"</span>]\n    negative_words = [<span class="str">"hate"</span>, <span class="str">"bad"</span>, <span class="str">"terrible"</span>, <span class="str">"sad"</span>, <span class="str">"awful"</span>]\n\n    words = text.<span class="fn">lower</span>().<span class="fn">split</span>()\n    pos_count = <span class="fn">sum</span>(<span class="num">1</span> <span class="kw">for</span> w <span class="kw">in</span> words <span class="kw">if</span> w <span class="kw">in</span> positive_words)\n    neg_count = <span class="fn">sum</span>(<span class="num">1</span> <span class="kw">for</span> w <span class="kw">in</span> words <span class="kw">if</span> w <span class="kw">in</span> negative_words)\n\n    <span class="kw">if</span> pos_count > neg_count: <span class="kw">return</span> <span class="str">"😊 Positive"</span>\n    <span class="kw">elif</span> neg_count > pos_count: <span class="kw">return</span> <span class="str">"😢 Negative"</span>\n    <span class="kw">else</span>: <span class="kw">return</span> <span class="str">"😐 Neutral"</span>\n\n<span class="fn">print</span>(<span class="fn">analyze_sentiment</span>(<span class="str">"I love this awesome game!"</span>))',
      fact: 'Real sentiment analysis models (like the ones used to scan millions of product reviews) are trained on huge labelled datasets, and modern LLM-based approaches can detect subtle sentiment like sarcasm — something simple keyword-matching completely misses!',
      history: 'ml_gpt_chatgpt',
      quiz: { q: 'What is a key limitation of the simple keyword-matching sentiment analyser shown here?', opts: ['It runs too slowly','It cannot detect sarcasm or context-dependent meaning','It only works in French','It requires the internet'], ans: 1 },
      challenge: { t: 'Trick the Classifier!', d: 'Write a sarcastic sentence like "Oh great, ANOTHER Monday" that uses a positive word but means something negative. Run it through the analyser above. Did it get fooled? Why?' },
    },
    {
      h: '🎯 Capstone: Build a Mini Recommendation Engine',
      p: `Recommendation engines (like the ones suggesting videos, songs, or products) are one of the most common real-world ML applications. Let's build a simplified version using a technique called "similarity scoring" — finding items that share the most attributes with something the user already likes.`,
      code: 'movies = {\n    <span class="str">"Space Quest"</span>:    {<span class="str">"genre"</span>: <span class="str">"sci-fi"</span>, <span class="str">"action"</span>: <span class="num">8</span>},\n    <span class="str">"Laugh Out Loud"</span>: {<span class="str">"genre"</span>: <span class="str">"comedy"</span>, <span class="str">"action"</span>: <span class="num">2</span>},\n    <span class="str">"Robot Wars"</span>:     {<span class="str">"genre"</span>: <span class="str">"sci-fi"</span>, <span class="str">"action"</span>: <span class="num">9</span>},\n}\n\n<span class="kw">def</span> <span class="fn">recommend</span>(liked_movie):\n    liked = movies[liked_movie]\n    <span class="kw">for</span> title, info <span class="kw">in</span> movies.items():\n        <span class="kw">if</span> title != liked_movie <span class="kw">and</span> info[<span class="str">"genre"</span>] == liked[<span class="str">"genre"</span>]:\n            <span class="fn">print</span>(<span class="str">f"Because you liked {liked_movie}, try: {title}"</span>)\n\n<span class="fn">recommend</span>(<span class="str">"Space Quest"</span>)',
      fact: 'Real recommendation engines (Netflix, Spotify, YouTube) use far more complex similarity calculations across hundreds of attributes and billions of data points — but the CORE idea of "find similar things to what you already liked" remains exactly the same as our simplified version.',
      history: null,
      quiz: { q: 'What core idea powers most recommendation engines?', opts: ['Picking items completely at random','Finding items similar to what you already liked','Always recommending the newest releases','Recommending the cheapest items'], ans: 1 },
      challenge: { t: 'Extend the Recommender!', d: 'Add 3 more movies to the dictionary. Modify recommend() to also consider the "action" rating — only recommend movies within 2 points of the liked movie\'s action score, not just matching genre.' },
    },
  ],
};
