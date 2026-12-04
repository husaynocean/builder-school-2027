import { readFileSync } from "node:fs";
import path from "node:path";
import { lineTotal, sum, totalsBy, topN } from "./lib/stats.mjs";

const file = path.join(import.meta.dirname, "orders.json");
const orders = JSON.parse(readFileSync(file, "utf8"));

const counted = orders.filter(({ status, qty }) => status !== "cancelled" && qty > 0);

console.log(`Orders counted: ${counted.length} of ${orders.length}`);

const revenue = sum(counted.map(lineTotal));
console.log(`Revenue: NGN ${revenue.toLocaleString("en-NG")}`);

const cityTotals = totalsBy(counted, "city");
const cityLine = Object.entries(cityTotals)
  .sort(([, a], [, b]) => b - a)
  .map(([city, amount]) => `${city} ${amount.toLocaleString("en-NG")}`)
  .join(" | ");
console.log(`By city: ${cityLine}`);

const customerTotals = totalsBy(counted, "customer");
const top = topN(Object.entries(customerTotals), 3, ([, amount]) => amount);
const topLine = top
  .map(([name, amount], i) => `${i + 1}. ${name} (${amount.toLocaleString("en-NG")})`)
  .join("  ");
console.log(`Top customers: ${topLine}`);

const byStatus = {
  delivered: [],
  pending: [],
  cancelled: [],
  ...Object.groupBy(orders, ({ status }) => status),
};
const statusLine = Object.entries(byStatus)
  .map(([status, list]) => `${status} ${list.length}`)
  .join(", ");
console.log(`Status: ${statusLine}`);

const biggest = Math.max(...counted.map(lineTotal));
console.log(`Biggest order: ${biggest.toLocaleString("en-NG")}`);

console.log(orders.length, orders[0]);