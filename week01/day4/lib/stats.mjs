export const lineTotal = ({ qty, price }) => qty * price;

export const sum = (nums) => nums.reduce((acc, n) => acc + n, 0);

export const totalsBy = (items, key) =>
  items.reduce((acc, item) => {
    const group = item[key];
    const soFar = acc[group] ?? 0;
    acc[group] = soFar + lineTotal(item);
    return acc;
  }, {});

export const topN = (items, n, valueFn) =>
  [...items]
    .sort((a, b) => valueFn(b) - valueFn(a))
    .slice(0, n);

export const withTotals = (orders) =>
  orders.map((order) => ({ ...order, total: lineTotal(order) }));