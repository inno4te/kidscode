/* =================================================================
   TEAM21 ACADEMY — LESSONS: JAVA DEVELOPMENT (Deep Edition)
   ================================================================= */

T21.lessons = T21.lessons || {};

T21.lessons.java = {
  title: 'Java Development', banner: 'java',
  subtitle: 'Object-oriented programming for Android, enterprise, and beyond.',
  steps: [
    {
      h: '☕ Java — Write Once, Run Anywhere',
      p: `Java runs on over <strong>3 billion devices</strong> including Android phones, ATMs, airline systems and enterprise servers. It introduced the JVM (Java Virtual Machine) — write the code once, and it runs on ANY operating system without changes, because the JVM translates Java's compiled code for whatever machine it's running on.`,
      code: '<span class="kw">public class</span> <span class="fn">HelloWorld</span> {\n\n    <span class="kw">public static void</span> <span class="fn">main</span>(String[] args) {\n\n        <span class="cm">// Every Java program starts in main()</span>\n        System.out.<span class="fn">println</span>(<span class="str">"Hello, World! 🌍"</span>);\n        System.out.<span class="fn">println</span>(<span class="str">"Java powers 3 billion devices!"</span>);\n\n    }\n}',
      fact: 'Java was originally called "Oak" after a tree outside its creator\'s window. When that name was taken, the team renamed it over coffee — choosing Java, an island famous for its coffee beans!',
      history: 'java_oak',
      quiz: { q: 'What is the JVM (Java Virtual Machine)?', opts: ['A Java text editor','Software that runs Java on any OS','A Java game engine','A Java testing tool'], ans: 1 },
      challenge: { t: 'Hello, Java!', d: 'Install Java + VS Code (or use repl.it). Create HelloWorld.java. Add 5 System.out.println() statements about yourself. Compile with "javac HelloWorld.java" and run with "java HelloWorld".' },
    },
    {
      h: '🏗️ Classes & Objects — OOP',
      p: `Java is <strong>object-oriented</strong> — everything is modelled as objects with properties (data) and methods (actions). A <strong>class</strong> is the blueprint. An <strong>object</strong> is a real thing created from that blueprint using the keyword <code>new</code>. This mirrors the real world: "Car" is a class (concept), while "my red Toyota" is an object (a specific instance).`,
      code: '<span class="kw">public class</span> <span class="fn">Student</span> {\n    <span class="cm">// Properties</span>\n    String name;\n    <span class="kw">int</span> age;\n    <span class="kw">double</span> score;\n\n    <span class="cm">// Method</span>\n    <span class="kw">public void</span> <span class="fn">introduce</span>() {\n        System.out.<span class="fn">println</span>(\n            <span class="str">"Hi! I\'m "</span> + name +\n            <span class="str">", scored "</span> + score + <span class="str">"%"</span>\n        );\n    }\n}\n\n<span class="cm">// Creating an object elsewhere:</span>\n<span class="cm">// Student s1 = new Student();</span>\n<span class="cm">// s1.name = "Amara"; s1.introduce();</span>',
      fact: 'OOP was invented in the 1960s, but Java made it the dominant style for building software in the 1990s. It\'s still the most-used programming paradigm in enterprise software today!',
      history: null,
      quiz: { q: 'In OOP, what is a class?', opts: ['A finished object','A blueprint for objects','A variable type','A method name'], ans: 1 },
      challenge: { t: 'Build a Class!', d: 'Create a Car class with brand (String), year (int), speed (double) properties. Add a method accelerate(double amount) that increases speed and prints the new speed. Create 2 Car objects!' },
    },
    {
      h: '🔧 Constructors — Building Objects Properly',
      p: `A <strong>constructor</strong> is a special method that runs automatically whenever you create a new object, used to set up its initial values cleanly. It has the SAME name as the class and no return type. Using constructors instead of setting properties one by one afterward is the professional standard — it guarantees every object starts in a valid, complete state.`,
      code: '<span class="kw">public class</span> <span class="fn">Student</span> {\n    String name;\n    <span class="kw">int</span> age;\n\n    <span class="cm">// Constructor</span>\n    <span class="kw">public</span> <span class="fn">Student</span>(String n, <span class="kw">int</span> a) {\n        name = n;\n        age = a;\n    }\n\n    <span class="kw">public void</span> <span class="fn">introduce</span>() {\n        System.out.<span class="fn">println</span>(<span class="str">"Hi, I\'m "</span> + name + <span class="str">", age "</span> + age);\n    }\n\n    <span class="kw">public static void</span> <span class="fn">main</span>(String[] args) {\n        Student s1 = <span class="kw">new</span> <span class="fn">Student</span>(<span class="str">"Zara"</span>, <span class="num">14</span>);\n        s1.<span class="fn">introduce</span>();\n    }\n}',
      fact: 'Without a constructor, Java automatically provides an invisible "default constructor" that does nothing special. The moment you write your OWN constructor, that automatic one disappears — a subtle rule that trips up many beginners!',
      history: null,
      quiz: { q: 'What is special about a constructor\'s name?', opts: ['It\'s always called "construct"','It matches the class name exactly','It must be lowercase','It can be anything'], ans: 1 },
      challenge: { t: 'Constructor Practice!', d: 'Add a constructor to a Car class that sets brand, year, and speed (starting at 0) all at once. Create 2 Car objects using your new constructor.' },
    },
    {
      h: '⚡ Methods, Arrays & the DRY Principle',
      p: `Methods are named, reusable blocks of code in Java. They take <strong>inputs</strong> (parameters) and produce <strong>outputs</strong> (return values). DRY — <em>Don't Repeat Yourself</em> — means writing a method once and calling it everywhere, making code clean and maintainable. Java arrays work similarly to C: fixed size, declared with a type.`,
      code: '<span class="kw">public class</span> <span class="fn">Calculator</span> {\n\n    <span class="kw">public static double</span> <span class="fn">average</span>(<span class="kw">int</span>[] nums) {\n        <span class="kw">int</span> total = <span class="num">0</span>;\n        <span class="kw">for</span> (<span class="kw">int</span> n : nums) total += n;\n        <span class="kw">return</span> (<span class="kw">double</span>) total / nums.length;\n    }\n\n    <span class="kw">public static void</span> <span class="fn">main</span>(String[] args) {\n        <span class="kw">int</span>[] scores = {<span class="num">90</span>,<span class="num">85</span>,<span class="num">92</span>};\n        System.out.<span class="fn">println</span>(<span class="fn">average</span>(scores));     <span class="cm">// 89.0</span>\n    }\n}',
      fact: 'Android — used by 3 billion people — was originally built entirely in Java. Every app on the Google Play Store was historically compiled from Java (or closely related Kotlin) code.',
      history: 'java_applets',
      quiz: { q: 'What principle says "don\'t write the same code twice"?', opts: ['OOP','SOLID','DRY','MVC'], ans: 2 },
      challenge: { t: 'Grade System!', d: 'Build a method gradeToLetter(int score) returning "A"-"F". Create an array of 5 scores and print letter grades for each. Add a classAverage() method too!' },
    },
    {
      h: '🧬 Inheritance — Reusing & Extending Classes',
      p: `<strong>Inheritance</strong> lets one class (a "child" or "subclass") automatically gain all the properties and methods of another class (the "parent" or "superclass"), using the keyword <code>extends</code>. This avoids rewriting shared logic and models real-world hierarchies: a SportsCar IS-A Car, with everything a Car has, plus extras.`,
      code: '<span class="kw">class</span> <span class="fn">Animal</span> {\n    String name;\n    <span class="kw">public void</span> <span class="fn">eat</span>() {\n        System.out.<span class="fn">println</span>(name + <span class="str">" is eating."</span>);\n    }\n}\n\n<span class="kw">class</span> <span class="fn">Dog</span> <span class="kw">extends</span> <span class="fn">Animal</span> {\n    <span class="kw">public void</span> <span class="fn">bark</span>() {\n        System.out.<span class="fn">println</span>(name + <span class="str">" says Woof!"</span>);\n    }\n}\n\n<span class="cm">// Dog d = new Dog(); d.name = "Rex";</span>\n<span class="cm">// d.eat();  -- inherited from Animal!</span>\n<span class="cm">// d.bark(); -- Dog\'s own method</span>',
      fact: 'Inheritance is one of the "four pillars of OOP" alongside encapsulation, abstraction, and polymorphism. Together they form the design philosophy behind nearly all large-scale enterprise software written in the last 30 years.',
      history: null,
      quiz: { q: 'What keyword makes one Java class inherit from another?', opts: ['inherits','copies','extends','clone'], ans: 2 },
      challenge: { t: 'Build a Hierarchy!', d: 'Create a Vehicle class with a method drive(). Create a Motorcycle class that extends Vehicle and adds a wheelie() method. Create a Motorcycle object and call both methods on it.' },
    },
    {
      h: '🎯 Capstone: Build a Simple Banking System',
      p: `Let's combine classes, constructors, methods, and basic logic into a small but realistic banking system — a classic teaching project because it naturally demonstrates encapsulation: protecting an account's balance from being changed in unsafe ways.`,
      code: '<span class="kw">public class</span> <span class="fn">BankAccount</span> {\n    <span class="kw">private</span> String owner;\n    <span class="kw">private</span> <span class="kw">double</span> balance;\n\n    <span class="kw">public</span> <span class="fn">BankAccount</span>(String owner, <span class="kw">double</span> startBalance) {\n        <span class="kw">this</span>.owner = owner;\n        <span class="kw">this</span>.balance = startBalance;\n    }\n\n    <span class="kw">public void</span> <span class="fn">deposit</span>(<span class="kw">double</span> amount) {\n        balance += amount;\n        System.out.<span class="fn">println</span>(<span class="str">"Deposited $"</span> + amount);\n    }\n\n    <span class="kw">public void</span> <span class="fn">withdraw</span>(<span class="kw">double</span> amount) {\n        <span class="kw">if</span> (amount > balance) {\n            System.out.<span class="fn">println</span>(<span class="str">"❌ Insufficient funds!"</span>);\n        } <span class="kw">else</span> {\n            balance -= amount;\n            System.out.<span class="fn">println</span>(<span class="str">"Withdrew $"</span> + amount);\n        }\n    }\n}',
      fact: 'Real banking software is held to extremely strict standards — using "private" fields like this isn\'t just good style, it\'s often a literal regulatory requirement to prevent unauthorised, uncontrolled changes to financial data.',
      history: null,
      quiz: { q: 'Why are the "owner" and "balance" fields marked "private" in this BankAccount class?', opts: ['Private fields run faster','To protect the data from being changed in unsafe ways from outside the class','It\'s required by Java syntax','It makes the class smaller'], ans: 1 },
      challenge: { t: 'Extend the Bank!', d: 'Add a getBalance() method that returns the current balance. Create 2 BankAccount objects, perform several deposits/withdrawals on each, and print final balances.' },
    },
  ],
};
