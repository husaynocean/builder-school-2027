// week00/day2/hello.js
if (!process.argv[2]) {
  console.log("Usage: node hello.js <name>");
}
const name = process.argv[2] ?? "builder";
const today = new Date().toLocaleDateString("en-CA");

console.log(`Hello, ${name}! Today is ${today}.`);
console.log(`Running on Node ${process.version} (${process.platform})`);