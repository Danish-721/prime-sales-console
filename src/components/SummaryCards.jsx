import React, { memo } from 'react';
import styles from './SummaryCards.module.css';

const cards = [
  { label: 'Paid revenue', key: 'revenue', status: 'Paid' },
  { label: 'Total orders', key: 'orders', status: '' },
  { label: 'Average paid order', key: 'average', status: 'Paid' },
  { label: 'Refunded orders', key: 'refunded', status: 'Refunded' },
];

export default memo(function SummaryCards({ metrics, status, onStatus, disabled }) {
  return (
    <section className={styles.grid} aria-label="Sales metrics">
      {cards.map(card => {
        const active = !disabled && status === card.status;
        return (
          <button
            key={card.key}
            type="button"
            className={styles.card}
            aria-pressed={active}
            aria-controls="transaction-log"
            disabled={disabled}
            onClick={() => onStatus(active ? '' : card.status)}
          >
            <span className={styles.label}>{card.label}</span>
            <strong>{metrics ? metrics[card.key] : '—'}</strong>
            <span className={styles.action}>{active ? 'Filter active' : 'View transactions'}</span>
          </button>
        );
      })}
    </section>
  );
});
