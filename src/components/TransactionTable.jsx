import React, { memo } from 'react';
import { currency, PAGE_SIZE } from '../transactions.js';
import styles from './TransactionTable.module.css';

const columns = [
  { key: 'id', label: 'Order ID' },
  { key: 'date', label: 'Date' },
  { key: 'category', label: 'Category' },
  { key: 'status', label: 'Status' },
  { key: 'quantity', label: 'Quantity' },
  { key: 'amount', label: 'Amount' },
];

export default memo(function TransactionTable({ rows, sort, page, onSort, onPage }) {
  const offset = page * PAGE_SIZE;
  const visibleRows = rows.slice(offset, offset + PAGE_SIZE);
  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));

  return (
    <>
      <div className={styles.scroll} tabIndex={0} role="region" aria-label="Scrollable transaction table">
        <table className={styles.table} aria-labelledby="transactions-heading">
          <thead>
            <tr>
              {columns.map(column => {
                const direction = sort.key === column.key ? sort.direction : undefined;
                return (
                  <th key={column.key} scope="col" aria-sort={direction}>
                    <button type="button" onClick={() => onSort(column.key)}>
                      {column.label} <span aria-hidden="true">{direction ? (direction === 'ascending' ? '↑' : '↓') : '↕'}</span>
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map(row => (
              <tr key={row.id}>
                <th scope="row">{row.id}</th>
                <td><time dateTime={row.date}>{row.date}</time></td>
                <td>{row.category}</td>
                <td data-status={row.status}>{row.status}</td>
                <td>{row.quantity}</td>
                <td>{currency.format(row.amount)}</td>
              </tr>
            ))}
            {!visibleRows.length && (
              <tr><td colSpan={columns.length}>No transactions match your filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <footer className={styles.footer}>
        <p role="status">
          {rows.length
            ? `Showing ${offset + 1}–${offset + visibleRows.length} of ${rows.length} transactions`
            : 'Showing 0 transactions'}
        </p>
        <nav className={styles.pagination} aria-label="Transaction pages">
          <button type="button" disabled={page === 0} onClick={() => onPage(page - 1)}>Previous</button>
          <span>Page {page + 1} of {pageCount}</span>
          <button type="button" disabled={page + 1 >= pageCount} onClick={() => onPage(page + 1)}>Next</button>
        </nav>
        <p className={styles.hint}>Scroll table horizontally for all columns</p>
      </footer>
    </>
  );
});
