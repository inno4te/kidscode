/* =================================================================
   TEAM21 ACADEMY — LESSONS: AI & HOW CLAUDE THINKS
   The flagship deep-dive course: how AI is built, how it learns,
   how LLMs/NLP work, and how to prompt effectively.
   ================================================================= */

T21.lessons = T21.lessons || {};

T21.lessons.ai = {
  title: 'AI & How Claude Thinks',
  banner: 'ai',
  subtitle: 'From the first artificial neuron to modern AI assistants — go inside the machine.',
  steps: [
    /* ============ STEP 1 ============ */
    {
      h: '🧠 What Is Artificial Intelligence, Really?',
      p: `Artificial Intelligence is a broad term for getting computers to do things that normally require human-like thinking: recognising images, understanding language, making decisions, or learning from experience. But here's the key idea this entire course is built on: <strong>AI is not magic — it's mathematics wearing a clever disguise.</strong>
      <br><br>
      There are two very different kinds of AI you should know apart:
      <br><br>
      <strong>1. Rule-based AI</strong> — a programmer writes explicit "if this, then that" rules by hand. A chess program that checks "if opponent's queen is undefended, capture it" is rule-based. It's predictable but limited — it can only do exactly what was anticipated.
      <br><br>
      <strong>2. Machine Learning (ML)</strong> — instead of writing rules, you show the computer thousands or millions of examples, and it discovers the patterns itself. A spam filter that has "seen" a million emails learns what spam looks like without anyone writing a single "if" rule about it.
      <br><br>
      Modern AI systems like Claude are built almost entirely using the second approach — at a massive scale.`,
      visual: null,
      code: null,
      fact: 'The term "Artificial Intelligence" was coined in 1956 at a summer workshop at Dartmouth College. The organisers believed a small group could solve "every aspect of learning" in a single summer. It took over 65 years (and counting) to get where we are today!',
      history: 'ml_perceptron',
      quiz: { q: 'What is the key difference between rule-based AI and Machine Learning?', opts: ['Rule-based AI is newer','Machine Learning learns patterns from examples instead of explicit rules','They are exactly the same thing','Rule-based AI requires no programmer'], ans: 1 },
      challenge: { t: 'Spot the Difference', d: 'List 3 apps or devices you use daily. For each, guess: is it likely rule-based (fixed instructions) or ML-based (learned from data)? A calculator vs. a photo app that recognises faces, for example.' },
    },

    /* ============ STEP 2 ============ */
    {
      h: '🔢 Step One: Turning Everything Into Numbers',
      p: `Here's a secret that surprises most beginners: <strong>computers cannot understand words, pictures, or sounds at all.</strong> They can only work with numbers. Every single thing an AI processes — a photo of a cat, the word "hello," a song — must first be converted into long lists of numbers.
      <br><br>
      For images, this is fairly intuitive: each pixel has a colour, and colour can be represented as numbers (for example, Red=255, Green=0, Blue=0 for pure red). A photo is really just a giant grid of numbers.
      <br><br>
      For text, it's trickier. How do you turn the word "happy" into numbers? Early AI systems used simple tricks like assigning each word an ID number. Modern systems use something far more powerful called <strong>embeddings</strong> — converting each word (or even part of a word, called a "token") into a list of hundreds of numbers that captures its <em>meaning</em>, not just its identity. Words used in similar contexts end up with mathematically similar number-lists. That's how "happy" and "joyful" end up "close" to each other numerically, while "happy" and "telephone" end up far apart.`,
      code: '<span class="cm"># A tiny, simplified illustration of an embedding</span>\n<span class="cm"># Real embeddings have hundreds of numbers per word!</span>\n\nembeddings = {\n    <span class="str">"happy"</span>:  [<span class="num">0.92</span>, <span class="num">0.81</span>, <span class="num">0.10</span>],\n    <span class="str">"joyful"</span>: [<span class="num">0.90</span>, <span class="num">0.79</span>, <span class="num">0.12</span>],  <span class="cm"># very close to "happy"!</span>\n    <span class="str">"sad"</span>:    [<span class="num">0.05</span>, <span class="num">0.15</span>, <span class="num">0.88</span>],  <span class="cm"># far from "happy"</span>\n    <span class="str">"telephone"</span>: [<span class="num">0.50</span>, <span class="num">0.02</span>, <span class="num">0.49</span>], <span class="cm"># unrelated, also far</span>\n}',
      fact: 'A modern AI model like Claude doesn\'t represent each word with 3 numbers like our toy example — it uses thousands of numbers (dimensions) per token. The word "bank" can even shift its numerical meaning slightly depending on whether the sentence is about rivers or money!',
      history: 'binary_leibniz',
      quiz: { q: 'Why do words need to be converted into numbers before an AI can process them?', opts: ['Numbers are prettier than letters','Computers can only fundamentally work with numbers, not raw text or pixels','It makes files smaller','It\'s a legal requirement'], ans: 1 },
      challenge: { t: 'Embedding Intuition', d: 'Without writing code: pick 5 words. Guess which pairs would be numerically "close" to each other in meaning-space and which would be "far apart." Compare your intuition with a friend\'s — do you agree?' },
    },

    /* ============ STEP 3 ============ */
    {
      h: '🕸️ Neural Networks — Inspired by (Simplified) Brains',
      p: `A <strong>neural network</strong> is the core structure behind almost all modern AI. It's loosely inspired by how brain cells (neurons) connect, though it's vastly simpler than a real brain.
      <br><br>
      Here's the basic idea: a neural network is built from layers of artificial "neurons." Each neuron takes in some numbers, multiplies them by adjustable values called <strong>weights</strong>, adds them up, and passes the result to the next layer. Information flows from an <strong>input layer</strong> (the data going in), through one or more <strong>hidden layers</strong> (where the real "thinking" happens), to an <strong>output layer</strong> (the answer).
      <br><br>
      The magic isn't in any single neuron — it's incredibly simple, just multiplication and addition. The magic is in having <em>millions or billions</em> of these simple units connected together, each with its own slightly different weight, working in parallel.
      <br><br>
      <strong>Training</strong> is the process of adjusting all those weights. You show the network an example, check how wrong its answer was, and nudge every single weight slightly in the direction that would have made the answer more correct. Repeat this process billions of times across millions of examples, and the network gradually gets better. This nudging process has a name: <strong>backpropagation</strong>.`,
      visual: 'INPUT LAYER       HIDDEN LAYER       OUTPUT LAYER\n   ●  ──────╮     ╭──●──╮\n   ●  ──────┼────┤  ●   ├────╮  ●  → "Cat" (87% confident)\n   ●  ──────╯     ╰──●──╯    ╰─ ●  → "Dog" (13% confident)\n  (pixels)        (patterns)   (decision)\n\nEach connection (──) has a WEIGHT.\nTraining = adjusting millions of weights to reduce errors.',
      code: null,
      fact: 'The "neural" in neural network is a loose metaphor, not a literal copy of the brain. Real biological neurons are vastly more complex — they use chemistry, timing, and structures we still don\'t fully understand. AI researchers borrowed the inspiration, not a blueprint.',
      history: 'ml_ai_winter',
      quiz: { q: 'What does "training" a neural network actually mean?', opts: ['Making the computer exercise physically','Repeatedly adjusting the weights to reduce errors on example data','Installing new hardware','Writing more if/else rules'], ans: 1 },
      challenge: { t: 'Weighted Thinking', d: 'Imagine you\'re deciding whether to bring an umbrella using 3 inputs: cloud cover, forecast %, and how heavy your bag already is. Assign each a "weight" (importance) from 1-10. Which one should weigh the most in your decision?' },
    },

    /* ============ STEP 4 ============ */
    {
      h: '📚 From Neural Networks to Language Models',
      p: `So how do you go from "a network that recognises cats in photos" to "a chatbot that can write essays and explain physics"? The answer is a special kind of neural network architecture called a <strong>Transformer</strong>, introduced in a famous 2017 research paper called <em>"Attention Is All You Need."</em>
      <br><br>
      A <strong>Large Language Model (LLM)</strong> — like the model powering Claude — is a Transformer trained on a staggering amount of text: books, websites, articles, code, conversations. Its core training task is surprisingly simple to describe: <strong>predict the next word (technically, the next "token") in a sequence.</strong>
      <br><br>
      Give it "The capital of France is" and a well-trained model assigns a very high probability to "Paris" and a near-zero probability to "banana." It learned this not because anyone told it "Paris is the capital of France" as a rule — it learned it because that pattern appeared correctly, over and over, across enormous amounts of text it was trained on.
      <br><br>
      The breakthrough innovation in Transformers is called <strong>attention</strong> — a mechanism that lets the model weigh which earlier words in a sentence matter most for predicting the next one. In "The trophy didn't fit in the suitcase because <em>it</em> was too big," attention helps the model figure out that "it" refers to the trophy, not the suitcase — by learning to focus on the most relevant earlier words.`,
      code: '<span class="cm"># Conceptually simplified — NOT how it\'s really coded</span>\n<span class="cm"># but this is literally the training objective:</span>\n\nsentence = <span class="str">"The capital of France is"</span>\nnext_word_probabilities = model.<span class="fn">predict_next</span>(sentence)\n\n<span class="cm"># Output (simplified):</span>\n<span class="cm"># "Paris"   → 94.2%</span>\n<span class="cm"># "located" → 2.1%</span>\n<span class="cm"># "a"       → 0.8%</span>\n<span class="cm"># "banana"  → 0.0001%</span>',
      fact: 'Every major AI chatbot you\'ve heard of — Claude, ChatGPT, Gemini, Llama — is built on the Transformer architecture from that single 2017 paper. It\'s arguably the most consequential research paper in modern computing history.',
      history: 'ml_transformer',
      quiz: { q: 'What is the core training task of a Large Language Model?', opts: ['Sorting numbers quickly','Predicting the next word/token in a sequence of text','Drawing pictures','Translating binary code'], ans: 1 },
      challenge: { t: 'Predict the Next Word', d: 'Write down 3 incomplete sentences (like "Once upon a..."). For each, write the word YOU think is most likely to come next, and estimate how confident you are (as a %). That confidence estimate is basically what an LLM calculates at huge scale!' },
    },

    /* ============ STEP 5 ============ */
    {
      h: '🏗️ How a Model Like Claude Is Actually Built',
      p: `Building a model like Claude happens in distinct stages — think of it like educating a person from childhood through to a professional career:
      <br><br>
      <strong>1. Pre-training</strong> — the model reads an enormous, broad swath of text (think: a meaningful fraction of the public internet, books, and code) and learns general language patterns, facts, and reasoning by repeatedly predicting next-tokens. This stage alone can take months and cost tens of millions of dollars in computing power.
      <br><br>
      <strong>2. Fine-tuning</strong> — the broadly-trained model is then refined on more targeted, high-quality examples, often including demonstrations of good answers written or selected by humans, to shape its style and capabilities.
      <br><br>
      <strong>3. RLHF & Constitutional AI</strong> — short for "Reinforcement Learning from Human Feedback." Humans (and in Anthropic's case, also a set of written principles called a "constitution") rate or rank different possible responses, and the model is further adjusted to produce more of the highly-rated kind of answers and fewer of the poorly-rated kind — including being helpful, honest, and avoiding harmful outputs.
      <br><br>
      <strong>4. Evaluation & Red-teaming</strong> — before release, the model is rigorously tested, including by specialists trying deliberately to make it misbehave ("red-teaming"), so weaknesses can be fixed.
      <br><br>
      This is why Claude isn't just "a program that completes text" — it has gone through multiple stages specifically designed to make its completions helpful and aligned with human intentions.`,
      visual: 'STAGE 1: PRE-TRAINING\n  📚📚📚📚📚 (vast text) → learns language & facts\n          ↓\nSTAGE 2: FINE-TUNING\n  ✍️ (curated examples) → learns helpful style\n          ↓\nSTAGE 3: RLHF / CONSTITUTIONAL AI\n  👍👎 (human + principle feedback) → learns values & safety\n          ↓\nSTAGE 4: EVALUATION & RED-TEAMING\n  🔍 (rigorous testing) → fixes weaknesses before release',
      code: null,
      fact: 'Training the largest AI models can consume as much electricity as a small town for months, and a single full training run can cost more than many feature films. This is one reason cutting-edge AI development is concentrated among a handful of organisations.',
      history: 'ml_claude_constitutional',
      quiz: { q: 'What is RLHF used for in building a model like Claude?', opts: ['Making the model run faster','Adjusting the model using human (and principle-based) feedback on response quality','Compressing the model file size','Translating the model into other languages'], ans: 1 },
      challenge: { t: 'Design a Constitution', d: 'If you were writing 3 simple rules ("a constitution") for how a helpful AI assistant should behave, what would they be? Try to make them general enough to apply to almost any conversation.' },
    },

    /* ============ STEP 6 ============ */
    {
      h: '💬 What "NLP" Means and How Claude Reads You',
      p: `<strong>NLP (Natural Language Processing)</strong> is the field of AI focused specifically on understanding and generating human language. It's the umbrella term covering everything from spam filters to translation apps to assistants like Claude. Here's the pipeline, simplified:
      <br><br>
      <strong>1. Tokenization</strong> — your message is broken into "tokens," which are often word-pieces rather than whole words. "Unbelievable" might split into "Un," "believ," and "able." This lets the model handle rare words, names, and even typos more gracefully than if it only knew whole words.
      <br><br>
      <strong>2. Context window</strong> — the model considers a limited stretch of recent text (your conversation so far) called the context window. Modern models like Claude can hold very long context windows — enough to read entire books in one go — but it's still finite. This is why very long conversations may eventually need summarising.
      <br><br>
      <strong>3. Attention across context</strong> — for every new token it generates, the model "looks back" across the whole context window using the attention mechanism, weighing which earlier parts of the conversation are most relevant right now.
      <br><br>
      <strong>4. Sampling the output</strong> — rather than always picking the single most probable next word (which can sound robotic and repetitive), the model samples from its probability distribution with some controlled randomness, which is part of why you can ask the same question twice and get slightly different (but both reasonable) phrasings.
      <br><br>
      Crucially: Claude does <strong>not</strong> have a database of pre-written answers it's looking up. Every response is generated token-by-token, fresh, based on patterns learned during training plus the specific context of your conversation.`,
      code: '<span class="cm"># Simplified tokenization example</span>\nsentence = <span class="str">"Unbelievable coding skills!"</span>\n\ntokens = [<span class="str">"Un"</span>, <span class="str">"believ"</span>, <span class="str">"able"</span>, <span class="str">" coding"</span>, <span class="str">" skills"</span>, <span class="str">"!"</span>]\n\n<span class="cm"># Real tokenizers (like Claude\'s) use ~100,000+</span>\n<span class="cm"># possible token pieces, learned from data, not</span>\n<span class="cm"># simple hand-written rules!</span>',
      fact: 'Because models predict one token at a time and "look back" over everything before it, an LLM technically regenerates its understanding of the ENTIRE conversation every single time it produces the next word. It has no separate persistent memory between messages unless a product explicitly adds that feature.',
      history: null,
      quiz: { q: 'What is a "context window" in an LLM like Claude?', opts: ['A pop-up window on the screen','The limited stretch of recent conversation text the model can consider at once','A type of error message','The model\'s file size'], ans: 1 },
      challenge: { t: 'Tokenize It Yourself', d: 'Take the word "internationalization." Try splitting it into 3-4 smaller meaningful chunks the way a tokenizer might. There\'s no single correct answer — that\'s the point; tokenizers learn their own splitting patterns from data!' },
    },

    /* ============ STEP 7 ============ */
    {
      h: '🎯 Prompt Engineering — Getting the Best Out of Claude',
      p: `Since Claude generates answers based on patterns and the context you provide, <strong>how you ask matters enormously.</strong> This skill is called <strong>prompt engineering</strong>, and it's quickly becoming as valuable as traditional coding skills. Here are professional-level techniques:
      <br><br>
      <strong>1. Be specific about the output you want.</strong> Instead of "write about dogs," try "write a 150-word, upbeat paragraph for kids explaining why dogs make great pets, including 2 fun facts." Specificity removes guesswork.
      <br><br>
      <strong>2. Give Claude a role or persona when useful.</strong> "Explain photosynthesis as if you're a friendly tour guide at a botanical garden" produces a noticeably different (and often better-fitted) tone than a bare request.
      <br><br>
      <strong>3. Show, don't just tell — use examples.</strong> If you want a specific format, show ONE example of input → desired output, and Claude will often match that pattern precisely. This is called "few-shot prompting."
      <br><br>
      <strong>4. Ask for step-by-step reasoning on hard problems.</strong> Adding "think through this step-by-step before giving your final answer" measurably improves accuracy on maths and logic problems, because it gives the model room to "show its work" rather than jumping straight to a guess.
      <br><br>
      <strong>5. Iterate — treat it like a conversation, not a vending machine.</strong> If the first answer isn't quite right, tell Claude specifically what to change ("shorter," "more formal," "add an example") rather than starting over from scratch.
      <br><br>
      <strong>6. Give context Claude can't otherwise know.</strong> Mentioning your age, your goal, your skill level, or relevant background dramatically improves how well-targeted the answer is.`,
      code: '<span class="cm">❌ Weak prompt:</span>\n<span class="str">"Tell me about the water cycle"</span>\n\n<span class="cm">✅ Strong prompt:</span>\n<span class="str">"Explain the water cycle to a curious 10-year-old\nin 4 short steps, using one fun real-world example\nfor each step. Keep it under 150 words total."</span>',
      fact: 'Researchers have found that simply adding the phrase "let\'s think step by step" to a prompt can significantly boost an LLM\'s accuracy on multi-step reasoning problems — a technique now called "chain-of-thought prompting," and it costs you nothing extra to try!',
      history: null,
      quiz: { q: 'Why does giving Claude an example of your desired output format often help?', opts: ['It makes Claude work slower on purpose','It uses "few-shot prompting" to show the exact pattern you want, reducing guesswork','It is required for the model to function at all','It only works for maths questions'], ans: 1 },
      challenge: { t: 'Rewrite a Weak Prompt', d: 'Take this weak prompt: "Help me with my essay." Rewrite it into a strong, specific prompt using at least 3 of the 6 techniques above (specificity, role, examples, step-by-step, iteration, context).' },
    },

    /* ============ STEP 8 ============ */
    {
      h: '🛡️ AI\'s Limits, Honesty, and Being a Responsible User',
      p: `To truly get the best out of AI, you need to understand what it <strong>cannot</strong> do reliably, so you can use it wisely:
      <br><br>
      <strong>Hallucination</strong> — because models generate plausible-sounding text based on patterns, they can sometimes produce confident-sounding but factually wrong statements, especially about obscure facts, exact citations, or recent events past their training cutoff. Always verify important facts, especially for schoolwork or anything that matters.
      <br><br>
      <strong>No true understanding of "now"</strong> — a model's core knowledge comes from training data up to a certain cutoff date. Good AI products (including Claude) can use tools like web search to check current information, but the model itself doesn't automatically "know" today's news unless it looks it up.
      <br><br>
      <strong>Bias from training data</strong> — since models learn patterns from human-written text, they can absorb and sometimes repeat societal biases present in that data. Responsible AI companies invest heavily in detecting and reducing this, but no system is perfect.
      <br><br>
      <strong>Why this all matters for YOU as a future builder or user</strong>: the best AI users treat these tools as extremely capable collaborators, not infallible oracles. Cross-check important facts. Ask Claude to explain its reasoning so you can evaluate it. Use AI to accelerate learning, not to skip understanding entirely — because the skill of judging whether an answer is good is one no AI can do for you yet.
      <br><br>
      You're now equipped with a real, professional-level mental model of how modern AI works — from raw numbers, to neural networks, to Transformers, to the careful, multi-stage process that shapes a model like Claude into something genuinely helpful.`,
      code: null,
      fact: 'Anthropic, the company behind Claude, was founded in 2021 by a team that included former leaders of OpenAI\'s safety research, specifically to focus on making advanced AI safe and beneficial — making AI safety research a central mission rather than an afterthought.',
      history: null,
      quiz: { q: 'What does "hallucination" mean in the context of AI?', opts: ['The AI seeing things that don\'t exist physically','The model generating confident but factually incorrect text','A type of computer virus','When the screen displays graphical glitches'], ans: 1 },
      challenge: { t: 'Be a Fact-Checker', d: 'Next time you ask an AI assistant a factual question (a date, a statistic, a quote), try verifying the answer with a second source before trusting it completely. Did it match? This habit will serve you for life.' },
    },
  ],
};
