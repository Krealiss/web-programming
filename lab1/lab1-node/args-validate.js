// Приклад: node args-validate.js John 25 Boston
// Перевіряє, що передано рівно 3 аргументи: ім'я, вік (число), місто

const args = process.argv.slice(2);

if (args.length !== 3) {
  console.log(`Error: expected 3 arguments, got ${args.length}`);
  console.log('Usage: node args-validate.js <name> <age> <city>');
  process.exit(1);
}

const [name, ageStr, city] = args;
const age = Number(ageStr);

if (!name.trim()) {
  console.log('Error: name cannot be empty');
  process.exit(1);
}

if (isNaN(age) || age <= 0) {
  console.log(`Error: age must be a positive number, got "${ageStr}"`);
  process.exit(1);
}

if (!city.trim()) {
  console.log('Error: city cannot be empty');
  process.exit(1);
}

console.log(`Valid input — Name: ${name}, Age: ${age}, City: ${city}`);
