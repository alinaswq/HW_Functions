// Завдання 1 — logItems
function logItems(array) {
  for (let i = 0; i < array.length; i++) {
    console.log(`${i + 1} - ${array[i]}`);
  }
}

// Приклад використання:
logItems(['Mango', 'Poly', 'Ajax']);

// Завдання 2 — calculateEngravingPrice
function calculateEngravingPrice(message, pricePerWord) {
  const words = message.split(' ');
  return words.length * pricePerWord;
}

// Приклад:
console.log(calculateEngravingPrice("Hello world", 10)); 

// Завдання 3 — findLongestWord
function findLongestWord(string) {
  const words = string.split(' ');
  let longestWord = '';

  for (const word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }
  return longestWord;
}

// Приклад:
console.log(findLongestWord("I love JavaScript")); 

// Завдання 4 — formatString
function formatString(string) {
  if (string.length <= 40) {
    return string;
  } else {
    return string.slice(0, 40) + '...';
  }
}

// Приклад:
console.log(formatString("Цей рядок дуже довгий і потребує обрізання")); 

// Завдання 5 — checkForSpam
function checkForSpam(message) {
  const lowerMessage = message.toLowerCase();
  return lowerMessage.includes('spam') || lowerMessage.includes('sale');
}

// Приклад:
console.log(checkForSpam("This is a SALE message")); 
console.log(checkForSpam("Hello friend")); 

// Завдання 6 — введення чисел і підрахунок суми
let input;
const numbers = [];
let total = 0;

while (true) {
  input = prompt("Введіть число");
  if (input === null) break; 
  const number = Number(input);

  if (isNaN(number)) {
    alert("Було введено не число, попробуйте ще раз");
    continue;
  }

  numbers.push(number);
}

for (const num of numbers) {
  total += num;
}

if (numbers.length > 0) {
  console.log(`Загальна сума чисел дорівнює ${total}`);
} else {
  console.log("Масив чисел порожній");
}

// Завдання 7 — логіни
const logins = ['Mango', 'Poly', 'Ajax', 'Kiwi'];

function isLoginValid(login) {
  return login.length >= 4 && login.length <= 16;
}

function isLoginUnique(allLogins, login) {
  return !allLogins.includes(login);
}

function addLogin(allLogins, login) {
  if (!isLoginValid(login)) {
    return 'Помилка! Логін повинен бути від 4 до 16 символів';
  }
  if (!isLoginUnique(allLogins, login)) {
    return 'Такий логін уже використовується!';
  }

  allLogins.push(login);
  return 'Логін успішно доданий!';
}

// Приклад:
console.log(addLogin(logins, 'Sunny')); 
console.log(addLogin(logins, 'Mango')); 
console.log(addLogin(logins, 'Ab'));   