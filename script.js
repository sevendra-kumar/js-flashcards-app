// 100+ Core JavaScript Properties & Methods Dataset
const initialCards = [
  // ARRAYS (1-20)
  { prop: "Array.prototype.push()", cat: "Array", def: "Appends one or more elements to the end of an array and returns the new length.", ex: "const arr = [1]; arr.push(2); // [1, 2]" },
  { prop: "Array.prototype.pop()", cat: "Array", def: "Removes the last element from an array and returns that element.", ex: "const arr = [1, 2]; const last = arr.pop(); // 2" },
  { prop: "Array.prototype.shift()", cat: "Array", def: "Removes the first element from an array and returns that removed element.", ex: "const arr = [1, 2]; arr.shift(); // returns 1" },
  { prop: "Array.prototype.unshift()", cat: "Array", def: "Adds one or more elements to the beginning of an array.", ex: "const arr = [2]; arr.unshift(1); // [1, 2]" },
  { prop: "Array.prototype.map()", cat: "Array", def: "Creates a new array populated with results of calling a provided function on every element.", ex: "[1, 2].map(x => x * 2); // [2, 4]" },
  { prop: "Array.prototype.filter()", cat: "Array", def: "Creates a shallow copy filtered down to elements that pass the test function.", ex: "[1, 2, 3].filter(x => x > 1); // [2, 3]" },
  { prop: "Array.prototype.reduce()", cat: "Array", def: "Executes a user-supplied reducer callback function on each element to sum or aggregate value.", ex: "[1, 2, 3].reduce((a, b) => a + b, 0); // 6" },
  { prop: "Array.prototype.forEach()", cat: "Array", def: "Executes a provided function once for each array element.", ex: "[1, 2].forEach(x => console.log(x));" },
  { prop: "Array.prototype.find()", cat: "Array", def: "Returns the first element in the array that satisfies the provided testing function.", ex: "[5, 12, 8].find(x => x > 10); // 12" },
  { prop: "Array.prototype.findIndex()", cat: "Array", def: "Returns index of the first element in the array that satisfies the testing function.", ex: "[5, 12, 8].findIndex(x => x > 10); // 1" },
  { prop: "Array.prototype.includes()", cat: "Array", def: "Determines whether an array includes a certain value among its entries (returns true/false).", ex: "[1, 2, 3].includes(2); // true" },
  { prop: "Array.prototype.slice()", cat: "Array", def: "Returns a shallow copy of a portion of an array into a new array object.", ex: "[1, 2, 3, 4].slice(1, 3); // [2, 3]" },
  { prop: "Array.prototype.splice()", cat: "Array", def: "Changes contents of an array by removing or replacing existing elements and/or adding new ones in place.", ex: "arr.splice(1, 1, 'new');" },
  { prop: "Array.prototype.concat()", cat: "Array", def: "Used to merge two or more arrays without changing existing arrays.", ex: "[1].concat([2, 3]); // [1, 2, 3]" },
  { prop: "Array.prototype.join()", cat: "Array", def: "Creates and returns a new string by concatenating all elements in an array.", ex: "['a', 'b'].join('-'); // 'a-b'" },
  { prop: "Array.prototype.flat()", cat: "Array", def: "Creates a new array with all sub-array elements concatenated recursively up to specified depth.", ex: "[1, [2, [3]]].flat(2); // [1, 2, 3]" },
  { prop: "Array.prototype.some()", cat: "Array", def: "Tests whether at least one element in array passes the function test.", ex: "[1, 2, 3].some(x => x > 2); // true" },
  { prop: "Array.prototype.every()", cat: "Array", def: "Tests whether all elements in the array pass the provided function test.", ex: "[1, 2, 3].every(x => x > 0); // true" },
  { prop: "Array.prototype.sort()", cat: "Array", def: "Sorts the elements of an array in place and returns the reference to the same array.", ex: "[3, 1, 2].sort((a,b) => a - b);" },
  { prop: "Array.length", cat: "Array", def: "Reflects the number of elements in an array.", ex: "[1, 2, 3].length; // 3" },

  // STRINGS (21-40)
  { prop: "String.prototype.charAt()", cat: "String", def: "Returns a new string consisting of the single UTF-16 code unit located at specified offset.", ex: "'hello'.charAt(1); // 'e'" },
  { prop: "String.prototype.includes()", cat: "String", def: "Performs case-sensitive search to determine if string is within another string.", ex: "'hello'.includes('ell'); // true" },
  { prop: "String.prototype.indexOf()", cat: "String", def: "Returns the index of the first occurrence of specified substring, or -1 if not found.", ex: "'hello'.indexOf('l'); // 2" },
  { prop: "String.prototype.slice()", cat: "String", def: "Extracts a section of a string and returns it as a new string.", ex: "'JavaScript'.slice(0, 4); // 'Java'" },
  { prop: "String.prototype.split()", cat: "String", def: "Takes a pattern and divides a String into an ordered list of substrings into an array.", ex: "'a,b,c'.split(','); // ['a', 'b', 'c']" },
  { prop: "String.prototype.toLowerCase()", cat: "String", def: "Returns the calling string value converted to lower case.", ex: "'JS'.toLowerCase(); // 'js'" },
  { prop: "String.prototype.toUpperCase()", cat: "String", def: "Returns the calling string value converted to uppercase.", ex: "'js'.toUpperCase(); // 'JS'" },
  { prop: "String.prototype.trim()", cat: "String", def: "Removes whitespace from both ends of a string.", ex: "'  hello  '.trim(); // 'hello'" },
  { prop: "String.prototype.replace()", cat: "String", def: "Returns a new string with one, some, or all matches of a pattern replaced by a replacement.", ex: "'hi world'.replace('hi', 'hello');" },
  { prop: "String.prototype.replaceAll()", cat: "String", def: "Returns a new string with all matches of a pattern replaced.", ex: "'foo bar foo'.replaceAll('foo', 'baz');" },
  { prop: "String.prototype.startsWith()", cat: "String", def: "Determines whether a string begins with the characters of a specified string.", ex: "'JavaScript'.startsWith('Java'); // true" },
  { prop: "String.prototype.endsWith()", cat: "String", def: "Determines whether a string ends with the characters of a specified string.", ex: "'image.png'.endsWith('.png'); // true" },
  { prop: "String.prototype.substring()", cat: "String", def: "Returns the part of the string between the start and end indexes.", ex: "'Mozilla'.substring(1, 3); // 'oz'" },
  { prop: "String.prototype.padStart()", cat: "String", def: "Pads the current string with another string until the resulting string reaches target length.", ex: "'5'.padStart(3, '0'); // '005'" },
  { prop: "String.prototype.padEnd()", cat: "String", def: "Pads current string at the end until it reaches target length.", ex: "'5'.padEnd(3, '0'); // '500'" },
  { prop: "String.prototype.repeat()", cat: "String", def: "Constructs and returns a new string which contains specified number of copies of original string.", ex: "'abc'.repeat(2); // 'abcabc'" },
  { prop: "String.prototype.match()", cat: "String", def: "Retrieves the result of matching a string against a regular expression.", ex: "'ABC'.match(/[A-Z]/g);" },
  { prop: "String.length", cat: "String", def: "Length property of a String object indicates length of a string in UTF-16 code units.", ex: "'hello'.length; // 5" },

  // OBJECTS (41-55)
  { prop: "Object.keys()", cat: "Object", def: "Returns an array of a given object's own enumerable string-keyed property names.", ex: "Object.keys({a: 1, b: 2}); // ['a', 'b']" },
  { prop: "Object.values()", cat: "Object", def: "Returns an array of a given object's own enumerable string-keyed property values.", ex: "Object.values({a: 1, b: 2}); // [1, 2]" },
  { prop: "Object.entries()", cat: "Object", def: "Returns an array of a given object's own enumerable string-keyed property key-value pairs.", ex: "Object.entries({a: 1}); // [['a', 1]]" },
  { prop: "Object.assign()", cat: "Object", def: "Copies all enumerable own properties from one or more source objects to a target object.", ex: "Object.assign({}, {a: 1});" },
  { prop: "Object.freeze()", cat: "Object", def: "Freezes an object so it can no longer be changed or modified.", ex: "const obj = Object.freeze({x: 10});" },
  { prop: "Object.seal()", cat: "Object", def: "Seals an object, preventing new properties from being added and existing ones removed.", ex: "Object.seal(obj);" },
  { prop: "Object.hasOwn()", cat: "Object", def: "Returns true if specified object has indicated property as its own property.", ex: "Object.hasOwn({a: 1}, 'a'); // true" },

  // DOM & EVENTS (56-80)
  { prop: "document.querySelector()", cat: "DOM", def: "Returns first Element within document that matches specified selector.", ex: "document.querySelector('.btn');" },
  { prop: "document.querySelectorAll()", cat: "DOM", def: "Returns NodeList representing list of elements in document matching selectors.", ex: "document.querySelectorAll('div');" },
  { prop: "document.getElementById()", cat: "DOM", def: "Returns Element object representing element whose id property matches specified string.", ex: "document.getElementById('app');" },
  { prop: "document.createElement()", cat: "DOM", def: "Creates HTML element specified by tagName.", ex: "const div = document.createElement('div');" },
  { prop: "Element.innerHTML", cat: "DOM", def: "Gets or sets HTML or XML markup contained within element.", ex: "el.innerHTML = '<span>Hello</span>';" },
  { prop: "Element.textContent", cat: "DOM", def: "Sets or returns text content of node and its descendants.", ex: "el.textContent = 'Plain Text';" },
  { prop: "Element.classList.add()", cat: "DOM", def: "Adds specified class values to element.", ex: "el.classList.add('active');" },
  { prop: "Element.classList.remove()", cat: "DOM", def: "Removes specified class values from element.", ex: "el.classList.remove('active');" },
  { prop: "Element.classList.toggle()", cat: "DOM", def: "Toggles class value; if present removes it, otherwise adds it.", ex: "el.classList.toggle('hidden');" },
  { prop: "Element.addEventListener()", cat: "DOM", def: "Sets up function called whenever specified event is delivered to target.", ex: "btn.addEventListener('click', () => {});" },
  { prop: "Element.removeEventListener()", cat: "DOM", def: "Removes event listener previously registered with addEventListener.", ex: "btn.removeEventListener('click', fn);" },
  { prop: "Element.appendChild()", cat: "DOM", def: "Adds node to end of list of children of specified parent node.", ex: "parent.appendChild(child);" },
  { prop: "Element.getAttribute()", cat: "DOM", def: "Returns value of specified attribute on element.", ex: "el.getAttribute('href');" },
  { prop: "Element.setAttribute()", cat: "DOM", def: "Sets value of attribute on specified element.", ex: "el.setAttribute('src', 'img.png');" },
  { prop: "Element.dataset", cat: "DOM", def: "Provides read/write access to custom data attributes (data-*) on element.", ex: "el.dataset.userId = '123';" },

  // WEB API & ASYNC (81-95)
  { prop: "window.fetch()", cat: "Web API / Async", def: "Starts process of fetching resource from network, returning a promise.", ex: "fetch(url).then(res => res.json());" },
  { prop: "localStorage.setItem()", cat: "Web API / Async", def: "Saves key and value pair into LocalStorage.", ex: "localStorage.setItem('theme', 'dark');" },
  { prop: "localStorage.getItem()", cat: "Web API / Async", def: "Returns value stored in LocalStorage associated with passed key.", ex: "localStorage.getItem('theme');" },
  { prop: "JSON.stringify()", cat: "Web API / Async", def: "Converts JavaScript value or object into a JSON string.", ex: "JSON.stringify({a: 1}); // '{\"a\":1}'" },
  { prop: "JSON.parse()", cat: "Web API / Async", def: "Parses JSON string, constructing JS value or object described by string.", ex: "JSON.parse('{\"a\":1}');" },
  { prop: "setTimeout()", cat: "Web API / Async", def: "Sets timer which executes function or specified code once timer expires.", ex: "setTimeout(() => console.log('Hi'), 1000);" },
  { prop: "setInterval()", cat: "Web API / Async", def: "Repeatedly calls function with fixed time delay between each call.", ex: "setInterval(updateTimer, 1000);" },
  { prop: "Promise.all()", cat: "Web API / Async", def: "Takes iterable of promises and returns single Promise that resolves when all input promises resolve.", ex: "Promise.all([p1, p2]);" },

  // MATH & NUMBERS (96-105)
  { prop: "Math.random()", cat: "Math & Number", def: "Returns floating-point pseudo-random number in range 0 to less than 1.", ex: "Math.random(); // 0.423..." },
  { prop: "Math.floor()", cat: "Math & Number", def: "Always rounds down and returns largest integer less than or equal to given number.", ex: "Math.floor(4.9); // 4" },
  { prop: "Math.ceil()", cat: "Math & Number", def: "Always rounds up and returns smallest integer greater than or equal to number.", ex: "Math.ceil(4.1); // 5" },
  { prop: "Math.round()", cat: "Math & Number", def: "Returns value of number rounded to nearest integer.", ex: "Math.round(4.5); // 5" },
  { prop: "Math.max()", cat: "Math & Number", def: "Returns largest of zero or more numbers.", ex: "Math.max(10, 20, 5); // 20" },
  { prop: "Number.parseInt()", cat: "Math & Number", def: "Parses string argument and returns integer of specified radix.", ex: "Number.parseInt('42'); // 42" }
];

// App State
let filteredCards = [...initialCards];
let currentIndex = 0;
let isFlipped = false;
let masteredSet = new Set(JSON.parse(localStorage.getItem('masteredCards') || '[]'));

// DOM Elements
const flashcard = document.getElementById('flashcard');
const cardTitle = document.getElementById('card-title');
const cardCategory = document.getElementById('card-category');
const cardDefinition = document.getElementById('card-definition');
const cardExample = document.getElementById('card-example');

const cardCounter = document.getElementById('card-counter');
const masteredCounter = document.getElementById('mastered-counter');
const progressBar = document.getElementById('progress-bar');

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const flipBtn = document.getElementById('flip-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const markMasteredBtn = document.getElementById('mark-mastered-btn');

const searchInput = document.getElementById('search-input');
const categorySelect = document.getElementById('category-select');

// Initialize
init();

function init() {
  updateMasteredUI();
  renderCard();
  setupEventListeners();
}

function renderCard() {
  if (filteredCards.length === 0) {
    cardTitle.textContent = "No Cards Found";
    cardCategory.textContent = "N/A";
    cardDefinition.textContent = "Try clearing your search query or choosing another category.";
    cardExample.textContent = "// No results";
    cardCounter.textContent = "0 of 0";
    progressBar.style.width = "0%";
    return;
  }

  isFlipped = false;
  flashcard.classList.remove('flipped');

  const current = filteredCards[currentIndex];
  cardTitle.textContent = current.prop;
  cardCategory.textContent = current.cat;
  cardDefinition.textContent = current.def;
  cardExample.textContent = current.ex;

  // Progress update
  cardCounter.textContent = `Card ${currentIndex + 1} of ${filteredCards.length}`;
  const progress = ((currentIndex + 1) / filteredCards.length) * 100;
  progressBar.style.width = `${progress}%`;

  // Mastered button status
  if (masteredSet.has(current.prop)) {
    markMasteredBtn.classList.add('mastered');
    markMasteredBtn.textContent = '⭐ Learned';
  } else {
    markMasteredBtn.classList.remove('mastered');
    markMasteredBtn.textContent = '⭐ Mark as Learned';
  }
}

function toggleFlip() {
  if (filteredCards.length === 0) return;
  isFlipped = !isFlipped;
  flashcard.classList.toggle('flipped', isFlipped);
}

function nextCard() {
  if (filteredCards.length === 0) return;
  currentIndex = (currentIndex + 1) % filteredCards.length;
  renderCard();
}

function prevCard() {
  if (filteredCards.length === 0) return;
  currentIndex = (currentIndex - 1 + filteredCards.length) % filteredCards.length;
  renderCard();
}

function filterCards() {
  const query = searchInput.value.toLowerCase().trim();
  const selectedCat = categorySelect.value;

  filteredCards = initialCards.filter(card => {
    const matchesSearch = card.prop.toLowerCase().includes(query) || card.def.toLowerCase().includes(query);
    const matchesCategory = (selectedCat === 'All') || (card.cat === selectedCat);
    return matchesSearch && matchesCategory;
  });

  currentIndex = 0;
  renderCard();
}

function shuffleDeck() {
  for (let i = filteredCards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [filteredCards[i], filteredCards[j]] = [filteredCards[j], filteredCards[i]];
  }
  currentIndex = 0;
  renderCard();
}

function toggleMastered() {
  if (filteredCards.length === 0) return;
  const currentProp = filteredCards[currentIndex].prop;

  if (masteredSet.has(currentProp)) {
    masteredSet.delete(currentProp);
  } else {
    masteredSet.add(currentProp);
  }

  localStorage.setItem('masteredCards', JSON.stringify([...masteredSet]));
  updateMasteredUI();
  renderCard();
}

function updateMasteredUI() {
  masteredCounter.textContent = `Learned: ${masteredSet.size} / ${initialCards.length}`;
}

function setupEventListeners() {
  flashcard.addEventListener('click', toggleFlip);
  flipBtn.addEventListener('click', toggleFlip);
  nextBtn.addEventListener('click', nextCard);
  prevBtn.addEventListener('click', prevCard);
  shuffleBtn.addEventListener('click', shuffleDeck);
  markMasteredBtn.addEventListener('click', toggleMastered);

  searchInput.addEventListener('input', filterCards);
  categorySelect.addEventListener('change', filterCards);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (document.activeElement === searchInput) return; // ignore during search input
    if (e.code === 'Space') {
      e.preventDefault();
      toggleFlip();
    } else if (e.code === 'ArrowRight') {
      nextCard();
    } else if (e.code === 'ArrowLeft') {
      prevCard();
    }
  });
}