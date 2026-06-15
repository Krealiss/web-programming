// node sum.js 5 10 15  →  Sum = 30
const args = process.argv.slice(2);

const sum = args.reduce((acc, val) => acc + Number(val), 0);

console.log(`Sum = ${sum}`);
