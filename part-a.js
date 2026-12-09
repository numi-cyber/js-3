// א1
/*
function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function reverseText(text) {
  let reversed = "";
  for (const letter of text) {
    reversed = letter + reversed;
  }
  return reversed;
}

function getUserName(email) {
  const lowerEmail = email.toLowerCase();
  return lowerEmail.slice(0, lowerEmail.indexOf("@"));
}

console.log(capitalize("hello"));
console.log(reverseText("shalom"));
console.log(getUserName("Rachel.Cohen@Mail.com"));
*/

// א2
function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

let highest = 1;
let lowest = 6;
let sum = 0;

for (let rollNumber = 1; rollNumber <= 5; rollNumber++) {
  const roll = randomBetween(1, 6);
  console.log(`הטלה ${rollNumber}: ${roll}`);
  highest = Math.max(highest, roll);
  lowest = Math.min(lowest, roll);
  sum += roll;
}

const average = Math.round((sum / 5) * 100) / 100;
console.log(`הגבוה ביותר: ${highest}`);
console.log(`הנמוך ביותר: ${lowest}`);
console.log(`ממוצע: ${average}`);
