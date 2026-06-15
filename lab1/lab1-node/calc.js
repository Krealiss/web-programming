// node calc.js add 7 8   → Result = 15
// node calc.js sub 10 3  → Result = 7
// node calc.js mul 6 7   → Result = 42
// node calc.js div 8 2   → Result = 4

const [operation, a, b] = process.argv.slice(2);
const numA = Number(a);
const numB = Number(b);

let result;

switch (operation) {
  case 'add':
    result = numA + numB;
    break;
  case 'sub':
    result = numA - numB;
    break;
  case 'mul':
    result = numA * numB;
    break;
  case 'div':
    if (numB === 0) {
      console.log('Error: division by zero');
      process.exit(1);
    }
    result = numA / numB;
    break;
  default:
    console.log(`Unknown operation: ${operation}`);
    process.exit(1);
}

console.log(`Result = ${result}`);
