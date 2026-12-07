import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import SummaryCards from './components/SummaryCards.jsx';
import Filters from './components/Filters.jsx';
import TransactionTable from './components/TransactionTable.jsx';
import { defaultSort, filterRows, sortRows, summarize } from './transactions.js';
import styles from './App.module.css';

export default function App() {
  const [data, setData] = useState({ rows: null, error: false });
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState(defaultSort);
  const [page, setPage] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function loadTransactions() {
      try {
        const response = await fetch(import.meta.env.BASE_URL + 'data/transactions.json', {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error('Data unavailable');
        const rows = await response.json();
        if (!Array.isArray(rows)) throw new Error('Invalid transaction data');
        if (!controller.signal.aborted) setData({ rows, error: false });
      } catch {
        if (!controller.signal.aborted) setData({ rows: null, error: true });
      }
    }
    loadTransactions();
    return () => controller.abort();
  }, []);

  const normalizedSearch = search.trim().toLowerCase();
  const filtered = useMemo(
    () => data.rows && filterRows(data.rows, normalizedSearch, category, status),
    [data.rows, normalizedSearch, category, status],
  );
  const metrics = useMemo(() => filtered && summarize(filtered), [filtered]);
  const sorted = useMemo(() => filtered && sortRows(filtered, sort), [filtered, sort]);

  const changeSearch = useCallback(value => { setSearch(value); setPage(0); }, []);
  const changeCategory = useCallback(value => { setCategory(value); setPage(0); }, []);
  const changeStatus = useCallback(value => { setStatus(value); setPage(0); }, []);
  const clearFilters = useCallback(() => {
    setSearch('');
    setCategory('');
    setStatus('');
    setPage(0);
  }, []);
  const changeSort = useCallback(key => {
    setSort(current => ({
      key,
      direction: current.key === key && current.direction === 'ascending' ? 'descending' : 'ascending',
    }));
    setPage(0);
  }, []);

  return (
    <>
      <Header />
      <main className={styles.main}>
        <h1>Sales overview</h1>
        <p className={styles.period}>November 2026 · Transaction activity</p>
        <SummaryCards metrics={metrics} status={status} onStatus={changeStatus} disabled={!data.rows} />
        <section id="transaction-log" className={styles.panel} aria-labelledby="transactions-heading">
          <h2 id="transactions-heading">Transaction log</h2>
          <Filters
            search={search} category={category} status={status}
            onSearch={changeSearch} onCategory={changeCategory} onStatus={changeStatus}
            onClear={clearFilters} disabled={!data.rows}
          />
          {sorted && <TransactionTable rows={sorted} sort={sort} page={page} onSort={changeSort} onPage={setPage} />}
          {!data.rows && (data.error
            ? <p role="alert">Transactions could not be loaded. Refresh the page to try again.</p>
            : <p role="status">Loading transactions…</p>)}
        </section>
      </main>
    </>
  );
}
