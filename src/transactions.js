export const PAGE_SIZE = 10;
export const statuses = ['Paid', 'Pending', 'Refunded'];
export const categories = ['Home', 'Electronics', 'Fashion', 'Office'];
export const defaultSort = { key: 'date', direction: 'descending' };

export const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function filterRows(rows, search, category, status) {
  return rows.filter(row =>
    row.id.toLowerCase().includes(search) &&
    (!category || row.category === category) &&
    (!status || row.status === status)
  );
}

export function sortRows(rows, { key, direction }) {
  const multiplier = direction === 'ascending' ? 1 : -1;
  return [...rows].sort((left, right) => {
    const difference = typeof left[key] === 'number'
      ? left[key] - right[key]
      : left[key].localeCompare(right[key]);
    return difference * multiplier || right.id.localeCompare(left.id);
  });
}

export function summarize(rows) {
  let revenue = 0;
  let paid = 0;
  let refunded = 0;
  for (const row of rows) {
    if (row.status === 'Paid') {
      revenue += row.amount;
      paid += 1;
    }
    if (row.status === 'Refunded') refunded += 1;
  }
  return {
    revenue: currency.format(revenue),
    orders: rows.length,
    average: currency.format(paid ? revenue / paid : 0),
    refunded,
  };
}
