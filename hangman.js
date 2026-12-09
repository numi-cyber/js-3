// ב
const wordToGuess = "Apple";
let hiddenWord = "";
let wrongGuesses = 0;

function start() {
  hiddenWord = "_".repeat(wordToGuess.length);
  wrongGuesses = 0;
  render();
}

function renderWord() {
  document.body.innerHTML += `
    <section class="word-card">
      <p class="eyebrow">המילה הסודית</p>
      <p class="hidden-word" dir="ltr">${hiddenWord.split("").join(" ")}</p>
      <p class="hint">בחרי אות באנגלית וגלי את המילה</p>
    </section>
  `;
}

function renderImage() {
  document.body.innerHTML += `
    <section class="drawing-card">
      <img class="hangman-image" src="images/${wrongGuesses}.svg" alt="איש תלוי: ${wrongGuesses} טעויות">
      <p class="mistakes"><strong>${wrongGuesses}</strong> מתוך 7 טעויות</p>
    </section>
  `;
}

function renderKeyboard() {
  let buttons = "";
  const firstLetter = "a".charCodeAt(0);
  const lastLetter = "z".charCodeAt(0);

  for (let code = firstLetter; code <= lastLetter; code++) {
    const letter = String.fromCharCode(code);
    buttons += `<button class="letter-button" type="button" onclick="chooseLetter('${letter}')" aria-label="נחשי את האות ${letter}">${letter}</button>`;
  }

  document.body.innerHTML += `
    <section class="keyboard-card">
      <p class="eyebrow">לחיצה על אות היא ניחוש</p>
      <div class="keyboard" dir="ltr">${buttons}</div>
    </section>
  `;
}

function render() {
  document.body.innerHTML = "";
  document.body.innerHTML += `
    <header class="site-header">
      <p class="lesson-label">JavaScript · שיעור 3</p>
      <h1>איש תלוי</h1>
      <p>יש לך 7 טעויות. נחשי אות אחר אות וגלו יחד את המילה.</p>
    </header>
  `;

  renderImage();

  if (hiddenWord !== wordToGuess && wrongGuesses < 7) {
    renderWord();
    renderKeyboard();
  } else {
    const isWinner = hiddenWord === wordToGuess;
    document.body.innerHTML += `
      <section class="result-card ${isWinner ? "winner" : "loser"}" role="status">
        <p class="result-icon" aria-hidden="true">${isWinner ? "★" : "×"}</p>
        <h2>${isWinner ? "כל הכבוד! ניצחת" : "המשחק נגמר"}</h2>
        <p>${isWinner ? "גילית את כל האותיות במילה." : "הגעת ל־7 טעויות. בפעם הבאה ילך יותר טוב."}</p>
        <p class="answer">המילה: <bdi dir="ltr">${wordToGuess}</bdi></p>
      </section>
    `;
  }

  
}

function chooseLetter(letter) {
  const lowerWord = wordToGuess.toLowerCase();
  const lowerLetter = letter.toLowerCase();
  let searchFrom = 0;

  if (!lowerWord.includes(lowerLetter)) {
    wrongGuesses += 1;
  } else {
    while (lowerWord.includes(lowerLetter, searchFrom)) {
      const letterIndex = lowerWord.indexOf(lowerLetter, searchFrom);
      hiddenWord =
        hiddenWord.slice(0, letterIndex) +
        wordToGuess.charAt(letterIndex) +
        hiddenWord.slice(letterIndex + 1);
      searchFrom = letterIndex + 1;
    }
  }

  render();
}

start();
