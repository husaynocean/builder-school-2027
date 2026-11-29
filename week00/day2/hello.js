// week00/day2/hello.js
const name = process.argv[2] ?? "builder";
const today = new Date().toISOString().slice(0, 10);

console.log(`Hello, ${name}! Today is ${today}.`);
console.log(`Running on Node ${process.version} (${process.platform})`);