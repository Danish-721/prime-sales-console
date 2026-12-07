import React, { memo } from 'react';
import { categories, statuses } from '../transactions.js';
import styles from './Filters.module.css';

function FilterSelect({ label, value, options, onChange }) {
  return (
    <select aria-label={label} value={value} onChange={event => onChange(event.target.value)}>
      <option value="">{label}: All</option>
      {options.map(option => <option key={option} value={option}>{label}: {option}</option>)}
    </select>
  );
}

export default memo(function Filters({ search, status, category, onSearch, onStatus, onCategory, onClear, disabled }) {
  return (
    <fieldset className={styles.filters} aria-label="Transaction filters" disabled={disabled}>
      <input
        type="search"
        aria-label="Search order ID"
        placeholder="Search order ID"
        value={search}
        onChange={event => onSearch(event.target.value)}
      />
      <FilterSelect label="Status" value={status} options={statuses} onChange={onStatus} />
      <FilterSelect label="Category" value={category} options={categories} onChange={onCategory} />
      <button type="button" onClick={onClear}>Clear filters</button>
    </fieldset>
  );
});
