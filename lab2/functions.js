// завдання 1
// ...nums збирає всі аргументи в масив, тому кількість не важлива
function average(...nums) {
  return nums.reduce((sum, n) => sum + n, 0) / nums.length;
}

console.log('--- average ---');
console.log(average(2, 4, 6));        // 4
console.log(average(1, 2, 3, 4, 5));  // 3


// завдання 2
function values(f, low, high) {
  const result = [];
  for (let i = low; i <= high; i++) {
    result.push(f(i));
  }
  return result;
}

console.log('\n--- values ---');
console.log(values(x => x * 2, 1, 5));  // [2, 4, 6, 8, 10]
console.log(values(x => x ** 2, 0, 4)); // [0, 1, 4, 9, 16]


// завдання 3
function callWithContext(obj, callback) {
  callback.call(obj);
}

const person = { name: 'Anna', age: 25 };

console.log('\n--- callWithContext ---');
callWithContext(person, function() {
  const date = new Date().toLocaleDateString('uk-UA');
  console.log(`Today is ${date}! Happy birthday ${this.name}.`);
});


// завдання 4
// value живе в замиканні — ззовні не дістатися напряму
function makeCounter() {
  let value = 0;
  return {
    increment() { value++; },
    getValue()  { return value; },
  };
}

console.log('\n--- counter (замикання) ---');
const counter = makeCounter();
counter.increment();
counter.increment();
counter.increment();
console.log(counter.getValue()); // 3


// завдання 5
// зберігаємо останній аргумент і результат прямо на функції
function getGreeting(name) {
  if (name === getGreeting._lastArg) {
    console.log('(з кешу)');
    return getGreeting._cached;
  }
  const result = `Hello ${name}`;
  getGreeting._lastArg = name;
  getGreeting._cached  = result;
  return result;
}

console.log('\n--- getGreeting з кешем ---');
console.log(getGreeting('John'));  // обчислює
console.log(getGreeting('John'));  // з кешу
console.log(getGreeting('Mary'));  // обчислює (новий аргумент)
console.log(getGreeting('Mary'));  // з кешу


// завдання 6
function add(a) {
  return function(b) {
    return a + b;
  };
}

console.log('\n--- каррінг ---');
const add5 = add(5);
console.log(add5(3));   // 8
console.log(add5(10));  // 15
console.log(add(2)(7)); // 9


// завдання 7
function makeChecker(arr) {
  return function(str) {
    return arr.includes(str);
  };
}

console.log('\n--- makeChecker ---');
const hasColor = makeChecker(['red', 'green', 'blue']);
console.log(hasColor('red'));    // true
console.log(hasColor('yellow')); // false


// завдання 8
// capitalize першої літери окремої властивості
const capitalizeField = (arr, field) =>
  arr.map(obj => ({
    ...obj,
    [field]: obj[field][0].toUpperCase() + obj[field].slice(1),
  }));

console.log('\n--- capitalizeField ---');
const cities = [
  { city: 'kyiv',   country: 'ukraine' },
  { city: 'warsaw', country: 'poland'  },
];
console.log(capitalizeField(cities, 'city'));


// завдання 9
function greet(greeting, punct) {
  return `${greeting}, ${this.name}${punct}`;
}

const user = { name: 'John' };

console.log('\n--- call / apply / bind ---');
// call: аргументи передаємо через кому
console.log(greet.call(user, 'Hi', '!'));

// apply: аргументи в масиві
console.log(greet.apply(user, ['Hello', '.']));

// bind: повертає нову функцію з прив'язаним контекстом
const sayHey = greet.bind(user, 'Hey');
console.log(sayHey('?'));


// завдання 10
function withLogging(callback, ...args) {
  console.log(`функція : ${callback.name}`);
  console.log(`аргументи: ${JSON.stringify(args)}`);
  console.log(`час      : ${new Date().toLocaleTimeString('uk-UA')}`);
  const result = callback(...args);
  console.log(`результат: ${result}`);
  return result;
}

console.log('\n--- withLogging ---');
function multiply(a, b) { return a * b; }
withLogging(multiply, 4, 7);


// завдання 11
// кешує на 10 секунд — якщо ті самі аргументи і не минуло 10с, повертає збережене
function withTtlCache(fn, ttl = 10000) {
  let lastKey    = null;
  let lastResult = null;
  let calledAt   = null;

  return function(...args) {
    const key   = JSON.stringify(args);
    const fresh = calledAt && (Date.now() - calledAt < ttl);

    if (key === lastKey && fresh) {
      console.log('(з кешу, TTL ще не вийшов)');
      return lastResult;
    }

    lastResult = fn(...args);
    lastKey    = key;
    calledAt   = Date.now();
    return lastResult;
  };
}

console.log('\n--- withTtlCache ---');
const cachedAdd = withTtlCache((a, b) => a + b);
console.log(cachedAdd(3, 4)); // обчислює
console.log(cachedAdd(3, 4)); // з кешу (одразу)
console.log(cachedAdd(1, 2)); // обчислює (інші аргументи)
