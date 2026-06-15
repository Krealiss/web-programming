// node echo-args.js red blue 123
// process.argv: [node, script, ...user args]
const args = process.argv.slice(2);

args.forEach(arg => {
  console.log(`ARG:${arg}`);
});
