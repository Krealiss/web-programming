// завдання 1

const persons = [
  { name: 'John',  age: 23, city: 'Boston'      },
  { name: 'Jane',  age: 19, city: 'New York'    },
  { name: 'Mike',  age: 25, city: 'Chicago'     },
  { name: 'Sara',  age: 30, city: 'Los Angeles' },
  { name: 'Tom',   age: 17, city: 'Houston'     },
];

persons.groupName = 'A';
persons.teacher   = 'Joan Doe';
persons.year      = '2023';

// for — тільки елементи, індекси 0..4
console.log('--- for ---');
for (let i = 0; i < persons.length; i++) {
  console.log(persons[i]);
}

// for...of — теж тільки елементи, але коротше
console.log('--- for...of ---');
for (const person of persons) {
  console.log(person);
}

// for...in — проходить по всіх ключах, включно з groupName/teacher/year
console.log('--- for...in ---');
for (const key in persons) {
  console.log(`[${key}]`, persons[key]);
}


// завдання 2

const defaults    = { mode: 'test',       debugLevel: 'error', logFolder: 'root' };
const userSetting = { mode: 'production', debugLevel: 'trace' };

// варіант 1: Object.assign
function mergeAssign(base, overrides) {
  return Object.assign({}, base, overrides);
}

// варіант 2: спред (найкоротше)
function mergeSpread(base, overrides) {
  return { ...base, ...overrides };
}

// варіант 3: вручну через цикл
function mergeManual(base, overrides) {
  const result = {};
  for (const key in base)      result[key] = base[key];
  for (const key in overrides) result[key] = overrides[key];
  return result;
}

console.log('\n--- злиття об\'єктів ---');
console.log('Object.assign:', mergeAssign(defaults, userSetting));
console.log('spread       :', mergeSpread(defaults, userSetting));
console.log('цикл         :', mergeManual(defaults, userSetting));


// завдання 3

const person = { name: 'John', age: 23, city: 'Boston' };

// геттер без сетера = тільки читання
// set не пишемо — спроба запису мовчки ігнорується
Object.defineProperty(person, 'birthYear', {
  get() {
    return new Date().getFullYear() - this.age;
  },
  enumerable:   true,
  configurable: false,
});

console.log('\n--- birthYear (read-only) ---');
console.log('birthYear:', person.birthYear);
person.birthYear = 1900; // нічого не станеться
console.log('після спроби запису:', person.birthYear);


// завдання 4

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

console.log('\n--- способи об\'єднати масиви ---');
console.log('concat      :', arr1.concat(arr2));
console.log('спред       :', [...arr1, ...arr2]);

const copy = [...arr1];
copy.push(...arr2); // мутує copy, arr1 не чіпає
console.log('push+спред  :', copy);

console.log('Array.from  :', Array.from([...arr1, ...arr2]));
console.log('reduce      :', arr2.reduce((acc, v) => { acc.push(v); return acc; }, [...arr1]));


// завдання 5

const currentYear = new Date().getFullYear();

const fragments = persons.map(p =>
  `${p.name} from ${p.city} born in ${currentYear - p.age}`
);

console.log('\n--- текстові фрагменти ---');
fragments.forEach(f => console.log(f));


// завдання 6

const over20 = persons.filter(p => p.age > 20);

console.log('\n--- старше 20 ---');
over20.forEach(p => console.log(p));


// завдання 7

const { name: personName, city: personCity } = person;
console.log('\n--- деструктуризація об\'єкта ---');
console.log(personName, personCity);

const [firstPerson] = persons;
console.log('перший елемент:', firstPerson);


// завдання 8

function getUserData(name) {
  const user = persons.find(p => p.name === name);
  if (!user) throw new Error('Unable to find user');
  return user;
}

function showUserInfo(name) {
  console.log('Loading');
  try {
    const user = getUserData(name);
    console.log(user);
    console.log('Loading finished');
  } catch (e) {
    console.log(e.message);
    console.log('Loading finished');
  }
}

console.log('\n--- showUserInfo ---');
showUserInfo('Mike');  // є в масиві
showUserInfo('Alice'); // нема


// завдання 9

function toLetters(str) {
  return str.split('');
}

console.log('\n--- букви ---', toLetters('hello'));


// завдання 10

function reverseWord(word) {
  return word.split('').reverse().join('');
}

console.log('зворотній порядок:', reverseWord('Boston'));


// завдання 11

function isJsFile(filename) {
  return filename.endsWith('.js');
}

console.log('\n--- .js? ---');
console.log(isJsFile('app.js'));      // true
console.log(isJsFile('index.html'));  // false
console.log(isJsFile('main.JS'));     // false, регістр має значення


// завдання 12

function toWords(sentence) {
  return sentence.trim().split(/\s+/); // \s+ щоб зайві пробіли не створювали порожні рядки
}

console.log('\n--- слова ---', toWords('Hello from Node.js'));


// завдання 13

function replaceWord(text, oldWord, newWord) {
  // replace з рядком замінює тільки перше входження,
  // split+join замінює всі — тому так
  return text.split(oldWord).join(newWord);
}

console.log('\n--- заміна ---');
const text = 'John lives in Boston. John likes Boston.';
console.log(replaceWord(text, 'John', 'Mike'));
